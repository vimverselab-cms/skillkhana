/* =========================================================================
   COURSE DATA
   =========================================================================
   HOW TO ADD A COURSE
   ------------------
   Copy one object below, paste it at the end of the array (before the last
   "]"), then change the values. Keep every property so nothing breaks.

   REQUIRED: id, title, type, category, instructor, image, price, duration,
             lessons, level, language, rating, students, features,
             curriculum, description.

   type      : "Recorded" | "Live Zoom" | "Bundle"
   batch     : only for "Live Zoom" and "Bundle" courses
   oldPrice  : optional — shows as struck-through with a discount badge
   featured  : true puts the course at the top of "Popular" sorting

   IMAGES: any URL works. If it fails to load, the browser falls back to the
   local SVG in assets/img/. You can also point `image` directly at a local
   file, e.g. "/assets/img/my-course.svg".
   ========================================================================= */

const COURSES = [
  {
    id: "freelancing-101",
    title: "Freelancing Masterclass: From Zero to First Client",
    type: "Recorded",
    category: "Freelancing",
    instructor: "Tanvir Ahmed",
    image: "https://picsum.photos/seed/freelancing101/800/500",
    price: 2490,
    oldPrice: 4500,
    duration: "14 hours",
    lessons: 52,
    level: "Beginner",
    language: "Bangla",
    rating: 4.9,
    students: 1240,
    features: [
      "52 HD video lessons (lifetime access)",
      "Fiverr & Upwork profile setup walkthrough",
      "Proposal + client message templates",
      "Private WhatsApp support group",
      "Completion certificate"
    ],
    curriculum: [
      {
        module: "Getting Started",
        lessons: [
          "What freelancing really is in 2025",
          "Choosing a service you can actually sell",
          "Setting up your workspace and tools"
        ]
      },
      {
        module: "Building a Winning Profile",
        lessons: [
          "Fiverr gig anatomy that converts",
          "Upwork profile + specialised profiles",
          "Portfolio with zero paid clients"
        ]
      },
      {
        module: "Getting Your First Order",
        lessons: [
          "Writing proposals that get replies",
          "Pricing your first three orders",
          "Handling revisions without burnout"
        ]
      },
      {
        module: "Scaling Up",
        lessons: [
          "Raising your rates safely",
          "Client communication scripts",
          "Getting paid in Bangladesh (Payoneer, bank, Wise)"
        ]
      }
    ],
    description:
      "A complete, no-fluff freelancing course built for Bangladeshi beginners. You will pick a service, build a profile that clients trust, send proposals that get answered, and close your first order — with templates you can copy on day one.",
    featured: true
  },
  {
    id: "graphic-design-live",
    title: "Graphic Design with Photoshop — Live Zoom Batch",
    type: "Live Zoom",
    category: "Design",
    instructor: "Nusrat Jahan",
    image: "https://picsum.photos/seed/graphicdesignlive/800/500",
    price: 3500,
    oldPrice: 5000,
    duration: "8 live classes + 12h recordings",
    lessons: 24,
    level: "Beginner",
    language: "Bangla",
    rating: 4.8,
    students: 460,
    batch: {
      name: "Batch 12 — Evening",
      startDate: "2026-01-10",
      schedule: "Sat & Tue, 9:00 PM",
      seatsLeft: 7
    },
    features: [
      "8 live classes on Zoom (2 hours each)",
      "Class recordings for 6 months",
      "Weekly design assignments with feedback",
      "Free Photoshop resource pack",
      "Certificate after final project"
    ],
    curriculum: [
      {
        module: "Class 1–2: Photoshop Foundations",
        lessons: [
          "Interface, canvas and layers",
          "Selection, masking and smart objects",
          "Live practice: social media post"
        ]
      },
      {
        module: "Class 3–4: Typography & Colour",
        lessons: [
          "Font pairing rules that always work",
          "Colour theory for branding",
          "Live practice: logo lockup"
        ]
      },
      {
        module: "Class 5–6: Real Client Work",
        lessons: [
          "Flyer and poster layout",
          "Product mockups and retouching",
          "Live practice: client brief simulation"
        ]
      },
      {
        module: "Class 7–8: Portfolio & Pricing",
        lessons: [
          "Building a Behance portfolio",
          "Pricing local vs international clients",
          "Final project presentation"
        ]
      }
    ],
    description:
      "Learn Photoshop live with Nusrat — small batch, real feedback, real client briefs. Every class is recorded so you never lose a session, and the WhatsApp group stays active while you build your portfolio.",
    featured: true
  },
  {
    id: "digital-marketing-bundle",
    title: "Digital Marketing Bundle — Recorded + Live Coaching",
    type: "Bundle",
    category: "Marketing",
    instructor: "Rafid Hasan",
    image: "https://picsum.photos/seed/digitalmarketingbundle/800/500",
    price: 4990,
    oldPrice: 8200,
    duration: "20 hours + 6 live sessions",
    lessons: 68,
    level: "Intermediate",
    language: "Bangla",
    rating: 4.9,
    students: 890,
    batch: {
      name: "Coaching Batch 05",
      startDate: "2026-01-18",
      schedule: "Friday, 8:00 PM",
      seatsLeft: 12
    },
    features: [
      "Full recorded course (68 lessons)",
      "6 live coaching calls on Zoom",
      "Facebook & Google Ads campaign audits",
      "Monthly ad-creative swipe file",
      "Private support group + certificate"
    ],
    curriculum: [
      {
        module: "Module 1: Marketing Foundations",
        lessons: [
          "Customer research and offer design",
          "Funnel mapping for small budgets",
          "Landing page principles"
        ]
      },
      {
        module: "Module 2: Facebook & Instagram Ads",
        lessons: [
          "Business Manager setup done right",
          "Campaign structure and budgets",
          "Creative testing framework",
          "Reading the Ads Manager reports"
        ]
      },
      {
        module: "Module 3: Google & YouTube",
        lessons: [
          "Search intent and keyword planning",
          "Performance Max basics",
          "YouTube ad formats"
        ]
      },
      {
        module: "Module 4: Live Coaching",
        lessons: [
          "Live audit: your Facebook campaign",
          "Live audit: your landing page",
          "Scaling and retention strategy"
        ]
      }
    ],
    description:
      "The full recorded marketing course plus six live Zoom coaching calls where Rafid audits your actual campaigns. Best value if you want to run ads for your own business or for clients.",
    featured: true
  },
  {
    id: "web-dev-react",
    title: "Modern Web Development with React",
    type: "Recorded",
    category: "Development",
    instructor: "Sadia Rahman",
    image: "https://picsum.photos/seed/webdevreact/800/500",
    price: 3990,
    oldPrice: 6500,
    duration: "28 hours",
    lessons: 96,
    level: "Intermediate",
    language: "Bangla",
    rating: 4.8,
    students: 720,
    features: [
      "96 lessons with source code",
      "Four portfolio projects",
      "Git & deployment included",
      "Lifetime updates",
      "Private WhatsApp support group"
    ],
    curriculum: [
      {
        module: "JavaScript Refresher",
        lessons: [
          "ES6+ you actually use",
          "Async, promises and fetch",
          "Modules and tooling"
        ]
      },
      {
        module: "React Core",
        lessons: [
          "Components, props and state",
          "Hooks in depth (useState, useEffect, useMemo)",
          "Forms and controlled inputs",
          "Routing with React Router"
        ]
      },
      {
        module: "Real Projects",
        lessons: [
          "Project 1: Task manager",
          "Project 2: Movie search app",
          "Project 3: E-commerce cart",
          "Project 4: Dashboard with charts"
        ]
      },
      {
        module: "Ship It",
        lessons: [
          "Building for production",
          "Deploying to Netlify and Vercel",
          "Writing a CV that gets interviews"
        ]
      }
    ],
    description:
      "Go from JavaScript basics to shipping real React apps. Every module ends with a project you can push to GitHub and show clients or recruiters, with code reviews available in the support group.",
    featured: false
  },
  {
    id: "spoken-english-live",
    title: "Spoken English for Freelancers — Live Zoom",
    type: "Live Zoom",
    category: "English",
    instructor: "Farhana Karim",
    image: "https://picsum.photos/seed/spokenenglishlive/800/500",
    price: 1990,
    oldPrice: 3000,
    duration: "10 live classes",
    lessons: 20,
    level: "Beginner",
    language: "Bangla + English",
    rating: 4.7,
    students: 380,
    batch: {
      name: "Batch 08 — Weekend",
      startDate: "2026-01-24",
      schedule: "Friday & Saturday, 6:00 PM",
      seatsLeft: 5
    },
    features: [
      "10 live Zoom classes (90 minutes)",
      "Recordings for 3 months",
      "Speaking practice pairs",
      "Client call role-plays",
      "WhatsApp voice-note feedback"
    ],
    curriculum: [
      {
        module: "Weeks 1–2: Confidence First",
        lessons: [
          "Breaking the fear of speaking",
          "Everyday sentences you need",
          "Pronunciation basics"
        ]
      },
      {
        module: "Weeks 3–4: Client Conversations",
        lessons: [
          "Discovery call language",
          "Explaining delays politely",
          "Negotiating price on a call"
        ]
      },
      {
        module: "Week 5: Interviews & Wrap-up",
        lessons: [
          "Interview answers that sound natural",
          "Live mock interview",
          "Your 30-day practice plan"
        ]
      }
    ],
    description:
      "Small-batch live speaking practice designed for freelancers and job seekers. You will talk in every single class, get corrected on the spot, and rehearse the exact conversations clients and interviewers ask.",
    featured: false
  },
  {
    id: "video-editing-premiere",
    title: "Video Editing with Premiere Pro",
    type: "Recorded",
    category: "Design",
    instructor: "Imran Chowdhury",
    image: "https://picsum.photos/seed/videoeditingpremiere/800/500",
    price: 2990,
    oldPrice: 4800,
    duration: "16 hours",
    lessons: 58,
    level: "Beginner",
    language: "Bangla",
    rating: 4.8,
    students: 610,
    features: [
      "58 lessons + project files",
      "Reels, YouTube and ad formats",
      "Colour grading and sound design",
      "Lifetime access",
      "Certificate of completion"
    ],
    curriculum: [
      {
        module: "Premiere Basics",
        lessons: [
          "Interface and project setup",
          "Cutting and trimming like a pro",
          "Timeline shortcuts that save hours"
        ]
      },
      {
        module: "Storytelling & Pace",
        lessons: [
          "Hook, retention, payoff",
          "B-roll and jump cuts",
          "Adding captions and text animation"
        ]
      },
      {
        module: "Look & Sound",
        lessons: [
          "Colour correction vs grading",
          "Noise removal and mixing",
          "Music selection and ducking"
        ]
      },
      {
        module: "Client Work",
        lessons: [
          "Export settings per platform",
          "Pricing and delivery workflow",
          "Full client project start to finish"
        ]
      }
    ],
    description:
      "Everything you need to edit client-ready videos in Premiere Pro. Built around short-form content and YouTube, with a complete client project so you can see the full workflow end to end.",
    featured: false
  },
  {
    id: "excel-data-live",
    title: "Excel & Data Analysis — Live Zoom Cohort",
    type: "Live Zoom",
    category: "Office Skills",
    instructor: "Mahmudul Islam",
    image: "https://picsum.photos/seed/exceldatalive/800/500",
    price: 2490,
    oldPrice: 3800,
    duration: "6 live classes",
    lessons: 18,
    level: "Beginner",
    language: "Bangla",
    rating: 4.6,
    students: 275,
    batch: {
      name: "Cohort 03 — Corporate Prep",
      startDate: "2026-02-02",
      schedule: "Mon & Wed, 8:30 PM",
      seatsLeft: 15
    },
    features: [
      "6 live classes + recordings",
      "Real company datasets",
      "Pivot table and dashboard labs",
      "Interview question bank",
      "Certificate after assessment"
    ],
    curriculum: [
      {
        module: "Class 1–2: Excel That Gets You Hired",
        lessons: [
          "Formulas every job expects",
          "VLOOKUP, INDEX-MATCH, XLOOKUP",
          "Cleaning messy data"
        ]
      },
      {
        module: "Class 3–4: Analysis",
        lessons: [
          "Pivot tables in practice",
          "Charts that actually communicate",
          "Conditional formatting dashboards"
        ]
      },
      {
        module: "Class 5–6: Career",
        lessons: [
          "Dashboard build-along",
          "Interview case study practice",
          "Presenting findings to a manager"
        ]
      }
    ],
    description:
      "A practical, job-focused Excel cohort. You will work on real company datasets, build a dashboard live with the instructor, and rehearse the Excel test questions that appear in Bangladeshi corporate interviews.",
    featured: false
  },
  {
    id: "youtube-mastery-bundle",
    title: "YouTube Growth Bundle — Course + Live Reviews",
    type: "Bundle",
    category: "Marketing",
    instructor: "Sabrina Akter",
    image: "https://picsum.photos/seed/youtubemasterybundle/800/500",
    price: 3990,
    oldPrice: 6900,
    duration: "11 hours + 4 live sessions",
    lessons: 44,
    level: "Intermediate",
    language: "Bangla",
    rating: 4.7,
    students: 530,
    batch: {
      name: "Creator Batch 04",
      startDate: "2026-02-08",
      schedule: "Sunday, 7:00 PM",
      seatsLeft: 9
    },
    features: [
      "Recorded YouTube growth course",
      "4 live channel audit calls",
      "Thumbnail + title template pack",
      "Monetisation checklist",
      "Private creator group"
    ],
    curriculum: [
      {
        module: "Strategy",
        lessons: [
          "Choosing a niche you can sustain",
          "Channel positioning and branding",
          "The first 30 videos plan"
        ]
      },
      {
        module: "Content That Gets Clicked",
        lessons: [
          "Titles and thumbnails as a pair",
          "Retention editing patterns",
          "Script structures by format"
        ]
      },
      {
        module: "Live Audits",
        lessons: [
          "Live audit: channel 1",
          "Live audit: channel 2",
          "Monetisation and sponsorships"
        ]
      }
    ],
    description:
      "A recorded growth course plus four live Zoom audits of real student channels. You get the framework, then Sabrina looks at your channel and tells you exactly what to fix next.",
    featured: false
  },
  {
    id: "ui-ux-figma",
    title: "UI/UX Design with Figma",
    type: "Recorded",
    category: "Design",
    instructor: "Nusrat Jahan",
    image: "https://picsum.photos/seed/uiuxfigma/800/500",
    price: 3290,
    oldPrice: 5200,
    duration: "18 hours",
    lessons: 62,
    level: "Beginner",
    language: "Bangla",
    rating: 4.9,
    students: 815,
    features: [
      "62 lessons with Figma files",
      "Mobile app + website case study",
      "Design system walkthrough",
      "Portfolio review in WhatsApp group",
      "Lifetime access"
    ],
    curriculum: [
      {
        module: "Figma Fundamentals",
        lessons: [
          "Frames, auto layout, constraints",
          "Components and variants",
          "Prototyping and handoff"
        ]
      },
      {
        module: "UX Thinking",
        lessons: [
          "User research on a budget",
          "Wireframes and user flows",
          "Usability testing basics"
        ]
      },
      {
        module: "Portfolio Project",
        lessons: [
          "Case study structure",
          "Mobile app design end to end",
          "Presenting your work"
        ]
      }
    ],
    description:
      "Learn Figma properly and build one strong case study you can put straight into your portfolio. Focused on the skills local and international clients actually pay for.",
    featured: false
  },
  {
    id: "content-writing",
    title: "Content Writing & Copywriting for Clients",
    type: "Recorded",
    category: "Writing",
    instructor: "Ayesha Siddika",
    image: "https://picsum.photos/seed/contentwriting/800/500",
    price: 1890,
    oldPrice: 2900,
    duration: "9 hours",
    lessons: 34,
    level: "Beginner",
    language: "Bangla",
    rating: 4.6,
    students: 410,
    features: [
      "34 focused lessons",
      "50+ copy templates",
      "SEO writing checklist",
      "Client email scripts",
      "Certificate of completion"
    ],
    curriculum: [
      {
        module: "Writing That Sells",
        lessons: [
          "Clarity over cleverness",
          "Headlines and hooks",
          "Landing page copy structure"
        ]
      },
      {
        module: "SEO Content",
        lessons: [
          "Keyword research basics",
          "Structuring an article",
          "Editing for search intent"
        ]
      },
      {
        module: "Getting Clients",
        lessons: [
          "Portfolio without experience",
          "Pitching on LinkedIn and cold email",
          "Pricing per word vs per project"
        ]
      }
    ],
    description:
      "A compact course for anyone who can write a clear sentence and wants to get paid for it. Templates, checklists, and a simple client-acquisition system you can run from your phone.",
    featured: false
  }
];

/* Expose to every page + helper lookups. */
window.COURSES = COURSES;

window.getCourseById = function (id) {
  return COURSES.find(function (c) {
    return c.id === id;
  });
};

/** Unique category list, used by the filter tabs. */
window.getCategories = function () {
  var seen = {};
  var out = [];
  COURSES.forEach(function (c) {
    if (!seen[c.category]) {
      seen[c.category] = true;
      out.push(c.category);
    }
  });
  return out.sort();
};
