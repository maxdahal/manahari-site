import type { CaseStudy } from "./types";

const I = (src: string, w: number, h: number, alt: string) => ({ src: `/images/${src}`, w, h, alt });

/* Generated from the published v1 case studies, word for word. Images that
   v1 drew in HTML are the captures in /images/v1. */

const SurgicalConsole: CaseStudy = {
  "slug": "surgical-console",
  "title": "Luna Surgical Console",
  "heading": "Luna Surgical Console",
  "short": "UX design at Karl Storz. A robotic surgery console built around operating-room situational awareness and one-second visual checks.",
  "glance": {
    "role": "UX Design Intern, Karl Storz (Summer 2026, 3 months)",
    "domain": "Medical robotics, high-stakes surgical software",
    "problem": "Surgeons and nurses lacked a shared picture of the case during live robotic surgery, and couldn’t tell which arm was throwing an error.",
    "impact": "Case setup cut from 10 to 5 minutes, with under 4 taps per person in simulation runs"
  },
  "problem": "I helped rethink how an operating-room team shares situational awareness around a robotic surgical system, so nurses and residents can understand, communicate and act without breaking the surgeon’s focus.",
  "part": "Designing a robotic surgery console interface focused on operating-room situational awareness and one-second visual checks.",
  "metrics": [
    {
      "value": "10 → 5 min",
      "label": "Case setup time in internal simulation runs"
    },
    {
      "value": "5–10 → <4",
      "label": "Taps per person during setup, down from 5 to 10 clicks"
    },
    {
      "value": "100+",
      "label": "Figma components created and refined across 30+ screens"
    }
  ],
  "caveat": "Internal, exploratory simulation runs of an interactive Figma prototype, with systems engineers and fellow interns, not clinical staff. An early usability signal, not clinical or production evidence. A 12-person summative study with hospital staff was planned and paused when the program ended. To follow NDA and privacy rules, I redrew the screens, changed the arm colors and hid clinical data.",
  "spec": [
    {
      "label": "Organization",
      "value": "Karl Storz / Asensus Surgical"
    },
    {
      "label": "Role",
      "value": "UX Design Intern (3 months)"
    },
    {
      "label": "Timeline",
      "value": "May to August 2026"
    },
    {
      "label": "Team",
      "value": "1 design mentor, 1 clinical supervisor, systems engineers and fellow interns"
    },
    {
      "label": "Scope",
      "value": "Live camera feed editor, console dashboard, case setup and the arm status system"
    },
    {
      "label": "Platform",
      "value": "Console primary display, secondary touch display, tablet and wall display"
    },
    {
      "label": "Outcome",
      "value": "A working interactive prototype cutting case setup from 10 to 5 minutes (under 4 taps per person) in internal simulation runs, plus 100+ Figma components"
    }
  ],
  "sections": [
    {
      "id": "overview",
      "stage": "Overview",
      "title": "The short version",
      "blocks": [
        {
          "type": "split",
          "text": "Luna is the operating system for a robotic surgery console. During a case, the surgeon, two nurses and a biomed engineer work around it from different places, and each sees a different slice of the same surgery.",
          "img": {
            "src": "/images/card-console.webp",
            "w": 1100,
            "h": 619,
            "alt": "The Luna live camera feed editor: numbered pins and a measurement on the video, a timeline, and one labeled tool bar"
          },
          "caption": "The live camera feed editor."
        },
        {
          "type": "p",
          "text": "I designed three connected parts so the whole room shares one picture: arm status, the live camera feed editor and live annotation. I also redesigned case setup so the team can start sooner."
        }
      ]
    },
    {
      "id": "my-role",
      "stage": "Overview",
      "title": "My role",
      "blocks": [
        {
          "type": "p",
          "text": "I was a UX design intern for three months, working with one design mentor, one clinical supervisor, systems engineers and fellow interns."
        },
        {
          "type": "owners",
          "items": [
            {
              "who": "Me",
              "owned": [
                "Problem framing",
                "The designs",
                "Interactive Figma prototype",
                "Simulation runs",
                "Hand-off"
              ]
            },
            {
              "who": "My mentor",
              "owned": [
                "The existing design system",
                "The crawl, walk, run approach"
              ]
            },
            {
              "who": "My clinical supervisor",
              "owned": [
                "Final calls"
              ]
            }
          ]
        },
        {
          "type": "p",
          "text": "I brought evidence and trade-offs to every review. Engineering built some of these designs; which ones is under NDA."
        }
      ]
    },
    {
      "id": "the-arms",
      "stage": "The opportunity",
      "title": "What I saw on the hardware tour",
      "blocks": [
        {
          "type": "p",
          "text": "I started with a hands-on tour of the robotic hardware. Each robotic arm has two physical screens: a touchscreen on the front and a duplicate button display on the back."
        },
        {
          "type": "p",
          "text": "When an arm had a technical fault, staff struggled to tell which arm, and which panel, was throwing the error. So I set out to show each arm’s identity and error state right on the console."
        },
        {
          "type": "armfinder"
        }
      ]
    },
    {
      "id": "the-reframe",
      "stage": "The opportunity",
      "title": "Reframing the brief",
      "blocks": [
        {
          "type": "p",
          "text": "The brief asked for video annotation tools. I reframed the problem: how might we give the whole operating room a shared picture of what the surgeon sees, without making staff decode confusing machine states?"
        },
        {
          "type": "p",
          "text": "I pitched this to my clinical supervisor in plain words. “Video annotation” named one feature. The new goal named an outcome anyone on the team could test a design against."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/luna-shared-awareness.svg",
            "w": 1600,
            "h": 780,
            "alt": "Diagram of three flows. Arm status: arm alerts reach the arm panels, read by the circulating nurse. Video workspace: the recorded case, named by procedure step, reaches the gallery and editor, used by the resident. Live annotation: the surgeon’s video and numbered marks reach the wall monitor, watched by the scrub nurse. All three share one component system, one alert scale and one set of arm colors."
          },
          "caption": "Who needs what, and where it reaches them. Each row is one part of the project."
        }
      ]
    },
    {
      "id": "the-room",
      "stage": "The opportunity",
      "title": "Four roles in four places",
      "blocks": [
        {
          "type": "p",
          "text": "The team’s usability process referenced IEC 62366-1, the usability standard for medical devices. I mapped each role by where they stand and what they need to see."
        },
        {
          "type": "roleroom"
        },
        {
          "type": "p",
          "text": "Only the biomed engineer has time to read dense text. Everyone else works in glances."
        }
      ]
    },
    {
      "id": "the-rule",
      "stage": "The opportunity",
      "title": "The one-second check",
      "blocks": [
        {
          "type": "split",
          "title": "Protect the surgeon’s focus",
          "text": "I watched recordings of past surgeries and saw how short every look away from the feed was. Research on surgical reaction time supports keeping it short: in one simulated microsurgery study, reactions took about a third of a second, and the authors note that surgery “require[s] a fast reaction time” (Pfister et al., 2014). So I set one rule: every check has to work in about a second.",
          "img": {
            "src": "/images/surgical-console-05-flat.webp",
            "w": 952,
            "h": 380,
            "alt": "Diagram: a surgeon looks at the screen for one second"
          },
          "caption": "Source: Pfister et al., “Comparison of Reaction Response Time between Hand and Foot Controlled Devices in Simulated Microsurgical Testing,” BioMed Research International, 2014."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Physical constraints",
              "text": "A dim operating room, a bright endoscope feed, sterile barriers that limit what staff can touch, and fail-safe hardware overrides that must always win."
            }
          ]
        }
      ]
    },
    {
      "id": "the-problems",
      "stage": "The opportunity",
      "title": "Where the old interface broke down",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "Which arm needs help?",
              "text": "Alerts named arms by number, and every message looked the same."
            },
            {
              "term": "Where is that moment?",
              "text": "The editor handled still images only, so finding a moment meant scrubbing through an hour of footage."
            },
            {
              "term": "What is the surgeon pointing at?",
              "text": "The live feed couldn’t be marked, and the surgeon couldn’t free a hand to show anyone."
            },
            {
              "term": "Who goes first?",
              "text": "Case setup ran one person at a time: about 1.5 minutes and 5 to 10 clicks each, and about 10 minutes in all."
            }
          ]
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/surgical-console-01-flat.webp",
              "w": 656,
              "h": 206,
              "alt": "Wireframe of the old alerts list: every message looks the same and names an arm by number. The arms stand beside it, and a dashed line asks which one is arm 2.",
              "caption": "Arm alerts: every message looked the same."
            },
            {
              "src": "/images/surgical-console-02-flat.webp",
              "w": 656,
              "h": 362,
              "alt": "Wireframe of the old gallery: a grid of six still images with filter chips along the top.",
              "caption": "Gallery: still images under filter chips."
            },
            {
              "src": "/images/surgical-console-03-flat.webp",
              "w": 656,
              "h": 362,
              "alt": "Wireframe of the old image editor: a still image on the left, a tools and segments panel on the right, and action buttons along the top.",
              "caption": "Editor: still images only."
            }
          ],
          "cols": 1
        },
        {
          "type": "p",
          "text": "I redrew every “before” as a wireframe, since the originals showed patient video."
        }
      ]
    },
    {
      "id": "phasing",
      "stage": "The strategy",
      "title": "Crawl, walk, run",
      "blocks": [
        {
          "type": "split",
          "text": "Engineering had limited capacity, so I planned the work in my mentor’s crawl, walk, run steps. Each step could be built on its own.",
          "img": {
            "src": "/images/surgical-console-09-flat.webp",
            "w": 952,
            "h": 364,
            "alt": "Diagram: three steps rising from Crawl to Walk to Run"
          },
          "caption": ""
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Crawl",
              "text": "Add basic pin, capture and measure tools to the old editor layout."
            },
            {
              "term": "Walk",
              "text": "Rebuild annotation as its own mode, on a structured six-region console grid."
            },
            {
              "term": "Run",
              "text": "Use one four-color severity scale and one component library on every console and service screen."
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "What waited",
              "text": "Post-operative AI analytics. My mentor, my clinical supervisor and I put fast controls during live surgery first."
            }
          ]
        }
      ]
    },
    {
      "id": "knowns",
      "stage": "The strategy",
      "title": "What we knew, what we assumed, and what we needed to validate",
      "blocks": [
        {
          "type": "ladder",
          "label": "From what we saw to what we only assumed",
          "from": "Seen",
          "to": "Assumed",
          "items": [
            {
              "term": "Observed",
              "text": "The hardware tour and recordings of past surgeries: short glances, arms that were hard to tell apart, alerts competing with anatomy, setup that ran one person at a time."
            },
            {
              "term": "Heard from stakeholders",
              "text": "About 20 conversations with the in-house surgeon, designers, software and hardware engineers, product managers and my clinical supervisor."
            },
            {
              "term": "Engineering constraints",
              "text": "Follow the console’s official UX documentation, keep the feed clear, and fit limited build time."
            },
            {
              "term": "Design hypotheses",
              "text": "Color, word and icon together make arm state readable in a glance. Marks on the wall display give the scrub nurse the surgeon’s view. Parallel setup is faster."
            },
            {
              "term": "Unvalidated assumptions",
              "text": "That engineers and interns in simulation runs stand in for clinical staff under pressure, that voice survives a noisy room, and that clinicians read our wording as meant."
            }
          ]
        }
      ]
    },
    {
      "id": "component-system",
      "stage": "The design",
      "title": "Rules before screens",
      "blocks": [
        {
          "type": "p",
          "text": "Before any full screen, I wrote the rules every part would share."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/console-13-9e8502df90.svg",
            "w": 980,
            "h": 440,
            "alt": "Three states, Running, Warning and Error, each shown by color, by word, by icon, and by all three together"
          },
          "caption": "Each state shown by color, by word, by icon, and all three together."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Severity scale",
              "text": "Green running, amber warning, red error, grey inactive. Cyan is only for an active selection and never means severity."
            },
            {
              "term": "Arm identity",
              "text": "Each physical arm has its own color, shown only as a thin bar along the top edge of its panel, so identity never competes with a warning. The colors on this page are stand-ins."
            },
            {
              "term": "Triple encoding",
              "text": "Every alert uses color, a text label and an icon together, so color-blind staff can read it in a dim room."
            }
          ]
        },
        {
          "type": "p",
          "text": "From those rules I built the parts every screen uses. Each tool has a resting state and an active state. An active tool is a solid block, actions stay outlines, and only Delete is red."
        },
        {
          "type": "gallery",
          "cols": 5,
          "items": [
            {
              "src": "/images/console-02-6d4cfe0c27.svg",
              "w": 112,
              "h": 204,
              "alt": "Draw tool, resting and active",
              "caption": ""
            },
            {
              "src": "/images/console-03-4174205457.svg",
              "w": 112,
              "h": 204,
              "alt": "Pin tool, resting and active",
              "caption": ""
            },
            {
              "src": "/images/console-04-dfcdaea043.svg",
              "w": 112,
              "h": 204,
              "alt": "Measure tool, resting and active",
              "caption": ""
            },
            {
              "src": "/images/console-06-0898b212a4.svg",
              "w": 112,
              "h": 204,
              "alt": "Notes tool, resting and active",
              "caption": ""
            },
            {
              "src": "/images/console-07-4432b6d695.svg",
              "w": 112,
              "h": 204,
              "alt": "Redo action, resting and active",
              "caption": ""
            },
            {
              "src": "/images/console-08-844bd38853.svg",
              "w": 112,
              "h": 204,
              "alt": "Snap action, resting and active",
              "caption": ""
            },
            {
              "src": "/images/console-09-0240aff6ec.svg",
              "w": 112,
              "h": 204,
              "alt": "Clear All Markups action, resting and active",
              "caption": ""
            },
            {
              "src": "/images/console-10-6ae6d92f1e.svg",
              "w": 112,
              "h": 196,
              "alt": "Delete action, resting and active",
              "caption": ""
            },
            {
              "src": "/images/console-11-edf12b671a.svg",
              "w": 112,
              "h": 204,
              "alt": "Duplicate action, resting and active",
              "caption": ""
            },
            {
              "src": "/images/console-12-f1b48348ab.svg",
              "w": 112,
              "h": 204,
              "alt": "Fullscreen action, resting and active",
              "caption": ""
            }
          ]
        },
        {
          "type": "gallery",
          "cols": 2,
          "items": [
            {
              "src": "/images/console-14-53d587ef8d.svg",
              "w": 453,
              "h": 290,
              "alt": "Gallery tab: All, Images and Videos on one track, shown with each one selected",
              "caption": "Gallery tab. All, Images and Videos on one track."
            },
            {
              "src": "/images/console-15-f1c113985a.svg",
              "w": 428,
              "h": 202,
              "alt": "Screenshots panel, closed and open",
              "caption": "Screenshots panel, closed and open."
            },
            {
              "src": "/images/console-16-cec2e33647.svg",
              "w": 428,
              "h": 244,
              "alt": "Captures panel opened as a grid of saved images and clips",
              "caption": "Captures panel, opened as a grid of saved images and clips."
            },
            {
              "src": "/images/console-17-79778c49b0.svg",
              "w": 426,
              "h": 604,
              "alt": "Media popup with two saved clips, each with its procedure step and time",
              "caption": "Media popup."
            }
          ]
        }
      ]
    },
    {
      "id": "arm-status",
      "stage": "The design",
      "title": "Arm status: which arm, in one glance",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "User problem",
              "text": "A nurse needs to know which physical arm needs help, from across the room."
            },
            {
              "term": "Legacy failure",
              "text": "Arms were numbers in a list of identical messages, and the two screens on each arm didn’t match anything on the console."
            },
            {
              "term": "Core insight",
              "text": "Identity and state are two questions. One color can’t answer both."
            },
            {
              "term": "Explored",
              "text": "The three sketches below: a warning label on the video, the whole panel filled with the arm’s color, and a color bar with a dot and a word."
            },
            {
              "term": "Shared awareness",
              "text": "The nurse at the arm and the surgeon at the console read the same arm the same way."
            }
          ]
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/surgical-console-11-flat.webp",
              "w": 656,
              "h": 404,
              "alt": "Sketch A: a warning label with L and force limit sits next to the instrument on the video.",
              "caption": "A · Warning on the picture. Kept."
            },
            {
              "src": "/images/surgical-console-12-flat.webp",
              "w": 656,
              "h": 404,
              "alt": "Sketch B: the whole arm panel is filled with the arm color, and the error dot is red.",
              "caption": "B · Color as a fill. Dropped: it hid the state."
            },
            {
              "src": "/images/surgical-console-13-flat.webp",
              "w": 656,
              "h": 404,
              "alt": "Sketch C: the arm color is a bar along the top edge of the panel. The state shows as a dot and a word.",
              "caption": "C · Color bar, dot and word. Kept."
            }
          ],
          "cols": 3
        },
        {
          "type": "split",
          "flip": true,
          "title": "Decision and trade-off",
          "text": "I kept the arm’s color to a thin top-edge bar and showed state with a dot, a word and an icon. The cost is less arm color on screen. I made the case with pros, cons and test results, and my clinical supervisor made the call.",
          "img": {
            "src": "/images/console-26-279be3c21e.webp",
            "w": 1600,
            "h": 900,
            "alt": "The instruments panel with the arm color as a bar along the top"
          },
          "caption": "Instruments panel: the arm color shows as a plain bar along the top."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Before",
              "text": "“Arm 2 · Force limit exceeded” in a list of identical rows."
            },
            {
              "term": "After",
              "text": "A color bar for which arm, and a dot, word and icon for its state."
            },
            {
              "term": "Trade-off",
              "text": "Less arm color on screen, for a state anyone can read in a second."
            }
          ]
        }
      ]
    },
    {
      "id": "arm-sandbox",
      "stage": "The design",
      "title": "Try the glance test",
      "blocks": [
        {
          "type": "p",
          "text": "Switch between the designs I tested, from the old number-only panels to the final one, and set each arm’s state. Then take the glance test: the screen shows for one second, and you pick the arm that needs help."
        },
        {
          "type": "armpanel"
        }
      ]
    },
    {
      "id": "case-setup",
      "stage": "The design",
      "title": "Case setup: everyone at once",
      "blocks": [
        {
          "type": "p",
          "text": "Setup ran as one sequence of same-size cards, so each person waited for the one before. I turned it into parallel workflows, and every task carries an owner tag, Bedside or Console."
        },
        {
          "type": "p",
          "text": "The old “Start Case” button stayed inactive and didn’t say why. I turned it into a three-state indicator: Tasks outstanding, Blocked (with the reason), and Ready."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/luna-case-setup.svg",
            "w": 1600,
            "h": 720,
            "alt": "Two timelines. Before: bedside, console and authentication run one after another with waiting between them, 5 to 10 clicks each, about 10 minutes in total. After: all three run at the same time with fewer than 4 taps each, about 5 minutes in total."
          },
          "caption": "Schematic. Only the totals and the click counts were measured."
        },
        {
          "type": "casesetup"
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Before",
              "text": "One person at a time: 5 to 10 clicks each, about 10 minutes."
            },
            {
              "term": "After",
              "text": "Everyone at once: fewer than 4 taps each, about 5 minutes in simulation runs."
            },
            {
              "term": "Trade-off",
              "text": "With everyone acting at once, every task has to show its owner."
            }
          ]
        }
      ]
    },
    {
      "id": "video-workspace",
      "stage": "The design",
      "title": "Live camera feed editor: capture now, find it later",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "User problem",
              "text": "The whole surgery records automatically. The surgeon needs to capture a moment without losing orientation, and a resident needs to find it later."
            },
            {
              "term": "Legacy failure",
              "text": "Still images only, filter chips, and a recording state that looked like any other."
            }
          ]
        },
        {
          "type": "split",
          "title": "Core insight",
          "text": "Capture happens by time, and review happens by procedure step. The editor connects the two.",
          "img": {
            "src": "/images/console-20-5fb9ae48d8.webp",
            "w": 1280,
            "h": 720,
            "alt": "The new gallery with a procedures list and All, Images and Videos tabs"
          },
          "caption": "The gallery. Procedures on the left, one track for All, Images and Videos."
        },
        {
          "type": "split",
          "flip": true,
          "title": "Interaction",
          "text": "Six named regions, placed by how often people look and reach. The feed stays clear, and the tool bar is sized for gloves. The surgeon can do by voice anything someone else does by hand (voice existed only in the prototype).",
          "img": {
            "src": "/images/console-21-d36600b9b3.webp",
            "w": 1920,
            "h": 1080,
            "alt": "The live video editor with a back button and breadcrumb at the top, numbered pins and a measurement on the feed, a timeline below, and one tool bar at the bottom"
          },
          "caption": "The editor. Nothing permanent sits on the feed; the timeline and tool bar sit below it."
        },
        {
          "type": "decisions",
          "items": [
            {
              "title": "Captures in a corner player",
              "text": "A compact thumbnail player in the bottom-right corner.",
              "instead": "a sliding drawer that pushed the live feed off center."
            },
            {
              "title": "Numbered pins and in-feed measurements",
              "text": "Pins show numbers (1, 2) on the feed, and measurements show their value right at the anatomy.",
              "instead": "unnumbered pins and a side list."
            },
            {
              "title": "On-demand command log",
              "text": "Speech transcriptions and system replies stay in an expandable drawer.",
              "instead": "text that cluttered the live video."
            },
            {
              "title": "One labeled tool bar",
              "text": "Every tool in one bottom bar, each with a word.",
              "instead": "a side panel of icon tabs."
            },
            {
              "title": "One gallery filter",
              "text": "All, Images and Videos share one track.",
              "instead": "separate filter chips."
            },
            {
              "title": "Recording changed the screen",
              "text": "A red Stop, and the markup tools dim.",
              "instead": "a state that looked like any other."
            }
          ]
        },
        {
          "type": "gallery",
          "cols": 2,
          "items": [
            {
              "src": "/images/console-22-4900e38a87.webp",
              "w": 1600,
              "h": 900,
              "alt": "The live video editor while recording, with a red REC badge and timer, a timeline with markers, Stop and Snap, and a controls rail on the right",
              "caption": "Recording on: the markup tools dim, so nobody edits by accident while recording."
            },
            {
              "src": "/images/console-27-056df30be1.svg",
              "w": 800,
              "h": 450,
              "alt": "Wireframe of the editor in voice standby: a microphone in the center of the feed and the words Voice standby, Waiting for the wake phrase",
              "caption": "Voice standby: the system is awake and waits for the wake phrase."
            }
          ]
        },
        {
          "type": "gallery",
          "cols": 3,
          "more": "See the gallery with each filter",
          "items": [
            {
              "src": "/images/console-23-efa1ebb08d.webp",
              "w": 1600,
              "h": 900,
              "alt": "Gallery showing all media",
              "caption": "Gallery, all media."
            },
            {
              "src": "/images/console-24-662d520da5.webp",
              "w": 1600,
              "h": 900,
              "alt": "Gallery showing images only",
              "caption": "Gallery, images."
            },
            {
              "src": "/images/console-25-76b1a46dd1.webp",
              "w": 1600,
              "h": 900,
              "alt": "Gallery showing videos only",
              "caption": "Gallery, videos."
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Before",
              "text": "Still images, icon tabs and an hour of scrubbing."
            },
            {
              "term": "After",
              "text": "A timeline with recordings and pins, one labeled tool bar, captures named by procedure step."
            },
            {
              "term": "Trade-off",
              "text": "The command log left the screen, so checking a failed command takes one tap."
            }
          ]
        }
      ]
    },
    {
      "id": "live-annotation",
      "stage": "The design",
      "title": "Live annotation: point without letting go",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "User problem",
              "text": "The scrub nurse can’t see what the surgeon points at, and the surgeon’s hands stay on the controllers."
            },
            {
              "term": "Legacy failure",
              "text": "There was no way to mark the live video at all."
            },
            {
              "term": "Core insight",
              "text": "The hard part was the state: in a glance, people must know whether a touch will mark the live video."
            }
          ]
        },
        {
          "type": "versions",
          "items": [
            {
              "tag": "V1",
              "title": "Watch and Annotate segments",
              "text": "Watching isn’t a mode."
            },
            {
              "tag": "V2",
              "title": "A switch in the toolbar",
              "text": "It looked like one more tool."
            },
            {
              "tag": "V3",
              "title": "A floating glass pill",
              "text": "Too prominent over the video."
            },
            {
              "tag": "V4",
              "title": "Tap the pill again to leave",
              "text": "Leaving needs its own control."
            },
            {
              "tag": "V5",
              "title": "Done with a cross icon",
              "text": "A cross means cancel; Done means keep."
            },
            {
              "tag": "V6",
              "title": "A named mode, ended by a check button",
              "text": "The current version.",
              "kept": true
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Decision and trade-off",
              "text": "I replaced five always-on tool buttons in the main dock with one entry point. It slides in a tool rail, lights a cyan border around the feed, and ends with a check button. It costs one more step, and in return no tap leaves a stray mark on live video."
            },
            {
              "term": "Selective wall mirroring",
              "text": "The wall display shows only the camera feed and the marks. Menus and toolbars stay on the console."
            },
            {
              "term": "Fail-safe priority",
              "text": "A critical hardware warning takes visual priority at once, temporarily overriding the markup tools to alert the team."
            }
          ]
        },
        {
          "type": "split",
          "title": "Shared awareness",
          "text": "The surgeon points once and the whole room sees it. Numbered pins mean “pin two” can be called out by voice.",
          "img": {
            "src": "/images/console-18-bceb1fb1ce.webp",
            "w": 1280,
            "h": 720,
            "alt": "The editor with numbered pins 1 and 2 on the video and a 3.27 cm measurement between them"
          },
          "caption": "Pins carry numbers, and the measurement sits on the video."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/luna-annotation-states.svg",
            "w": 1600,
            "h": 760,
            "alt": "State diagram. Live view goes to annotation mode by tap or voice, and back with a check button that keeps the marks. Live view goes to recording and back with Stop. Annotation mode sends video and numbered marks to the wall monitor. A safety alert takes over from any state, above every mark."
          },
          "caption": "The states behind the button. A safety alert outranks all of them."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Before",
              "text": "No way to mark the live feed, and five tool buttons always on."
            },
            {
              "term": "After",
              "text": "A named mode with one way in and one way out, and numbered marks on the wall display."
            },
            {
              "term": "Trade-off",
              "text": "One extra step to enter, for no accidental marks on live video."
            }
          ]
        }
      ]
    },
    {
      "id": "wireframe-to-prototype",
      "stage": "The design",
      "title": "From wireframe to prototype",
      "blocks": [
        {
          "type": "p",
          "text": "I mapped the console into six fixed regions based on reach frequency and one-second visual checks, then built an interactive prototype in Figma to test annotation mode, glove-sized targets, selective wall mirroring, and hardware alert priority."
        },
        {
          "type": "lunaeditor"
        },
        {
          "type": "gallery",
          "cols": 2,
          "items": [
            {
              "src": "/images/console-30-127e4df147.svg",
              "w": 1600,
              "h": 900,
              "alt": "Wireframe of the live video editor",
              "caption": "Early six-region wireframe mapping the live feed, timeline, and bottom toolbar."
            },
            {
              "src": "/images/console-01-7142ae9c81.webp",
              "w": 1600,
              "h": 900,
              "alt": "Prototype of the live video editor in annotation mode",
              "caption": "High-fidelity Figma prototype in annotation mode with numbered pins and measurement."
            }
          ]
        }
      ]
    },
    {
      "id": "testing",
      "stage": "Validation",
      "title": "How I tested it",
      "blocks": [
        {
          "type": "split",
          "flip": true,
          "text": "I ran about 10 internal, exploratory simulation runs on my interactive Figma prototype, with systems engineers and fellow interns. None of them were clinical staff.",
          "img": {
            "src": "/images/console-19-cc6b761fa7.webp",
            "w": 1280,
            "h": 720,
            "alt": "A prototype screen while recording: a red Stop button, the markup tools dimmed, and a timeline along the bottom"
          },
          "caption": "A screen from the prototype: recording on, so the markup tools dim."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Tasks",
              "text": "Starting case setup, taking a surgical capture, and using the live annotation flow."
            },
            {
              "term": "Measures",
              "text": "Time to finish, clicks and steps, errors, and signs of frustration."
            },
            {
              "term": "Voice",
              "text": "Participants read from a script to drive the prototype by voice, so the runs tested the flow, not speech recognition."
            },
            {
              "term": "Heuristic audit",
              "text": "I checked the prototype against Nielsen’s 10 heuristics. Fixed: system status cues, mode exits and triple-encoded alerts. Still open: single-mark undo and merging repeated error logs."
            }
          ]
        },
        {
          "type": "stats",
          "items": [
            {
              "term": "10 → 5 min",
              "text": "case setup time across parallel setup tasks in internal simulation runs"
            },
            {
              "term": "5–10 → <4",
              "text": "taps per person instead of 5 to 10 sequential clicks"
            }
          ]
        }
      ]
    },
    {
      "id": "why-faster",
      "stage": "Validation",
      "title": "Why it got faster",
      "blocks": [
        {
          "type": "compare",
          "tone": "beforeafter",
          "cols": [
            {
              "title": "Too many buttons",
              "items": [
                {
                  "text": "In early drafts I put too many tool buttons on screen, and it caused real visual overload."
                }
              ]
            },
            {
              "title": "Feedback",
              "items": [
                {
                  "text": "My mentor and the systems engineers pushed me to strip away every passive control."
                }
              ]
            },
            {
              "title": "The rule I set",
              "items": [
                {
                  "text": "The screen shows only the single most important action for the current state. Anyone can look at it and see the next step without hunting through tools."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "text": "An early version also broke the console’s official UX documentation, and my clinical supervisor sent it back. I went back to the rules and found a simpler way to the same outcome. The prototype also exposed a tap-through bug, where a tap on a tool could mark the live video, and the mode now blocks it."
        }
      ]
    },
    {
      "id": "limits",
      "stage": "Validation",
      "title": "What this testing could tell us, and what it couldn’t",
      "blocks": [
        {
          "type": "compare",
          "tone": "limits",
          "cols": [
            {
              "title": "Could tell us",
              "items": [
                {
                  "text": "Fewer visible controls and parallel setup cut time and clicks in a controlled run. Every engineer who tried the scripted voice flow preferred it."
                }
              ]
            },
            {
              "title": "Couldn’t tell us",
              "items": [
                {
                  "text": "How clinical staff perform under real pressure, noise and sterile barriers, whether voice recognition holds up in an operating room, or anything about patient safety."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "text": "These times and tap counts are an early signal from internal simulation runs. They aren’t clinical or production evidence."
        }
      ]
    },
    {
      "id": "delivered",
      "stage": "Outcomes",
      "title": "What I delivered",
      "blocks": [
        {
          "type": "stats",
          "items": [
            {
              "term": "30+",
              "text": "console screens brought onto one set of rules, through workflows and user flows"
            },
            {
              "term": "100+",
              "text": "Figma components and variants on one severity scale"
            },
            {
              "term": "10 tasks",
              "text": "in the clinical study protocol, with 9 hypotheses and look-away frequency as the main measure"
            }
          ]
        },
        {
          "type": "list",
          "items": [
            "A working, interactive Figma prototype.",
            "Hand-off docs for engineering."
          ]
        },
        {
          "type": "p",
          "text": "The 30+ and 100+ show how much of the system I consolidated for engineering. They don’t measure product impact."
        }
      ]
    },
    {
      "id": "validated",
      "stage": "Outcomes",
      "title": "What was validated",
      "blocks": [
        {
          "type": "p",
          "text": "The simulation runs above validated prototype usability only. My clinical supervisor said the component system and annotation mode could be the basis for future console software."
        }
      ]
    },
    {
      "id": "to-validate",
      "stage": "Outcomes",
      "title": "What still needs validating",
      "blocks": [
        {
          "type": "p",
          "text": "We planned a formal summative test with 12 hospital staff and paused it when the robotics program ended. The 10-task protocol stands as a finished hand-off for whoever picks it up."
        },
        {
          "type": "todo",
          "label": "Still open",
          "items": [
            {
              "term": "Clinical workflow",
              "text": "Whether clinical staff see the gains the engineers and interns did."
            },
            {
              "term": "Real operating-room conditions",
              "text": "Noise, gloves, sterile barriers, lighting, and the 4 to 6 foot view of the wall display."
            },
            {
              "term": "Safety and regulatory review",
              "text": "A prototype never went through it."
            },
            {
              "term": "Open design work",
              "text": "Single-mark undo, merging repeated error logs, clinical wording for an expert to review, and the Edit button for live annotation."
            }
          ]
        }
      ]
    }
  ],
  "takeaways": [
    {
      "title": "Awareness lives between screens",
      "text": "Each old screen worked alone. The failure sat between them: which arm, who could see what, and who waited on whom. Walking the hardware first exposed it."
    },
    {
      "title": "In high-stakes UI, design the state before the control",
      "text": "Six annotation buttons failed until I defined the mode: how you enter it, how you know you’re in it, and how you leave. After that, the button was the easy part."
    },
    {
      "title": "Show the one action that matters now",
      "text": "My early screens showed every tool. Showing only the action that matters now is what made the prototype faster."
    }
  ],
  actions: [{ label: "Try the glance test", href: "#arm-sandbox", play: true }, { label: "Try the console prototype", href: "#wireframe-to-prototype", play: true }, { label: "Parallel case setup", href: "#case-setup" }],
  years: "2026",
  accent: "#13B3B9",
  cover: I("console-01-7142ae9c81.webp", 1600, 900, "The live video editor in annotation mode, with numbered pins and a 3.27 cm measurement on the feed"),
  card: I("console-20-5fb9ae48d8.webp", 1280, 720, "The gallery with procedures by date and All, Images and Videos tabs"),
};

const KuBrand: CaseStudy = {
  "slug": "ku-brand",
  "title": "KU Brand System",
  "heading": "KU Brand System Modernization",
  "short": "Research, design and frontend for the University of Kansas brand site: one brand hub, plain color tokens and contrast-checked pairing rules for communicators across KU websites that serve 50,000+ people.",
  "glance": {
    "role": "UX Designer & Front-End Developer",
    "domain": "Design systems, university web platform (50,000+ people)",
    "problem": "Brand guidelines sat in PDFs and old pages, so communicators skipped the brand site and asked central marketing instead.",
    "impact": "One brand hub for 20+ departments, and ~1 minute longer page visits across KU sites after IA updates"
  },
  "problem": "KU had brand guidelines, but people couldn’t find them, so they asked central marketing for every logo and hex code.",
  "metrics": [
    {
      "value": "20+",
      "label": "Departments and units pointed to one brand hub"
    },
    {
      "value": "~1 min",
      "label": "Longer page visits across KU sites after navigation and IA updates"
    },
    {
      "value": "17",
      "label": "Brand colors with contrast-checked pairing rules"
    }
  ],
  "caveat": "The brand site is live at brand.ku.edu. The changes in requests and adoption are what central marketing saw after launch; we didn’t measure them with numbers. The color sandbox on this page is my rebuild of the contrast check, not a tool on brand.ku.edu.",
  "spec": [
    {
      "label": "Organization",
      "value": "University of Kansas"
    },
    {
      "label": "Role",
      "value": "UX Designer & Front-End Developer. I co-owned the brand site’s layout and design with one other developer."
    },
    {
      "label": "Timeline",
      "value": "Jun 2022 to Apr 2025"
    },
    {
      "label": "Team",
      "value": "Senior graphic designers, web developers and university marketing leadership"
    },
    {
      "label": "Scope",
      "value": "Design system, information architecture, WCAG contrast rules, Drupal theme tokens"
    },
    {
      "label": "Methods",
      "value": "Interviews, focus groups, A/B tests of early concepts, information architecture, frontend build"
    },
    {
      "label": "Tools",
      "value": "Figma, HTML, CSS, JavaScript, Drupal"
    },
    {
      "label": "Outcome",
      "value": "One brand hub for 20+ departments, fewer routine requests to central marketing, and a contrast-checked color system"
    }
  ],
  "sections": [
    {
      "id": "my-contribution",
      "stage": "TL;DR",
      "title": "My contribution",
      "blocks": [
        {
          "type": "h3",
          "text": "What I did"
        },
        {
          "type": "list",
          "items": [
            "Co-owned the brand site’s layout and design with one other developer",
            "Interviewed Kansans, alumni, students and staff",
            "Mapped and grouped the content into four sections",
            "Ran the four-step wireframe process with the senior graphic designers",
            "Checked the 17-color palette for contrast and wrote the pairing rules",
            "Turned the color names into tokens in the Drupal theme, and built the pages (HTML, CSS, JavaScript)",
            "Designed and built 100+ pages and sites across KU over three years"
          ]
        },
        {
          "type": "h3",
          "text": "The team and others"
        },
        {
          "type": "list",
          "items": [
            "Senior graphic designers, web developers and university marketing leadership, within a rebrand team of 30+"
          ]
        }
      ]
    },
    {
      "id": "the-problem",
      "stage": "Problem",
      "title": "The problem",
      "blocks": [
        {
          "type": "compare",
          "tone": "beforeafter",
          "cols": [
            {
              "title": "Before",
              "items": [
                {
                  "term": "Buried guidelines",
                  "text": "KU had brand guidelines, but they sat in PDFs and outdated web pages."
                },
                {
                  "term": "A site people skipped",
                  "text": "The brand site was hard to navigate, so department communicators went around it. They sent central marketing a steady stream of requests for logos, hex codes and routine site fixes."
                },
                {
                  "term": "Off-brand sites",
                  "text": "Without clear rules close at hand, some departments built pages that drifted from the brand."
                }
              ]
            },
            {
              "title": "Goal",
              "items": [
                {
                  "text": "Rebuild brand.ku.edu as one hub where non-technical staff can find what they need on their own, with accessibility and visual consistency built in."
                }
              ]
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Problem statement",
              "text": "How might we rebuild the KU brand site so campus communicators can find guidelines and assets without asking for help?"
            }
          ]
        }
      ]
    },
    {
      "id": "user-interviews",
      "stage": "Research",
      "title": "Interviews and focus groups",
      "blocks": [
        {
          "type": "split",
          "text": "I talked with Kansans, alumni, students, faculty and staff about identity and traditions, then looked for patterns.",
          "img": {
            "src": "/images/ku-brand-02-b29a48186b.webp",
            "w": 570,
            "h": 407,
            "alt": "Kansans walking together through the Flint Hills prairie"
          },
          "caption": "Photo from the KU Brand Center. It shows the Kansas people and places the interviews were about."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Short talks beat long surveys",
              "text": "Small-group conversations showed where people got stuck finding assets more clearly than surveys did."
            },
            {
              "term": "Pushback on early concepts",
              "text": "Some early concepts got pushback on tone and clutter, which led to layout fixes."
            }
          ]
        }
      ]
    },
    {
      "id": "what-didn-t-work",
      "stage": "Research",
      "title": "What people told us",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "Surveys lacked depth",
              "text": "Many people rushed through them."
            },
            {
              "term": "People liked the old brand",
              "text": "Many preferred the old fonts, colors and logo: status quo bias and the mere exposure effect."
            }
          ]
        }
      ]
    },
    {
      "id": "information-architecture",
      "stage": "Architecture",
      "title": "Information architecture",
      "blocks": [
        {
          "type": "p",
          "text": "I mapped the content people needed most, grouped the guidelines, and turned brand rules into components."
        },
        {
          "type": "tree",
          "root": "brand.ku.edu",
          "groups": [
            {
              "term": "Brand Strategy",
              "items": []
            },
            {
              "term": "Visual Identity",
              "items": [
                "Logos",
                "Color",
                "Type"
              ]
            },
            {
              "term": "Web Components",
              "items": []
            },
            {
              "term": "Downloads",
              "items": [
                "SVG",
                "PNG",
                "EPS"
              ]
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Download cards",
              "text": "Each file got its own card with its formats (SVG, PNG, EPS) and its usage rules."
            },
            {
              "term": "Live color and type",
              "text": "Interactive color swatch cards and live typography previews, right in the brand site."
            }
          ]
        }
      ]
    },
    {
      "id": "new-identity",
      "stage": "Architecture",
      "title": "New identity",
      "blocks": [
        {
          "type": "figure",
          "img": {
            "src": "/images/ku-brand-01-flat.webp",
            "w": 952,
            "h": 296,
            "alt": "Abstract graphic in KU blue, crimson and yellow, with a tower, a grid and simple shapes"
          },
          "caption": "This graphic shows the core elements in the brand colors."
        },
        {
          "type": "p",
          "text": "The refreshed brand became one digital system for logos, colors, type and spacing."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Visual system updates",
              "text": "A tighter type scale, spacing and color tokens."
            },
            {
              "term": "Making the brand easy to use",
              "text": "Content grouped naturally; outdated sections cleaned up."
            }
          ]
        }
      ]
    },
    {
      "id": "the-new-platform",
      "stage": "Architecture",
      "title": "The new platform",
      "blocks": [
        {
          "type": "p",
          "text": "“Towering Toward the Blue”, from KU’s Alma Mater, became the brand platform. We checked each design choice against it."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Bold and clear",
              "text": "Strong type, a visible grid and wide space."
            },
            {
              "term": "Confident and warm",
              "text": "Active voice; words like climb, soar and build."
            },
            {
              "term": "Proud of Kansas",
              "text": "Real campus photos and familiar colors."
            }
          ]
        }
      ]
    },
    {
      "id": "low-fi-to-high-fi",
      "stage": "Alignment",
      "title": "Structure before visuals",
      "blocks": [
        {
          "type": "p",
          "text": "Department heads and other non-designers tend to react to colors, photos and logos before the layout works. So I added detail in four fixed steps, and we didn’t move on until each one was settled."
        },
        {
          "type": "split",
          "text": "The order and size of each block, with no styling.",
          "title": "1 · Boxes",
          "img": {
            "src": "/images/ku-brand-02-flat.webp",
            "w": 992,
            "h": 992,
            "alt": "Boxes-only sketch of the Brand Center home page"
          },
          "caption": "Step 1. Structure only."
        },
        {
          "type": "split",
          "text": "Real navigation, headings and copy in grey: the type scale, the scan path and where buttons go.",
          "title": "2 · Grayscale",
          "img": {
            "src": "/images/ku-brand-03-flat.webp",
            "w": 992,
            "h": 1086,
            "alt": "Wireframe of the Brand Center home page"
          },
          "caption": "Step 2. Real content, still grey.",
          "flip": true
        },
        {
          "type": "split",
          "text": "The holding box and pinpoints from the brand frame, plus photo tone and spacing rhythm.",
          "title": "3 · Brand frames",
          "img": {
            "src": "/images/ku-brand-04-flat.webp",
            "w": 992,
            "h": 1086,
            "alt": "Wireframe of the Brand Center home page with the red holding box and blue pinpoints"
          },
          "caption": "Step 3. The red box and blue dots mark the holding box and pinpoints."
        },
        {
          "type": "split",
          "text": "Production components, asset blocks people can copy from, and interactive pieces, checked against the grey versions.",
          "title": "4 · High fidelity",
          "img": {
            "src": "/images/ku-brand-05-flat.webp",
            "w": 992,
            "h": 1086,
            "alt": "High-fidelity version of the Brand Center home page"
          },
          "caption": "Step 4. Photos and color.",
          "flip": true
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "How it helped sign-off",
              "text": "I used these steps with the senior graphic designers to agree on the reasoning first. They then walked university leadership through the same steps, which kept the review on structure. Leadership approved the site architecture without long arguments about looks."
            }
          ]
        },
        {
          "type": "h3",
          "text": "The same steps on two more pages"
        },
        {
          "type": "p",
          "text": "The same steps for the guideline and downloads pages."
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/ku-brand-06-flat.webp",
              "w": 1008,
              "h": 1040,
              "alt": "Wireframe of a guideline page for color palettes",
              "caption": "Guideline page. A side menu keeps people oriented. Swatches come first, then pairings to use and avoid."
            },
            {
              "src": "/images/ku-brand-07-flat.webp",
              "w": 1008,
              "h": 1040,
              "alt": "Wireframe of the downloads page",
              "caption": "Downloads page. Filters on top, one card per file, and a path to request an official mark."
            }
          ],
          "cols": 2
        }
      ]
    },
    {
      "id": "design-system-decisions",
      "stage": "Accessibility",
      "title": "Tokens and pairing rules",
      "blocks": [
        {
          "type": "p",
          "text": "KU Blue and Crimson fail accessibility checks when they’re paired with the wrong background or used for body text, and older campus sites often paired them that way."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Keep the two core colors",
              "text": "Kansas Blue #0051ba and Crimson #e8000d."
            },
            {
              "term": "Name every color",
              "text": "I replaced raw hex codes with plain role names like Night, Lake and Sky, so everyone used the same words."
            },
            {
              "term": "Pairing rules",
              "text": "I checked every pair in the 17-color palette and wrote which ones to use and which to avoid. Every approved pairing meets WCAG 2.1 AA for body text, and the guide marks the ones that also reach AAA."
            },
            {
              "term": "Never rely on color alone",
              "text": "Links, buttons and states carry a word or a shape as well."
            },
            {
              "term": "Pick type by job",
              "text": "Roc Grotesk and Moret for headlines; Gotham Narrow or Freight Text for body."
            },
            {
              "term": "Use the grid and frames",
              "text": "Square grid units, Fire holding boxes, Lake pinpoints."
            }
          ]
        },
        {
          "type": "kutokens"
        }
      ]
    },
    {
      "id": "color-sandbox",
      "stage": "Accessibility",
      "title": "Color sandbox",
      "blocks": [
        {
          "type": "h3",
          "text": "Try the KU color system yourself"
        },
        {
          "type": "p",
          "text": "On brand.ku.edu the rules are a list of pairs. Here I rebuilt the check as a sandbox: pick any two of the 17 brand colors, or one of the 8 pairs from the system, and see right away whether it passes AA and AAA."
        },
        {
          "type": "kusandbox"
        }
      ]
    },
    {
      "id": "bringing-it-together",
      "stage": "Accessibility",
      "title": "Tokens in the Drupal theme",
      "blocks": [
        {
          "type": "p",
          "text": "With other designers and a developer, I built the logos, type, color tokens and spacing into the brand site. I wrote the color names as CSS custom properties in the Drupal theme, so pages on that theme pick up a change from one place."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Typography",
              "text": "One type scale for every page."
            },
            {
              "term": "Color tokens",
              "text": "Named by role, and checked for contrast."
            },
            {
              "term": "Spacing rules",
              "text": "Tighter and more even."
            }
          ]
        }
      ]
    },
    {
      "id": "testing",
      "stage": "Launch",
      "title": "Testing",
      "blocks": [
        {
          "type": "p",
          "text": "Small focus groups tried early layouts and the old site. Their feedback shaped the hierarchy and the wording."
        },
        {
          "type": "p",
          "text": "Focus groups and A/B tests flagged tone, priority and confusing layouts."
        },
        {
          "type": "list",
          "items": [
            "We changed the tone of the copy.",
            "We changed the order of importance on the pages.",
            "We simplified the layouts that confused people."
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Clean in Figma, hard to use",
              "text": "Real people found some of these layouts confusing."
            }
          ]
        }
      ]
    },
    {
      "id": "the-new-brand-system",
      "stage": "Launch",
      "title": "Launch and what changed",
      "blocks": [
        {
          "type": "figure",
          "img": {
            "src": "/images/ku-brand-01-ff9ed1298f.webp",
            "w": 2200,
            "h": 942,
            "alt": "The KU Brand Center home page hero, with the Campanile against the sky and the brand grid over it"
          },
          "caption": ""
        },
        {
          "type": "p",
          "text": "The site now works two ways: a public showcase of the brand, and a workbench communicators use for daily publishing. KU’s websites serve 50,000+ people."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Fewer routine requests",
              "text": "After launch, central marketing saw fewer requests for logos, hex codes and small site fixes, as staff found them on the brand site."
            },
            {
              "term": "One source of truth",
              "text": "Communicators across 20+ departments and units now go to one place for guidelines, type rules and downloads."
            },
            {
              "term": "More consistent sites",
              "text": "Central marketing saw department sites follow the brand more closely."
            }
          ]
        },
        {
          "type": "p",
          "text": "We didn’t track these with ticket counts or audits. They’re what the marketing team saw, so I don’t put a number on them."
        },
        {
          "type": "link",
          "text": "Visit brand.ku.edu",
          "href": "https://brand.ku.edu"
        }
      ]
    }
  ],
  "takeaways": [
    {
      "title": "Give non-designers a tool, not a PDF",
      "text": "A list of hex codes is easy to ignore. Rules people can test while they work are easier to follow."
    },
    {
      "title": "Settle structure before color",
      "text": "Grey wireframes kept reviews on layout, and the same steps helped leadership sign off."
    },
    {
      "title": "Name things plainly",
      "text": "Plain color names, like Night, Lake and Sky, gave designers and developers the same words."
    },
    {
      "title": "Test outside the design tool",
      "text": "Layouts that look clean in Figma can feel hard to use for real people."
    }
  ],
  "part": "Building an accessible brand hub and design token system for communicators across KU websites that serve 50,000+ people.",
  actions: [{ label: "Play with KU colors", href: "#color-sandbox", play: true }, { label: "Visit brand.ku.edu", href: "https://brand.ku.edu" }],
  years: "2022 to 2025",
  accent: "#0051BA",
  cover: I("ku-brand-05-flat.webp", 992, 1086, "High-fidelity KU Brand Center home page with navigation, hero, and brand guidelines"),
  card: I("ku-brand-05-flat.webp", 992, 1086, "High-fidelity KU Brand Center home page with navigation, hero, and brand guidelines"),
};

