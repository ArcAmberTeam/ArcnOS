# G-code interpretation and related tools

[中文版](interpreter.zh.md)

[EMC overview](README.md)

## rs274ngc

[rs274ngc](../../emc/rs274ngc/) translates G/M-code semantics into canonical actions. It maintains modal state, parameters, coordinate systems, compensation, and control flow.

| Sources | Responsibility |
| --- | --- |
| [interp_base.hh](../../emc/rs274ngc/interp_base.hh), [rs274ngc_interp.hh](../../emc/rs274ngc/rs274ngc_interp.hh) | Interpreter interface and implementation declarations |
| [interp_read.cc](../../emc/rs274ngc/interp_read.cc), [interp_check.cc](../../emc/rs274ngc/interp_check.cc) | Reading words/expressions and validating blocks |
| [interp_execute.cc](../../emc/rs274ngc/interp_execute.cc), [interp_convert.cc](../../emc/rs274ngc/interp_convert.cc) | Dispatch and conversion of interpreted operations |
| [interp_arc.cc](../../emc/rs274ngc/interp_arc.cc), [interp_cycles.cc](../../emc/rs274ngc/interp_cycles.cc), [interp_g7x.cc](../../emc/rs274ngc/interp_g7x.cc) | Arc, canned-cycle, and turning-cycle semantics |
| [interp_o_word.cc](../../emc/rs274ngc/interp_o_word.cc), [interp_namedparams.cc](../../emc/rs274ngc/interp_namedparams.cc) | Program control flow and named parameters |
| [interp_remap.cc](../../emc/rs274ngc/interp_remap.cc), [interp_python.cc](../../emc/rs274ngc/interp_python.cc) | Remapping and Python cooperation |
| [gcodemodule.cc](../../emc/rs274ngc/gcodemodule.cc) | Python `gcode` integration used for interpretation callbacks |
| [interpmodule.cc](../../emc/rs274ngc/interpmodule.cc), [canonmodule.cc](../../emc/rs274ngc/canonmodule.cc) | Python-facing interpreter and canonical integration |

The output contract is [canon.hh](../../emc/nml_intf/canon.hh). During execution, Task supplies canonical behavior. A preview consumer can collect geometry through another receiver. Interpretation therefore does not itself imply motor output. Time-based trajectory generation remains in [tp](motion.md).

## Related directories

| Directory | What it contains |
| --- | --- |
| [pythonplugin](../../emc/pythonplugin/) | `python_plugin.hh/.cc`: embedded Python initialization and plugin support shared by Task and interpretation; `testpp.cc` is a diagnostic client |
| [canterp](../../emc/canterp/) | `canterp.cc`: an `InterpBase` implementation reading printed canonical commands; its build fragment produces `canterp.so` |
| [sai](../../emc/sai/) | `driver.cc`, `saicanon.cc`, and `dummyemcstat.cc`: the standalone `rs274` interpreter with its own canonical receiver and status support |

Use `rs274ngc/` for language semantics, `task/emccanon.cc` for execution-side interpretation output, and `sai/` for the standalone front end. These entries share libraries; separate directories do not mean independent dependency-free programs.
