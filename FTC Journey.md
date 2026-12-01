Two Barker FTC teams. This season I am captain and lead designer of **11143 Barker Yellowbacks**: a small, light swerve robot that collects pollen at the front and launches it from a rear shooter that aims itself. Last season's **Bluebacks** results are at the end.

# Barker Yellowbacks (11143): 2026-27 season

**My role**

* Team captain.
* Lead designer: robot layout and CAD, with three others on CAD.
* I designed the **intake and the transition**, which carries pollen from the intake up to the shooter.
* Electrical and assembly. After our first event I helped redo all the wiring.
* Outreach: I teach Darkinjung students and mentor their VEX team.

**Results so far**

* **Wollongong qualifier:** 2-3-1, 7th of 10. **Think Award.**
* **Macquarie Park qualifier:** 4-2-0, 5th of 16. **Inspire Award, 1st place**, and **Winning Alliance**, 3-0 in the playoffs.
* **Next:** Nationals on 5-6 December. Goal: qualify for Worlds.

<ul class="glance"><li><b>1st</b><span>Inspire Award, Macquarie</span></li><li><b>3-0</b><span>playoffs, Winning Alliance</span></li><li><b>6.5 kg</b><span>robot weight</span></li><li><b>250 cm/s</b><span>measured top speed</span></li></ul>

<p><a class="button" href="images/ftc/yellowbacks/11143-Engineering-Portfolio.pdf" download>Download our engineering portfolio (PDF, 16 pages)</a></p>

<div class="fig-grid "><figure><img src="images/ftc/yellowbacks/team.jpg" alt="The 11143 team with the robot and both awards" loading="lazy" /><figcaption>The team at Macquarie Park</figcaption></figure><figure><img src="images/ftc/yellowbacks/robot-awards.jpg" alt="The robot with the Inspire Award and Winning Alliance plaques" loading="lazy" /><figcaption>Inspire Award 1st place and Winning Alliance</figcaption></figure></div>

# The robot

Pollen goes in at the front, up the transition, and out of the rear shooter. Every choice came from what the game rewards: the 20-point HIVE TIP, scored by launching into the goal.

* **Very small frame:** easier to get away from defence.
* **Swerve drive:** we can drive one way while the shooter faces the goal, and lock the wheels in an X.
* **Rear-facing shooter:** launch straight after collecting along the wall, without turning round.
* **Light:** 6.5 kg, so it moves quickly.

<figure class="fig"><img src="images/ftc/yellowbacks/robot-overview.jpg" alt="Labelled CAD of the robot: intake, transition, shooter, swerve pod, flower mechanism" loading="lazy" /><figcaption>The robot in CAD, with each subsystem labelled.</figcaption></figure>

<figure class="fig" style="max-width:22rem"><img src="images/ftc/yellowbacks/field-queue.jpg" alt="11143 waiting at the field next to another robot" loading="lazy" /><figcaption>Queued for a match.</figcaption></figure>

# Swerve drivetrain

We chose swerve over mecanum. Every wheel keeps full grip in any direction, so it is faster and pushes harder.

* **V1** was our first swerve. It steered in servo mode, so the pods drifted out of line, and it was heavy and stiff.
* **V2** adds an **absolute encoder** in every pod. It knows each wheel's true angle as soon as it turns on.
* Four odometry pods and the IMU track position. Swerve wheels slip, so we do not trust the drive encoders.
* A pod swaps out in **3 minutes**. Pushed in X-lock, the robot **did not move**.

<figure class="fig"><img src="images/ftc/yellowbacks/swerve-versions.jpg" alt="Swerve V1 and V2 compared" loading="lazy" /><figcaption>Swerve V1 to V2.</figcaption></figure>

<figure class="fig" style="max-width:28rem"><img src="images/ftc/yellowbacks/swerve-pod.jpg" alt="Labelled swerve pod CAD" loading="lazy" /><figcaption>One pod: drive motor, steering gears and angle sensor.</figcaption></figure>

# Intake and shooter

**Intake and transition (my design):** mecanum rollers pull pollen in. Gecko wheels carry it up polycarbonate ramps. Small 32 mm wheels at the top add less backspin than 48 mm ones. It holds 4 pollen, the rule maximum, with **0 jams in 20 pickups**.

**Shooter:** we went through four versions.

* **V1 and V2, turrets:** aimed without turning, but too slow to tune and build. We cut the turret on 10 October.
* **V3, fixed:** simple, but the flywheel only touched one side, so pollen left spinning. **1 in 4** went in.
* **V4, counter rollers:** two 27 mm rollers spin against the 63.5 mm flywheel, geared from its shaft so the surface speeds always match. Now **3-4 in 4** go in, with no extra motor.

A servo sets the hood angle from 33.6 to 67 degrees. The flower mechanism, based on a VEX Push Back match loader, empties the flower in under a second.