const Asians: CaseStudy = {
  "slug": "asians",
  "title": "Asian’s",
  "heading": "Asian’s",
  "short": "Volunteer UX research and design for a Berkeley restaurant: a mobile ordering app guests can use without talking.",
  "problem": "A small family restaurant had no online ordering, and language barriers led to wrong orders. We listened to guests and staff, sketched five early concepts and built a prototype. We tested it with at least ten guests. Then the pandemic closed the restaurant before we built the app.",
  "metrics": [
    {
      "value": "~50",
      "label": "People surveyed"
    },
    {
      "value": "10+",
      "label": "Guests tested the prototype"
    }
  ],
  "caveat": "I built an interactive prototype in Adobe XD. The restaurant closed in the pandemic before the app was built.",
  "spec": [
    {
      "label": "Organization",
      "value": "Asian’s (Berkeley, CA)"
    },
    {
      "label": "Outcome",
      "value": "A prototype for ordering without talking, to stop wrong orders caused by language barriers."
    },
    {
      "label": "Role",
      "value": "UX Researcher & Designer, project lead"
    },
    {
      "label": "Timeline",
      "value": "Fall 2021 to Spring 2022"
    },
    {
      "label": "Methods",
      "value": "Survey (about 50 answers), interviews, card sorting, usability testing"
    },
    {
      "label": "Team",
      "value": "Me, a UX researcher, and a visual designer"
    },
    {
      "label": "Tools",
      "value": "Adobe XD, InVision, Google Forms, Adobe Illustrator"
    },
    {
      "label": "Scope",
      "value": "A mobile ordering app guests can use without talking."
    }
  ],
  "sections": [
    {
      "id": "my-contribution",
      "stage": "TL;DR",
      "title": "My contribution",
      "blocks": [
        {
          "type": "h3",
          "text": "What I did"
        },
        {
          "type": "list",
          "items": [
            "Led the project and the team",
            "Ran the survey and interviews",
            "Built and tested the prototype with 10+ guests",
            "Cut checkout to a simple 2-step confirmation with saved payment methods"
          ]
        },
        {
          "type": "h3",
          "text": "The team and others"
        },
        {
          "type": "list",
          "items": [
            "A UX researcher and a visual designer helped with surveys"
          ]
        }
      ]
    },
    {
      "id": "the-problem",
      "stage": "Problem",
      "title": "The problem",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "Mix-ups happened often",
              "text": "Staff said miscommunication with customers happened often."
            },
            {
              "term": "Already ordering online elsewhere",
              "text": "Many guests used online ordering elsewhere and said it would make ordering here much easier."
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "A guest said",
              "text": "“I’d like to order online because the owner doesn’t speak English, and I’ve gotten the wrong order several times.”"
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "The core constraint",
              "text": "Many guests are not comfortable ordering aloud in English, so the app had to work without talking."
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Problem statement",
              "text": "How might we create a simple mobile ordering app so guests can customize and place orders accurately, without worrying about language?"
            }
          ]
        }
      ]
    },
    {
      "id": "survey",
      "stage": "Research",
      "title": "Survey",
      "blocks": [
        {
          "type": "p",
          "text": "About 50 answers from a short Google Form. Each one led to a design choice."
        },
        {
          "type": "bars",
          "label": "About 50 answers, and the choice each led to",
          "items": [
            {
              "value": 90,
              "term": "Want an app",
              "text": "So: a simple, clear ordering flow."
            },
            {
              "value": 77,
              "term": "Are fine with English only",
              "text": "So: a language selector, for the rest."
            },
            {
              "value": 100,
              "term": "Want popular dishes",
              "text": "So: a Popular Items section."
            },
            {
              "value": 70,
              "term": "Like loyalty rewards",
              "text": "So: a loyalty badge and credits."
            }
          ]
        }
      ]
    },
    {
      "id": "what-guests-needed",
      "stage": "Research",
      "title": "Persona and needs",
      "blocks": [
        {
          "type": "h3",
          "text": "Persona: Emma"
        },
        {
          "type": "p",
          "text": "I created Emma, a non-native English speaker. She loves the restaurant but avoids ordering by phone or in person because of the language barrier."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Favorites",
              "text": "Regular guests want to reorder the same dishes fast."
            },
            {
              "term": "Clear, fair prices",
              "text": "Guests on a budget need to see what they will pay."
            },
            {
              "term": "Easy categories",
              "text": "Food should be simple to browse, without reading long lists."
            },
            {
              "term": "VIP badge and rewards",
              "text": "Regular guests like to feel recognized for coming back."
            }
          ]
        }
      ]
    },
    {
      "id": "card-sorting",
      "stage": "Research",
      "title": "Card sorting",
      "blocks": [
        {
          "type": "p",
          "text": "Card sorting showed four groups. Each became a section of the Menu screen."
        },
        {
          "type": "tree",
          "root": "Menu screen",
          "groups": [
            {
              "term": "Browse the menu",
              "items": [
                "Popular dishes",
                "Categories",
                "Search",
                "Favorites"
              ]
            },
            {
              "term": "Rewards",
              "items": [
                "VIP badge",
                "Credit",
                "Promo code",
                "Invites"
              ]
            },
            {
              "term": "My account",
              "items": [
                "Payment",
                "Cards",
                "Order history",
                "Settings"
              ]
            },
            {
              "term": "Help",
              "items": [
                "Help center",
                "About us",
                "Contact"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "information-architecture",
      "stage": "Research",
      "title": "Information architecture",
      "blocks": [
        {
          "type": "p",
          "text": "Here is how the app is organized."
        },
        {
          "type": "chain",
          "rows": [
            {
              "label": "Get started",
              "steps": [
                "Splash screen",
                "Welcome screen",
                "Language selector",
                "Sign up",
                "Log in"
              ]
            },
            {
              "label": "Ordering flow",
              "steps": [
                "Menu",
                "Cart",
                "Confirm Order",
                "Payment"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "early-sketches",
      "stage": "Concepts",
      "title": "Early sketches",
      "blocks": [
        {
          "type": "p",
          "text": "I sketched five different concepts and showed them to people."
        },
        {
          "type": "concepts",
          "kept": "C",
          "items": [
            {
              "term": "A · Photo grid",
              "text": "Fast to browse, but hid prices."
            },
            {
              "term": "B · Category list",
              "text": "Clear like a paper menu, but plain."
            },
            {
              "term": "C · Popular first",
              "text": "Answered the survey’s ask for recommendations."
            },
            {
              "term": "D · Language first",
              "text": "For guests who struggle with English."
            },
            {
              "term": "E · Guided steps",
              "text": "Almost no reading, but more taps."
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Why familiar patterns",
              "text": "Guests preferred the simplest, most direct option. The final design built on C, Popular first."
            }
          ]
        }
      ]
    },
    {
      "id": "paper-sketches",
      "stage": "Concepts",
      "title": "Paper sketches",
      "blocks": [
        {
          "type": "split",
          "text": "Then I sketched the full flow on paper: splash screen, onboarding, sign up, login, a home screen and a profile.",
          "img": {
            "src": "/images/asians-03-75cd6c1585.webp",
            "w": 1200,
            "h": 1247,
            "alt": "Pencil sketches of six app screens"
          },
          "caption": "My paper sketches of the core screens."
        }
      ]
    },
    {
      "id": "low-fidelity-wireframes",
      "stage": "Concepts",
      "title": "Low-fidelity wireframes",
      "blocks": [
        {
          "type": "p",
          "text": "I mapped every core flow in InVision, from sign up to checkout."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/asians-04-2b3903cca9.webp",
            "w": 2200,
            "h": 1261,
            "alt": "InVision low-fidelity wireframes of the full app flow"
          },
          "caption": "Low-fidelity wireframes in InVision. The orange blocks mark the main actions."
        }
      ]
    },
    {
      "id": "key-decisions",
      "stage": "Design",
      "title": "Key design decisions",
      "blocks": [
        {
          "type": "decisions",
          "items": [
            {
              "title": "One-tap language selector",
              "text": "A language toggle on the first screen, so guests can switch language right away."
            },
            {
              "title": "Popular items up top",
              "text": "Top-rated dishes lead the menu, so new guests decide quickly."
            },
            {
              "title": "Two-step checkout",
              "text": "Confirm, then pay with a saved payment method. No long forms."
            }
          ]
        }
      ]
    },
    {
      "id": "design-system",
      "stage": "Design",
      "title": "Design system",
      "blocks": [
        {
          "type": "p",
          "text": "There was no brand kit, so I built a small system. Orange became the action color: bright, warm and appetizing."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Colors",
              "text": "Orange #FF5200, light orange #FE724C, pink red #FB2D52, green #00B46E, lime #93BC2D, charcoal #272727."
            },
            {
              "term": "Type",
              "text": "Herculanum for the logo and splash; Poppins for headings and body."
            }
          ]
        },
        {
          "type": "split",
          "text": "I looked at food ordering apps with clean layouts and large food photos.",
          "img": {
            "src": "/images/asians-05-0943b9706e.webp",
            "w": 900,
            "h": 1390,
            "alt": "Moodboard of food ordering app screens"
          },
          "caption": "Inspiration from food ordering apps.",
          "flip": true
        }
      ]
    },
    {
      "id": "high-fidelity",
      "stage": "Design",
      "title": "High fidelity",
      "blocks": [
        {
          "type": "p",
          "text": "Orange marks the main actions; a green header keeps the address and cart in view."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/asians-06-f207029491.webp",
            "w": 1682,
            "h": 937,
            "alt": "High-fidelity screens of the Asian’s app"
          },
          "caption": "The full flow in high fidelity."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/asians-07-c40b497de9.webp",
            "w": 1600,
            "h": 675,
            "alt": "Tilted high-fidelity screens on an orange background"
          },
          "caption": "Screens from sign up to the home menu."
        }
      ]
    },
    {
      "id": "sketch-to-design",
      "stage": "Design",
      "title": "Sketch to design",
      "blocks": [
        {
          "type": "p",
          "text": "See how each screen changed from paper sketch to wireframe to final design."
        },
        {
          "type": "h3",
          "text": "Splash"
        },
        {
          "type": "p",
          "text": "The sketch showed only the logo. The final added an orange letter and a short tap hint."
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/asians-08-1be2b366c1.webp",
              "w": 266,
              "h": 520,
              "alt": "Splash paper sketch",
              "caption": "Paper sketch"
            },
            {
              "src": "/images/asians-09-3466da1ce6.webp",
              "w": 297,
              "h": 520,
              "alt": "Splash wireframe",
              "caption": "Wireframe"
            },
            {
              "src": "/images/asians-10-ea541e63fc.webp",
              "w": 384,
              "h": 798,
              "alt": "Splash high-fidelity screen",
              "caption": "Final design"
            }
          ],
          "cols": 3
        },
        {
          "type": "h3",
          "text": "Onboarding"
        },
        {
          "type": "p",
          "text": "The sketch had an image box and one line. The final added an illustration, a tagline, page dots and a Skip button."
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/asians-11-3a3f97d8dd.webp",
              "w": 262,
              "h": 520,
              "alt": "Onboarding paper sketch",
              "caption": "Paper sketch"
            },
            {
              "src": "/images/asians-12-293b9baf06.webp",
              "w": 296,
              "h": 520,
              "alt": "Onboarding wireframe",
              "caption": "Wireframe"
            },
            {
              "src": "/images/asians-13-b4f4814452.webp",
              "w": 390,
              "h": 798,
              "alt": "Onboarding high-fidelity screen",
              "caption": "Final design"
            }
          ],
          "cols": 3
        },
        {
          "type": "h3",
          "text": "Sign up"
        },
        {
          "type": "p",
          "text": "The sketch had three fields and a button. The final added clear labels, an orange sign up button, and Facebook and Google options."
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/asians-14-5189ad6e83.webp",
              "w": 270,
              "h": 520,
              "alt": "Sign up paper sketch",
              "caption": "Paper sketch"
            },
            {
              "src": "/images/asians-15-f427d73b27.webp",
              "w": 292,
              "h": 520,
              "alt": "Sign up wireframe",
              "caption": "Wireframe"
            },
            {
              "src": "/images/asians-16-d488cc30b4.webp",
              "w": 387,
              "h": 798,
              "alt": "Sign up high-fidelity screen",
              "caption": "Final design"
            }
          ],
          "cols": 3
        },
        {
          "type": "h3",
          "text": "Login"
        },
        {
          "type": "p",
          "text": "The sketch had two fields. The final reused the sign up pattern and added Forgot password and social login."
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/asians-17-f753d64808.webp",
              "w": 262,
              "h": 520,
              "alt": "Login paper sketch",
              "caption": "Paper sketch"
            },
            {
              "src": "/images/asians-18-3eb366dd2a.webp",
              "w": 296,
              "h": 520,
              "alt": "Login wireframe",
              "caption": "Wireframe"
            },
            {
              "src": "/images/asians-19-801cb6f5a1.webp",
              "w": 390,
              "h": 798,
              "alt": "Login high-fidelity screen",
              "caption": "Final design"
            }
          ],
          "cols": 3
        },
        {
          "type": "h3",
          "text": "Home"
        },
        {
          "type": "p",
          "text": "The sketch had a popular row and a dish list. The final added a green header with the address, categories, prices, ratings and add buttons."
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/asians-20-d9acb58c8b.webp",
              "w": 258,
              "h": 520,
              "alt": "Home paper sketch",
              "caption": "Paper sketch"
            },
            {
              "src": "/images/asians-21-7826a489b9.webp",
              "w": 298,
              "h": 520,
              "alt": "Home wireframe",
              "caption": "Wireframe"
            },
            {
              "src": "/images/asians-22-2937d5f56f.webp",
              "w": 384,
              "h": 798,
              "alt": "Home high-fidelity screen",
              "caption": "Final design"
            }
          ],
          "cols": 3
        },
        {
          "type": "h3",
          "text": "Profile"
        },
        {
          "type": "p",
          "text": "The sketch had a name and a menu list. The final added a photo, a badge and menu icons."
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/asians-23-8950a618d7.webp",
              "w": 266,
              "h": 520,
              "alt": "Profile paper sketch",
              "caption": "Paper sketch"
            },
            {
              "src": "/images/asians-24-4e225fd653.webp",
              "w": 298,
              "h": 520,
              "alt": "Profile wireframe",
              "caption": "Wireframe"
            },
            {
              "src": "/images/asians-25-ab60ef16b2.webp",
              "w": 384,
              "h": 792,
              "alt": "Profile high-fidelity screen",
              "caption": "Final design"
            }
          ],
          "cols": 3
        }
      ]
    },
    {
      "id": "a-b-testing",
      "stage": "Test",
      "title": "A/B testing",
      "blocks": [
        {
          "type": "p",
          "text": "For each key screen I drew four versions and asked testers which they could use fastest."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Home",
              "text": "Category rows, chips, search first, or a featured dish."
            },
            {
              "term": "Sign up",
              "text": "Three fields, social below, social first, or one question at a time."
            },
            {
              "term": "Onboarding",
              "text": "Image and Skip, full image, three steps, or text only."
            },
            {
              "term": "Checkout",
              "text": "Items, totals, payment first, or one page."
            }
          ]
        },
        {
          "type": "p",
          "text": "Testers also liked the warm color palette."
        }
      ]
    },
    {
      "id": "prototype",
      "stage": "Test",
      "title": "Prototype",
      "blocks": [
        {
          "type": "p",
          "text": "I built the high-fidelity screens into a clickable Adobe XD prototype, so testers could try a real order start to finish."
        },
        {
          "type": "link",
          "text": "Try the prototype",
          "href": "https://xd.adobe.com/view/b17983ec-566c-45c2-9c0c-a748f80b1719-e42a/?fullscreen"
        }
      ]
    },
    {
      "id": "usability-testing",
      "stage": "Test",
      "title": "Usability testing",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "A welcome screen",
              "text": "Testers wanted a friendly introduction before the menu."
            },
            {
              "term": "Address at the top",
              "text": "Testers liked seeing the address at the top of the screen."
            }
          ]
        }
      ]
    },
    {
      "id": "still-unfinished",
      "stage": "Test",
      "title": "Still unfinished",
      "blocks": [
        {
          "type": "p",
          "text": "The app never launched, so I could not measure orders or mistakes. Testing gave early signals only."
        }
      ]
    }
  ],
  "takeaways": [
    {
      "title": "Start with user research",
      "text": "A short survey of about 50 people influenced every major screen."
    },
    {
      "title": "Design from what people say",
      "text": "Language, recommendations and rewards came from guests, not my guesses."
    }
  ],
  "part": "I led a volunteer team to design an ordering app.",
  actions: [{ label: "Try the prototype", href: "https://xd.adobe.com/view/b17983ec-566c-45c2-9c0c-a748f80b1719-e42a/?fullscreen" }],
  years: "2021 to 2022",
  accent: "#FF5200",
  cover: I("asians-07-c40b497de9.webp", 1600, 675, "Tilted high-fidelity screens of the Asian’s app on an orange background"),
};

