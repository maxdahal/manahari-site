/* The About page content. Started word for word from the published v1 site;
   the journey lines were updated in Nov 2026 so each stop stands on its own. */
export const about = {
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
  "places": [
    {
      "when": "Originally from",
      "place": "Nepal",
      "text": "I’m originally from Nepal.",
      "items": []
    },
    {
      "when": "Until 2018",
      "place": "Louisiana",
      "text": "I started computer science here and earned an associate’s degree at the University of Louisiana at Monroe in 2018.",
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
      "text": "I finished a B.S. in Computer Science at BYU-Idaho. I found UX through campus work as a UX researcher and IT content developer, then a summer internship at Esri.",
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
      "text": "As a UX designer and front-end developer, I designed and built 100+ KU pages and sites, and co-owned the design of the brand site.",
      "items": [
        {
          "when": "Jun 2022 to Apr 2025",
          "title": "UX Designer / Front-End Developer",
          "org": "University of Kansas · Lawrence, KS",
          "text": "Over three years I designed and built 100+ pages and sites across ku.edu, and co-owned the brand site’s layout and design with one other developer. The brand site gave communicators across 20+ departments one place for guidelines and assets.",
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
      "text": "I’m studying human-computer interaction at UNC Chapel Hill and working as a graduate research assistant. I designed Luminary for AppTeamCarolina and a surgical console at Karl Storz.",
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
  /* a line under an award's title, by title (owner-supplied; no applicant
     numbers, since those can't be confirmed) */
  "awardNotes": {
    "Michael Hooker Fellow, UNC Chapel Hill": "A competitive merit fellowship that only a small number of students receive."
  } as Record<string, string>,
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
        "Michael Hooker Fellow, UNC Chapel Hill",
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
