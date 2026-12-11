# Actuator

A robot joint motor I designed and built myself: a brushless motor with a cycloidal gearbox, for the arms of my humanoid robot. It took three versions to go from a 3D-printed test piece to an all-metal actuator.

**My role**

* Designed every version in CAD: motor housing, cycloidal gearbox and casing.
* Wound V2's stator by hand and designed two of my own motor-driver PCBs.
* Built and tested each version, and filmed it for YouTube.

<ul class="glance"><li><b>3</b><span>versions</span></li><li><b>8:1 → 10:1 → 25:1</b><span>cycloidal ratio</span></li><li><b>7 Nm</b><span>V2 on the scale (target 20)</span></li><li><b>50 / 90 Nm</b><span>V3 target, continuous / peak</span></li></ul>

## V1 → V2 → V3

### V1: a gearbox bolted onto a motor (Dec 2025 – Jan 2026)

I kept it simple: an off-the-shelf Eagle Power pancake brushless motor with an **8:1 cycloidal reducer** mounted on top. Everything was 3D printed. Two cycloidal discs ran 180° apart against press-fit steel dowel pins, and I designed my own 4-layer driver PCB around an ESP32.

* **What was wrong:** I forgot to order half the bearings, so I printed plastic rings instead. The gate driver I picked didn't work with the ESP32's 3.3 V logic, so I could only test the board's parts one at a time. The casing was also very big.
* **What changed next:** put the gearbox *inside* the motor (the MIT Mini Cheetah layout) and build the motor myself.

<div class="montage"><figure><img src="images/actuator/v1-printed.jpg" alt="V1 assembled" loading="lazy" /><figcaption>V1 assembled</figcaption></figure><figure><img src="images/actuator/v1-pin-ring.jpg" alt="Steel dowel pin ring" loading="lazy" /><figcaption>Steel dowel pin ring</figcaption></figure></div>

### V2: gearbox inside a hand-wound motor (Feb – Jun 2026)

Built for a robot shoulder. The goals were **20 Nm peak**, 40 to 60 rpm at the output, over an hour of continuous running and about $150 per actuator. The gearbox is a **10:1 cycloidal** (11 pins, 10 lobes) that sits inside the motor. The whole thing is about 50 mm tall and 120 mm wide, and the Onshape model is parametric, so the ratio can be changed.

* I hand-wound a 110 stator: **254 turns**. PCBWay CNC-machined the rotor bell in stainless steel, and I epoxied the magnets in with an aligner.
* My second custom driver board (STM32) sparked and shorted during testing, so I switched to a Makerbase XDrive.
* **Result:** with a 150 mm arm pressing on a scale it made **about 7 Nm**, short of 20. The power supply was capped at about 4 A. The printed gearbox had noticeable backlash, the plastic would wear, and it cost **about $400**, not $150.
* **What changed next:** all metal, a bought pre-wound motor and a bigger gear ratio.

<div class="montage"><figure><img src="images/actuator/v2-stator.jpg" alt="Hand-wound stator" loading="lazy" /><figcaption>Hand-wound stator</figcaption></figure><figure><img src="images/actuator/v2-bell-magnets.jpg" alt="Magnets in the steel bell" loading="lazy" /><figcaption>Magnets in the steel bell</figcaption></figure><figure><img src="images/actuator/v2-parts.jpg" alt="V2 parts" loading="lazy" /><figcaption>V2 parts</figcaption></figure><figure><img src="images/actuator/v2-driver-board.jpg" alt="My STM32 driver board" loading="lazy" /><figcaption>My STM32 driver</figcaption></figure><figure><img src="images/actuator/v2-assembled.jpg" alt="V2 on its torque stand" loading="lazy" /><figcaption>V2 on its stand</figcaption></figure></div>

<div class="fig-grid "><figure><video controls preload="none" poster="images/actuator/clips/v2-printing.jpg"><source src="images/actuator/clips/v2-printing.mp4" type="video/mp4" /></video><figcaption>Printing the V2 gearbox and casing</figcaption></figure><figure><video controls preload="none" poster="images/actuator/clips/v2-parts-desk.jpg"><source src="images/actuator/clips/v2-parts-desk.mp4" type="video/mp4" /></video><figcaption>The printed parts</figcaption></figure><figure><video controls preload="none" poster="images/actuator/clips/v2-assembly.jpg"><source src="images/actuator/clips/v2-assembly.mp4" type="video/mp4" /></video><figcaption>Putting the V2 gearbox together</figcaption></figure><figure><video controls preload="none" poster="images/actuator/clips/v2-finished.jpg"><source src="images/actuator/clips/v2-finished.mp4" type="video/mp4" /></video><figcaption>V2 finished, on its test stand</figcaption></figure></div>

## V3: all metal

V3 keeps the gearbox inside the motor but makes the actuator from aluminium and steel, with no plastic parts. The targets are **50 Nm continuous and 90 Nm peak**, enough for a half-metre arm holding a load out flat, with a safety margin.

