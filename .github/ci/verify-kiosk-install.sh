#!/bin/bash
# Exercise the release companion only inside a disposable hosted CI container.
set -euo pipefail
[[ ${GITHUB_ACTIONS:-} == true && -f /.dockerenv && $EUID == 0 ]] || exit 2
case "$1" in minimal|desktop) scenario=$1 ;; *) exit 2 ;; esac
export DEBIAN_FRONTEND=noninteractive LC_ALL=C
installer=/workspace/release-artifacts/install-kiosk.sh
deb=(/workspace/release-artifacts/betterlinuxcnc_*_amd64.deb)
[[ ${#deb[@]} == 1 && -s $installer && -s ${deb[0]} ]]
cd /tmp
touch result
trap 'echo "Kiosk $scenario failure on line $LINENO"; tail -n 65 result' ERR

# No system services or graphical sessions run in this container. The real
# systemctl manages unit files offline. Only live bus operations are stubbed.
printf '#!/bin/sh\nexit 101\n' > /usr/sbin/policy-rc.d
chmod 0755 /usr/sbin/policy-rc.d
apt-get update --error-on=any > result 2>&1
apt=(apt-get -y --no-install-recommends)
"${apt[@]}" install systemd libpam-systemd util-linux sudo openssh-server > result 2>&1
mv /usr/bin/systemctl /usr/bin/systemctl.offline
cat > /usr/bin/systemctl <<'MANAGER'
#!/bin/bash
case "$*" in
  'get-default'|'set-default graphical.target'|'enable --force lightdm.service')
    exec /usr/bin/systemctl.offline --root=/ "$@" ;;
  'is-active '*|'is-enabled '*|'is-system-running'*) exit 1 ;;
  *) echo "$*" >> /tmp/manager-requests ;;
esac
MANAGER
cat > /usr/bin/loginctl <<'SESSIONS'
#!/bin/bash
[[ -f /tmp/active-desktop ]] || exit 0
case "$*" in
  list-sessions*) echo '2 1000 operator seat0 tty7' ;;
  *' Type '*) echo x11 ;;
  *' Class '*) echo user ;;
  *) exit 2 ;;
esac
SESSIONS
chmod 0755 /usr/bin/systemctl /usr/bin/loginctl
mkdir -p /run/systemd/system
sha256sum /etc/sudoers /etc/ssh/sshd_config > original-policy
refuse() {
  local reason=$1
  shift
  if "$@" > result 2>&1; then
    echo "Unexpected installation acceptance for $reason" >&2
    return 1
  fi
  grep -Fq "$reason" result
}
interactive() {
  script -qec "bash $installer" /dev/null <<< "$1"
}
present() {
  # shellcheck disable=SC2016
  [[ $(dpkg-query -W -f='${db:Status-Status}' "$1" 2>/dev/null) == installed ]]
}
cp "$installer" ./install-kiosk.sh
printf 'invalid' > "${deb[0]##*/}"
refuse '安装包校验失败' bash ./install-kiosk.sh --plan
touch /tmp/linuxcnc.lock
refuse '请先正常停止 LinuxCNC' bash "$installer" --plan
rm /tmp/linuxcnc.lock
mkdir -p /usr/share/xsessions
touch /usr/share/xsessions/custom.desktop
refuse '未识别的桌面会话' bash "$installer" --plan
rm /usr/share/xsessions/custom.desktop
if [[ $scenario == desktop ]]; then
  # sl is exclusively automatic, hello was already an orphan, ed is manual.
  mkdir -p preview/DEBIAN
  cat > preview/DEBIAN/control <<'CONTROL'
