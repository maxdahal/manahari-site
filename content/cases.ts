import type { CaseStudy } from "./types";

const I = (src: string, w: number, h: number, alt: string) => ({ src: `/images/${src}`, w, h, alt });

/* Generated from the published v1 case studies, word for word. Images that
   v1 drew in HTML are the captures in /images/v1. */

const SurgicalConsole: CaseStudy = {
  "slug": "surgical-console",
  "title": "Luna Surgical Console",
  "heading": "Luna Surgical Console",
  "short": "UX design at Karl Storz. How an operating-room team shares one picture of a robotic surgery: arm status, a video workspace and live annotation.",
  "glance": {
    "role": "UX Design Intern, Karl Storz (Summer 2026, 3 months)",
    "domain": "Medical robotics, high-stakes surgical software",
    "problem": "Four people around a robotic surgery each saw a different slice of it, and the surgeon could spare about a second to look away.",
    "impact": "Case setup from about 10 minutes to about 5, in exploratory prototype tests with engineers"
  },
  "problem": "I helped rethink how an operating-room team shares situational awareness around a robotic surgical system, so nurses and residents can understand, communicate and act without breaking the surgeon’s focus.",
  "part": "Arm status, a video workspace and live annotation, designed as one system for the whole room.",
  "metrics": [
    {
      "value": ">50%",
      "label": "Less case-setup time in exploratory prototype tests, about 10 minutes to about 5"
    },
    {
      "value": "<4",
      "label": "Taps per person to finish their part of setup, down from 5 to 10 clicks"
    }
  ],
  "caveat": "Exploratory, moderated tests of a Figma prototype: about 10 simulated sessions with five engineers and one intern, not clinical staff. This is an early usability signal, not clinical or production evidence. To follow NDA and privacy rules, I redrew the screens, changed the arm colors and hid clinical data.",
  "spec": [
    {
      "label": "Organization",
      "value": "Karl Storz / Asensus Surgical"
    },
    {
      "label": "Role",
      "value": "UX Design Intern"
    },
    {
      "label": "Timeline",
      "value": "May to August 2026 (3 months)"
    },
    {
      "label": "Team",
      "value": "My design mentor and clinical supervisor, with software, hardware and clinical engineering, product managers and an in-house surgeon"
    },
    {
      "label": "Scope",
      "value": "Arm status, case setup, the video workspace and gallery, live annotation, and the component system behind them"
    },
    {
      "label": "Platform",
      "value": "Console primary display, secondary touch display, tablet and wall monitor"
    },
    {
      "label": "Deliverables",
      "value": "Workflows and user flows, wireframes, a component library, an interactive Figma prototype, hand-off docs and a test plan"
    }
  ],
  "sections": [
    {
      "id": "overview",
      "stage": "Overview",
      "title": "The short version",
      "blocks": [
        {
          "type": "p",
          "text": "Luna is the operating system for a robotic surgery console. During a case, a surgeon, two nurses and residents work around it from different places, each seeing a different slice of the same surgery. The interface gave them no way to share it."
        },
        {
          "type": "p",
          "text": "Three connected parts fix that: arm status, the video workspace and live annotation. Together they set what each person sees, how the team points at the same thing, and how anyone acts without pulling the surgeon’s eyes off the anatomy."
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
          "text": "UX design intern, working with a design mentor and a clinical supervisor. I owned the framing, the designs for all three parts, the prototype, the sessions and the hand-off. My mentor owned the existing design system and the phasing approach. Final calls sat with my clinical supervisor, so my job was to bring evidence and trade-offs."
        },
        {
          "type": "p",
          "text": "Engineering went on to build some of these designs; which ones is under NDA."
        }
      ]
    },
    {
      "id": "the-room",
      "stage": "The opportunity",
      "title": "One surgery, four views of it",
      "blocks": [
        {
          "type": "figure",
          "img": {
            "src": "/images/luna-shared-awareness.svg",
            "w": 1600,
            "h": 780,
            "alt": "Diagram of three flows. Arm status: arm alerts reach the arm panels, read by the circulating nurse. Video workspace: the recorded case, named by procedure step, reaches the gallery and editor, used by the resident. Live annotation: the surgeon’s video and numbered marks reach the wall monitor, watched by the scrub nurse. All three share one component system, one alert scale and one set of arm colors."
          },
          "caption": "Who needs what, and where it reaches them. Each row is one part of the project."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Surgeon",
              "text": "At the console, hands on the controls. Looks away for about a second."
            },
            {
              "term": "Scrub nurse",
              "text": "Sterile, by the patient, watching the wall monitor from six feet."
            },
            {
              "term": "Circulating nurse",
              "text": "Moves around the room handling equipment alerts and records."
            },
            {
              "term": "Resident",
              "text": "Needs one moment out of hours of recording."
            }
          ]
        },
        {
          "type": "p",
          "text": "Only the biomed engineer, at the machine before or after surgery, has time to read dense text. Everyone else works in glances."
        }
      ]
    },
    {
      "id": "the-problems",
      "stage": "The opportunity",
      "title": "Where the old interface broke down",
      "blocks": [
        {
          "type": "p",
          "text": "The legacy UI broke down in the gaps between screens. Each role held a piece of the picture and couldn’t hand it on."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Which arm needs help?",
              "text": "Alerts named arms by number, and every message looked the same."
            },
            {
              "term": "Where is that moment?",
              "text": "Review handled still images only, so finding a moment meant scrubbing an hour of footage."
            },
            {
              "term": "What is the surgeon pointing at?",
              "text": "The live feed couldn’t be marked, and the surgeon couldn’t free a hand to show anyone."
            },
            {
              "term": "Who goes first?",
              "text": "Case setup ran one person at a time: about 1.5 minutes and 5 to 10 clicks each, about 10 minutes in all."
            }
          ]
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/v1/surgical-console-01.webp",
              "w": 672,
              "h": 222,
              "alt": "Wireframe of the old alerts list: every message looks the same and names an arm by number. The arms stand beside it, and a dashed line asks which one is arm 2.",
              "caption": "Arm alerts: every message looked the same."
            },
            {
              "src": "/images/v1/surgical-console-02.webp",
              "w": 672,
              "h": 378,
              "alt": "Wireframe of the old gallery: a grid of six still images with filter chips along the top.",
              "caption": "Gallery: still images under filter chips."
            },
            {
              "src": "/images/v1/surgical-console-03.webp",
              "w": 672,
              "h": 378,
              "alt": "Wireframe of the old image editor: a still image on the left, a tools and segments panel on the right, and action buttons along the top.",
              "caption": "Editor: still images only."
            }
          ],
          "cols": 1
        },
        {
          "type": "p",
          "text": "Every “before” is a redrawn wireframe, since the originals showed patient video."
        }
      ]
    },
    {
      "id": "the-rule",
      "stage": "The opportunity",
      "title": "The rule above all others",
      "blocks": [
        {
          "type": "split",
          "title": "Protect the surgeon’s focus",
          "text": "Anything that pulls the surgeon’s eyes out of the 3D viewer costs more than any number of clicks. The one-second glance came from watching recordings of past surgeries. Research on surgical reaction time supports keeping it short: in one simulated microsurgery study, reactions took about a third of a second, and the authors note that surgery “require[s] a fast reaction time” (Pfister et al., 2014). So nothing permanent sits on the surgical picture, and safety alerts, like an arm’s force limit, outrank everything in every mode.",
          "img": {
            "src": "/images/v1/surgical-console-05.webp",
            "w": 968,
            "h": 396,
            "alt": "Diagram: a surgeon looks at the screen for one second"
          },
          "caption": "Source: Pfister et al., “Comparison of Reaction Response Time between Hand and Foot Controlled Devices in Simulated Microsurgical Testing,” BioMed Research International, 2014."
        },
        {
          "type": "p",
          "text": "The room added its own limits: a bright endoscope feed where warm UI colors read as anatomy, gloved hands, noise, and a product eight years into development."
        }
      ]
    },
    {
      "id": "reframe",
      "stage": "The strategy",
      "title": "From annotation tools to a shared picture",
      "blocks": [
        {
          "type": "p",
          "text": "The brief asked for video annotation tools. The recordings showed a bigger gap: nobody in the room shared one picture of the surgery. I proposed a plainer goal to my clinical supervisor: help everyone in the room understand what the surgeon sees, without making the surgeon look away. “Video annotation” named a feature; the new goal named an outcome anyone could test a design against."
        },
        {
          "type": "p",
          "text": "It tied the three parts together. Arm status tells the room what the machine is doing, the video workspace keeps what happened findable, and live annotation lets the surgeon point."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/v1/surgical-console-18.webp",
            "w": 968,
            "h": 530,
            "alt": "Diagram: arm identity before the case, the video editor and live annotation during it, the gallery after"
          },
          "caption": "Where each part works: arm status before and during the case, annotation and the editor during it, the gallery after."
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
          "text": "My mentor’s team phases work as crawl, walk, run, so engineering can build each step on its own. Crawl: capture, pin and measure in the old editor layouts. Walk: annotation as its own mode on the new console grid. Run: one alert scale and component library across every screen.",
          "img": {
            "src": "/images/v1/surgical-console-09.webp",
            "w": 968,
            "h": 380,
            "alt": "Diagram: three steps rising from Crawl to Walk to Run"
          },
          "caption": ""
        },
        {
          "type": "h3",
          "text": "What waited"
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Post-operative AI analytics",
              "text": "Deferred, to focus on fast controls during live procedures."
            },
            {
              "term": "3D anatomical reconstruction",
              "text": "Deferred, to keep the main video feed at a high frame rate."
            }
          ]
        },
        {
          "type": "p",
          "text": "We put usability during surgery, awareness and safety ahead of anything after the case."
        }
      ]
    },
    {
      "id": "knowns",
      "stage": "The strategy",
      "title": "What we knew, what we assumed, and what we needed to validate",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "Observed",
              "text": "Recordings of past surgeries: one-second glances, alerts competing with anatomy, setup that ran one person at a time."
            },
            {
              "term": "Heard from stakeholders",
              "text": "About 20 conversations with the in-house surgeon, designers, software and hardware engineers, product managers and my clinical supervisor."
            },
            {
              "term": "Engineering constraints",
              "text": "Keep the feed’s frame rate, follow the console’s official UX documentation, and fit limited build time."
            },
            {
              "term": "Design hypotheses",
              "text": "Redundant color, word and icon make arm state readable in a glance. Marks on the wall monitor give the scrub nurse the surgeon’s view. Parallel setup is faster."
            },
            {
              "term": "Unvalidated assumptions",
              "text": "That engineers in simulated runs stand in for clinical staff under pressure, that voice survives a noisy room, and that clinicians read our wording as meant."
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
          "text": "Before any full screen, I wrote the rules all three parts share: one alert scale (green running, amber warning, red error, grey inactive, cyan only for selection), each arm’s color kept to a thin bar, and solid blocks for active tools."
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
              "text": "Arms were numbers in a list of identical messages."
            },
            {
              "term": "Core insight",
              "text": "Identity and state are two questions; one color can’t answer both."
            },
            {
              "term": "Explored",
              "text": "The three sketches below."
            },
            {
              "term": "Decision and trade-off",
              "text": "The arm’s color shrinks to a thin bar, and state is said three ways: dot, word and icon. That redundancy is deliberate, for color-blind staff and a bright room. The cost is less arm color on screen. I made the case with pros, cons and test results, and my clinical supervisor made the call."
            },
            {
              "term": "Interaction",
              "text": "Warnings attach to the arm on the video, so the surgeon sees them without leaving the feed."
            },
            {
              "term": "Shared awareness",
              "text": "Nurse and surgeon read the same arm the same way."
            }
          ]
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/v1/surgical-console-11.webp",
              "w": 672,
              "h": 420,
              "alt": "Sketch A: a warning label with L and force limit sits next to the instrument on the video.",
              "caption": "A · Warning on the picture. Kept."
            },
            {
              "src": "/images/v1/surgical-console-12.webp",
              "w": 672,
              "h": 420,
              "alt": "Sketch B: the whole arm panel is filled with the arm color, and the error dot is red.",
              "caption": "B · Color as a fill. Dropped: it hid the state."
            },
            {
              "src": "/images/v1/surgical-console-13.webp",
              "w": 672,
              "h": 420,
              "alt": "Sketch C: the arm color is a bar along the top edge of the panel. The state shows as a dot and a word.",
              "caption": "C · Color bar, dot and word. Kept."
            }
          ],
          "cols": 3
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
              "text": "A color bar for which arm; a dot, word and icon for its state."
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
          "text": "Setup was a row of same-size cards in one sequence, so each person waited for the one before. The redesign labels every task with its owner, Bedside or Console, so login, calibration and readiness checks run side by side."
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
          "type": "pairs",
          "items": [
            {
              "term": "Before",
              "text": "One person at a time: 5 to 10 clicks each, about 10 minutes."
            },
            {
              "term": "After",
              "text": "Everyone at once: fewer than 4 taps each, about 5 minutes in prototype runs."
            },
            {
              "term": "Trade-off",
              "text": "With everyone acting at once, every task must show its owner."
            }
          ]
        }
      ]
    },
    {
      "id": "video-workspace",
      "stage": "The design",
      "title": "Video workspace: capture now, find it later",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "User problem",
              "text": "The whole surgery records automatically. The surgeon needs to capture a moment without looking away; a resident needs to find it later."
            },
            {
              "term": "Legacy failure",
              "text": "Still images only, filter chips, and a recording state that looked like any other."
            },
            {
              "term": "Core insight",
              "text": "Capture happens by time; review happens by procedure step. The workspace translates one into the other."
            },
            {
              "term": "Interaction",
              "text": "Six named regions, placed by how often people look and reach: the feed always clear, a tool bar sized for gloves, the timeline below. The surgeon can do by voice anything someone else does by hand (voice existed only in the prototype)."
            },
            {
              "term": "Shared awareness",
              "text": "Captures land in the gallery named by procedure step, so a resident finds a moment by what happened."
            }
          ]
        },
        {
          "type": "decisions",
          "items": [
            {
              "title": "One labeled tool bar",
              "text": "Every tool in one bottom bar, each with a word.",
              "instead": "a side panel of icon tabs."
            },
            {
              "title": "Captures in a corner player",
              "text": "Saved clips open in the bottom right.",
              "instead": "a drawer that pushed the video off center."
            },
            {
              "title": "Voice log on demand",
              "text": "A quiet status indicator; the log opens when needed.",
              "instead": "a chime nobody noticed failing in a noisy room, or a transcript that cluttered the feed."
            }
          ]
        },
        {
          "type": "gallery",
          "items": [
            {
              "src": "/images/console-21-d36600b9b3.webp",
              "w": 1920,
              "h": 1080,
              "alt": "The live video editor with a back button and breadcrumb at the top, numbered pins and a measurement on the feed, a timeline below, and one tool bar at the bottom",
              "caption": "The editor. Nothing permanent on the feed; the timeline and tool bar sit below it."
            },
            {
              "src": "/images/console-20-5fb9ae48d8.webp",
              "w": 1280,
              "h": 720,
              "alt": "The new gallery with a procedures list and All, Images and Videos tabs",
              "caption": "The gallery. Procedures on the left, one track for All, Images and Videos."
            }
          ],
          "cols": 2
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
              "text": "A timeline with recordings and pins, one labeled tool bar, captures named by step."
            },
            {
              "term": "Trade-off",
              "text": "The voice log left the screen, so checking a failed command takes a tap."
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
              "text": "The scrub nurse can’t see what the surgeon points at, and the surgeon’s hands stay on the controls."
            },
            {
              "term": "Legacy failure",
              "text": "There was no way to mark the live video at all."
            },
            {
              "term": "Core insight",
              "text": "The hard part was the state, not the button: in a glance, people must know whether a touch will mark the live video."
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
              "title": "A named mode, ended by a round tick",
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
              "text": "A named mode with three cues (tool rail, cyan edge, banner), left with a round tick that keeps the marks. One more step than an always-on tool, so no tap leaves a stray mark."
            },
            {
              "term": "Interaction",
              "text": "The tablet keeps the tools; the wall monitor gets only video and marks. Pins carry numbers, so “pin two” can be called out by voice."
            },
            {
              "term": "Shared awareness",
              "text": "The surgeon points once and the whole room sees it. Our bar: a mark reaches the main screen within a second."
            }
          ]
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/luna-annotation-states.svg",
            "w": 1600,
            "h": 760,
            "alt": "State diagram. Live view goes to annotation mode by tap or voice, and back with a round tick that keeps the marks. Live view goes to recording and back with Stop. Annotation mode sends video and numbered marks to the wall monitor. A safety alert takes over from any state, above every mark."
          },
          "caption": "The states behind the button. A safety alert outranks all of them."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/v1/surgical-console-16.webp",
            "w": 1008,
            "h": 404,
            "alt": "Wireframe of two screens. A tablet shows the live video with controls and a dashed Edit button that is still to design. A dashed rectangle marks the part that shows on the main screen, which gets the video and the marks only."
          },
          "caption": "Tablet and main screen. The dashed Edit button was still open at hand-off."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Before",
              "text": "No way to mark the live feed."
            },
            {
              "term": "After",
              "text": "A named mode; numbered marks on the wall monitor."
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
      "id": "testing",
      "stage": "Validation",
      "title": "How it was tested",
      "blocks": [
        {
          "type": "p",
          "text": "I built an interactive Figma prototype of annotation, captures, case setup and the gallery, then ran about 10 moderated, simulated sessions with five engineers and one intern. None were clinical staff."
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Main task",
              "text": "Case setup (log in, calibrate, confirm every step is clear), on the old flow and the redesign."
            },
            {
              "term": "Measures",
              "text": "Time, clicks and steps, errors, and signs of frustration."
            },
            {
              "term": "Voice",
              "text": "Participants read from a script to drive the prototype by voice, so sessions tested the flow, not speech recognition."
            },
            {
              "term": "Expert review",
              "text": "Nielsen’s 10 heuristics: 6 addressed, 4 open at hand-off."
            }
          ]
        },
        {
          "type": "stats",
          "items": [
            {
              "term": ">50%",
              "text": "less case-setup time, about 10 minutes to about 5"
            },
            {
              "term": "5–10 → <4",
              "text": "clicks per person for their part of setup, not counting checklist boxes"
            }
          ]
        }
      ]
    },
    {
      "id": "iteration",
      "stage": "Validation",
      "title": "What changed along the way",
      "blocks": [
        {
          "type": "p",
          "text": "The firmest pushback came from the rules. An early version broke the console’s official UX documentation, and my clinical supervisor sent it back. Engineers questioned designs that cost more to build than they returned. Each time I went back to the documentation, found a simpler route to the same outcome, and brought pros and cons instead of preferences. Several iterations didn’t survive."
        },
        {
          "type": "p",
          "text": "Sessions changed the design too. The prototype exposed a tap-through bug, where a tap on a tool could mark the live video; the mode now blocks it."
        }
      ]
    },
    {
      "id": "limits",
      "stage": "Validation",
      "title": "What this testing could tell us, and what it couldn’t",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "Could tell us",
              "text": "Running setup tasks side by side removes waiting and clicks in a controlled run. Every engineer who tried the scripted voice flow preferred it."
            },
            {
              "term": "Couldn’t tell us",
              "text": "How clinical staff perform under real pressure, noise and gloves. Whether voice recognition holds up in an operating room. Anything about patient safety or outcomes."
            }
          ]
        },
        {
          "type": "p",
          "text": "The >50% is an early signal from a prototype tested by engineers. It isn’t clinical or production evidence."
        }
      ]
    },
    {
      "id": "delivered",
      "stage": "Outcomes",
      "title": "What was delivered",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Workflows and user flows consolidating 30+ console screens.",
            "A library of 100+ Figma components and variants on one alert scale.",
            "An interactive Figma prototype.",
            "Hand-off docs and a test plan: 10 tasks, 9 hypotheses, look-away frequency as the main measure."
          ]
        },
        {
          "type": "p",
          "text": "The 30+ and 100+ measure how much of the system moved onto one set of rules, not product impact."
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
          "text": "Prototype usability only: faster setup with fewer clicks, in the sessions above. My clinical supervisor said the component system and annotation mode could be the basis for future console software."
        }
      ]
    },
    {
      "id": "to-validate",
      "stage": "Outcomes",
      "title": "What still needs validating",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "Clinical workflow",
              "text": "Whether clinical staff see the gains engineers did."
            },
            {
              "term": "Real operating-room conditions",
              "text": "Noise, gloves, lighting, the six-foot view."
            },
            {
              "term": "Safety and regulatory review",
              "text": "A prototype never went through it."
            },
            {
              "term": "Open design work",
              "text": "Merging repeated alerts (the biggest risk left), an Undo to build, clinical wording to review, and the annotation Edit button."
            }
          ]
        }
      ]
    }
  ],
  "takeaways": [
    {
      "title": "Awareness lives between screens",
      "text": "Each legacy screen worked alone. The failure sat between them: who could see what, and who waited on whom. Mapping the room first exposed it."
    },
    {
      "title": "In high-stakes UI, design the state before the control",
      "text": "Six annotation buttons failed until the mode was defined: how you enter, know you’re in, and leave. After that, the button was the easy part."
    },
    {
      "title": "Redundancy is a feature when a glance is all you get",
      "text": "Color, word and icon say one thing three times. On a calm screen that’s noise; with one-second glances, it keeps a nurse from reading the wrong arm."
    }
  ],
  actions: [{ label: "Try the glance test", href: "#arm-sandbox", play: true }, { label: "See the early sketches", href: "#arm-status" }],
  years: "2026",
  accent: "#13B3B9",
  cover: I("console-01-7142ae9c81.webp", 1600, 900, "The live video editor in annotation mode, with numbered pins and a 3.27 cm measurement on the feed"),
  card: I("console-20-5fb9ae48d8.webp", 1280, 720, "The gallery with procedures by date and All, Images and Videos tabs"),
};