<figure class="fig"><img src="images/ftc/yellowbacks/shooter-versions.jpg" alt="Shooter versions V1 to V4" loading="lazy" /><figcaption>Four shooter versions.</figcaption></figure>

<figure class="fig"><img src="images/ftc/yellowbacks/shooter-v4.jpg" alt="Labelled CAD of the V4 shooter with counter rollers" loading="lazy" /><figcaption>V4: the flywheel and counter rollers.</figcaption></figure>

<div class="fig-grid tall"><figure><img src="images/ftc/yellowbacks/intake-path.jpg" alt="Pollen path through the intake and transition" loading="lazy" /><figcaption>The pollen path</figcaption></figure><figure><img src="images/ftc/yellowbacks/flower.jpg" alt="The flower mechanism at the front of the robot" loading="lazy" /><figcaption>The flower mechanism</figcaption></figure></div>

# Code, simulation and auto-aim

* **Same code on the robot and a laptop.** Behaviour code is written once. Only one layer touches hardware, so a simulator can fake it. We ran our autonomous before the robot was finished. 24 desktop tests pass.
* **Log everything.** Every loop logs 785 values, and any run can be replayed in 3D.
* **Knowing where we are:** odometry, plus a rear camera reading AprilTags, fused by an extended Kalman filter.
* **Aiming while moving:** the robot aims from where it will be 0.4 s from now, because sensors and motors lag.
* **Shot table:** measured shots, interpolated, beat a physics solver that needed drag and spin we could not measure.
* **Flywheel:** feedforward plus PI. A ball only feeds when the wheel is within 35 rpm of target.

On the robot: **3 of 3** scored standing still, **2 of 3** while moving.

<div class="fig-grid tall"><figure><img src="images/ftc/yellowbacks/log-replay.jpg" alt="A logged run replayed in 3D" loading="lazy" /><figcaption>A logged run replayed in 3D</figcaption></figure><figure><img src="images/ftc/yellowbacks/aim-vector.jpg" alt="Aiming diagram: aim from where the robot will be in 0.4 s" loading="lazy" /><figcaption>Aiming ahead of the robot</figcaption></figure><figure><img src="images/ftc/yellowbacks/flywheel-log.jpg" alt="Flywheel speed log: target, measured speed and power" loading="lazy" /><figcaption>Flywheel log: each dip is a ball leaving</figcaption></figure></div>

# Autonomous

At Wollongong we had **no autonomous**. We tuned localisation, ran the route in the simulator, then started simple: one HIVE TIP and park, **25 points, every match**. Next is the full route: two match loads and two HIVE TIPs for **45 points**.

<figure class="fig" style="max-width:26rem"><img src="images/ftc/yellowbacks/auto-route.jpg" alt="The full autonomous route drawn on the field" loading="lazy" /><figcaption>The full 45-point route.</figcaption></figure>

# Problems and fixes

* **No autonomous at Wollongong:** localisation was not ready. Now tip and park works every match.
* **Backspin:** 1 in 4 shots. Counter rollers made it 3-4 in 4.
* **Brownouts and loose wiring:** batteries are now numbered and charged in rotation. We redid all the wiring with more room, and hot-glued every connector.
* **Friction:** new belt sizes and WD-40 in the transition, silicone grease in the swerve pods.
* **Intake pulleys rounding out:** a set screw onto the D-profile shaft, before Nationals.

# Outreach

* **Darkinjung students:** six of us have run about **15 sessions for over 20 students** since February 2026. Their new teams won Skills, Teamwork Champion and Excellence awards.
* **Mentoring:** three of us mentor the Darkinjung Maliyan VEX team, and refereed the Barker VEX competition on 14 November.
* **Round Square:** our team ran robot demos for over **1,500 people from 32 countries**.

<figure class="fig"><img src="images/ftc/yellowbacks/round-square.jpg" alt="Robotics showcase at the Round Square conference" loading="lazy" /><figcaption>Our robotics showcase at Round Square.</figcaption></figure>

# Barker Bluebacks: DECODE 2025

At the **Sydney North Qualifier 2025**, in the DECODE game, our teams won two awards.

<ul class="glance"><li><b>1st</b><span>Innovate Award, Bluey (11144)</span></li><li><b>2nd</b><span>Inspire Award (18306)</span></li></ul>

<figure class="fig"><img src="images/ftc/field-action.jpg" alt="Bluey, team 11144, on the field." loading="lazy" /><figcaption>Bluey, team 11144, on the field.</figcaption></figure>

<div class="fig-grid "><figure><img src="images/ftc/robots-awards.jpg" alt="The robots with their award plaques" loading="lazy" /><figcaption>The robots with their award plaques</figcaption></figure><figure><img src="images/ftc/team-photo.jpg" alt="The team" loading="lazy" /><figcaption>The team</figcaption></figure></div>
