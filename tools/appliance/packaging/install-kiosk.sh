#!/bin/bash
# First installation only. The release job binds this file to its verified DEB.
set -euo pipefail
export PATH=/usr/sbin:/usr/bin:/sbin:/bin LC_ALL=C
version='@VERSION@'
digest='@DEB_SHA256@'
name="betterlinuxcnc_${version}_amd64.deb"

die() { printf '安装已停止：%s\n' "$*" >&2; exit 1; }
#--------#
# BEGIN: FirstInstallPackage
case "$#:${1:-}" in
    0:) mode=install ;;
    1:--plan) mode=plan ;;
    1:--help) echo '用法：bash install-kiosk.sh [--plan]，请将同版本的正式 DEB 放在脚本旁。'; exit 0 ;;
    *) die '仅支持 --plan 或不带参数。' ;;
esac
script=$(realpath -e -- "$0")
if (( EUID != 0 )); then
    # Authenticate at the terminal. Never accept, store or pipe passwords.
    [[ -x /usr/bin/sudo ]] || die '请先由管理员配置 sudo。'
    exec /usr/bin/sudo -k -- /bin/bash "$script" "$@"
fi
umask 077
export DEBIAN_FRONTEND=noninteractive
unset APT_CONFIG DPKG_ROOT DPKG_ADMINDIR
[[ $version =~ ^[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$ && $digest =~ ^[a-f0-9]{64}$ ]] ||
    die '请使用正式发布页的首装脚本。'
[[ -f /etc/debian_version && $(dpkg --print-architecture) == amd64 ]] ||
    die '需要 Debian 13 amd64。'
if ! grep -qx 'ID=debian' /etc/os-release || ! grep -Eq '^VERSION_ID="?13"?$' /etc/os-release; then
    die '需要 Debian 13 amd64。'
fi
source_deb="${script%/*}/$name"
[[ -f $source_deb && ! -L $source_deb ]] || die "缺少同目录正式包 $name"
exec 9>/run/betterlinuxcnc-first-install.lock
flock -n 9 || die '已有首装任务正在运行。'
work=$(mktemp -d /var/cache/betterlinuxcnc-first-install.XXXXXXXX)
masked=0
unmask_display() {
    if (( masked )); then
        [[ $(readlink /run/systemd/system/lightdm.service) == /dev/null ]] ||
            die 'LightDM 临时屏蔽已被外部修改，请核对。'
        rm -- /run/systemd/system/lightdm.service
        masked=0
        systemctl daemon-reload
    fi
}
cleanup() {
    cd /
    unmask_display
    rm -rf -- "$work"
}
trap cleanup EXIT
cd "$work"
chmod 0711 "$work"
install -m 0644 -- "$source_deb" "$name"
printf '%s  %s\n' "$digest" "$name" | sha256sum --check --status ||
    die '安装包校验失败，请重新下载同一版本的脚本和正式包。'
[[ $(dpkg-deb -f "$name" Package) == betterlinuxcnc &&
   $(dpkg-deb -f "$name" Version) == "$version" &&
   $(dpkg-deb -f "$name" Architecture) == amd64 ]] || die '安装包身份不符。'
# END: FirstInstallPackage
#--------#

#--------#
# BEGIN: DesktopRemovalPlan
# Match whole Debian package names. An unknown login session must be reviewed,
# never turned into a package-removal pattern.
desktop_root() {
    case "$1" in
        task-desktop|task-gnome-desktop|task-kde-desktop|task-xfce-desktop|task-mate-desktop|\
        task-lxde-desktop|task-lxqt-desktop|task-cinnamon-desktop|task-gnome-flashback-desktop|\
        gnome|gnome-core|gnome-shell|gnome-session|gnome-session-bin|gnome-session-common|\
        gnome-session-flashback|gnome-flashback|gnome-shell-extensions|gnome-session-xsession|\
        gnome-classic|gnome-classic-xsession|gnome-kiosk-script-session|gnome-kiosk-search-appliance|\
        kde-full|kde-standard|kde-plasma-desktop|plasma-desktop|plasma-workspace|\
        plasma-workspace-wayland|plasma-session-x11|plasma-mobile|kwin-x11|kwin-wayland|\
        xfce4|xfce4-session|xfdesktop4|xfce4-panel|xfwm4|xfce4-goodies|arcanxy-kihon-preview|\
        mate-desktop-environment|mate-desktop-environment-core|mate-desktop-environment-extras|\
        mate-session-manager|mate-panel|marco|cinnamon-desktop-environment|cinnamon-core|\
        cinnamon-session|cinnamon|cinnamon-common|muffin|lxde|lxde-core|lxsession|lxpanel|lxqt|lxqt-core|\
        lxqt-session|lxqt-panel|budgie-desktop|budgie-core|enlightenment|enlightenment-data|\
        openbox-lxde-session|openbox-gnome-session|openbox-kde-session|lomiri-desktop-session|\
        openbox|fluxbox|icewm|icewm-common|i3|i3-wm|sway|awesome|labwc|weston|\
        afterstep|aewm++|blackbox|bspwm|cairo-dock-core|ctwm|cwm|dwm|evilwm|flwm|fvwm|fvwm3|\
        fvwm-crystal|herbstluftwm|jwm|lwm|miwm|mwm|notion|pekwm|qtile|sawfish|spectrwm|\
        stumpwm|twm|w9wm|windowlab|wmaker|wmaker-common|xmonad|wayfire|wlmaker|phosh|sugar-session|\
        gdm3|sddm|xdm|lxdm|slim|nodm|greetd) return 0 ;;
        *) return 1 ;;
    esac
}