const Esri: CaseStudy = {
  "slug": "esri",
  "title": "Esri Calcite",
  "heading": "Esri Calcite Design System Documentation",
  "short": "UI/UX design and front-end internship at Esri: an internal documentation website for the Calcite Design System, for designers and developers.",
  "glance": {
    "role": "UI/UX Design & Front-End Intern",
    "domain": "Developer tooling, design system documentation",
    "problem": "Each Calcite component variant lived in its own HTML file, so developers clicked in and out of pages to compare them.",
    "impact": "Users found component variants within 5 seconds instead of nearly a minute, in A/B tests against the old docs"
  },
  "problem": "Esri’s designers and developers had no single website to check how a component behaves, how to use it, or what code to copy.",
  "metrics": [
    {
      "value": "5 sec vs. ~1 min",
      "label": "To find a component variant in A/B tests against the old docs"
    },
    {
      "value": "20+",
      "label": "Designers and developers"
    }
  ],
  "caveat": "Moderated A/B tests with internal designers and developers compared the old single-variant HTML files against my redesign. To follow privacy and NDA rules, I generalized internal component specs.",
  "actions": [
    {
      "label": "Try the one-page docs",
      "href": "#calcite-sandbox",
      "play": true
    }
  ],
  "spec": [
    {
      "label": "Product",
      "value": "Calcite Design System Documentation Site"
    },
    {
      "label": "Organization",
      "value": "Esri (Redlands, CA · Remote)"
    },
    {
      "label": "Role",
      "value": "UI/UX Design & Front-End Intern"
    },
    {
      "label": "Timeline",
      "value": "Summer 2021 (3 months)"
    },
    {
      "label": "Team",
      "value": "I worked daily with 20+ UI/UX designers and front-end engineers"
    }
  ],
  "sections": [
    {
      "id": "the-challenge",
      "stage": "Problem & context",
      "title": "The challenge",
      "blocks": [
        {
          "type": "p",
          "text": "During my internship, the Calcite Design System was changing fast on GitHub and in Figma."
        },
        {
          "type": "p",
          "text": "But designers and developers had no single website to check component behavior, usage rules and code snippets."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Back and forth",
              "text": "Each Calcite component lived in separate single-variant HTML files in Esri’s GitHub repo. To compare sizes, states or variants, a developer opened one page, went back, and opened the next."
            }
          ]
        },
        {
          "type": "p",
          "text": "With no single place to look, people spent extra time checking specs, and teams built the same components differently across web and mobile products."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/esri-02-flat.webp",
            "w": 952,
            "h": 450,
            "alt": "Diagram: separate sources on GitHub and Figma become one documentation site"
          },
          "caption": ""
        }
      ]
    },
    {
      "id": "audience",
      "stage": "Problem & context",
      "title": "Target audience & team dynamics",
      "blocks": [
        {
          "type": "p",
          "text": "The documentation had two audiences with different goals:"
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/esri-03-flat.webp",
            "w": 952,
            "h": 408,
            "alt": "Diagram: two readers, UI/UX designers who want visuals and front-end engineers who want code"
          },
          "caption": ""
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "UI/UX designers",
              "text": "Need visual examples, variant states, layout rules, do’s and don’ts, and accessibility guidance, so products look consistent."
            },
            {
              "term": "Front-end engineers",
              "text": "Need property tables, exact HTML, CSS and JavaScript snippets, and API details, without clutter."
            }
          ]
        },
        {
          "type": "p",
          "text": "Before the site, developers struggled to find answers. They copied outdated component code or asked senior engineers."
        }
      ]
    },
    {
      "id": "core-constraint",
      "stage": "Problem & context",
      "title": "The core constraint",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "The core constraint",
              "text": "The documentation had to serve designers and engineers without making either group read what they didn’t need."
            }
          ]
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/esri-04-flat.webp",
            "w": 952,
            "h": 400,
            "alt": "Diagram: designers and developers both read one documentation page"
          },
          "caption": ""
        },
        {
          "type": "p",
          "text": "It also had to stay easy to maintain as the design system grew."
        }
      ]
    },
    {
      "id": "crawl-walk-run",
      "stage": "Goals & phased execution strategy",
      "title": "Crawl, walk, run",
      "blocks": [
        {
          "type": "p",
          "text": "I had a three-month internship, so I worked in three steps:"
        },
        {
          "type": "phases",
          "items": [
            {
              "tag": "Crawl",
              "title": "Audit & structure",
              "text": "I audited the Calcite components on GitHub and in Figma and listed the gaps, inconsistencies and missing guidelines across 40+ front-end pages."
            },
            {
              "tag": "Walk",
              "title": "Layout & component mechanics",
              "text": "I designed the page layouts in Figma and kept visual guidance apart from code specs."
            },
            {
              "tag": "Run",
              "title": "Build & launch",
              "text": "I built the responsive site in HTML, CSS and JavaScript, and wrote a hand-off guide for the design team."
            }
          ]
        }
      ]
    },
    {
      "id": "four-regions",
      "stage": "System architecture & information layout",
      "title": "Four clear regions",
      "blocks": [
        {
          "type": "p",
          "text": "I brought every variant of a component onto one page, with tabs and side-by-side previews, and split the page into four regions:"
        },
        {
          "type": "anatomy",
          "label": "The four regions of a component page",
          "items": [
            {
              "term": "Header & interactive preview",
              "text": "Component title, description, live interactive preview, and quick status tags."
            },
            {
              "term": "Usage guidelines (do’s & don’ts)",
              "text": "Examples of right and wrong layout, spacing and color."
            },
            {
              "term": "Component API & properties",
              "text": "Tables of the StencilJS properties, attributes, events and slots, next to the live preview states they control."
            },
            {
              "term": "Code snippets & examples",
              "text": "HTML and JavaScript blocks people can copy straight into their code."
            }
          ]
        }
      ]
    },
    {
      "id": "calcite-sandbox",
      "stage": "System architecture & information layout",
      "title": "Try the one-page docs",
      "blocks": [
        {
          "type": "p",
          "text": "Switch between Design and Code, change Appearance, Kind, or Scale, and copy the matching snippet on one page."
        },
        {
          "type": "calcitesandbox"
        }
      ]
    },
    {
      "id": "decision-1",
      "stage": "Key design decisions & technical execution",
      "title": "Decision 1: Separating design guidance from code specs",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "What I did",
              "text": "I gave each component page two views. Designers scanned visual rules and variants; developers switched straight to specs and code."
            },
            {
              "term": "What it replaced",
              "text": "One long page that mixed code and visual guidelines, so everyone scrolled past what they didn’t need."
            }
          ]
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/esri-06-flat.webp",
            "w": 992,
            "h": 364,
            "alt": "Diagram: one component page with a Design view and a Code view to switch between"
          },
          "caption": ""
        }
      ]
    },
    {
      "id": "decision-2",
      "stage": "Key design decisions & technical execution",
      "title": "Decision 2: Show the rules, don’t describe them",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "What I did",
              "text": "I added side-by-side “Do” (green) and “Don’t” (red) cards, each with a short note on one rule."
            },
            {
              "term": "What it replaced",
              "text": "Paragraphs that described visual mistakes instead of showing them."
            }
          ]
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/esri-07-flat.webp",
            "w": 992,
            "h": 364,
            "alt": "Diagram: a Do card with a green check and a Don’t card with a red cross"
          },
          "caption": ""
        }
      ]
    },
    {
      "id": "decision-api",
      "stage": "Key design decisions & technical execution",
      "title": "Decision 3: Matching Figma names to code",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "What I did",
              "text": "Figma component properties and the Web Component prop names didn’t match. I worked with the engineering leads so every Figma variant name matched its code prop, one to one."
            }
          ]
        }
      ]
    },
    {
      "id": "decision-4",
      "stage": "Key design decisions & technical execution",
      "title": "Decision 4: Live previews and copyable code",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "What I did",
              "text": "I built live component previews with one-click copy buttons for the code."
            },
            {
              "term": "What it replaced",
              "text": "Screenshots of code that developers had to retype by hand."
            },
            {
              "term": "Governance and deprecation",
              "text": "I added badges that flag deprecated props, version updates and WCAG fallback styles."
            }
          ]
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/esri-08-flat.webp",
            "w": 992,
            "h": 364,
            "alt": "Diagram: a code snippet with a Copy button"
          },
          "caption": ""
        }
      ]
    },
    {
      "id": "usability-testing",
      "stage": "Testing, discoverability & results",
      "title": "Usability testing & iterative feedback",
      "blocks": [
        {
          "type": "p",
          "text": "I reviewed mockups and ran A/B tests with designers and developers, then refined the navigation and page layouts."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/esri-09-flat.webp",
            "w": 952,
            "h": 364,
            "alt": "Diagram: two page layouts, A and B, compared"
          },
          "caption": ""
        }
      ]
    },
    {
      "id": "measured-impact",
      "stage": "Testing, discoverability & results",
      "title": "Measured impact",
      "blocks": [
        {
          "type": "cuts",
          "before": "Old docs",
          "after": "New site",
          "items": [
            {
              "term": "5 sec vs. ~1 min to find component variants",
              "text": "Reorganized pages and a clearer hierarchy helped people find component variants in seconds instead of nearly a minute, timed in A/B tests against the old docs."
            },
            {
              "term": "No back-and-forth clicks between files",
              "text": "With every variant on one page, comparing them no longer took opening a file, going back, and opening another variation."
            }
          ]
        }
      ]
    }
  ],
  "takeaways": [
    {
      "title": "Internal documentation is a product",
      "text": "When I gave an internal tool the same care as a public product, designers and engineers saved real time."
    },
    {
      "title": "Design for dual audiences",
      "text": "Designers and developers read documentation differently. Pages that serve both, without clutter, are the ones that get used."
    },
    {
      "title": "Build for evolution",
      "text": "A flexible page template made it easy to add new components as the system grew."
    }
  ],
  "part": "Bringing Calcite’s web component docs and StencilJS API reference onto one page per component, so developers stop clicking back and forth.",
  years: "2021",
  accent: "#007AC2",
  cover: I("esri-docs-ui.svg", 1080, 694, "One-page Calcite component documentation UI showing sidebar navigation, Design and Code toggle, live button previews, Do and Don’t guidelines, code snippet, and API properties"),
};

