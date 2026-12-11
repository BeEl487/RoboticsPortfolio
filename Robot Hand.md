# Vision-guided robot hand

A hand that looks at an object, traces its outline, and places each finger against it. It grips the shape it actually sees.

**My role**

* Designed the whole pipeline: detection, outline, grasp planner, finger kinematics.
* Built the MuJoCo simulation and the desktop app.
* Wrote the tests and the decision log.

<ul class="glance"><li><b>4</b><span>fingers, 8 servos</span></li><li><b>~4,500</b><span>object names YOLOE knows</span></li><li><b>2</b><span>grasp planners</span></li><li><b>3 / 5</b><span>real grasps that held</span></li></ul>

## The real hand

The hand is Pollen Robotics' Amazing Hand, built and wired by us. We added a camera mount in the side of the palm and leather pads on the fingertips for grip.

<div class="montage"><figure><img src="images/robot-hand/photos/hand_parts_unpacked.jpg" alt="Kit unpacked" loading="lazy" /><figcaption>Kit unpacked</figcaption></figure><figure><img src="images/robot-hand/photos/hand_wiring_test.jpg" alt="Wiring test" loading="lazy" /><figcaption>Wiring test</figcaption></figure><figure><img src="images/robot-hand/photos/camera_mount_fitting_a.jpg" alt="Camera mount fit" loading="lazy" /><figcaption>Camera mount fit</figcaption></figure><figure><img src="images/robot-hand/photos/hand_back_wired.jpg" alt="8 servos wired" loading="lazy" /><figcaption>8 servos wired</figcaption></figure><figure><img src="images/robot-hand/photos/hand_side_camera_mount.jpg" alt="Camera in the palm" loading="lazy" /><figcaption>Camera in the palm</figcaption></figure><figure><img src="images/robot-hand/photos/video_grasp_screwdriver.jpg" alt="Lining up" loading="lazy" /><figcaption>Lining up</figcaption></figure><figure><img src="images/robot-hand/photos/hand_holding_usb.jpg" alt="Holding a USB stick" loading="lazy" /><figcaption>Holding a USB stick</figcaption></figure><figure><img src="images/robot-hand/photos/hand_pinch_ring_a.jpg" alt="Pinching a ring" loading="lazy" /><figcaption>Pinching a ring</figcaption></figure></div>

## How it works

Four short steps from camera to fingers.

1. **Find the object.** YOLOE draws a box around it and names it.
2. **Trace the outline.** An edge detector runs inside that box only, so the background is ignored.
3. **Plan the grasp.** Contact points are scored for force closure, then turned into finger angles.
4. **Move the fingers.** Positions are smoothed so the grasp stays steady.

## From one picture to a plan

One test on a cup. The camera picture goes in, a grasp plan comes out.

<div class="montage"><figure><img src="images/robot-hand/cup_raw.png" alt="1. Camera picture" loading="lazy" /><figcaption>1. Camera picture</figcaption></figure><figure><img src="images/robot-hand/cup_outline.png" alt="2. Outline" loading="lazy" /><figcaption>2. Outline</figcaption></figure><figure><img src="images/robot-hand/cup_plan.png" alt="3. Finger contacts" loading="lazy" /><figcaption>3. Finger contacts</figcaption></figure><figure><img src="images/robot-hand/scissors-boxes.jpg" alt="Scissors: boxes" loading="lazy" /><figcaption>Scissors: boxes</figcaption></figure><figure><img src="images/robot-hand/scissors-plan.jpg" alt="Scissors: plan" loading="lazy" /><figcaption>Scissors: plan</figcaption></figure><figure><img src="images/robot-hand/doughnut-edges.jpg" alt="Holes kept" loading="lazy" /><figcaption>Holes kept</figcaption></figure></div>

## Holes and awkward shapes

Holes are kept. A donut's middle, a mug handle and scissors' finger loops all count as edges the fingers can use.

## Keeping hold when the hand covers the object

When the hand covers the object, the outline disappears. A tracker keeps the last good outline so the grasp stays steady.

<figure class="fig"><img src="images/robot-hand/scissors_1_strip.png" alt="Scissors tracked as the hand covers them, left to right." loading="lazy" /><figcaption>Scissors tracked as the hand covers them, left to right.</figcaption></figure>

## Simulation

The hand and a palm camera run in MuJoCo using Pollen Robotics' model. The camera matches the real Arducam (70 degrees, 1280 x 800).

<div class="montage"><figure><img src="images/robot-hand/vision_plane_control.png" alt="Vision drives the sim" loading="lazy" /><figcaption>Vision drives the sim</figcaption></figure><figure><img src="images/robot-hand/hand_workspace.png" alt="Finger reach" loading="lazy" /><figcaption>Finger reach</figcaption></figure></div>

## Using it

The plan is worked out on every picture, but the fingers never move by themselves. Press **Space** to save the grasp and move the fingers to it. After one second the servos close to finish the grasp. Let go and it returns to live pictures. This now runs on the real hand, with the camera in its palm.

## Where it stands

* The pipeline, planner and kinematics work, with an automated test suite.
* **Built and running on the real hand.** The palm camera lines the fingers up with the object, and every alignment test worked, with 0.5 to 1.5 seconds of delay.
* **3 of 5 real grasps held** (60%). Lining up and closing the fingers work well, but the grip still needs to get more reliable.
* Every decision, number and failure is logged in `DECISIONS.md`.

**Source:** [github.com/BeEl487/RobotHand](https://github.com/BeEl487/RobotHand)