# Preserve all existing orphan packages and protect the operating system,
# connectivity, display drivers and machine stack even if marked automatic.
protected='^(linux-.*|linuxcnc.*|betterlinuxcnc.*|grub.*|shim.*|initramfs-tools.*|firmware-.*|systemd.*|udev|init|dbus.*|sudo|openssh-.*|network-manager|wpasupplicant|iwd|ifupdown|connman|modemmanager|nftables|ufw|firewalld|dhcpcd.*|lightdm|xserver-xorg.*|x11-xserver-utils|xauth|libpam-.*|libgl1-mesa-dri|libglx-mesa0|libegl-mesa0|libgbm1|libdrm2|polkitd|apt|dpkg|bash|coreutils|util-linux|python3|fonts-noto-cjk)$'
apt=(apt-get --no-install-recommends -o APT::Get::AutomaticRemove=false
    -o DPkg::Options::=--force-confdef -o DPkg::Options::=--force-confold
    -o APT::Get::Purge=false -o "APT::NeverAutoRemove::=$protected")
required=("./$name" xserver-xorg lightdm x11-xserver-utils xauth dbus-user-session
    libpam-systemd libgl1-mesa-dri libglx-mesa0 libegl-mesa0 fonts-noto-cjk)
normalize() { sed -E 's/:(amd64|all)$//' | sort -u; }
removals() {
    awk '/^Purg / {exit 1} /^Remv / {print $2}' "$1" | normalize
}
installed() {
    # shellcheck disable=SC2016
    dpkg-query -W -f='${db:Status-Status}\t${Package}\t${Architecture}\t${Essential}\t${Protected}\t${Version}\n' |
        awk -F '\t' '$1=="installed" {print $2 (($3=="all" || $3=="amd64") ? "" : ":"$3), $4=="yes" || $5=="yes" ? "protected" : "-", $6}' |
        sort
}
idle() {
    local endpoint
    for endpoint in /tmp/linuxcnc.lock /run/user/*/betterlinuxcnc/control.sock; do
        [[ ! -e $endpoint && ! -L $endpoint ]] || die '请先正常停止 LinuxCNC 及控制服务。'
    done
}
idle
installed > packages
if grep -Eq '^betterlinuxcnc(-qt)?(:[^ ]+)? ' packages; then
    die '系统已安装 BetterLinuxCNC。请使用内置升级器，首装命令不会清理现有设备。'
fi
for identity in linuxcnc cnc-maint cnc_admin cnc-logs; do
    if getent passwd "$identity" >/dev/null || getent group "$identity" >/dev/null; then
        die "专用账户或用户组 $identity 已存在，请先核对原安装和数据。"
    fi
done
dpkg --audit > audit
[[ ! -s audit ]] || die '请先修复未完成的 dpkg 事务。'
: > desktops
while read -r pkg _; do
    if desktop_root "${pkg%%:*}"; then printf '%s\n' "$pkg" >> desktops; fi
done < packages
sort -u -o desktops desktops
for file in /usr/share/{xsessions,wayland-sessions}/*.desktop; do
    [[ -e $file || -L $file ]] || continue
    owner=$(dpkg-query -S -- "$file") || die "未识别的桌面会话 $file"
    if [[ $file == /usr/share/xsessions/lightdm-xsession.desktop && ${owner%%:*} == lightdm ]]; then
        continue
    fi
    desktop_root "${owner%%:*}" || die "请先核对未识别的桌面会话 $file"
done
if [[ $mode == install ]]; then
    [[ -t 0 && -t 1 ]] || die '请从交互式文本终端或 SSH 执行。'
    [[ -d /run/systemd/system ]] || die '需要已启动的 systemd。'
fi
"${apt[@]}" update --error-on=any
mapfile -t roots < desktops
: > orphans
if (( ${#roots[@]} )); then
    # Only the delta between these two hypothetical transactions is eligible.
    # The real transaction never uses autoremove.
    "${apt[@]}" -s --auto-remove install "${required[@]}" > baseline
    "${apt[@]}" -s --auto-remove install "${required[@]}" "${roots[@]/%/-}" > stripped
    removals baseline > existing
    removals stripped > candidates
    apt-mark showauto | normalize > automatic
    comm -13 existing candidates | comm -23 - desktops | comm -12 - automatic > orphans
fi
sort -u desktops orphans > approved
awk '$2=="protected" {print $1}' packages | sort -u > essential
apt-mark showhold | normalize > held
cat held >> essential
sort -u -o essential essential
comm -12 essential approved > blocked
if [[ -s blocked ]] || cut -d: -f1 approved | grep -E "$protected" >> blocked; then
    cat blocked >&2
    die '计划包含受保护或锁定的软件包。'
fi
mapfile -t remove < approved
request=("${required[@]}")
if (( ${#remove[@]} )); then
    request+=("${remove[@]/%/-}")
else
    apt+=(--no-remove)
fi
simulate() {
    "${apt[@]}" -s install "${request[@]}" > "$1"
    removals "$1" > actual
    diff -u approved actual || die 'APT 要求移除清单外的包，未执行安装。'
    awk '/^(Inst|Remv|Purg|Conf) /' "$1" | sort > "$1.actions"
}
simulate plan
awk '$1=="Inst" {
    sub(/:amd64$/, "", $2)
    version=($3~/^\[/ ? $4 : $3)
    if (substr(version,1,1)!="(") exit 1
    print $2, substr(version,2)
}' plan | sort -u > installs
while read -r pkg _; do
    if desktop_root "${pkg%%:*}"; then die "APT 仍将安装桌面组件 $pkg，请核对。"; fi
done < installs
printf '\nBetterLinuxCNC %s  ·  Xorg + LightDM + Electron Kiosk\n' "$version"
printf '\n将移除的桌面环境与登录管理器（%s）\n' "${#roots[@]}"
cat desktops
printf '\n仅因桌面移除而不再需要的自动依赖（%s）\n' "$(wc -l < orphans)"
cat orphans
printf '\n完整的安装、升级、移除和配置清单\n'
cat plan.actions
printf '\n将使用 LightDM 作为默认显示管理器。下次开机将以 linuxcnc 账户自动进入本机全屏操作界面。不会自动重启或执行机床动作。\n'
[[ $mode == install ]] || exit 0
# END: DesktopRemovalPlan
#--------#

#--------#
# BEGIN: InstallationConsent
# A display manager may stop during package removal. Never invalidate a live
# user's session (or this installer) under an interactive graphical terminal.
safe_console() {
    local sid type class unit dir link file
    idle
    loginctl list-sessions --no-legend --no-pager > sessions
    while read -r sid _; do
        [[ -n $sid ]] || continue
        type=$(loginctl show-session "$sid" -p Type --value)
        class=$(loginctl show-session "$sid" -p Class --value)
        if [[ $class != greeter && ( $type == x11 || $type == wayland || $type == mir ) ]]; then
            die '请先保存并注销所有图形会话，再从文本控制台或 SSH 执行。'
        fi
    done < sessions
    for dir in /etc/systemd/system /run/systemd/system; do
        for unit in lightdm.service display-manager.service; do
            file="$dir/$unit"
            [[ -e $file || -L $file ]] || continue
            if [[ ! -L $file || ! -s $file ]]; then
                die "$file 已被管理员屏蔽或自定义。"
            fi
            link=$(readlink -f "$file")
            case "$link" in
                /usr/lib/systemd/system/lightdm.service) ;;
                /usr/lib/systemd/system/*.service)
                    [[ $unit == display-manager.service ]] || die "请先核对 $file"
                    case "${link##*/}" in
                        gdm.service|gdm3.service|sddm.service|xdm.service|lxdm.service|slim.service|nodm.service|greetd.service) ;;
                        *) die "请先核对自定义登录管理器 $file" ;;
                    esac
                    ;;
                *) die "请先核对自定义登录管理器 $file" ;;
            esac
        done
    done
    [[ ! -L /run/systemd/system/lightdm.service ]] || die '请先核对 LightDM 的运行时覆盖。'
    for file in /etc/lightdm/lightdm.conf.d/99-betterlinuxcnc-kiosk.conf /etc/X11/default-display-manager; do
        [[ ! -L $file && ( ! -e $file || -f $file ) ]] || die "请先核对 $file"
    done
    # Administrator settings loaded after our drop-in take precedence. Stop
    # before removing any package if they already govern this seat's login.
    for file in /etc/lightdm/lightdm.conf.d/*.conf /etc/lightdm/lightdm.conf; do
        [[ -f $file ]] || continue
        if [[ $file != /etc/lightdm/lightdm.conf && ${file##*/} < 99-betterlinuxcnc-kiosk.conf ]]; then
            continue
        fi
        awk '
            /^[[:space:]]*\[/ {seat=($0~/^[[:space:]]*\[Seat:seat0\]/)}
            seat && /^[[:space:]]*(autologin-[a-z-]+|user-session|pam-autologin-service|xserver-command)[[:space:]]*=/ {exit 1}
        ' "$file" || die "请先核对已有的 seat0 登录配置 $file"
    done
}
revalidate() {
    safe_console
    installed > recheck
    cmp -s packages recheck || die '软件包状态已变化，请重新检查安装计划。'
    apt-mark showhold | normalize > recheck
    cmp -s held recheck || die '锁定的软件包已变化，请重新检查安装计划。'
    if [[ -s desktops ]]; then
        apt-mark showauto | normalize > recheck
        cmp -s automatic recheck || die '自动安装标记已变化，请重新检查安装计划。'
    fi
    simulate confirmed
    cmp -s plan.actions confirmed.actions || die 'APT 计划已变化，请重新检查。'
}
safe_console
printf '确认执行上述首装和桌面清理？请输入 INSTALL，其他输入取消。'
read -r answer
[[ $answer == INSTALL ]] || die '已取消。'
revalidate
# END: InstallationConsent
#--------#

