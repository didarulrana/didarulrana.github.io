/* ==========================================================================
   SITE DATA — the only file you need to edit to update your portfolio.
   Every page (home, experience, research, publications, packages, blog,
   resume) is generated from this object.
   Search for "EDIT ME" to find items you should confirm or replace.
   ========================================================================== */
window.SITE = {
  name: "Didarul Islam Rana",
  initials: "DR",
  title: "IT & Network Systems Engineer",
  roles: [
    "Network Administrator",
    "IT Support Specialist",
    "MikroTik & Cisco Engineer",
    "Google Workspace Admin",
    "CS Undergraduate & Future Researcher"
  ],
  location: "Dhaka, Bangladesh",
  availability: "Open to new opportunities", // EDIT ME
  email: "didarul.steelmarkss@gmail.com",
  phone: "01912753610",
  linkedin: "https://www.linkedin.com/in/didarulrana",
  website: "https://didarulrana.github.io/",
  photo: "assets/profile.jpg",        // hero portrait; replace the file to change it
  photoAlt: "Portrait of Didarul Islam Rana",
  facebook: "https://www.facebook.com/didarulislam.rana.5/",
  instagram: "https://www.instagram.com/didarulrana/",
  whatsapp: "8801313440517",          // international format, no + or spaces (01313440517)
  whatsappDisplay: "01313440517",
  whatsappGreeting: "Hello Didarul, I found your portfolio website and would like to talk.",

  summary:
    "System Engineer with 4+ years of experience in network administration and IT support. I keep networks reliable, secure and fast, and I am now growing into academic research alongside my Computer Science degree.",

  about: [
    "I am an IT professional based in Dhaka with more than four years of hands-on experience in network administration, infrastructure management and end-user support. I work comfortably with MikroTik RouterOS and Cisco, and I care about one thing above all: keeping operations running with minimal downtime.",
    "Today I manage IT operations across three group companies at Steelmark Group, a leading steel and engineering group in Bangladesh. Before that I spent nearly four years at Bengal Group Limited, growing from Junior System Engineer to System Engineer across IT support, ISP/Wi-Fi and broadcasting systems.",
    "I am also studying Computer Science at Northern University Bangladesh, and I plan to build a research track there. I like teaching too: I trained 50+ learners in Microsoft Office and WordPress as an instructor."
  ],

  stats: [
    { value: 4, suffix: "+", label: "Years in IT & networking" },
    { value: 3, suffix: "", label: "Group companies supported" },
    { value: 50, suffix: "+", label: "Learners trained" },
    { value: 95, suffix: "%", label: "Course completion rate" }
  ],

  currently: [
    {
      kind: "Work",
      title: "Sr. Executive IT",
      org: "Steelmark Group",
      note: "Running IT operations across three group companies."
    },
    {
      kind: "Study",
      title: "BSc in Computer Science",
      org: "Northern University Bangladesh",
      note: "Oct 2025 – Nov 2029 (expected)."
    }
  ],

  experience: [
    {
      org: "Steelmark Group",
      about: "A leading steel and engineering group managing multiple concern companies in Bangladesh.",
      location: "Dhaka, Bangladesh",
      roles: [
        {
          title: "Sr. Executive IT",
          period: "Jan 2026 – Present",
          highlights: [
            "Manage IT operations across three group companies, supporting ERP systems, CCTV and end-user support.",
            "Configure and manage MikroTik RouterOS for routing, bandwidth management, traffic shaping and network security.",
            "Maintain Tally ERP software and server operations.",
            "Administer Soyal biometric attendance systems: configuration, enrollment, data import/export and reporting.",
            "Manage CCTV surveillance systems: IP camera configuration, monitoring and troubleshooting."
          ],
          tags: ["MikroTik", "Tally ERP", "CCTV", "Soyal Biometric", "Servers"]
        }
      ]
    },
    {
      org: "Bengal Group Limited",
      about: "IT solutions company offering IT support, ISP/Wi-Fi and broadcasting services.",
      location: "Dhaka, Bangladesh",
      roles: [
        {
          title: "System Engineer",
          period: "Mar 2024 – Jan 2026",
          highlights: [
            "Provided comprehensive IT support, networking solutions and broadcasting system maintenance.",
            "Troubleshot and resolved network issues, ensuring minimal downtime and seamless client operations.",
            "Maintained system integrity by proactively monitoring, upgrading and securing IT infrastructure.",
            "Kept up with the latest advancements in AI and emerging technologies to deliver innovative solutions."
          ],
          tags: ["Networking", "ISP / Wi-Fi", "Broadcasting", "Monitoring"]
        },
        {
          title: "Junior System Engineer",
          period: "Mar 2022 – Mar 2024",
          highlights: [
            "Started my professional career in IT support and network operations."
          ],
          tags: ["IT Support", "Networking"]
        }
      ]
    },
    {
      org: "Unique IT",
      about: "Institute delivering practical IT and digital skills.",
      location: "Bangladesh",
      roles: [
        {
          title: "Instructor",
          period: "Jan 2020 – Dec 2021",
          highlights: [
            "Conducted 10+ training sessions on Microsoft Office and WordPress customization, building digital skills for 50+ participants.",
            "Designed and delivered hands-on learning modules for beginner and intermediate learners, reaching a 95% course completion rate with positive feedback."
          ],
          tags: ["Teaching", "Microsoft Office", "WordPress"]
        }
      ]
    },
    {
      org: "InComIT Solution",
      about: "",
      location: "Gulshan, Dhaka",
      roles: [{ title: "Internship Trainee", period: "Feb 2022 – Mar 2022", highlights: [], tags: ["Internship"] }]
    },
    {
      org: "CSLiT Ltd.",
      about: "",
      location: "Dhaka, Bangladesh",
      roles: [
        { title: "Internship Trainee", period: "Dec 2021 – Mar 2022", highlights: [], tags: ["Internship"] },
        { title: "Student Intern", period: "Dec 2021 – Feb 2022", highlights: [], tags: ["Internship"] }
      ]
    }
  ],

  education: [
    {
      school: "Northern University Bangladesh",
      degree: "Bachelor's degree, Computer Science",
      period: "Oct 2025 – Nov 2029 (expected)",
      current: true
    },
    {
      school: "Moulvibazar Polytechnic Institute",
      degree: "Diploma in Engineering, Computer Science",
      period: "2018 – 2021"
    },
    {
      school: "Luthfur Rahman High School & College",
      degree: "Secondary School Certificate (S.S.C)",
      period: "2016 – 2017"
    }
  ],

  skills: [
    { group: "Networking", items: ["MikroTik RouterOS", "Cisco", "Routing", "Bandwidth management", "Traffic shaping", "Network security", "Troubleshooting"] },
    { group: "Systems & IT Support", items: ["Systems management", "Systems engineering", "Google Workspace", "Server operations", "End-user support", "Infrastructure monitoring"] },
    { group: "Business & Security Systems", items: ["Tally ERP", "ERP support", "CCTV & IP cameras", "Soyal biometric attendance"] },
    { group: "Teaching & Web", items: ["Microsoft Office", "WordPress customization", "Training & curriculum design"] }
  ],

  /* ---------------- CERTIFICATIONS ----------------
     To add one: copy the image into assets/certificates/ and add an entry.
     category: "Technical" | "Professional Development"
     Optional fields: grade, hours, credentialUrl (a "Verify" button appears). */
  certifications: [
    {
      id: "corporate-ask-strategic-career",
      title: "Strategic Career Engineering",
      type: "Webinar · Certificate of Participation",
      issuer: "Corporate Ask",
      category: "Professional Development",
      date: "2026-04-24",
      image: "assets/certificates/corporate-ask-strategic-career-engineering.jpg",
      description: "Webinar on advanced career engineering strategies, awarded for active engagement and commitment to professional development.",
      skills: ["Career strategy", "Professional development"]
    },
    {
      id: "corporate-ask-bdjobs-video-resume",
      title: "BDjobs & Video Resume Secrets",
      type: "Webinar · Certificate of Participation",
      issuer: "Corporate Ask",
      category: "Professional Development",
      date: "2026-04-28",
      image: "assets/certificates/corporate-ask-bdjobs-video-resume.jpg",
      description: "Webinar presented by Firose on BDjobs and video resume strategies, awarded for active engagement and commitment to career excellence.",
      skills: ["Job search", "Video resume"]
    },
    {
      id: "learnwithsf-wordpress",
      title: "WordPress Theme Customization (WP Batch 01)",
      type: "Course · Certificate of Achievement",
      issuer: "learnwithSF",
      category: "Technical",
      date: "2021-01-25",
      image: "assets/certificates/learnwithsf-wordpress-theme-customization.jpg",
      description: "Successfully completed the WordPress Theme Customization course, WP Batch 01.",
      skills: ["WordPress", "Theme customization", "Web"]
    },
    {
      id: "bteb-graphics-multimedia",
      title: "Graphics Design and Multimedia Programming",
      type: "National Skill Standard Basic Course (360 hrs, 6 months)",
      issuer: "Bangladesh Technical Education Board (BTEB), Dhaka",
      category: "Technical",
      date: "2017-10-04",
      image: "assets/certificates/bteb-graphics-design-multimedia.jpg",
      description: "National Skill Standard Basic Course Examination, session Jan–Jun 2017, completed through ABZ Computer Institute and English Language Dot Com, Sylhet. Result published 23 August 2017.",
      grade: "A+",
      hours: 360,
      skills: ["Graphics design", "Multimedia programming"]
    }
  ],

  /* ---------------- RESEARCH ---------------- */
  research: {
    intro:
      "I am building my research path alongside my Computer Science degree at Northern University Bangladesh. This page will grow into a home for my projects, thesis work and papers.",
    interests: [ // EDIT ME: replace with your real research interests
      { name: "Network infrastructure & security", text: "Reliable, secure and observable networks, from campus and enterprise LANs to ISP-scale setups." },
      { name: "AI for IT operations", text: "Using AI and emerging technologies to monitor, troubleshoot and automate infrastructure." }
    ],
    // Add real projects here. status: "Planned" | "In progress" | "Completed"
    projects: [
      {
        title: "Undergraduate research project",
        status: "Planned",
        text: "Topic and supervisor to be announced as my degree progresses.",
        tags: ["Computer Science"]
      }
    ]
  },

  /* ---------------- PUBLICATIONS ----------------
     Add papers here and they appear automatically on the Research page,
     with filters. Example entry (remove the slashes to use it):

     {
       title: "Paper title",
       authors: "Didarul Islam Rana, Co-author",
       venue: "Journal or Conference name",
       year: 2027,
       type: "Journal",            // Journal | Conference | Thesis | Preprint | Poster
       tags: ["Networking"],
       abstract: "One or two sentences.",
       links: { pdf: "assets/paper.pdf", doi: "https://doi.org/..." }
     }
  */
  publications: [],

  /* ---------------- GIFT / SERVICE PACKAGES ----------------
     EDIT ME: these are starter packages. Change names, features and prices.
     Leave price empty to show "Contact for price". */
  packages: [
    {
      id: "cv-review",
      icon: "📄",
      name: "CV Makeover",
      tagline: "A sharper CV, written to get interviews.",
      features: ["Full CV rewrite & formatting", "ATS-friendly layout", "One round of revisions", "Delivered as DOCX + PDF"],
      price: ""
    },
    {
      id: "linkedin",
      icon: "💼",
      name: "LinkedIn Profile Boost",
      tagline: "Make your profile easy for recruiters to find.",
      features: ["Headline & summary rewrite", "Skills and keyword optimization", "Experience section polish"],
      price: ""
    },
    {
      id: "portfolio",
      icon: "🌐",
      name: "Personal Portfolio Website",
      tagline: "A clean, fast site like this one, for you.",
      features: ["Multi-page portfolio", "Mobile-friendly design", "Free hosting on GitHub Pages", "Easy-to-edit content file"],
      price: ""
    },
    {
      id: "it-setup",
      icon: "🛠️",
      name: "Home & Office Network Setup",
      tagline: "Stable Wi-Fi and a secure network, configured properly.",
      features: ["MikroTik router configuration", "Bandwidth management", "Wi-Fi coverage advice", "Basic security hardening"],
      price: ""
    }
  ],

  /* ---------------- BLOG / POSTS ----------------
     EDIT ME: starter posts. Add new ones at the top.
     Block types: { t: "p", v: "text" }, { t: "h", v: "heading" }, { t: "ul", v: ["a","b"] } */
  posts: [
    {
      slug: "welcome",
      title: "Welcome to my new portfolio",
      date: "2026-12-15",
      tags: ["Update"],
      excerpt: "What you will find here: my work, my research journey, and posts about IT and networking.",
      body: [
        { t: "p", v: "This is the new home for my work. You can read about my current role at Steelmark Group, my studies in Computer Science, and my path toward research." },
        { t: "h", v: "What to expect" },
        { t: "ul", v: [
          "Notes from real-world IT and network administration.",
          "Updates on my research and, in time, publications.",
          "Service packages you can order for yourself or gift to someone."
        ] },
        { t: "p", v: "If you would like to work together, head over to the contact page." }
      ]
    },
    {
      slug: "network-down-checklist",
      title: "A practical checklist for when the network goes down",
      date: "2026-12-14",
      tags: ["Networking", "Troubleshooting"],
      excerpt: "The order I check things in, so downtime stays short.",
      body: [
        { t: "p", v: "When users report that the internet is down, a fixed order of checks saves a lot of time. This is the order I like to follow." },
        { t: "h", v: "Work from the bottom up" },
        { t: "ul", v: [
          "Physical layer: cables, switch ports, link lights and power.",
          "Gateway: can the device reach its default gateway?",
          "Router: check interface status, logs and CPU load on the router.",
          "WAN: ping an outside IP address to separate ISP faults from internal ones.",
          "DNS: ping a domain name; if only names fail, the problem is DNS.",
          "Traffic: look for one device saturating the link, then apply a queue or limit."
        ] },
        { t: "p", v: "Write down what you found and what fixed it. Over time that log becomes your best troubleshooting guide." }
      ]
    }
  ]
};
