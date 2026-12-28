# Driver-owned firmware resources

[中文版](firmware.zh.md)

[HAL drivers](drivers.md)

These directories contain HDL, constraints, project metadata, or binary resources associated with retained native drivers. They are a source-navigation topic, not a flashing procedure.

| Directory | Content and role |
| --- | --- |
| [mesa-hostmot2/firmware](../../hal/drivers/mesa-hostmot2/firmware/) | Container for historical HostMot2-associated firmware resources |
| [firmware/7i43](../../hal/drivers/mesa-hostmot2/firmware/7i43/) | 7i43 resource grouping |
| [7i43/CPLD](../../hal/drivers/mesa-hostmot2/firmware/7i43/CPLD/) | `I43CPLD2.JED` and `I43CPLD4.JED` programming-data resources |
| [CPLD/SOURCE](../../hal/drivers/mesa-hostmot2/firmware/7i43/CPLD/SOURCE/) | `I43CPLD.VHD` logic, `I43CPLD.UCF` constraints, and `7I43.ISE` project metadata |
| [pluto_servo_firmware](../../hal/drivers/pluto_servo_firmware/) | `servo.v`, `quad.v`, `wdt.v`, Quartus project/assignment files, pin/register descriptions, and `.rbf` resource |
| [pluto_step_firmware](../../hal/drivers/pluto_step_firmware/) | `main.v`, `stepgen.v`, `test_stepgen.v`, Quartus project files, register description, and `.rbf` resource |

HDL describes logic, constraints describe implementation restrictions, and project files select tool inputs/settings. A binary filename alone does not establish its suitability for another board or release.

Software HAL pin names, FPGA physical pins, and board connector positions are distinct mappings. The HostMot2 adapter uses the firmware's exposed interface; physical compatibility needs separate board/firmware evidence. These historical resources are not interchangeable with the product's separately managed Mesa Release payloads.