/* Luminary: still in development and under NDA, so the screens are our own
   low-fi wireframes (public/images/luminary-*.svg), labelled as illustrations. */
const Luminary: CaseStudy = {
  "slug": "luminary",
  "title": "Luminary",
  "heading": "Luminary Campus Wayfinding",
  "short": "UX design for Luminary, an AppTeamCarolina iOS app that helps students find accessible routes around the UNC Chapel Hill campus.",
  "glance": {
    "role": "UX Designer, AppTeamCarolina",
    "domain": "Accessible campus navigation, iOS",
    "problem": "Map apps miss what students with mobility needs care about: working elevators, slopes and accessible entrances.",
    "impact": "Accessible routing tested in 50+ student sessions, including students with mobility impairments"
  },
  "problem": "Commercial map apps miss what students with mobility needs care about on campus: working elevators, steep slopes, accessible entrances and construction detours.",
  "metrics": [
    {
      "value": "50+",
      "label": "Student usability testing sessions"
    }
  ],
  "caveat": "Luminary is still in development, so I can’t show its screens. The wireframes on this page are my own illustrations of the flows, not the shipped design.",
  "spec": [
    {
      "label": "Product",
      "value": "Luminary iOS app (AppTeamCarolina)"
    },
    {
      "label": "Organization",
      "value": "University of North Carolina at Chapel Hill"
    },
    {
      "label": "Role",
      "value": "UX Designer"
    },
    {
      "label": "Timeline",
      "value": "September 2025 to May 2026"
    },
    {
      "label": "Team",
      "value": "Collaborating with iOS developers and product leads"
    },
    {
      "label": "Scope",
      "value": "Accessible routing, user research, usability testing, iOS interface design"
    },
    {
      "label": "Tools",
      "value": "Figma"
    }
  ],
  "sections": [
    {
      "id": "problem",
      "stage": "Problem",
      "title": "Problem and accessibility scope",
      "blocks": [
        {
          "type": "p",
          "text": "Getting around a large campus like UNC Chapel Hill is hard for new students, and harder for students with mobility impairments, temporary injuries or visual disabilities."
        },
        {
          "type": "p",
          "text": "Commercial map apps like Google Maps miss campus details that decide whether a route works: working elevators, steep slopes, accessible building entrances and temporary construction detours."
        },
        {
          "type": "route"
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Problem statement",
              "text": "How might we give students real-time, accessible campus navigation that accounts for mobility needs, elevator outages and steep slopes?"
            }
          ]
        }
      ]
    },
    {
      "id": "research",
      "stage": "Research",
      "title": "User research and usability testing",
      "blocks": [
        {
          "type": "p",
          "text": "I ran contextual inquiries, semi-structured interviews and 50+ student usability sessions at locations across campus. Participants included students with mobility impairments, and I also talked with campus accessibility liaisons."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Unannounced obstacles",
              "text": "Students using wheelchairs or crutches often ran into stairs nobody warned them about, or building elevators that were out of service."
            },
            {
              "term": "Hidden entrances",
              "text": "First-year students struggled to find accessible building entrances in the short time between classes."
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Three requirements",
              "text": "From the research I set three requirements: a backup source for elevator status, warnings before steep slopes, and clear directions at the point where a route goes from outdoors to indoors."
            }
          ]
        }
      ]
    },
    {
      "id": "phases",
      "stage": "Design",
      "title": "Phased strategy and route architecture",
      "blocks": [
        {
          "type": "phases",
          "items": [
            {
              "tag": "Phase 1",
              "title": "Route filtering",
              "text": "Accessible route toggles: Wheelchair Accessible, Avoid Steep Slopes and Indoor Elevator Access."
            },
            {
              "tag": "Phase 2",
              "title": "Map interface",
              "text": "Map overlays with elevation markers and pins for accessible entrances."
            },
            {
              "tag": "Phase 3",
              "title": "Turn by turn",
              "text": "Accessible turn-by-turn cards with audio and VoiceOver support."
            }
          ]
        }
      ]
    },
    {
      "id": "decisions",
      "stage": "Design",
      "title": "Key design decisions",
      "blocks": [
        {
          "type": "decisions",
          "items": [
            {
              "title": "Rerouting around obstacles",
              "text": "When someone reports an elevator outage or a construction barrier, a banner appears and the route recalculates on its own."
            },
            {
              "title": "Slope before you walk",
              "text": "A route elevation graph flags steep inclines before students set off."
            },
            {
              "title": "High-contrast direction cards",
              "text": "Large cards that meet WCAG 2.1 AA contrast, stay readable in bright sunlight and work with one hand."
            },
            {
              "title": "Photo waypoints",
              "text": "Landmark photos at confusing junctions, for students who find a map hard to orient by."
            }
          ]
        }
      ]
    },
    {
      "id": "wireframes",
      "stage": "Design",
      "title": "Illustrative wireframes",
      "blocks": [
        {
          "type": "p",
          "text": "Because of the NDA, I drew these low-fidelity wireframes myself to show how the flows work. They are not Luminary’s real screens."
        },
        {
          "type": "gallery",
          "cols": 4,
          "items": [
            {
              "src": "/images/luminary-routes.svg",
              "w": 408,
              "h": 788,
              "alt": "Wireframe of route options: a destination field and toggles for wheelchair accessible, avoid steep slopes and indoor elevator access",
              "caption": "Illustrative wireframe. Route options."
            },
            {
              "src": "/images/luminary-map.svg",
              "w": 408,
              "h": 788,
              "alt": "Wireframe of a campus map with a route and pins marking step-free entrances",
              "caption": "Illustrative wireframe. Map with accessible entrances."
            },
            {
              "src": "/images/luminary-reroute.svg",
              "w": 408,
              "h": 788,
              "alt": "Wireframe of an elevator outage banner over a new route, with a slope graph below",
              "caption": "Illustrative wireframe. Outage reroute and slope graph."
            },
            {
              "src": "/images/luminary-turn.svg",
              "w": 408,
              "h": 788,
              "alt": "Wireframe of a large, high-contrast turn-by-turn card",
              "caption": "Illustrative wireframe. Turn-by-turn card."
            }
          ]
        }
      ]
    },
    {
      "id": "testing",
      "stage": "Test",
      "title": "Testing",
      "blocks": [
        {
          "type": "p",
          "text": "I measured navigation task completion across 50+ student sessions, looking at how fast students picked a route and whether they avoided detours."
        },
        {
          "type": "p",
          "text": "I then refined the user flows and prototypes, and built reusable design-system components and variants that cut interaction steps."
        }
      ]
    }
  ],
  "takeaways": [
    {
      "title": "Accessibility helps everyone",
      "text": "Designing for mobility needs made navigation clearer for all students, including those carrying heavy equipment or walking in bad weather."
    },
    {
      "title": "Real-time accuracy builds trust",
      "text": "A navigation app is only as reliable as its live data. Clear warnings for construction barriers built long-term trust."
    }
  ],
  "part": "Designing accessible, real-time campus navigation for students with mobility needs at UNC Chapel Hill.",
  actions: [{ label: "View wireframes", href: "#wireframes" }],
  years: "2025 to 2026",
  accent: "#4B9CD3",
  cover: I("luminary-cover.svg", 1080, 694, "Three illustrative wireframes of Luminary: route options, a campus map and a turn card"),
  card: I("luminary-cover-dark.svg", 1080, 694, "Three illustrative wireframes of Luminary: route options, a campus map and a turn card"),
};

export const cases: CaseStudy[] = [SurgicalConsole, Luminary, KuBrand, Asians, Esri];
export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