* **Motor:** a CubeMars RO80 KV105 frameless motor. It comes with the stator already wound and the magnets already in the rotor, so there is no hand winding (rated 1.3 Nm, 4 Nm peak).
* **Gearbox:** cycloidal, inside the motor's roughly 50 mm centre bore. It has two 6 mm steel discs running on hardened steel output pins. A planetary gearbox would need tiny teeth at this size, and tiny teeth break.
* **Outer ring, third try:** first an aluminium housing with a steel race, but that needed expensive wire EDM. Then loose dowel pins, but friction rotated them out of their holes and locked the gearbox. The final ring is one piece of machined steel.
* **Made on a 3-axis CNC:** every part is cut from one side with standard end mills. Barker Robotics at my school machined them.
* **Control:** an MKS XDrive Mini (ODrive-based) bolted flat to the back, so the metal case works as its heatsink. Position comes from the motor's Hall sensors plus a magnet on the back of the rotor. It talks over CAN.

<div class="montage"><figure><img src="images/actuator/v3-exploded.jpg" alt="V3 exploded CAD" loading="lazy" /><figcaption>Exploded view</figcaption></figure><figure><img src="images/actuator/v3-section.jpg" alt="Section through the gearbox" loading="lazy" /><figcaption>Section view</figcaption></figure><figure><img src="images/actuator/v3-cycloid-pins.jpg" alt="Cycloidal disc and pins, top section" loading="lazy" /><figcaption>Disc and pins</figcaption></figure><figure><img src="images/actuator/v3-outer-ring.jpg" alt="One-piece steel outer ring" loading="lazy" /><figcaption>Steel outer ring</figcaption></figure><figure><img src="images/actuator/v3-front.jpg" alt="Output face" loading="lazy" /><figcaption>Output face</figcaption></figure></div>

<div class="fig-grid "><figure><video controls preload="none" poster="images/actuator/clips/v3-cad.jpg"><source src="images/actuator/clips/v3-cad.mp4" type="video/mp4" /></video><figcaption>Going through the whole design in Onshape (sped up)</figcaption></figure><figure><video controls preload="none" poster="images/actuator/clips/v3-cnc.jpg"><source src="images/actuator/clips/v3-cnc.mp4" type="video/mp4" /></video><figcaption>Cutting the parts on the school CNC</figcaption></figure></div>

**First assembly failed.** The discs wouldn't go into the outer ring: I had over-filleted the lobes, and they overlapped the ring by 0.01 mm. Filing them by hand made a mess. That is how I learned how tolerances work (H7/k6). A lobed profile also can't be checked with calipers. I re-machined the disc and ring with smaller fillets, and the second set fits and spins smoothly.

**Building V3**, in order:

<div class="fig-grid "><figure><video controls preload="none" poster="images/actuator/clips/v3-press-ring.jpg"><source src="images/actuator/clips/v3-press-ring.mp4" type="video/mp4" /></video><figcaption>Pressing the steel ring into the stator housing</figcaption></figure><figure><video controls preload="none" poster="images/actuator/clips/v3-discs-in-stator.jpg"><source src="images/actuator/clips/v3-discs-in-stator.mp4" type="video/mp4" /></video><figcaption>The disc stack going into the stator</figcaption></figure><figure><video controls preload="none" poster="images/actuator/clips/v3-lid-on.jpg"><source src="images/actuator/clips/v3-lid-on.mp4" type="video/mp4" /></video><figcaption>Rotor in and the lid on</figcaption></figure><figure><video controls preload="none" poster="images/actuator/clips/v3-output-spin.jpg"><source src="images/actuator/clips/v3-output-spin.mp4" type="video/mp4" /></video><figcaption>The finished actuator: spinning the output by hand</figcaption></figure></div>

## Where it stands

* **V3 is built, painted and running.** I first powered it from a battery, not the 24 V / 20 A supply, and nothing overheated.
* **Testing started in December 2026:** a lever-and-scale test at 24 V, and a logged stall-torque ramp on the robot arm, stepping the current from 3 to 20 A against a fixed stop with automatic over-temperature and slip cut-offs. A back-EMF test measured the motor constant at 0.084 to 0.086 Nm/A (spec: 0.087). The final torque numbers aren't written up yet.
* The test code uses a **25:1** ratio. Early design notes aimed for about 40:1.
* Next: the V3 build video, and fitting V3s into the humanoid's arms (three actuators per arm).

<div class="fig-grid "><figure><video controls preload="none" poster="images/actuator/clips/v3-lever-swing.jpg"><source src="images/actuator/clips/v3-lever-swing.mp4" type="video/mp4" /></video><figcaption>V3 swinging a lever on the test stand</figcaption></figure><figure><video controls preload="none" poster="images/actuator/clips/v3-torque-test.jpg"><source src="images/actuator/clips/v3-torque-test.mp4" type="video/mp4" /></video><figcaption>V3 torque test: the arm presses down on a scale</figcaption></figure></div>

**Videos:** [V1: I spent 30 days making a robot actuator](https://www.youtube.com/watch?v=NgmLIL-ss8k) · [V2: I made a robot actuator](https://www.youtube.com/watch?v=oNFNxutb0vo) · [Short: building a custom actuator](https://www.youtube.com/shorts/Irzek_iYFuk)
