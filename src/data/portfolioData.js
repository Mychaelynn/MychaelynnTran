const BASE = import.meta.env.BASE_URL;
const asset = (p) => `${BASE}${p.replace(/^\/+/, "")}`;

export const me = {
  name: "Mychaelynn Tran",
  initials: "MT",
  role: "Computer Engineering @ UWaterloo · Hardware & Software",
  tagline:
    "I build EVERYTHING! From custom PCBs, to Software Education Labs, to Crochet Christmas Chickens, I LOVE to MAKE!",
  email: "mychaelynn@gmail.com",
  resumeUrl: asset("resume.pdf"),
  softwareResumeUrl: asset("images/MychaelynnTranSoftware.pdf"),
  hardwareResumeUrl: asset("images/MychaelynnTranHardware.pdf"),
  inbetweenResumeUrl: asset("images/MychaelynnInBetween.pdf.pdf"),
  links: [
    { label: "GitHub", href: "https://github.com/Mychaelynn" },
    { label: "LinkedIn", href: "https://linkedin.com/in/your-handle" },
    { label: "Substack", href: "https://substack.com/@mychaelynn" },
  ],
about: [
  "Hi! I’m Mychaelynn, a **Computer Engineering** student at the **University of Waterloo** based in Ontario, Canada!",
  "Having transferred  from Computer Science to Computer Engineering, I am interested in the intersection of both hardware and software! Currently I am exploring that by making my own custom PCB to integrate with an app, and learning about robotics!\n\n Outside of tech, I love crafts, music, connecting with people, and a good board game!",
  "In the workplace, I deeply value culture and communication! Having volunteered as a **social ambassador** in all my co-ops, I love to be a cause for positive open culture in the workplace!",
]
};

export const experience = [
{
  role: "Software Developer · Projection Team",
  org: "Ford Motor Company",
  when: "Sept. 2026 – Dec. 2026",
  scrollImage: asset("images/ford-truck.jpg"),
  scrollMotion: "drive",
  points: [
    "Refactored legacy infotainment projection services into modular **Java** and **Kotlin** components for **Apple CarPlay** (**Google Maps**, **MediaBrowser** audio, and **caller display name/initials**), engineered for **1M+ Ford vehicles**.",
    "Wired components on a physical **hardware-in-the-loop (HIL) testbench** and debugged projection flows using ADB logcat and Radmon.",
    {
      text: "Served as a **Co-op Social Ambassador**, organizing onboarding mixers, engagement initiatives, and an end-of-term scavenger hunt web app for peer co-ops. ",
      linkLabel: "PLAY FORD CONNECTIONS 🧩",
      href: "https://connections.swellgarfo.com/game/-P6eMCFuHwrgaU5WC_jS",
    },
  ],
},
{
  role: "Technical Systems Analyst",
  org: "Royal Bank of Canada (RBC)",
  when: "Jan. 2026 – Apr. 2026",
  scrollImage: asset("images/RBC-Logo.png"),
  scrollMotion: "glide",
  points: [
    "Automated manual **IAM** workflows with **Python** and **PowerShell**, cutting task completion time by **95%+**.",
    "Synchronized and maintained identity records across **Active Directory**, **LDAP**, and **Radiant Logic FID** for **100,000+** users; accelerated legacy account deprecation by **30x** in two months.",
    "Presented work at RBC's **Student Innovation Challenge** to senior leadership, translating technical initiatives into clear, measurable business impact and ROI.",
    "Co-lead as an **Arts Community Lead**, organizing and leading art community events for all RBC co-ops across Canada.",
  ],
},
{
  role: "Educational Java OOP Research Assistant (NSERC-Funded)",
  org: "York University",
  when: "May 2025 – Aug. 2025",
  scrollImage: asset("images/York.jpg"),
  scrollMotion: "glide",
  points: [
    "Redesigned **Java OOP** labs and assessments to be more experiential, expanding concept coverage for **1,000+** students and contributing to a **7% increase in grades and 15% in engagement**.",
    "Built labs structured around **JUnit starter tests** and authored instructional documentation for each lab to guide student learning, debugging, and incremental problem-solving.",
    "Conducted computing-education literature reviews and presented findings to faculty to inform curriculum design criteria and an **ACM-targeted paper**.",
  ],
},
{
  role: "Teaching Assistant · EECS 2030 (Advanced OOP)",
  org: "York University",
  when: "May 2025 – Dec. 2025",
  scrollImage: asset("images/York.jpg"),
  scrollMotion: "glide",
  points: [
    "Facilitated learning for **150+** students by delivering lectures, hosting office hours, and giving feedback on assessments.",
    "Received the **Dr. Hamzeh Roumani EECS Outstanding TA Award**.",
    {
      text: "Hosted a live review session walking through **OOP** inheritance, polymorphism, and refactoring with **JUnit** testing ",
      linkLabel: "RECORDING 👈",
      href: "https://www.youtube.com/watch?v=Tq2Uqc1Mk_8",
    },
  ],
},
  {
    role: "Mentee",
    org: "AWS She Builds Mentorship Program",
    when: "Fall 2026",
    scrollImage: asset("images/AWS.png"),
    scrollMotion: "glide",
    points: [
      "Accepted into an AWS initiative supporting women in tech through 1-on-1 mentorship and industry networking.",
    ],
  },
  {
    role: "Lead Summer Camp Counsellor",
    org: "Rouge Camps",
    when: "Summer 2023 – 2024",
    scrollImage: asset("images/rougeCamps.png"),
    scrollMotion: "glide",
    points: [
      "Supervised 100+ campers aged 7 to 13 alongside a co-counselor across summer camp programming.",
      "Led daily group activities, safety routines, and camper engagement.",
    ],
  },
];

