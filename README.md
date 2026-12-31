# W6 · Flipper Zero 双频 Wi-Fi 6 扩展板

**A4 双层 PCB　/　ESP32-C5-Zero-M　/　R2 卡扣保护盖**

W6 把一块可拔插的微雪 Wi-Fi 6 核心板接到 Flipper Zero 顶部。核心板负责无线通信，主机通过串口和它交换数据。拔下扩展板后，扣上保护盖就能把两组排针一起收好。

[下载 A4 + R2](https://github.com/NullAura/flipper-zero-w6/releases/tag/a4-r2) · [电路工程](hardware/source/W6-A4.epro2) · [打印文件](mechanical/stl) · [物料清单](hardware/BOM.csv) · [装配指南](docs/assembly.md) · [检查记录](verification/README.md)

![W6 安装在 Flipper Zero 顶部，右侧插着主机 USB-C 线](docs/images/mounted.png)

*装机渲染图。右侧线缆接在 Flipper Zero 上。屏幕内容是界面设想，仓库目前提供硬件设计，尚未包含固件和主机应用。*

<details>
<summary>English overview</summary>

W6 is a compact, hand-solderable carrier for the Waveshare ESP32-C5-Zero-M. It connects the module’s 2.4 / 5 GHz Wi-Fi 6 hardware to a Flipper Zero through a 3.3 V UART. The removable module sits above a 1.2 mm PCB. A three-piece printable enclosure includes a snap-on guard for the exposed pins during transport.

This is a hardware prototype. All product images are renders. Firmware, a Flipper app and physical test results are still pending. **Detach the expansion board from the Flipper before plugging USB-C into the ESP32-C5 board.** The jumper only disconnects the 5 V path.

[Download files](https://github.com/NullAura/flipper-zero-w6/releases/tag/a4-r2) · [Schematic](docs/images/schematic.png) · [Gerber](hardware/manufacturing/W6_A4_LC_Gerber.zip) · [STL](mechanical/W6-A4-R2-STL.zip) · [3D assembly](models/W6-A4-R2.glb)

</details>

## Wi-Fi 在哪里？

正面凸起的白色小舱里装着 **ESP32-C5-Zero-M**。它插在两条排母上，左侧是核心板的 USB-C，右侧是天线。底板将供电和串口引到主机，天线下方预留了净空。

<table>
<tr>
<td width="48%"><img src="docs/images/exploded.png" alt="从上到下依次为凹刻前壳、插在排母上的微雪核心板、A4 底板和后壳"></td>
<td valign="middle">
<h3>双频无线</h3>
<p>核心板支持 2.4 GHz 和 5 GHz Wi-Fi 6。具体联网功能由固件决定。</p>
<h3>可拆换、易焊接</h3>
<p>底板采用直插件。换核心板时，底板和排针都能保留。</p>
<h3>沿用主机操作</h3>
<p>底板不另加屏幕、按键或指示灯。为主机应用预留一组 3.3 V UART。</p>
<h3>分开供电与调试</h3>
<p>JP1 控制主机的 5 V 供电通路。用核心板 USB-C 调试前，先把扩展板从主机上拔下。</p>
</td>
</tr>
</table>

## 外壳与配色

像素图案、无线电波和字样都凹刻在前壳上，深约 **0.4 mm**。可以保留打印原色，也可以手工给凹槽填色。STL 保存几何形状，黑色与橙色是配色示例。

| 原色打印效果 | 黑橙填色效果 |
| :---: | :---: |
| ![原色前壳的凹刻细节](docs/images/unpainted.png) | ![填色后的 W6 正面及两组排针](docs/images/front.png) |

### 装机时取下，收纳时扣上

R2 保护盖用两侧卡臂抱住外壳，底部两排凹槽罩住 8 针和 10 针排针。装卸时轻轻张开两侧卡臂，沿针脚方向移动，避免横向掰动排针。

| 收纳状态 | 取下保护盖 |
| :---: | :---: |
| ![R2 保护盖扣合，包覆两组针脚](docs/images/guard-on.png) | ![拆下保护盖，可见 8 加 10 针接口](docs/images/guard-off.png) |

[查看前壳](mechanical/stl/01-A4-front.stl) · [查看后壳](mechanical/stl/02-A4-rear.stl) · [查看卡扣盖](mechanical/stl/03-A4-R2-snap-cap.stl) · [下载整机 GLB](models/W6-A4-R2.glb)

## A4 电路板

**67.34 × 35.16 mm** · **1.2 mm** 板厚 · 双层 FR-4 · 黑色阻焊 · 白色丝印

| 正面 · 核心板、跳线帽、二极管和电阻 | 背面 · 两组弯排针 |
| :---: | :---: |
| ![A4 PCB 正面，USB-C 朝左，天线朝右](docs/images/pcb-top.png) | ![A4 PCB 背面，标有主机针号和 USB 使用提醒](docs/images/pcb-bottom.png) |

| Flipper Zero | A4 底板 | 微雪核心板 |
| --- | --- | --- |
| 1 · 5 V | JP1 → D1 | 5 V |
| 8、11、18 · GND | 共地 | GND |
| 13 · TX | R1 · 1 kΩ → | RX · GPIO12 |
| 14 · RX | ← R2 · 1 kΩ | TX · GPIO11 |

**接线提醒**　核心板和主机各有一个 USB-C。接核心板的 USB-C 前，务必先把整块扩展板从 Flipper Zero 拔下。取下 JP1 后，串口和地线仍然相连。

<details>
<summary>展开查看原理图</summary>

[![A4 原理图，含供电与两路 UART](docs/images/schematic.png)](docs/images/schematic.png)

[查看 44 个焊盘的网络、孔径与坐标](hardware/Pins.csv)

</details>

## 制作文件

| 想做什么 | 对应文件 | 使用提示 |
| --- | --- | --- |
| 修改电路 | [嘉立创 EDA 专业版工程](hardware/source/W6-A4.epro2) · [展开的源文件](hardware/source/W6-A4) | 导入前先保存自己的副本 |
| 打板 | [Gerber ZIP](hardware/manufacturing/W6_A4_LC_Gerber.zip) | 板厚选 **1.2 mm**，外壳按这个厚度设计 |
| 准备零件 | [单板 BOM](hardware/BOM.csv) · [立创商城配单](hardware/LCSC.csv) | 配单仅含底板小料，另备核心板、螺丝和外壳 |
| 打印外壳 | [三件套 ZIP](mechanical/W6-A4-R2-STL.zip) · [建模源码](mechanical/source) | 毫米单位，100% 比例，三个零件分别打印 |
| 查看装配 | [裸板与核心板 GLB](models/W6-A4-PCB.glb) · [含保护盖 GLB](models/W6-A4-R2.glb) | 用于观察相对位置，紧固件省略，接口为简化模型 |

## 验证进度

- **电路**　原工程的原理图检查、PCB 规则检查和未布线计数均为 0。公开副本通过格式校验。
- **结构**　三件 STL 均为闭合网格，可由源码重新生成。扣合模型中，保护盖与针尖之间留有约 1.54 mm。
- **待实测**　焊接与上电、串口通信、两个频段的无线表现、插头余量、螺丝配合和卡扣寿命。

[装配顺序与紧固件](docs/assembly.md) · [逐项检查结果与验证边界](verification/README.md)

---

W6 是独立的硬件原型。主机外形参考 [Flipper Devices 官方 3D 模型](https://github.com/flipperdevices/flipperzero-3d-models)，接口参考 [Flipper Zero GPIO](https://docs.flipper.net/zero/gpio-and-modules) 和 [微雪 ESP32-C5-Zero 文档](https://docs.waveshare.com/ESP32-C5-Zero)。仓库中的三维下载文件仅含扩展板及配套结构。
