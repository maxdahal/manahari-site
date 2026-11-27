/* The About page, word for word from the published v1 site. */
export const about = {
  /* the homepage section's one line; the full intro is in the dialog */
  "teaser": "I’m a product designer with frontend engineering depth, from Nepal and finishing my master’s in HCI at UNC Chapel Hill. I like hard problems where mistakes cost a lot.",
  "intro": [
    "I am a product designer with frontend engineering depth and a background in computer science and human-computer interaction, and I am finishing my Master’s degree. I design interfaces that people can trust when they have to decide fast.",
    "I like hard problems where mistakes cost a lot: real-time controls for a robotic surgical console, a university-wide brand system, and accessible campus navigation.",
    "I design and I write frontend code, so I know how a layout choice affects performance, frame rates, accessibility and engineering timelines. Good software gets out of the way so people can focus on their work.",
    "Art is my hobby. Some of my pieces are at the end of the homepage."
  ],
  "facts": [
    {
      "label": "From",
      "value": "Nepal"
    },
    {
      "label": "Based in",
      "value": "the US"
    },
    {
      "label": "Available for",
      "value": "Product designer roles"
    }
  ],
  "journeyTitle": "My journey so far",
  "journeySub": "From Nepal to UNC",
  "places": [
    {
      "when": "Originally from",
      "place": "Nepal",
      "text": "I am originally from Nepal.",
      "items": []
    },
    {
      "when": "Until 2018",
      "place": "Louisiana",
      "text": "Where I started in computer science.",
      "items": [
        {
          "when": "2018",
          "title": "Associate’s degree, Computer Science",
          "org": "University of Louisiana at Monroe"
        }
      ]
    },
    {
      "when": "2018 to 2022",
      "place": "Idaho",
      "text": "I finished my computer science degree and found UX through research work on campus and a summer internship at Esri.",
      "items": [
        {
          "when": "2022",
          "title": "B.S. Computer Science",
          "org": "Brigham Young University-Idaho"
        },
        {
          "when": "Jun to Aug 2021",
          "title": "UI/UX Design and Front-End Intern",
          "org": "Esri · Redlands, CA"
        },
        {
          "when": "Sep 2019 to Jun 2021",
          "title": "UX Researcher and IT Content Developer",
          "org": "BYU-Idaho · Rexburg, ID"
        }
      ]
    },
    {
      "when": "2022 to 2025",
      "place": "Kansas",
      "text": "I designed and built 100+ KU web pages and sites as a UX designer and front-end developer, and co-owned the design of the brand site.",
      "items": [
        {
          "when": "Jun 2022 to Apr 2025",
          "title": "UX Designer / Front-End Developer",
          "org": "University of Kansas · Lawrence, KS",
          "text": "Over three years I designed and built 100+ pages and sites across ku.edu, and co-owned the brand site’s layout and design with one other developer. Traffic across ku.edu grew 30% after launch, a team result with 30+ content designers, marketers and developers.",
          "link": {
            "text": "Read the KU Brand case study",
            "href": "/work/ku-brand"
          }
        }
      ]
    },
    {
      "when": "2025 to now",
      "place": "North Carolina",
      "text": "I’m studying human-computer interaction at UNC Chapel Hill while designing for a surgical console and student apps.",
      "items": [
        {
          "when": "Expected 2027",
          "title": "M.S. Information Science, Human-Computer Interaction",
          "org": "UNC Chapel Hill"
        },
        {
          "when": "Feb 2026 to Present",
          "title": "Graduate Research Assistant",
          "org": "UNC Chapel Hill · Chapel Hill, NC"
        },
        {
          "when": "May to Aug 2026",
          "title": "UX Design Intern",
          "org": "Karl Storz · Morrisville, NC",
          "text": "Three fixes for a robotic surgery console: arm identity, so a nurse can tell which arm needs help; a gallery with a video editor; and live annotation on a second screen."
        },
        {
          "when": "Sep 2025 to May 2026",
          "title": "UX Designer",
          "org": "AppTeamCarolina · Chapel Hill, NC",
          "text": "UX design for Luminary, an iOS app for accessible routes around campus, tested in 50+ student sessions.",
          "link": {
            "text": "Read the Luminary case study",
            "href": "/work/luminary"
          }
        }
      ]
    }
  ],
  "skillsTitle": "Skills & expertise",
  "skills": {
    "Product & UX Design": [
      "Interaction design",
      "Information architecture",
      "Wireframing",
      "Interactive prototyping",
      "User research",
      "Usability testing",
      "Heuristic analysis",
      "WCAG 2.1 accessibility"
    ],
    "Frontend Engineering": [
      "Responsive web development using HTML, CSS, JavaScript, TypeScript, React, Next.js, Drupal, and Framer"
    ],
    "Design Systems & Ops": [
      "Component library architecture",
      "Tokenized color and type scales",
      "Usage rule documentation",
      "Developer hand-off"
    ],
    "Tools": [
      "Figma",
      "Adobe XD",
      "Illustrator",
      "Photoshop",
      "Framer",
      "Git"
    ]
  },
  "recTitle": "Research & recognition",
  "rec": {
    "Research": [
      [
        "Master’s paper",
        "",
        "In progress"
      ],
      [
        "ASIS&T virtual poster",
        "Examining Community Information Environments About AI Data Center Development: A Content Analysis of Local News Coverage",
        "Accepted"
      ],
      [
        "School symposiums",
        "Once",
        "Presented"
      ]
    ],
    "Awards & honors": [
      [
        "Michael Hooker Fellow",
        "",
        "Fall 2025 and Spring 2026"
      ],
      [
        "BYU-Idaho Scholarship",
        "",
        "2019 to 2022"
      ],
      [
        "Emerging Scholar Award",
        "Fall 2017, Spring 2018",
        "Received twice"
      ],
      [
        "Academic Recognition Award",
        "",
        "2016 to 2018"
      ]
    ]
  }
} as const;