export const projects = [
  {
    slug: "anti-theft-motion-alarm",
    title: "Portable Anti-Theft Motion Alarm",
    shortText:
      "Pocket-sized USB-C rechargeable motion alarm built from scratch on a 2-layer KiCad PCB with ESP32-WROOM-32 and LIS3DH.",
    tags: ["ESP32", "KiCad", "Embedded C++", "I2C", "LiPo","3D Design"],
    emoji: "🚨",
    when: "In Progress",
    role: "Hardware & Embedded Builder (First Custom PCB!)",
    status: "In Progress · PCB2.1",
    github: "https://github.com/Mychaelynn/SecurityProject",
    substackUrl: "https://mychaelynn.substack.com/p/security-project-week-1",
    demoUrl: "",
    gallery: [
      {
        src: asset("images/projects/PCBSecurity/PCBLayoutV2.1.png"),
        caption:
          "Custom 2-layer KiCad PCB layout with ESP32-WROOM-32, TP4056 charging, and AP2112K-3.3 LDO.",
      },
      {
        src: asset("images/projects/PCBSecurity/SchematicLayoutV2.1.png"),
        caption: "Schematic layout for the custom 2-layer KiCad PCB.",
      },
      {
        src: asset("images/projects/PCBSecurity/3DViewPCB.png"),
        caption: "3D view of the custom 2-layer KiCad PCB.",
      },
            {
        src: asset("images/projects/PCBSecurity/3DSide.1.png"),
        caption: "3D Model Prototype Concept1 3/4 View",
      },
            {
        src: asset("images/projects/PCBSecurity/3DTop.1.png"),
        caption: "3D Model Prototype Concept1 Top View",
      },
    ],
    overview:
      "A pocket-sized portable, rechargeable anti-theft motion alarm built from schematic capture to a custom 2-layer KiCad PCB and 3D-printed enclosure. Designed to sit on a laptop or bag when stepping away briefly: like grabbing water or using the restroom, and trigger a loud acoustic alert, blink red, notify your phone of unauthorized movement.",
    problem:
      "As a solo studier, I'm always paranoid about leaving my laptop or bag unattended just to use the bathroom or grab water, and I don't want to pack up all my stuff and lose my spot. Currently I solve this by FaceTiming my sister to watch my stuff and tell her to yell and scream and take a screenshot of their face if someone takes it!\n\n" +
      "I found most off-the-shelf options are retail tags, luggage straps, or Japan's ~$100 TRENE alarm, and none really solve the everyday student setup.\n" +
      "The goal was an affordable, USB-C rechargeable motion alarm that students can put on their laptop or bag and step away for a few minutes without worrying about theft.",
    architecture: [
      {
        stage: "1. Power & Charging",
        detail:
          "USB-C 5V input → TP4056 LiPo charger → 3.7V rechargeable LiPo battery → AP2112K-3.3 LDO regulator with decoupling capacitors.",
      },
      {
        stage: "2. Sensing & Control",
        detail:
          "ESP32-WROOM-32 polls an LIS3DH 3-axis accelerometer over I2C (with pull-up resistors) to detect motion spikes.",
      },
      {
        stage: "3. Alert Stage",
        detail:
          "3.3V GPIO drives an NPN BJT switching stage to power a buzzer and status LED without overloading MCU pins.",
      },
    ],
    specs: [
      { label: "Microcontroller", value: "ESP32-WROOM-32" },
      { label: "Sensor & Bus", value: "LIS3DH Accelerometer (I2C)" },
      { label: "Power System", value: "TP4056 USB-C + AP2112K-3.3 LDO + 3.7V LiPo" },
      { label: "PCB & CAD", value: "2-Layer KiCad PCB + 3D CAD Enclosure" },
    ],
    highlights: [
      "Built my first custom PCB! Taking a hands-on hardware leap after 2 years of CS at York University and transferring into Waterloo Computer Engineering.",
      "Focused on practical fundamentals first—KiCad schematics/DRC, DigiKey part selection, decoupling caps, and CAD.",
      "Iterating through real board bring-up and revision passes (including PCB2.1 routing and footprint checks).",
    ],
    challenges: [
      {
        issue: "Starting hardware/PCB design with minimal prior embedded or analog theory",
        fix: "Had patience and grace for myself. Wrote down all my learnings on substack and iterated through multiple PCB revisions to learn from mistakes!",
      },
    ],
  },
  {
    slug: "hospital-delirium-memory-game",
    title: "Arduino Memory Game for Hospital Patients (ECE 198)",
    slidesUrl: asset("images/projects/198/198Final.pptx"),
    slidesLabel: "Download Full PowerPoint Here",
    shortText:
      "Simon-Says style Arduino memory game with a motor-driven pulley flag and Web Serial clinician dashboard to help stimulate and monitor cognitive decline.",
    tags: ["Arduino UNO R4", "C++", "Hardware & Mechanical", "DC Motor", "Teamwork"],
    emoji: "🧠",
    when: "Fall 2025",
    role: "Hardware & Mechanical Lead (Wiring, Bring-Up & Pulley System)",
    status: "Working Hardware-to-Web Prototype",
    demoUrl: "",
    gallery: [
      {
        src: asset("images/projects/198/198GoodDemo.mp4"),
        caption: "End-to-end demo showing the Arduino hardware prototype paired with the web dashboard",
      },
      {
        src: asset("images/projects/198/prototypeImage.png"),
        caption: "Breadboard wiring, Arduino UNO R4 Minima setup, RGB LEDs, and 3-button input matrix",
      },
      {
        src: asset("images/projects/198/pulleyDiagram.png"),
        caption: "Side and front pulley sketches using cardboard, bottle caps, string, hot glue, and a DC motor",
      },
      {
        src: asset("images/projects/198/prototype1.mp4"),
        caption: "Early hardware and pulley flag bring-up testing",
      },
      {
        src: asset("images/projects/198/prototypeFinal.png"),
        caption: "Revised pulley rig with stronger backing, grooved caps, and cleaner wiring",
      },
      {
        type: "pdf",
        src: asset("images/projects/198/198Final.pdf"),
        caption: "Full powerpoint",
      },
    ],
    overview:
      "A Simon-Says style bedside memory game built for ECE 198 to engage hospitalized patients and track cognitive trends linked to hospital-induced delirium. Patients repeat 3, 5, or 7-step RGB LED sequences using a multi-click button system (1 click = Red, 2 clicks = Green, 3 clicks = Blue), earn a motorized pulley flag every 3 points, and stream round/score data to a browser dashboard via the Web Serial API.",
    problem:
      "Hospital-induced delirium affects a large share of older and ICU patients, yet routine bedside monitoring is limited and pharmacological options carry risks. Our team wanted a low-cost, tactile cognitive exercise that both motivates engagement and logs scores, rounds, and difficulty choices over time for clinicians.",
    architecture: [
      {
        stage: "1. Hardware & Input Layer",
        detail:
          "Arduino UNO R4 Minima wired to three RGB LEDs, three pushbuttons with multi-click detection (remapping button inputs to analog pins when digital pins ran short), and a DC motor driver.",
      },
      {
        stage: "2. Mechanical Flag Pulley",
        detail:
          "Cardboard and bottle-cap pulley assembly driven by a gear motor to raise and lower a '3 POINTS YAY!!' flag as positive reinforcement every 3 points.",
      },
      {
        stage: "3. Serial & Clinician UI",
        detail:
          "Web Serial API parses real-time Arduino messages (score, rounds played, difficulty) into a responsive dashboard with localStorage JSON persistence and PDF export.",
      },
    ],
    specs: [
      { label: "Microcontroller", value: "Arduino UNO R4 Minima" },
      { label: "I/O & Controls", value: "3 RGB LEDs, 3 Multi-Click Buttons (1/2/3 clicks)" },
      { label: "Mechanics", value: "DC Motor + Cardboard/Bottle-Cap Pulley Flag" },
      { label: "Software & Logging", value: "Web Serial API, localStorage JSON, PDF Export" },
    ],
    highlights: [
      "Owned the hardware and mechanical side—wiring all LEDs, resistors, buttons, and motor leads to the Arduino and keeping the breadboard layout clean, traceable, and reliable.",
      "Designed and built the motorized pulley flag system from scratch, iterating from a flimsy Prototype 1 to a taller, sturdier backboard, wider base, better string, and grooved bottle-cap pulleys to prevent slipping.",
      "Verified full system bring-up across difficulty modes (3/5/7 steps), no-immediate-repeat pattern generation, multi-click accuracy, and 3-point flag triggers.",
    ],
    challenges: [
      {
        issue: "Early pulley slippage, flimsy cardboard support, and insufficient digital pins",
        fix: "Rebuilt the pulley mount with stronger cardboard, added grooves for friction, centered the string path, and moved button inputs onto analog pins.",
      },
    ],
  },
  {
    slug: "elaria-treasure-hunt",
    title: "OOP Educational Labs + Lab Tests (EECS 2030) - NSERC Funded Research",
    shortText:
      "Three-part Java OOP curriculum showcase: Elaria Lab 3/4 (no public code), Practice Test 3 + solution (with GitHub), and computing education literature reviews.",
    tags: ["OOP", "Java", "JUnit", "LaTeX", "CS Education", "Game Design", "Literature Review"],
    emoji: "🗝️",
    when: "June 2025",
    role: "Java OOP Lab Author & Researcher",
    status: "Completed",
    demoUrl: "",
    specs: [
      { label: "Overview", value: "Java OOP Educational Lab Assignments + Lab Tests + Literature Reviews Supervised by Professor Jackie Wang" },
      { label: "Language & Testing", value: "Java, OOP, JUnit Starter Tests" },
      { label: "Documentation", value: "LaTeX Lab Manual & Faculty Presentation" },
      { label: "Research", value: "Effective Computing Education Literature Reviews" },
    ],
    sections: [
      {
        id: "lab-3-4",
        label: "Lab 3 / 4",
        subtitle: "More advanced OOP lab with walkthrough, but no GitHub",
        badge: "Course Use · Code Withheld",
        codeNote:
          "Lab source code cannot be provided here because active students still use these EECS 2030 lab materials for the course.",
        overview:
          "One of three Java object-oriented programming labs developed alongside literature reviews on effective computing education, presented to Prof. Jackie Wang. Combines class hierarchy design, JUnit starter tests, and a LaTeX student manual.",
        problem:
          "Improving the existing EECS 2030: Advanced OOP labs to make them more experiential—helping students genuinely learn object-oriented concepts, better prepare for lab tests, and build stronger overall OOP and software problem-solving skills.",
        gallery: [
          {
            poster: asset("images/projects/LAB3/posterLab3.png"),
            src: asset("images/projects/LAB3/demoGood!.mp4"),
            caption: "Demo of the Elaria Treasure Hunt Lab with JUnit starter tests",
          },
          {
            type: "pdf",
            src: asset("images/projects/LAB3/Lab3Manual.pdf"),
            caption: "Lab 3 Manual: Elaria (scroll inside frame to read)",
          },
        ],
        architecture: [
          {
            stage: "1. Literature-Driven Lab Design",
            detail:
              "Synthesized computing education research into structured specs, starter-test scaffolding, and graduated mechanics across a three-lab sequence presented to Prof. Jackie Wang.",
          },
          {
            stage: "2. Java OOP Architecture",
            detail:
              "Abstract base classes, concrete subclasses, constructor alignment, and board/state encapsulation built for clear inheritance grading.",
          },
          {
            stage: "3. JUnit Tests & LaTeX Manual",
            detail:
              "Paired starter JUnit test suites with a LaTeX specification manual so students can verify contracts and edge cases iteratively.",
          },
        ],
        highlights: [
          "Authored starter JUnit tests to clarify expected method behavior, turn handling, and edge cases.",
          "Typeset a student-facing LaTeX manual with inline character emblems and starter-test guidance.",
          "Designed inheritance refactoring across Lab 3 and Lab 4 to show the importance and benefits of OOP design patterns.",
        ],
        challenges: [
          {
            issue:
              "Switching from Lab 3 to Lab 4 to introduce inheritance on an existing codebase rather than starting from scratch—mapping how everything connected was tough, and the refactor triggered a wave of compiler errors that made it hard to know where to start.",
            fix: "Traced the dependencies first and prioritized the core structural changes to clear the errors in order, then updated the remaining pieces.",
          },
          {
            issue:
              "My first draft of test cases was 40 long, which was WAY longer than the normal 20 for a lab with my professor. As well, figuring out what to test first was tough. For example, if I wanted to add the character selection method first, it still needed a working tile class to place the character on—so figuring out what had to come first to avoid compiler errors and build the lab up in a logical, student-friendly way was difficult.",
            fix: "Added a game controller to cut out less OOP-heavy boilerplate and bring it down to 30 test cases, then merged related classes to hit 27 (which worked out since my prof wanted longer labs anyway). I also had to put my student cap back on and order the tests around what actually comes online first.",
          },
        ],
      },
      {
        id: "practice-test",
        label: "Practice Test 3 Solution",
        subtitle: "With walkthrough video and GitHub linked, but simpler OOP lab",
        badge: "GitHub Linked",
        github: "https://github.com/Mychaelynn/LT3-Practice",
        githubLabel: "View on GitHub ↗",
        githubNote:
          "Full starter code & worked solution for this practice test are available on GitHub.",
        overview:
          "A standalone practice lab test and worked solution set I created to help EECS 2030 students prepare for their Lab Test 3 timed assessments—focusing on inheritance, polymorphism, contract design, and JUnit debugging in a cleaner, smaller scope than the actual test.",
        problem:
          "Students often understood lecture slides but froze during timed lab tests when faced with having to now apply their knowledge to a test. I wanted a realistic practice test with a full walkthrough video and solution code they could clone and step through. Thank you to my professor Jackie for letting me host this review session for me to gain experince!",
        gallery: [
          {
            embedUrl: "https://www.youtube.com/embed/Tq2Uqc1Mk_8",
            caption:
              "Live review session walkthrough covering OOP inheritance, polymorphism, refactoring, and JUnit testing",
          },
          {
            src: asset("images/projects/LAB3/LT3Video_small.mp4"),
            caption: "Demo of Lab Test 3 with JUnit starter tests and worked solution Overview",
          },
        ],
        architecture: [
          {
            stage: "Structured JUnit Test Suite",
            detail:
              "Created a structured set of JUnit tests to build this practice test so students can mirror the real exam format at a lower difficulty.",
          },
          {
            stage: "Solution Walkthrough",
            detail:
              "Created a solution walkthrough students could refer to for clarity as they work through the practice test.",
          },
        ],
        challenges: [
          {
            issue: "Ordering of the JUnit tests",
            fix: "Sequenced the test cases into a clear, logical progression so students can build the solution step by step without getting stuck on dependencies.",
          },
          {
            issue: "Knowing which edge cases to include without giving away everything",
            fix: "Scoped the tests so students are not handed every edge case upfront and still have to think through problem details on their own.",
          },
          {
            issue: "Practicing my presentation skills",
            fix: "Practiced with my professor, who gave me tips and was patient with me, and recorded the walkthrough in takes so I could practice each test case solution.",
          },
        ],
      },
      {
        id: "literature-review",
        label: "Literature Review",
        subtitle: "Research for making the labs with LaTeX presentation on findings and article review",
        badge: "Research & LaTeX",
        externalUrl:
          "https://drive.google.com/drive/folders/1JVfVwa0JQu6ZFrGJo9bICAHd6IV7-gIs?usp=sharing",
        externalLabel: "Open Literature Drive ↗",
        externalNote:
          "Browse the full folder of computing education articles, rankings, and LaTeX research notes in Google Drive.",
        overview:
          "Computing education literature reviews conducted under Prof. Jackie Wang to ground the EECS 2030 OOP labs and test design in evidence—paired with LaTeX-formatted presentations of findings, paper rankings, and article critiques.",
        problem:
          "Lab redesigns can easily rely on intuition rather than evidence. I reviewed computing education papers (including ICER literature) to identify what actually improves novice OOP comprehension, test-writing habits, and self-regulation.",
        gallery: [
          {
            type: "pdf",
            src: asset("images/projects/LAB3/ICER_Articles.pdf"),
            caption:
              "Rankings of all the papers I conducted literature reviews on for this research project.",
          },
          {
            type: "pdf",
            src: asset("images/projects/LAB3/Developing_Novice_Programmers__Self_Regulation_Skills_with_Code_Replays.pdf"),
            caption:
              "Article review: 'Developing Novice Programmers’ Self-Regulation Skills with Code Replays'.",
          },
          {
            type: "pdf",
            src: asset("images/projects/LAB3/icer-2023-SearchForMeaning.pdf"),
            caption:
              "Article review: 'The Search for Meaning: Inferential Strategic Reading Comprehension in Programming'.",
          },
          {
            type: "pdf",
            src: asset("images/projects/LAB3/icer-2023-banToUnderstand.pdf"),
            caption:
              "Article review: 'From ”Ban It Till We Understand It” to ”Resistance is Futile”: How University Programming Instructors Plan to Adapt as More Students Use AI Code Generation and Explanation Tools such as ChatGPT and GitHub Copilot.'",
          },
        ],
        architecture: [
          {
            stage: "1. Paper Screening & Ranking",
            detail:
              "Cataloged and ranked computing education papers by relevance to Java OOP scaffolding, starter tests, and lab-test readiness.",
          },
          {
            stage: "2. Article Synthesis",
            detail:
              "Extracted actionable takeaways on self-regulation, debugging feedback loops, and graduated problem decomposition.",
          },
          {
            stage: "3. LaTeX Findings Presentation",
            detail:
              "Translated research findings into faculty-ready LaTeX documentation and directly shaped Lab 3/4 and the practice test.",
          },
        ],
        highlights: [
          {
            prefix: "Shared full findings folder on ",
            linkLabel: "Google Drive",
            linkUrl:
              "https://drive.google.com/drive/folders/1JVfVwa0JQu6ZFrGJo9bICAHd6IV7-gIs?usp=sharing",
            suffix: " alongside faculty presentation materials for Prof. Jackie Wang.",
          },
          "Ranked ICER and computing education articles to prioritize high-impact lab mechanics.",
          "Connected research on code replays and self-regulation directly to JUnit test ordering and manual structure.",
        ],
        challenges: [
          {
            issue:
              "Synthesizing dense academic papers into concrete Java lab changes without overcomplicating student specs.",
            fix: "Grouped findings into short takeaway matrices (what to change, why it helps, and how to verify in JUnit) before writing LaTeX manuals.",
          },
          {
            issue:
              "Keeping LaTeX presentation slides and article reviews readable while tracking multiple papers.",
            fix: "Standardized per-paper notes around core claim, methodology, and classroom applicability.",
          },
        ],
      },
    ],
  },
  {
    slug: "fpga-home-energy-monitor",
    title: "FPGA Home Energy Monitor",
    shortText:
      "Verilog digital HVAC and home energy monitoring controller on an Altera MAX10 LogicalStep FPGA with an on-chip tester.",
    tags: ["Verilog", "FPGA (Altera MAX10)", "Quartus Prime", "Digital Logic", "Waveform Analysis"],
    emoji: "🌡️",
    when: "Summer 2026",
    role: "Digital Systems Designer",
    status: "Complete Lab & Simulation",
    demoUrl: "",
    gallery: [
      {
        src: asset("images/projects/FPGA/fpga_small.mp4"),
        poster: asset("images/projects/FPGA/fpgaImg.jpg"),
        caption: "Altera MAX10 LogicalStep FPGA setup and Quartus simulation waveform for ECE 124 Lab 3",
      },
    ],
    overview:
      "A Verilog HDL home energy monitoring and HVAC climate controller built for ECE 124 (Digital Circuits and Systems) on the Altera MAX10 LogicalStep FPGA. It compares desired or vacation temperature setpoints against a sequential HVAC temperature counter, controls furnace, AC, and blower indicators with door/window interlocks, and includes a combinational on-chip Tester and `ifdef HVAC_SIM simulation ports.",
    problem:
      "Designed to coordinate temperature comparison, sequential counter bounds (0x0 to 0xF), safety sensor overrides, and vacation setpoint switching in hardware while supporting both slow 2 Hz board observation and fast 50 MHz simulation without exhausting FPGA pins.",
    architecture: [
      {
        stage: "1. 4-Bit Magnitude Comparator (Compx1 & Compx4)",
        detail:
          "Four 1-bit dataflow comparators (Compx1) feed a structural/dataflow 4-bit comparator (Compx4) to output A<B, A=B, and A>B cleanly from MSB to LSB.",
      },
      {
        stage: "2. Sequential HVAC Counter & MUX",
        detail:
          "A 2-to-1 4-bit MUX selects between desired_temp (sw[3:0]) and vacation_temp (sw[7:4]) via PB3, while a sequential up/down counter (hvac) starts at 4'b0111 (7) and saturates at 4'b0000 and 4'b1111.",
      },
      {
        stage: "3. Energy Monitor Control, 7-Seg & Tester",
        detail:
          "Energy_Monitor_Control drives furnace_on, at_temp, ac_on, blower_on, and mode/sensor LEDs while respecting door/window open and MC test mode interlocks, alongside 7-segment display multiplexing and a combinational Tester module.",
      },
    ],
    specs: [
      { label: "FPGA / Board", value: "Altera MAX10 (LogicalStep Board)" },
      { label: "HDL & Tools", value: "Verilog HDL, Quartus Prime, ModelSim-Altera" },
      { label: "Clocks & Modes", value: "50 MHz clk (2 Hz board vs. 50 MHz HVAC_SIM)" },
      { label: "I/O & Displays", value: "Switches, Active-Low PBs, 8 LEDs, Dual 7-Segment" },
    ],
    highlights: [
      "Built a two-level hierarchical 4-bit magnitude comparator (Compx1 instantiated four times inside Compx4) using concurrent boolean logic.",
      "Implemented a clocked up/down HVAC temperature counter with clamping at 0x0 and 0xF and parameter-controlled clock selection (hvac_sim).",
      "Used `ifdef HVAC_SIM compiler directives to expose internal hvac_temp for simulation while keeping full pin compatibility when compiling for FPGA download.",
      "Wired an on-chip combinational Tester module (leds[7]) with complete if/else branch assignments to avoid inferred latches.",
    ],
    challenges: [
      {
        issue: "Avoiding inferred latches and pin/clock speed mismatches between simulation and hardware",
        fix: "Assigned all driven signals across every if/else-if/else branch in combinational blocks and gated extra simulation output ports and the 50 MHz vs. 2 Hz clock choice behind `ifdef HVAC_SIM.",
      },
    ],
  },
];