#--------#
# BEGIN: ReviewedAptTransaction
# APT simulations do not take a lock. Check the real transaction a final time
# under APT's lock, before it invokes dpkg. Version 3 includes architectures.
cat > guard <<'GUARD'
#!/bin/bash
set -euo pipefail
export LC_ALL=C
umask 077
cd -- "${0%/*}"
: > unpack
awk '
NR==1 {if ($0!="VERSION 3") {print "Unsupported APT hook protocol" > "/dev/stderr"; exit 1}; next}
!actions {if (!NF) actions=1; next}
NF!=9 {print "Unexpected APT action layout" > "/dev/stderr"; exit 1}
$9=="**REMOVE**" {
    print $1 (($3=="amd64" || $3=="all") ? "" : ":"$3)
    next
}
$9!="**CONFIGURE**" && $9!~/\.deb$/ {exit 1}
$9~/\.deb$/ {
    print $1 (($7=="amd64" || $7=="all") ? "" : ":"$7), $6 >> "unpack"
    if ($1=="betterlinuxcnc") found=1
}
END {if (!found) exit 1}
' | sort -u > locked
diff -u approved locked || { echo 'APT removal plan changed' >&2; exit 1; }
sort -u -o unpack unpack
diff -u installs unpack || { echo 'APT installation plan changed' >&2; exit 1; }
for endpoint in /tmp/linuxcnc.lock /run/user/*/betterlinuxcnc/control.sock; do
    [[ ! -e $endpoint && ! -L $endpoint ]] || exit 1
done
GUARD
chmod 0700 guard
# Pre-fetch the complete transaction before changing the login environment.
"${apt[@]}" --download-only --yes install "${request[@]}"
revalidate
mkdir -p /var/backups
recovery=$(mktemp -d /var/backups/betterlinuxcnc-first-install.XXXXXXXX)
printf '软件包清单及原显示设置备份：%s\n' "$recovery"
cp packages plan.actions desktops orphans "$recovery/"
apt-mark showmanual > "$recovery/manual-packages"
systemctl get-default > "$recovery/default-target"
for path in /etc/lightdm /etc/X11/default-display-manager /etc/systemd/system/display-manager.service; do
    if [[ -e $path || -L $path ]]; then cp -a --parents "$path" "$recovery/"; fi
done
# Prevent post-install service starts from exposing an intermediate login
# screen. Remove only our runtime mask, also when installation is interrupted.
ln -s /dev/null /run/systemd/system/lightdm.service
masked=1
systemctl daemon-reload
umask 022
"${apt[@]}" -o "DPkg::Pre-Install-Pkgs::=$work/guard" \
    -o "DPkg::Tools::Options::$work/guard::Version=3" --yes install "${request[@]}"
[[ -f locked ]] || die 'APT 未核对实际卸载清单。'
# shellcheck disable=SC2016
[[ $(dpkg-query -W -f='${db:Status-Status} ${Version}' betterlinuxcnc) == "installed $version" ]] ||
    die '正式包版本不符。'
[[ -x /usr/lib/betterlinuxcnc/desktop/betterlinuxcnc-desktop &&
   -x /usr/bin/betterlinuxcnc-launch &&
   -f /usr/share/xsessions/betterlinuxcnc-kiosk.desktop ]] || die '缺少专用图形会话。'
id -u linuxcnc > /dev/null
# END: ReviewedAptTransaction
#--------#

#--------#
# BEGIN: LocalKioskLogin
# Restrict changes to the local display. Never activate the separate SSH,
# sudo, password, maintenance or machine-configuration policies.
install -d -m 0755 /etc/lightdm/lightdm.conf.d
sed 's/^\[Seat:\*\]$/[Seat:seat0]/' \
    /usr/lib/betterlinuxcnc/appliance/packaging/90-betterlinuxcnc.conf > seat
printf '\nautologin-in-background=false\npam-autologin-service=lightdm-autologin\n' >> seat
install -m 0644 seat /etc/lightdm/lightdm.conf.d/99-betterlinuxcnc-kiosk.conf
printf '/usr/sbin/lightdm\n' > manager
install -m 0644 manager /etc/X11/default-display-manager
lightdm --show-config > effective 2>&1
for setting in autologin-user=linuxcnc autologin-user-timeout=0 \
    autologin-in-background=false pam-autologin-service=lightdm-autologin \
    autologin-session=betterlinuxcnc-kiosk user-session=betterlinuxcnc-kiosk; do
    awk -v key="$setting" '
        /\[Seat:seat0\]/ {seat=1; next}
        /\[.*\]/ {seat=0}
        seat && $NF==key {found=1}
        END {exit !found}
    ' effective || die "LightDM 配置冲突：$setting。请检查 $recovery 中的备份。"
done
unmask_display
systemctl enable --force lightdm.service
systemctl set-default graphical.target
[[ $(systemctl get-default) == graphical.target ]] || die '未能设置图形启动。'
printf '安装完成。下次正常开机将自动登录 LinuxCNC 专用会话。未配置机床时先进入离线设置。\n'
# END: LocalKioskLogin
#--------#
