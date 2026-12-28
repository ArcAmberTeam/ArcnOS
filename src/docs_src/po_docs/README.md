# Native translation catalogs

[中文版](README.zh.md)

[Source guide](../README.md) · [Source](../../po/)

`po/` stores gettext translation inputs for native LinuxCNC programs. It does not own the product desktop's UI implementation.

| Entry | Purpose |
| --- | --- |
| [linuxcnc.pot](../../po/linuxcnc.pot) | Base message template |
| Language `.po` files | Translations of native messages |
| [gmoccapy](../../po/gmoccapy/) | Separate `gmoccapy.pot` and language catalogs for Gmoccapy |
| [Submakefile](../../po/Submakefile) | Extraction, merging, compilation, and installation rules |
| [fixpaths.py](../../po/fixpaths.py) | Source-path handling for message extraction |
| [git-merge-po](../../po/git-merge-po) | Translation-file merge helper |

The conceptual pipeline is source messages -> `.pot` template -> language `.po` -> compiled `.mo` catalogs. Build rules install catalogs under locale-specific `LC_MESSAGES` directories and also include Tcl catalog handling.

Gmoccapy messages are extracted from its Python and Glade sources under [emc/usr_intf/gmoccapy](../../emc/usr_intf/gmoccapy/). General native messages come from several source modules, so catalog ownership does not imply those modules live inside `po/`.

Translation source data and generated catalogs are different artifacts. Extraction/merge rules can modify many files; this documentation does not run them. New bilingual source guides live in `src/docs_src/`, not in gettext catalogs.