const KuBrand: CaseStudy = {
  "slug": "ku-brand",
  "title": "KU Brand",
  "heading": "KU Brand",
  "short": "Research, design and frontend for the University of Kansas brand site, part of a campus-wide rebrand across websites serving 50,000+ users. Traffic across ku.edu grew 30% after launch, a team result.",
  "glance": {"role": "UX Designer & Front-End Developer", "domain": "Design systems, university web platform (50,000+ people)", "problem": "After KU’s rebrand, people struggled to find brand guidelines and assets.", "impact": "+30% traffic across ku.edu after launch, a team result of the rebrand"},
  "problem": "KU refreshed its identity, and its brand site had to catch up. People struggled to find guidelines and assets on the old site.",
  "metrics": [
    {
      "value": "+30%",
      "label": "Traffic across ku.edu after launch (a team result)"
    },
    {
      "value": "100+",
      "label": "Pages and sites I designed and built across KU"
    }
  ],
  "caveat": "A new brand site for KU communicators and campus partners, live at brand.ku.edu. The traffic numbers are a team result of the campus-wide rebrand, not mine alone.",
  "spec": [
    {
      "label": "Organization",
      "value": "University of Kansas"
    },
    {
      "label": "Role",
      "value": "UX Designer / Front-End Developer. I co-owned the brand site’s layout and design with one other developer."
    },
    {
      "label": "Timeline",
      "value": "Jan 2023 to Apr 2024"
    },
    {
      "label": "Methods",
      "value": "Interviews, focus groups, A/B tests of early concepts, information architecture, frontend build"
    },
    {
      "label": "Team",
      "value": "Brand site: me and one other developer. The wider rebrand: 30+ content designers, marketers and developers"
    },
    {
      "label": "Tools",
      "value": "Figma, HTML, CSS, JavaScript, Drupal"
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
            "Co-owned the brand site’s layout and design; one other developer and I ran the site",
            "Designed and built 100+ pages and sites across KU over three years",
            "Interviewed Kansans, alumni, students and staff",
            "Mapped and grouped the content",
            "Designed and built the pages (HTML, CSS, JavaScript)",
            "Built frontend components in Drupal with the web teams"
          ]
        },
        {
          "type": "h3",
          "text": "The team and others"
        },
        {
          "type": "list",
          "items": [
            "A team of 30+ content designers, marketers and developers"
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
              "term": "An outdated site",
              "text": "The old brand site did not match the new identity."
            },
            {
              "term": "Hard to find things",
              "text": "KU Communicators had trouble finding clear guidelines and updated assets."
            }
          ]
        },
        {
          "type": "pairs",
          "items": [
            {
              "term": "Goal",
              "text": "Build a brand site that reflects the new identity and makes guidelines and assets easy to find."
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
          "type": "pairs",
          "items": [
            {
              "term": "Four core sections",
              "text": "Brand Strategy, Visual Identity (logos, color and type), Web Components, and Downloads."
            },
            {
              "term": "Download cards",
              "text": "Each file got a clear card with its formats (SVG, PNG, EPS) and its usage rules."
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
            "src": "/images/v1/ku-brand-01.webp",
            "w": 968,
            "h": 312,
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
      "id": "design-system-decisions",
      "stage": "Architecture",
      "title": "Design system decisions",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "Keep the two core colors",
              "text": "Kansas Blue #0051ba and Crimson #e8000d."
            },
            {
              "term": "Name every color",
              "text": "Plain names like Night, Lake and Sky."
            },
            {
              "term": "Never rely on color alone",
              "text": "Every pairing passed a WCAG contrast check."
            },
            {
              "term": "Pick type by job",
              "text": "Roc Grotesk and Moret for headlines; Gotham Narrow or Freight Text for body."
            },
            {
              "term": "Use the grid and frames",
              "text": "Square grid units, Fire holding boxes, Lake pinpoints."
            },
            {
              "term": "Write in the brand voice",
              "text": "Active voice, present or future tense."
            }
          ]
        }
      ]
    },
    {
      "id": "color-sandbox",
      "stage": "Architecture",
      "title": "Color sandbox",
      "blocks": [
        {
          "type": "h3",
          "text": "Try the KU color system yourself"
        },
        {
          "type": "p",
          "text": "Pick any two of the 17 brand colors, or one of the 8 pairs from the system, and see whether it passes the same contrast check we used."
        },
        {
          "type": "kusandbox"
        }
      ]
    },
    {
      "id": "low-fi-to-high-fi",
      "stage": "Design",
      "title": "Low-fi to high-fi",
      "blocks": [
        {
          "type": "p",
          "text": "I added detail one layer at a time, keeping early steps grey so we discussed structure before color."
        },
        {
          "type": "split",
          "text": "Boxes and labels only: the order and size of each block.",
          "title": "1 · Boxes only",
          "img": {
            "src": "/images/v1/ku-brand-02.webp",
            "w": 1008,
            "h": 1008,
            "alt": "Boxes-only sketch of the Brand Center home page"
          },
          "caption": "Step 1. Structure only."
        },
        {
          "type": "split",
          "text": "Real navigation, headings and copy, to check the hierarchy.",
          "title": "2 · Grey wireframe",
          "img": {
            "src": "/images/v1/ku-brand-03.webp",
            "w": 1008,
            "h": 1102,
            "alt": "Wireframe of the Brand Center home page"
          },
          "caption": "Step 2. Real content, still grey.",
          "flip": true
        },
        {
          "type": "split",
          "text": "The holding box and pinpoints from the brand frame.",
          "title": "3 · Brand frame",
          "img": {
            "src": "/images/v1/ku-brand-04.webp",
            "w": 1008,
            "h": 1102,
            "alt": "Wireframe of the Brand Center home page with the red holding box and blue pinpoints"
          },
          "caption": "Step 3. The red box and blue dots mark the holding box and pinpoints."
        },
        {
          "type": "split",
          "text": "Photos and brand color, checked against the grey versions.",
          "title": "4 · High fidelity",
          "img": {
            "src": "/images/v1/ku-brand-05.webp",
            "w": 1008,
            "h": 1102,
            "alt": "High-fidelity version of the Brand Center home page"
          },
          "caption": "Step 4. Photos and color.",
          "flip": true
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
              "src": "/images/v1/ku-brand-06.webp",
              "w": 1024,
              "h": 1056,
              "alt": "Wireframe of a guideline page for color palettes",
              "caption": "Guideline page. A side menu keeps people oriented. Swatches come first, then pairings to use and avoid."
            },
            {
              "src": "/images/v1/ku-brand-07.webp",
              "w": 1024,
              "h": 1056,
              "alt": "Wireframe of the downloads page",
              "caption": "Downloads page. Filters on top, one card per file, and a path to request an official mark."
            }
          ],
          "cols": 2
        }
      ]
    },
    {
      "id": "bringing-it-together",
      "stage": "Design",
      "title": "Bringing it together",
      "blocks": [
        {
          "type": "p",
          "text": "With other designers and a developer, I built the logos, type, color tokens and spacing into every page."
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
              "text": "Cleaned up and named."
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
      "stage": "Test & launch",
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
      "stage": "Test & launch",
      "title": "Launch",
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
          "text": "Traffic across ku.edu grew 30% after launch. KU’s websites serve 50,000+ people."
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
      "title": "Test outside the design tool",
      "text": "Layouts that look clean in Figma can feel hard to use for real people."
    },
    {
      "title": "Short conversations beat surveys",
      "text": "Small talks gave clearer insights; people rushed through long surveys."
    },
    {
      "title": "Keep early wireframes grey",
      "text": "So we discussed structure before color."
    },
    {
      "title": "Name things plainly",
      "text": "Plain color names, like Night, Lake and Sky, so everyone used the same words."
    }
  ],
  "part": "I talked with Kansans about what KU meant to them, then helped turn the new identity into a design system and a brand site for campus partners.",
  actions: [{ label: "Play with KU colors", href: "#color-sandbox", play: true }, { label: "Visit brand.ku.edu", href: "https://brand.ku.edu" }],
  years: "2023 to 2024",
  accent: "#0051BA",
  cover: I("ku-brand-01-ff9ed1298f.webp", 2200, 942, "The KU Brand Center home page hero, with the Campanile against the sky and the brand grid over it"),
  card: I("card-ku-brand.webp", 2000, 856, "The Campanile against a blue sky inside the KU brand grid"),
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
          "type": "pairs",
          "items": [
            {
              "term": "90% want an app",
              "text": "So: a simple, clear ordering flow."
            },
            {
              "term": "77% are fine with English only",
              "text": "So: a language selector, for the rest."
            },
            {
              "term": "100% want popular dishes",
              "text": "So: a Popular Items section."
            },
            {
              "term": "70% like loyalty rewards",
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
          "type": "pairs",
          "items": [
            {
              "term": "Browse the menu",
              "text": "Popular dishes, categories, search, favorites."
            },
            {
              "term": "Rewards",
              "text": "VIP badge, credit, promo code, invites."
            },
            {
              "term": "My account",
              "text": "Payment, cards, order history, settings."
            },
            {
              "term": "Help",
              "text": "Help center, about us, contact."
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
          "type": "pairs",
          "items": [
            {
              "term": "Get started",
              "text": "Splash screen, welcome screen, language selector, sign up, log in."
            },
            {
              "term": "Ordering flow",
              "text": "Menu → Cart → Confirm Order → Payment"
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
          "text": "I sketched five very different concepts and showed them to people."
        },
        {
          "type": "pairs",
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
  "heading": "Calcite Design System Documentation",
  "short": "UI/UX design and front-end internship at Esri: an internal documentation website for the Calcite Design System, for designers and developers.",
  "glance": {"role": "UI/UX Design & Front-End Intern", "domain": "Developer tooling, design system documentation", "problem": "Designers and developers had no single place to check how a Calcite component behaves and what code to copy.", "impact": "50%+ better content discoverability for 20+ designers and developers"},
  "problem": "Esri’s designers and developers had no single website to check how a component behaves, how to use it, or what code to copy.",
  "metrics": [
    {
      "value": "50%+",
      "label": "Improvement in content discoverability"
    },
    {
      "value": "20+",
      "label": "Designers and developers"
    }
  ],
  "caveat": "The 50%+ comes from A/B tests that timed how long people took to find content in the previous documentation (plain HTML with little cleanup) and in my design. To follow privacy and NDA rules, I generalized internal metrics and unreleased component specs.",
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
          "type": "p",
          "text": "With no single place to look, people spent extra time checking specs, and teams built the same components differently across web and mobile products."
        },
        {
          "type": "figure",
          "img": {
            "src": "/images/v1/esri-02.webp",
            "w": 968,
            "h": 466,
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
            "src": "/images/v1/esri-03.webp",
            "w": 968,
            "h": 424,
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
            "src": "/images/v1/esri-04.webp",
            "w": 968,
            "h": 416,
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
          "type": "pairs",
          "items": [
            {
              "term": "Crawl (audit & structure)",
              "text": "I audited the Calcite components on GitHub and in Figma and listed the gaps, inconsistencies and missing guidelines across 40+ front-end pages."
            },
            {
              "term": "Walk (layout & component mechanics)",
              "text": "I designed the page layouts in Figma, with a clear hierarchy that kept visual guidance apart from code specs."
            },
            {
              "term": "Run (build & launch)",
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
          "text": "To make each component page easy to scan, I split it into four regions:"
        },
        {
          "type": "pairs",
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
              "text": "Tables of props, slots, events and default values for developers."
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
            "src": "/images/v1/esri-06.webp",
            "w": 1008,
            "h": 380,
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
            "src": "/images/v1/esri-07.webp",
            "w": 1008,
            "h": 380,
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
            "src": "/images/v1/esri-08.webp",
            "w": 1008,
            "h": 380,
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
            "src": "/images/v1/esri-09.webp",
            "w": 968,
            "h": 380,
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
          "type": "pairs",
          "items": [
            {
              "term": "50%+ improvement in content discoverability",
              "text": "Reorganized pages and a clearer hierarchy helped people find specs and code snippets much faster."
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
  "part": "I maintained the team’s internal documentation: 40+ front-end pages that bring the already-built Calcite components together in one place.",
  years: "2021",
  accent: "#007AC2",
  cover: I("card-esri.png", 1080, 694, "The four regions of a Calcite component documentation page"),
};

/* Luminary: still in development and under NDA, so the screens are our own
   low-fi wireframes (public/images/luminary-*.svg), labelled as illustrations. */
const Luminary: CaseStudy = {
  "slug": "luminary",
  "title": "Luminary",
  "heading": "Luminary Campus Navigation",
  "short": "UX design for Luminary, an AppTeamCarolina iOS app that helps students find accessible routes around the UNC Chapel Hill campus.",
  "glance": {"role": "UX Designer, AppTeamCarolina", "domain": "Accessible campus navigation, iOS", "problem": "Map apps miss what students with mobility needs care about: working elevators, slopes and accessible entrances.", "impact": "Accessible routing tested in 50+ student sessions"},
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
          "text": "I ran semi-structured interviews and more than 50 student usability testing sessions at locations across campus."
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
        }
      ]
    },
    {
      "id": "phases",
      "stage": "Design",
      "title": "Phased strategy and route architecture",
      "blocks": [
        {
          "type": "pairs",
          "items": [
            {
              "term": "Phase 1 · Route filtering",
              "text": "Accessible route toggles: Wheelchair Accessible, Avoid Steep Slopes and Indoor Elevator Access."
            },
            {
              "term": "Phase 2 · Map interface",
              "text": "Map overlays with elevation markers and pins for accessible entrances."
            },
            {
              "term": "Phase 3 · Turn by turn",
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
              "text": "Large, high-contrast cards that stay readable in bright sunlight and work with one hand."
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
  "part": "I designed accessible routing for a campus navigation app and tested it in 50+ student sessions.",
  actions: [{ label: "View wireframes", href: "#wireframes" }],
  years: "2025 to 2026",
  accent: "#4B9CD3",
  cover: I("luminary-cover.svg", 1080, 694, "Three illustrative wireframes of Luminary: route options, a campus map and a turn card"),
  card: I("luminary-cover-dark.svg", 1080, 694, "Three illustrative wireframes of Luminary: route options, a campus map and a turn card"),
};

export const cases: CaseStudy[] = [SurgicalConsole, Luminary, KuBrand, Asians, Esri];
export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
