// What is on the site. Plain data, read by the Astro pages and by scripts/collect-assets.mjs.
// `file` is a markdown file in the repo root; image paths are relative to the repo's images/ folder.
// Removed 2026-10-27 at the owner's request: 3D design & printing, game design, Blender animation, bin-picking RL,
// parametric wind turbine blades, both QDD actuators (shoulder/hip and elbow/wrist), and the YouTube page (now a link).
// 2026-12-11: the actuator is back as one page covering V1 to V3 (slug "actuator", Actuator.md).

export const NAME = "Brandon Lai";
export const EMAIL = "brandon.lai053@gmail.com";
export const GITHUB = "https://github.com/BeEl487";
export const YOUTUBE = "https://www.youtube.com/channel/UCtvEuVHtahAkyb2Jg0Qb9iA";

export const pages = [
  {
    slug: "frc", file: "FRC Journey.md", split: "h1",
    title: "FRC", category: "Competition robotics", date: "2025–26 season",
    deck: "From VEX to FRC - competing with two Barker teams across regionals, Worlds, and Einstein.",
    tags: ["FRC", "Mechanism CAD", "Competition"],
    hero: "frc/hero-robot.jpg",
    images: {
      "Southern Cross Regional": ["frc/greybacks-action.jpg", "frc/greybacks-scoring.jpg"],
      "FIRST Championship - Houston": ["frc/mechanism-cad-greybacks.jpg", "frc/mechanism-cad-1.jpg", "frc/8613-worlds-win.jpg"],
      "FIRST Championship - 4613 Barker Redbacks": ["frc/redbacks-back.jpg", "frc/subsystem-test.jpg", "frc/4613-worlds-win.jpg"],
    },
    videos: {
      "Southern Cross Regional": [{ src: "frc/shooting-regionals.mp4", poster: "frc/shooting-regionals-poster.jpg", label: "Shooting mechanism at Southern Cross Regional" }],
    },
  },
  {
    slug: "vex", file: "Vex Competition Journey.md", split: "h1",
    title: "VEX V5", category: "Competition robotics", date: "Team 4613B / 4613O",
    deck: "Two seasons of VEX Robotics - from Nationals-winning Whisper to the powertrain-optimised Switch, plus a V5RC Middle School Nationals win.",
    tags: ["VEX V5", "Drivetrain", "Competition"],
    hero: "vex/hero-switch.jpg",
    // plays silently at the top of the page, looping; start skips the intro (begins on the black frame before "4613")
    heroVideo: { src: "vex/reveal/switch-reveal.mp4", poster: "vex/reveal/switch-reveal.jpg", start: 15.5, label: "4613 Redbacks robot reveal: Switch, VEX Override" },
    images: {
      "VEX Robotics: Team 4613B (Barker College)": ["vex/whisper-rings.jpg"],
      "V5RC - Middle School Worlds": ["vex-v5/pit-1.jpg", "vex-v5/pit-2.jpg", "vex-v5/pit-3.jpg", "vex-v5/pit-4.jpg", "vex-v5/nationals-team.jpg"],
      "Override - Switch, the Robot": ["override/robot-dr4b.jpg", "override/robot-stack.jpg", "override/robot-field.jpg", "override/ratchet.jpg"],
      "Override - Achievements": ["override/robot-top.jpg", "override/robot-field-2.jpg"],
      "Override - Problems We Faced": ["override/end-effector.jpg", "override/lift-bands.jpg", "override/build-day.jpg"],
      "Override - The Code": ["override/plan.jpg"],
    },
    videos: {
      "V5RC - Middle School": [{ src: "vex-v5/auto-nats.mp4", poster: "vex-v5/auto-nats-poster.jpg", label: "Autonomous run at Nationals" }],
    },
  },
  {
    slug: "vex-iq", file: "VEX IQ Journey.md", split: "h1",
    title: "VEX IQ", category: "Competition robotics", date: "2023–24 season",
    deck: "Full Volume season - a Barker League tournament win and a top-6.4% finish at the 2024 VEX Robotics World Championship.",
    tags: ["VEX IQ", "Worlds"],
    hero: "vex-iq/stacking-demo-poster.jpg",
    images: { "Barker League VIQC": ["vex-iq/practice-robot.jpeg"] },
  },
  {
    slug: "redbacks-localization", file: "Redbacks Localization.md",
    title: "Redbacks localization", category: "VEX autonomous software", date: "Team 4613B",
    deck: "A C++ library for team 4613B: odometry fused with distance sensors by a 200-particle Monte Carlo filter, plus a closed-loop motion controller.",
    tags: ["C++", "Monte Carlo localization", "Odometry"],
    hero: "redbacks-code/code-09-mcl-update-sensor-likelihood.png",
  },
  {
    slug: "mini-echo", file: "Mini Echo Journey.md", split: "h1",
    title: "Mini Echo robot dog", category: "Quadruped robot",
    deck: "Three prototypes - from micro servos and AA batteries to inverse kinematics, mechanical linkages, and a fully integrated walking quadruped.",
    tags: ["Quadruped", "Inverse kinematics", "Servos"],
    hero: "mini-echo/mini-echo-hero.jpeg",
    videos: {
      "Version 1 — Prototyping the Concept": [{ src: "mini-echo/v1-demo.mp4", poster: "mini-echo/v1-demo-poster.jpg", label: "V1 prototype demo" }],
      "Version 2 — Servos, Inverse Kinematics and Walking": [{ src: "mini-echo/v2-walk.mp4", poster: "mini-echo/v2-walk-poster.jpg", label: "V2 inverse-kinematics walking gait" }],
      "Version 3 — Mechanical Optimisation": [
        { src: "mini-echo/v3-manual-move.mp4", poster: "mini-echo/v3-manual-move-poster.jpg", label: "V3 legs moved manually" },
        { src: "mini-echo/v3-walking.mp4", poster: "mini-echo/v3-walking-poster.jpg", label: "V3 walking", portrait: true },
      ],
    },
  },
  {
    slug: "actuator", file: "Actuator.md",
    title: "Robot actuator", category: "Actuator design", date: "2025–26 · V3 in testing",
    deck: "Three versions of a cycloidal robot actuator: from a 3D-printed 8:1 test piece, to a hand-wound 7 Nm motor, to an all-metal V3 aimed at 50 Nm.",
    tags: ["Cycloidal gearbox", "BLDC", "CNC"],
    hero: "actuator/v3-test-rig.jpg",
  },
  {
    slug: "hand-tracking", file: "Mechanical Hand Tracking.md",
    title: "Mechanical motion capture", category: "Sensing & kinematics",
    deck: "A low-cost potentiometer exoskeleton for sign-language interpretation - 15 channels of joint data reconstructed into a live 3D hand model.",
    tags: ["ESP32", "PCB design", "Kinematics"],
    hero: "hand-tracking/hero.jpg",
  },
  {
    slug: "robot-hand", file: "Robot Hand.md",
    title: "Vision-guided robot hand", category: "Manipulation & vision", date: "2026 · in progress",
    deck: "A robot hand with a camera in its palm. It finds an object's outline with YOLOE, lines its fingers up and grips the object.",
    tags: ["Computer vision", "MuJoCo", "Grasp planning"],
    hero: "robot-hand/photos/hand_holding_usb.jpg",
    // full-screen, always-playing clips at the top of the page (silent, looped, cut from the test videos)
    reel: [
      { src: "robot-hand/clips/align-1.mp4", poster: "robot-hand/clips/align-1.jpg", title: "It sees the screwdriver", text: "The palm camera finds the object and the fingers line up with it. Every alignment worked, with 0.5 to 1.5 seconds of delay." },
      { src: "robot-hand/clips/grasp-close.mp4", poster: "robot-hand/clips/grasp-close.jpg", title: "Line up, then close", text: "After lining up, the fingers close around the marker." },
      { src: "robot-hand/clips/grasp-lift.mp4", poster: "robot-hand/clips/grasp-lift.jpg", title: "Lift", text: "The grip holds while the hand lifts the marker off the desk. 3 of 5 grasps have worked so far." },
      { src: "robot-hand/clips/app-tracking.mp4", poster: "robot-hand/clips/app-tracking.jpg", wide: true, crop: "app", title: "What the hand sees", text: "The app live: the camera finds the screwdriver and the 3D grasp plan follows it." },
      { src: "robot-hand/clips/recognition.mp4", poster: "robot-hand/clips/recognition.jpg", wide: true, title: "Tracking any object", text: "Each object gets a label, an outline and a row of possible finger contacts." },
      { src: "robot-hand/clips/grasp-wide.mp4", poster: "robot-hand/clips/grasp-wide.jpg", title: "The whole setup", text: "The hand, the camera in its side and the marker on the desk." },
    ],
  },
  {
    slug: "ftc", file: "FTC Journey.md",
    title: "FTC", category: "Competition robotics", date: "Sydney North Qualifier 2025",
    deck: "Captain and lead designer of a swerve robot with an auto-aiming shooter; I designed the intake and transition. 2026 Australia National Champions (Winning Alliance) and Control Award 2nd place at nationals.",
    tags: ["FTC", "Awards"],
    hero: "ftc/yellowbacks/nationals-banners.jpg",
  },
  {
    slug: "custom-computer", file: "Custom Computer.md",
    title: "Breadboard computer", category: "Digital logic",
    deck: "A minimal-instruction-set computer designed in CircuitVerse and hand-built from six perfboard cards - CPU, program counter, memory, and a 555 timer clock.",
    tags: ["Digital logic", "CircuitVerse"],
    hero: "custom-computer/assembled-powered.jpg",
  },
  {
    slug: "python-projects", file: "Python Projects.md",
    title: "Python projects", category: "Algorithms & simulation",
    deck: "A path tracer, a NEAT network that learns Flappy Bird, an A* visualizer and more - built from scratch to understand how each algorithm works.",
    tags: ["Python", "Algorithms"],
    hero: "python-projects/raytracer.png",
    collage: ["python-projects/raytracer.png", "python-projects/flappy-bird-neuralnet.png", "python-projects/pathfinder.png", "python-projects/maze-rush-gameplay-poster.jpg"],
  },
  {
    slug: "games", file: "Games.md",
    title: "Game design", category: "Game jams", date: "2023–24",
    deck: "Solo game jam entries: platformers, an adventure game and a downhill racer, each built against a fixed jam deadline.",
    tags: ["Game jams", "itch.io"],
    hero: "games/wind-tunnel-thumbnail.png",
  },
];