Package: arcanxy-kihon-preview
Version: 1
Architecture: all
Maintainer: CI fixture <test@example.invalid>
Depends: xfce4-session, sl, ed
Description: Test desktop dependency ownership
CONTROL
  dpkg-deb --build preview preview.deb
  "${apt[@]}" install lightdm openbox hello ed ./preview.deb > result 2>&1
  apt-mark auto hello
  apt-mark showauto | grep -x sl
  apt-mark showmanual | grep -x ed
  touch /tmp/active-desktop
  refuse '请先保存并注销' interactive INSTALL
  rm /tmp/active-desktop
  mkdir -p /etc/lightdm/lightdm.conf.d
  printf '[Seat:seat0]\nautologin-user=operator\n' > /etc/lightdm/lightdm.conf.d/99-local.conf
  refuse '已有的 seat0 登录配置' interactive INSTALL
  rm /etc/lightdm/lightdm.conf.d/99-local.conf
  apt-mark hold xfce4-session
  refuse '受保护或锁定' bash "$installer" --plan
  apt-mark unhold xfce4-session
  refuse '已取消' interactive NO
  present xfce4-session
  present sl
fi
bash "$installer" --plan > result 2>&1
grep -q '^Inst betterlinuxcnc ' result
if present betterlinuxcnc; then echo 'Planning installed a package'; exit 1; fi
if [[ $scenario == minimal ]]; then
  if grep '^Remv ' result; then echo 'Unexpected removal on a minimal system'; exit 1; fi
  grep -q '^Inst xserver-xorg ' result
  grep -q '^Inst lightdm ' result
else
  for package in xfce4-session openbox arcanxy-kihon-preview sl; do
    grep -q "^Remv $package " result
  done
  if grep -E '^Remv (hello|ed|lightdm|sudo|openssh-server) ' result; then exit 1; fi
fi

# Reject an unreviewed removal even if the outer APT simulation was valid.
awk '/^cat > guard / {copy=1; next} /^GUARD$/ {exit} copy' "$installer" > guard
chmod 0700 guard
: > approved
echo 'betterlinuxcnc 1' > installs
printf 'VERSION 3\n\nbetterlinuxcnc - - none < 1 amd64 none /tmp/cnc.deb\n' > hook-input
./guard < hook-input
sed 's/< 1 amd64/< 2 amd64/' hook-input > changed-input
refuse 'APT installation plan changed' ./guard < changed-input
printf 'ed 1 amd64 none > - - none **REMOVE**\n' >> hook-input
refuse 'APT removal plan changed' ./guard < hook-input

interactive INSTALL > result 2>&1
grep -q '安装完成' result
for package in betterlinuxcnc xserver-xorg lightdm libgl1-mesa-dri libegl-mesa0 libglx-mesa0; do
  present "$package"
done
if [[ $scenario == desktop ]]; then
  for package in xfce4-session openbox arcanxy-kihon-preview sl; do
    if present "$package"; then echo "Unexpected remaining package $package"; exit 1; fi
  done
  present hello
  present ed
fi
[[ -x /usr/bin/Xorg && -f /usr/share/xsessions/betterlinuxcnc-kiosk.desktop ]]
[[ $(cat /etc/X11/default-display-manager) == /usr/sbin/lightdm ]]
[[ $(readlink -f /etc/systemd/system/display-manager.service) == /usr/lib/systemd/system/lightdm.service ]]
[[ ! -L /run/systemd/system/lightdm.service && $(systemctl get-default) == graphical.target ]]
lightdm --show-config > result 2>&1
grep -Fq '[Seat:seat0]' result
grep -Fq 'autologin-user=linuxcnc' result
grep -Fq 'autologin-session=betterlinuxcnc-kiosk' result
grep -Fq 'autologin-user-timeout=0' result
[[ $(id -u linuxcnc) -ge 1000 ]]
# Check the actual Debian PAM policy without opening a session or starting X.
pamtester lightdm-autologin linuxcnc authenticate acct_mgmt </dev/null
if pamtester lightdm-autologin root authenticate </dev/null > result 2>&1; then
  echo 'Unexpected root autologin' >&2
  exit 1
fi
sha256sum --check original-policy
refuse '系统已安装' bash "$installer" --plan
echo "Verified $scenario first installation, local kiosk login, and protected upgrades"