export const hobbies = [
  {
    slug: "sewing",
    emoji: "🧵",
    title: "Sewing",
    pinColor: "#f87171",
    tilt: "-2.5deg",
    shortText: "Sewing plushies, fixing clothes, and making small projects with fabric and thread!",
    description:
      "I recently started to learn how to sew. I wanted to learn in the hopes it would take less time than crocheting, but I deeply underestimated it haha. I have been making some plushies, but also fixing some clohtes, and making small projects!",
    image: asset("images/hobbies/sewing/goose.jpg"),
    photoCaption: "Fabric & machine setup at the sewing table",
    photos: [
      {
        src: asset("images/hobbies/sewing/goose.jpg"),
        caption: "PINK LOVELY GOOSE! First and only plush I have made so far. ",
      },
      {
        src: asset("images/hobbies/sewing/shirt.jpg"),
        caption:
          "Fish shirt! I saw a lot on pintrest and watned to give it a go! I dind't have much fabric hence why it is watermelon and dollaram pillow case fabric haha. Machine and hand sewing!",
      },
      {
        src: asset("images/hobbies/sewing/watCard.jpeg"),
        caption:
          "Made this after I lost my watcard twice in one week after my cardHolder broke twice😭 ",
      },
      {
        src: asset("images/hobbies/sewing/cat.jpg"),
        caption:
          "little monster cat creature I made at the sewing club on campus out of felt!",
      },
      {
        src: asset("images/hobbies/sewing/20230822_140133.jpg"),
        caption: "Airpod Cases I made!",
      },
    ],
  },
  {
    slug: "crocheting",
    emoji: "🧶",
    title: "Crocheting",
    pinColor: "#38bdf8",
    tilt: "2deg",
    shortText: "Amigurumi plushies, cozy yarn textures, and little handmade gifts.",
    description:
      "I love to crochet amigurmi plushies for my family and friend (even though they take forever)!",
    image: asset("images/hobbies/crochet/christmasChicken.jpg"),
    photoCaption: "ChristmasChicken Tree!",
    photos: [
      {
        src: asset("images/hobbies/crochet/christmasChicken.jpg"),
        caption: "Christmas Chicken Tree!",
      },
      {
        src: asset("images/hobbies/crochet/christmasCat.jpg"),
        caption: "Christmas Cat!",
      },
      {
        src: asset("images/hobbies/crochet/christmas.jpg"),
        caption: "Christmas Turtle!",
      },
      {
        src: asset("images/hobbies/crochet/christmasGoose.jpg"),
        caption: "Christmas Goose!",
      },
      {
        src: asset("images/hobbies/crochet/20230822_140133.jpg"),
        caption: "Birthday Turtle!",
      },
      {
        src: asset("images/hobbies/crochet/20230822_140133.jpg"),
        caption: "Flower Turtle!",
      },
      {
        src: asset("images/hobbies/crochet/axoltl.jpg"),
        caption: "Axolotl!",
      },
      {
        src: asset("images/hobbies/crochet/Monkey.jpg"),
        caption: "Monkey!",
      },
      {
        src: asset("images/hobbies/crochet/wizardFrog.jpg"),
        caption: "Wizard Frog!",
      },
      {
        src: asset("images/hobbies/crochet/flowers.jpg"),
        caption: "Flower Friends!",
      },
    ],
  },
  {
    slug: "walking-my-dogs",
    emoji: "🐾",
    title: "Walking my Dogs",
    pinColor: "#facc15",
    tilt: "-1.5deg",
    shortText: "I LOVE KAYLA AND LUCKY!!",
    description: "Kayla is 11, and Lucky is 7! I love them!",
    image: asset("images/hobbies/dogs/1.jpg"),
    photoCaption: "Walk time outdoors with Kayla!",
    photos: [
      {
        src: asset("images/hobbies/dogs/1.jpg"),
        caption: "Walk time outdoors with Kayla",
      },
      {
        src: asset("images/hobbies/dogs/2.jpg"),
        caption: "tug of war: rest vs walk haha",
      },
      {
        src: asset("images/hobbies/dogs/3.jpg"),
        caption: "Pumpkin Patch with Kayla!",
      },
      {
        src: asset("images/hobbies/dogs/4.jpg"),
        caption: "Naughty Lucky..!",
      },
      {
        src: asset("images/hobbies/dogs/5.jpg"),
        caption: "Kayla chilling on my bed like a chill dog ",
      },
      {
        src: asset("images/hobbies/dogs/6.jpg"),
        caption: "Lucky loves to sit on every bench and not come down!",
      },
      {
        src: asset("images/hobbies/dogs/7.JPG"),
        caption: "Puppy Kayla!",
      },
      {
        src: asset("images/hobbies/dogs/8.jpg"),
        caption: "",
      },
    ],
  },
  {
    slug: "monopoly-deal-board-games",
    emoji: "📓",
    title: "MONOPOLY DEAL !!! (Board games!)",
    pinColor: "#c084fc",
    tilt: "2.5deg",
    shortText: "Live Love Laugh Monopoly Deal <3",
    description:
      "I love to play board games, especially Monopoly Deal which I preach to everyone! If you have a fun game to play, let me know, I love to learn new ones!",
    image: asset("images/hobbies/boardGame/1.jpg"),
    photoCaption: "Anywhere and everywhere Monopoly Deal is played!",
    photos: [
      {
        src: asset("images/hobbies/boardGame/1.jpg"),
        caption: "Anywhere and everywhere Monopoly Deal is played!",
      },
      {
        src: asset("images/hobbies/boardGame/2.jpg"),
        caption: "Outdoors on a nice summer day!",
      },
      {
        src: asset("images/hobbies/boardGame/2.2.jpg"),
        caption: "In McDonalds eating a Minecraft meal!",
      },
      {
        src: asset("images/hobbies/boardGame/3.jpg"),
        caption: "In the car at 11pm after McDonalds closes!",
      },
      {
        src: asset("images/hobbies/boardGame/4.jpg"),
        caption: "After a long day of exploring Montreal in our hotel room!",
      },
      {
        src: asset("images/hobbies/boardGame/5.jpg"),
        caption: "During sister Mychaela's breaks at her powerlifting competition!",
      },
      {
        src: asset("images/hobbies/boardGame/6.jpg"),
        caption: "At the mall with Judy during lunch!",
      },
      {
        src: asset("images/hobbies/boardGame/7.jpg"),
        caption: "At Ikea (with the Kpop demon hunter version)!",
      },
      {
        src: asset("images/hobbies/boardGame/8.jpg"),
        caption: "At Cocos during reading week!",
      },
      {
        src: asset("images/hobbies/boardGame/9.jpg"),
        caption: "At Cocos on my birthday with lovely friends!",
      },
      {
        src: asset("images/hobbies/boardGame/10.jpg"),
        caption: "In the hospital while sister Mychaela is waiting to see a doctor!",
      },
      {
        src: asset("images/hobbies/boardGame/12.jpg"),
        caption: "At Starbucks while we wait the rain out!",
      },
      {
        src: asset("images/hobbies/boardGame/13.jpg"),
        caption: "At Wendys after a fun day at Canada's Wonderland!",
      },
      {
        src: asset("images/hobbies/boardGame/14.jpg"),
        caption: "In Toronto during a semester catch-up with Anna (I lost... )",
      },
      {
        src: asset("images/hobbies/boardGame/15.jpg"),
        caption: "With Kayla on a Friday night!",
      },
      {
        src: asset("images/hobbies/boardGame/16.jpg"),
        caption: "AND YOU CAN HAVE ALL OF THIS FUN FOR THE AMAZING PRICE OF $4 AT DOLLARAMA",
      },
      {
        src: asset("images/hobbies/boardGame/18.jpg"),
        caption:
          "Other Games: Played my first game of Twilight Imperium this term (Fall26) -- we did not finsih haha",
      },
      {
        src: asset("images/hobbies/boardGame/17.jpg"),
        caption: "Other Games: Power Grid!",
      },
      {
        src: asset("images/hobbies/boardGame/pointSalad.jpg"),
        caption: "Other Games: Point Salad!",
      },
      {
        src: asset("images/hobbies/boardGame/seq.jpg"),
        caption: "Other Games: Sequence!",
      },
      {
        src: asset("images/hobbies/boardGame/catan.jpg"),
        caption: "Other Games: Catan!",
      },
    ],
  },
];

export const resume = {
  education: [
    {
      what: "BASc. in Computer Engineering (Co-op)",
      where: "University of Waterloo",
      when: "2025 – 2029",
    },
    {
      what: "BSc in Computer Science (Co-op)",
      where: "York University",
      when: "2023 – 2025",
    },
  ],
  skills: [
    "C / C++",
    "Python",
    "JavaScript",
    "Java",
    "KiCad",
    "STM32 / ESP32",
    "Git",
    "OOP",
    "JUnit Testing",
    "Debugging",
    "PCB Design",
    "Funny!",
    "Communication",
    "Problem-Solving",
    "Collaborative",
    "Adaptability"
  ],
};

export const sections = [
  { id: "about", label: "About me" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects", isRoute: true },
  { id: "hobbies", label: "Hobbies", isRoute: true },
  { id: "resume", label: "Resume" },
];