// Home page order, most important first (owner's ranking, 2026-10-27). VEX V5 is shown as one block with the pages
// paired to it: VEX IQ (the same team's earlier season) and Redbacks localization (that team's autonomous code).
export const RANK = ["frc", "vex", "mini-echo", "actuator", "hand-tracking", "robot-hand", "ftc"];
export const PAIRED = { vex: ["vex-iq", "redbacks-localization"] };
export const OTHER = ["custom-computer", "python-projects", "games"]; // not in the ranking: a short list at the bottom

export const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));
export const pairedTo = (slug) => Object.keys(PAIRED).find((k) => PAIRED[k].includes(slug));
// reading order for "Next project": the ranking, each block's paired pages straight after it, then the rest
export const ORDERED = [...RANK.flatMap((s) => [s, ...(PAIRED[s] || [])]), ...OTHER].map((s) => bySlug[s]);
for (const p of pages) if (!ORDERED.includes(p)) throw new Error(`${p.slug} is not placed in RANK / PAIRED / OTHER`);

// Work section on the home page: one folder per area, every project card the same size.
export const GROUPS = [
  { id: "competition", title: "Competition robotics", blurb: "Robots built with school teams for VEX, FTC and FRC, season by season.", slugs: ["frc", "vex", "vex-iq", "ftc"] },
  { id: "builds", title: "Personal robots", blurb: "Robots and devices I designed and built on my own.", slugs: ["mini-echo", "actuator", "robot-hand", "hand-tracking"] },
  { id: "software", title: "Software, games & electronics", blurb: "Code, simulations, game jams and digital logic.", slugs: ["python-projects", "games", "custom-computer"] },
];
for (const g of GROUPS) for (const s of g.slugs) if (!bySlug[s]) throw new Error(`GROUPS: unknown slug ${s}`);
for (const p of pages) if (!pairedTo(p.slug) && !GROUPS.some((g) => g.slugs.includes(p.slug))) throw new Error(`${p.slug} is not in any GROUPS folder`);
