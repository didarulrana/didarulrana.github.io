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
  email: "ranadidarulislam@gmail.com",
  phone: "01912753610",
  linkedin: "https://www.linkedin.com/in/didarulrana",
  website: "https://didarulrana.github.io/",
  cv: {
    pdf: "assets/Didarul-Islam-Rana-CV.pdf",              // replace this file to update the CV
    filename: "Didarul-Islam-Rana-CV.pdf",
    pages: ["assets/cv-page-1.jpg", "assets/cv-page-2.jpg"] // preview images of each page
  },
  languages: ["Bengali (Native)", "English (Professional Proficiency)"],
  photo: "assets/profile.jpg",        // hero portrait; replace the file to change it
  photoAlt: "Portrait of Didarul Islam Rana",
  facebook: "https://www.facebook.com/didarulislam.rana.5/",
  instagram: "https://www.instagram.com/didarulrana/",
  whatsapp: "8801313440517",          // international format, no + or spaces (01313440517)
  whatsappDisplay: "01313440517",
  whatsappGreeting: "Hello Didarul, I found your portfolio website and would like to talk.",

  summary:
    "System Engineer with 4+ years of experience in network administration and IT support. I keep networks reliable, secure and fast, and I am now growing into academic research alongside my Computer Science degree.",

  cvSummary:
    "IT Professional with 4+ years of experience in network infrastructure, server administration, end-user support, and broadcasting system operations. Proficient in MikroTik router configuration and Cisco, Nexus, and BDCom switch management, LAN/WAN/VPN/VLAN implementation, firewall management, Windows Server, Microsoft 365, desktop and laptop troubleshooting, Soyal attendance system management, and WordPress customization. Committed to delivering secure, reliable, and scalable IT solutions while ensuring high system availability, operational efficiency, and business continuity.",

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
      title: "BSc in Computer Science & Engineering",
      org: "Northern University Bangladesh",
      note: "Oct 2025 – 2028 (expected)."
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
            "Administer LAN/WAN/VLAN infrastructure, firewalls, VPN connectivity and system access controls to keep network operations secure and reliable.",
            "Maintain Tally ERP software and server operations.",
            "Administer Soyal biometric attendance systems: configuration, enrollment, data import/export and reporting.",
            "Manage CCTV surveillance systems: IP camera configuration, monitoring and troubleshooting."
          ],
          tags: ["MikroTik", "LAN/WAN/VLAN", "Firewalls", "VPN", "Tally ERP", "CCTV", "Soyal Biometric"]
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
            "Delivered IT support, network administration and broadcasting system maintenance for enterprise clients.",
            "Configured and managed Cisco, Nexus and BDCom switches to ensure stable, secure, high-performance network operations.",
            "Managed servers and performed system monitoring, maintenance, troubleshooting and upgrades to maximize availability.",
            "Administered Sumavision QAM and Transcoder systems, ensuring uninterrupted digital TV broadcasting services.",
            "Performed 24/7 monitoring of network, server and broadcasting systems, proactively identifying and resolving issues to minimize downtime."
          ],
          tags: ["Cisco", "Nexus", "BDCom", "Windows Server", "Sumavision QAM", "24/7 monitoring"]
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
      degree: "Bachelor of Science in Computer Science & Engineering",
      period: "Oct 2025 – 2028 (expected)",
      current: true
    },
    {
      school: "Moulvibazar Polytechnic Institute",
      degree: "Diploma in Engineering, Computer Science (GPA 4.39)",
      period: "2018 – 2021"
    },
    {
      school: "Luthfur Rahman High School & College",
      degree: "Secondary School Certificate (S.S.C)",
      period: "2016 – 2017"
    }
  ],

  skills: [
    { group: "Networking", items: ["LAN", "WAN", "VLAN", "TCP/IP", "DHCP", "DNS", "VPN"] },
    { group: "Network Devices", items: ["MikroTik RouterOS", "Cisco", "Nexus", "BDCom switches"] },
    { group: "Network Security", items: ["Firewall management", "Bandwidth management", "Traffic shaping"] },
    { group: "Server Administration", items: ["Windows Server", "Server management", "System backup"] },
    { group: "Broadcasting Systems", items: ["Sumavision QAM", "Transcoder", "Broadcast system monitoring"] },
    { group: "IT Support", items: ["Desktop & laptop troubleshooting", "Hardware installation", "End-user support", "Remote support"] },
    { group: "ERP & Productivity", items: ["ERP support (Tally)", "Microsoft 365", "Microsoft Office"] },
    { group: "Surveillance & Access Control", items: ["CCTV / IP camera systems", "Soyal attendance systems"] },
    { group: "Email Servers", items: ["Microsoft Exchange Server 2016/2019", "Microsoft 365 administration"] },
    { group: "Web", items: ["WordPress customization"] }
  ],

  /* ---------------- CERTIFICATIONS ----------------
     To add one: copy the image into assets/certificates/ and add an entry.
     category: "Technical" | "Professional Development"
     Optional fields: grade, hours, credentialUrl (a "Verify" button appears). */
  certifications: [
    {
      id: "ccna",
      badgeText: "CCNA",
      title: "CCNA (Cisco Certified Network Associate)",
      type: "Networking certification training",
      issuer: "CSL IT, Dhaka",
      category: "Technical",
      date: "2022-01-01", dateLabel: "2022",
      featured: true,
      skills: ["Cisco", "Networking"]
    },
    {
      id: "mtcna",
      badgeText: "MTCNA",
      title: "MTCNA (MikroTik Certified Network Associate)",
      type: "Networking certification training",
      issuer: "CSL IT, Dhaka",
      category: "Technical",
      date: "2022-01-01", dateLabel: "2022",
      featured: true,
      skills: ["MikroTik", "RouterOS"]
    },
    {
      id: "digital-marketing",
      badgeText: "DM",
      title: "Digital Marketing",
      type: "Training",
      issuer: "Learning & Earning Development Project, Sylhet",
      category: "Technical",
      date: "2020-01-01", dateLabel: "2020",
      skills: ["Digital marketing"]
    },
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
      featured: true,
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
      price: "Starting from ৳500"
    },
    {
      id: "linkedin",
      icon: "💼",
      name: "LinkedIn Profile Boost",
      tagline: "Make your profile easy for recruiters to find.",
      features: ["Headline & summary rewrite", "Skills and keyword optimization", "Experience section polish"],
      price: "Starting from ৳800"
    },
    {
      id: "portfolio",
      icon: "🌐",
      name: "Personal Portfolio Website",
      tagline: "A clean, fast site like this one, for you.",
      features: ["Multi-page portfolio", "Mobile-friendly design", "Free hosting on GitHub Pages", "Easy-to-edit content file"],
      price: "Starting from ৳3,000"
    },
    {
      id: "it-setup",
      icon: "🛠️",
      name: "Home & Office Network Setup",
      tagline: "Stable Wi-Fi and a secure network, configured properly.",
      features: ["MikroTik router configuration", "Bandwidth management", "Wi-Fi coverage advice", "Basic security hardening"],
      price: ""
    },
    {
      id: "mikrotik-config",
      icon: "📡",
      name: "MikroTik Router Configuration",
      tagline: "Load balancing, firewall and bandwidth control, set up properly.",
      features: ["Multi-ISP load balancing & failover", "Firewall and security rules", "Bandwidth management & queues", "Remote configuration available"],
      price: ""
    },
    {
      id: "office-network",
      icon: "🏢",
      name: "Office Network Setup (Dhaka)",
      tagline: "LAN, Wi-Fi and VLANs planned and configured for your office.",
      features: ["LAN/WAN and VLAN design", "Switch and Wi-Fi configuration", "VPN for remote staff", "Documentation handed over"],
      price: ""
    },
    {
      id: "workspace-setup",
      icon: "✉️",
      name: "Google Workspace & Email Setup",
      tagline: "Business email on your own domain, ready for your team.",
      features: ["Domain and email setup", "User and group management", "Security basics (2-step verification, SPF/DKIM)", "Short admin handover"],
      price: ""
    }
  ],

  /* ---------------- BLOG / POSTS ----------------
     EDIT ME: starter posts. Add new ones at the top.
     Block types: { t: "p", v: "text" }, { t: "h", v: "heading" }, { t: "ul", v: ["a","b"] } */
  posts: [
    {
      slug: "mikrotik-dual-isp-failover-load-balancing",
      cover: "assets/blog/mikrotik-dual-isp-failover.svg",
      coverAlt: "Diagram of a MikroTik router connected to two ISPs, with the primary line active and the second line on standby, feeding an office LAN",
      title: "MikroTik dual ISP setup: failover or load balancing?",
      date: "2026-12-20",
      tags: ["MikroTik", "Networking"],
      excerpt: "Two internet lines in one office: how to choose between failover and load sharing, and the checks that stop a dead line from taking everyone offline.",
      body: [
        { t: "p", v: "Many offices in Dhaka run two internet connections from two different ISPs. Having two lines does not help by itself. The router has to know when one line is really dead and what to do about it. On MikroTik RouterOS there are two common designs, and they solve different problems." },
        { t: "h", v: "First decide what you need" },
        { t: "ul", v: [
          "Failover: one line carries all traffic and the second line waits as a backup. Simple, predictable, and enough for most small offices.",
          "Load sharing: both lines carry traffic at the same time, so you use the bandwidth you pay for on both. More setup, more things to test."
        ] },
        { t: "h", v: "Failover that actually detects a dead line" },
        { t: "p", v: "Add a default route through each ISP gateway and give the backup route a higher distance, so the primary line wins while it works. The important part is the health check. A gateway can answer on the local link while the ISP has no internet behind it, so a route that only checks the gateway will keep sending traffic into a dead line." },
        { t: "ul", v: [
          "Turn on check-gateway (ping) on the routes so the router notices when the gateway stops answering.",
          "For a stricter test, use recursive routing that tracks a public address through each ISP, so the route is only valid while the internet beyond the gateway responds.",
          "Make sure each WAN interface has its own masquerade (NAT) rule, otherwise traffic that switches lines will not get through."
        ] },
        { t: "h", v: "Sharing the load across two lines" },
        { t: "ul", v: [
          "ECMP is the simplest method: one default route listing both gateways. Connections are spread across the lines, but it handles two lines of different speeds poorly.",
          "PCC (per connection classifier) with mangle rules and routing marks gives you control. You can weight the lines, for example in proportion to a faster and a slower package, and keep each connection on the same line from start to finish.",
          "Keep each connection on one line. Spreading a single connection across two ISPs breaks many websites, banking pages and VPNs."
        ] },
        { t: "h", v: "Things that are easy to miss" },
        { t: "ul", v: [
          "Test by unplugging each WAN cable in turn, and check that browsing recovers by itself.",
          "FastTrack can bypass mangle rules, so confirm your routing marks still apply once FastTrack is on.",
          "Use DNS servers that are reachable through both lines.",
          "Watch router CPU load after you switch on mangle and queues, and size the router for the traffic."
        ] },
        { t: "p", v: "I configure MikroTik routers for routing, bandwidth management and security in my work. If your office needs a dual ISP setup, you can reach me through the contact page." }
      ]
    },
    {
      slug: "office-network-setup-checklist",
      cover: "assets/blog/office-network-plan.svg",
      coverAlt: "Office network plan: internet to router and firewall to managed switch, split into staff, guest Wi-Fi, CCTV and server VLANs",
      title: "Office network setup checklist: what to plan before you buy hardware",
      date: "2026-12-20",
      tags: ["Networking", "IT Support"],
      excerpt: "A planning checklist for a new or upgraded office network: addressing, VLANs, equipment, cabling, security and handover.",
      body: [
        { t: "p", v: "Most office network problems start before the first cable is pulled: no plan, hardware bought by price alone, and nothing written down. This is the order I like to follow for a new or upgraded office network." },
        { t: "h", v: "1. Count people, devices and places" },
        { t: "ul", v: [
          "How many staff, and how many devices each (PC, laptop, phone, printer)?",
          "Other devices on the network: CCTV cameras, biometric attendance machines, servers, access points.",
          "How many floors or rooms, and how much growth do you expect in the next two or three years?"
        ] },
        { t: "h", v: "2. Plan IP addressing and VLANs" },
        { t: "ul", v: [
          "Separate staff computers, guest Wi-Fi, CCTV and servers into their own VLANs and subnets.",
          "Avoid the common defaults such as 192.168.0.0/24 and 192.168.1.0/24 for the office. They clash with home networks when staff connect over VPN.",
          "Write the IP plan down before you configure anything."
        ] },
        { t: "h", v: "3. Choose equipment for the job" },
        { t: "ul", v: [
          "Router or firewall: size it for real throughput and the features you need, not only for the number of ports.",
          "Switches: managed switches if you need VLANs, and check the PoE budget when they power cameras or access points.",
          "Wi-Fi: choose access points by coverage and the number of connected devices, not by the speed number on the box."
        ] },
        { t: "h", v: "4. Do the cabling properly" },
        { t: "ul", v: [
          "Label both ends of every cable and keep a patch panel list.",
          "Keep each run within the 90 metre limit for copper Ethernet.",
          "Use a rack, tidy patching and a UPS for the router and core switch."
        ] },
        { t: "h", v: "5. Build in security and reliability" },
        { t: "ul", v: [
          "Change every default password and switch off services you do not use.",
          "Keep guest Wi-Fi isolated from the staff network.",
          "Back up router and switch configurations after every change.",
          "If downtime is expensive, add a second internet line with automatic failover."
        ] },
        { t: "h", v: "6. Hand over documentation" },
        { t: "p", v: "At the end, the owner should have the IP plan, a device list, a simple topology diagram and the configuration backups. The next person who touches the network, whether it is me or someone else, can then work in minutes instead of guessing." },
        { t: "p", v: "If you would like help planning or setting up an office network in Dhaka, see the packages page or send me a message from the contact page." }
      ]
    },
    {
      slug: "mikrotik-security-checklist",
      cover: "assets/blog/mikrotik-security-checklist.svg",
      coverAlt: "Shield with a checklist of eight MikroTik security settings: updates, admin user, services, Winbox and SSH, firewall, neighbor discovery, DNS and backups",
      title: "MikroTik security checklist for every new router",
      date: "2026-12-20",
      tags: ["MikroTik", "Security"],
      excerpt: "Eight quick settings that close the most common holes on a new or inherited MikroTik router.",
      body: [
        { t: "p", v: "A MikroTik router is powerful, and out of the box it is not locked down for the open internet. Whenever I set up or take over a router, I go through this list." },
        { t: "h", v: "The checklist" },
        { t: "ul", v: [
          "Update RouterOS and the router firmware to a current stable release.",
          "Create a new admin account with a strong password, and remove or disable the default admin user.",
          "Open the IP Services list and disable what you do not use, such as telnet, FTP, the web interface and the API. Keep only Winbox or SSH.",
          "Restrict the services you keep to trusted addresses (for example your office LAN or a VPN) using the allowed address setting.",
          "Build the firewall input chain so that it accepts established and related connections, drops invalid ones, allows only what you need, and drops everything else arriving from the WAN.",
          "Turn off neighbor discovery and the MAC server on the WAN side.",
          "Do not let the router answer DNS requests from the internet. Leave remote DNS requests off unless you really need them.",
          "Take a regular export of the configuration plus a binary backup, and store it away from the router."
        ] },
        { t: "h", v: "Why these matter" },
        { t: "p", v: "Routers with open management services and weak passwords are found and attacked by automated scans, and an open DNS resolver can be abused in attacks on other people. Each item above takes a few minutes and removes a common way in." },
        { t: "h", v: "After the basics" },
        { t: "ul", v: [
          "Add bandwidth limits and queues so one device cannot use the whole link.",
          "Use a VPN for staff who work remotely, instead of exposing management ports.",
          "Review the logs now and then for repeated failed logins."
        ] },
        { t: "p", v: "I work with MikroTik RouterOS for routing, bandwidth management and security. If you want your router checked or configured, you can contact me from the contact page." }
      ]
    },
    {
      slug: "welcome",
      cover: "assets/blog/welcome-portfolio.svg",
      coverAlt: "Welcome banner for the portfolio of Didarul Islam Rana, IT and Network Systems Engineer in Dhaka",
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
      cover: "assets/blog/network-down-checklist.svg",
      coverAlt: "Six-step order for troubleshooting a network outage: physical, gateway, router, WAN, DNS and traffic",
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
