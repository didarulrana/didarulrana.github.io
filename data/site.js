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
      bn: {
        title: "MikroTik-এ ডুয়াল ISP সেটআপ: ফেইলওভার নাকি লোড ব্যালেন্সিং?",
        excerpt: "একই অফিসে দুটি ইন্টারনেট লাইন: ফেইলওভার আর লোড শেয়ারিংয়ের মধ্যে কোনটি বেছে নেবেন, আর একটি লাইন নষ্ট হলে যেন সবাই অফলাইন না হয়ে যায় তার জন্য কী কী পরীক্ষা করবেন।",
        coverAlt: "একটি MikroTik রাউটার দুটি ISP-র সাথে যুক্ত, প্রাইমারি লাইন সক্রিয় আর দ্বিতীয় লাইন স্ট্যান্ডবাই, যা অফিসের LAN-কে ইন্টারনেট দিচ্ছে",
        body: [
          { t: "p", v: "ঢাকার অনেক অফিসে দুটি আলাদা ISP-র ইন্টারনেট সংযোগ থাকে। শুধু দুটি লাইন থাকলেই কাজ হয় না। রাউটারকে জানতে হবে কখন একটি লাইন সত্যিই নষ্ট হয়েছে আর তখন কী করতে হবে। MikroTik RouterOS-এ সাধারণত দুটি পদ্ধতি ব্যবহার করা হয়, আর দুটি আলাদা সমস্যার সমাধান করে।" },
          { t: "h", v: "আগে ঠিক করুন আপনার কী দরকার" },
          { t: "ul", v: [
            "ফেইলওভার (Failover): সব ট্রাফিক একটি লাইন দিয়ে যায়, দ্বিতীয় লাইনটি ব্যাকআপ হিসেবে অপেক্ষা করে। সহজ, অনুমানযোগ্য, আর বেশিরভাগ ছোট অফিসের জন্য যথেষ্ট।",
            "লোড শেয়ারিং (Load sharing): দুটি লাইন একই সময়ে ট্রাফিক বহন করে, ফলে দুই লাইনের জন্য যে ব্যান্ডউইডথ কিনেছেন তা ব্যবহার হয়। সেটআপ বেশি, পরীক্ষা করার বিষয়ও বেশি।"
          ] },
          { t: "h", v: "যে ফেইলওভার সত্যিই নষ্ট লাইন ধরতে পারে" },
          { t: "p", v: "প্রতিটি ISP গেটওয়ের মধ্য দিয়ে একটি করে ডিফল্ট রুট যোগ করুন, আর ব্যাকআপ রুটে বেশি distance দিন, যাতে প্রাইমারি লাইন ঠিক থাকলে সেটিই ব্যবহৃত হয়। আসল বিষয় হলো হেলথ চেক। গেটওয়ে লোকাল লিংকে সাড়া দিলেও ISP-র দিকে ইন্টারনেট নাও থাকতে পারে, তাই শুধু গেটওয়ে পরীক্ষা করলে রাউটার মৃত লাইনেই ট্রাফিক পাঠাতে থাকবে।" },
          { t: "ul", v: [
            "রুটগুলোতে check-gateway (ping) চালু করুন, যাতে গেটওয়ে সাড়া দেওয়া বন্ধ করলে রাউটার তা বুঝতে পারে।",
            "আরও কড়া পরীক্ষার জন্য recursive routing ব্যবহার করুন, যেখানে প্রতিটি ISP-র মধ্য দিয়ে একটি পাবলিক অ্যাড্রেস ট্র্যাক করা হয়। তাতে গেটওয়ের ওপারে ইন্টারনেট সাড়া দিলেই কেবল রুট কার্যকর থাকে।",
            "প্রতিটি WAN ইন্টারফেসের জন্য আলাদা masquerade (NAT) রুল আছে কি না দেখুন, নইলে লাইন বদলালে ট্রাফিক বাইরে যাবে না।"
          ] },
          { t: "h", v: "দুই লাইনে লোড ভাগ করা" },
          { t: "ul", v: [
            "ECMP সবচেয়ে সহজ পদ্ধতি: একটি ডিফল্ট রুটে দুটি গেটওয়ে দেওয়া হয়। কানেকশনগুলো দুই লাইনে ভাগ হয়, কিন্তু দুটি লাইনের স্পিড আলাদা হলে এটি ভালো কাজ করে না।",
            "PCC (per connection classifier), mangle রুল ও routing mark দিয়ে আপনি নিয়ন্ত্রণ পান। দ্রুত আর ধীর প্যাকেজের অনুপাতে লাইনগুলোকে weight দিতে পারেন, আর একটি কানেকশন শুরু থেকে শেষ পর্যন্ত একই লাইনে রাখতে পারেন।",
            "একটি কানেকশন একই লাইনে রাখুন। একটি কানেকশন দুই ISP-তে ভাগ হলে অনেক ওয়েবসাইট, ব্যাংকিং পেজ আর VPN কাজ করে না।"
          ] },
          { t: "h", v: "যে বিষয়গুলো সহজেই চোখ এড়িয়ে যায়" },
          { t: "ul", v: [
            "প্রতিটি WAN ক্যাবল একে একে খুলে পরীক্ষা করুন, আর দেখুন ব্রাউজিং নিজে থেকে ঠিক হয়ে যায় কি না।",
            "FastTrack mangle রুল এড়িয়ে যেতে পারে, তাই FastTrack চালু থাকলেও আপনার routing mark কাজ করছে কি না নিশ্চিত করুন।",
            "এমন DNS সার্ভার ব্যবহার করুন যা দুটি লাইন দিয়েই পৌঁছানো যায়।",
            "mangle আর queue চালু করার পর রাউটারের CPU লোড লক্ষ্য রাখুন, আর ট্রাফিক অনুযায়ী রাউটারের সাইজ ঠিক করুন।"
          ] },
          { t: "p", v: "আমি আমার কাজে routing, bandwidth management ও security-র জন্য MikroTik রাউটার কনফিগার করি। আপনার অফিসে ডুয়াল ISP সেটআপ দরকার হলে যোগাযোগ পেজ থেকে আমাকে জানাতে পারেন।" }
        ]
      },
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
      bn: {
        title: "অফিস নেটওয়ার্ক সেটআপ চেকলিস্ট: হার্ডওয়্যার কেনার আগে যা পরিকল্পনা করবেন",
        excerpt: "নতুন বা আপগ্রেড করা অফিস নেটওয়ার্কের পরিকল্পনা চেকলিস্ট: অ্যাড্রেসিং, VLAN, যন্ত্রপাতি, ক্যাবলিং, সিকিউরিটি ও হ্যান্ডওভার।",
        coverAlt: "অফিস নেটওয়ার্কের পরিকল্পনা: ইন্টারনেট থেকে রাউটার ও ফায়ারওয়াল, তারপর ম্যানেজড সুইচ, যা স্টাফ, গেস্ট Wi-Fi, CCTV ও সার্ভারের আলাদা VLAN-এ ভাগ করা",
        body: [
          { t: "p", v: "অফিস নেটওয়ার্কের বেশিরভাগ সমস্যা শুরু হয় প্রথম ক্যাবল টানার আগেই: কোনো পরিকল্পনা নেই, শুধু দাম দেখে যন্ত্রপাতি কেনা, আর কিছুই লিখে না রাখা। নতুন বা আপগ্রেড করা অফিস নেটওয়ার্কের জন্য আমি এই ক্রমটি অনুসরণ করি।" },
          { t: "h", v: "১. মানুষ, ডিভাইস ও জায়গা গুনুন" },
          { t: "ul", v: [
            "কতজন স্টাফ, আর প্রত্যেকের কয়টি করে ডিভাইস (PC, ল্যাপটপ, ফোন, প্রিন্টার)?",
            "নেটওয়ার্কে আর কী কী থাকবে: CCTV ক্যামেরা, বায়োমেট্রিক অ্যাটেনডেন্স মেশিন, সার্ভার, অ্যাক্সেস পয়েন্ট।",
            "কয়টি ফ্লোর বা রুম, আর আগামী দুই-তিন বছরে কতটা বাড়বে বলে আশা করছেন?"
          ] },
          { t: "h", v: "২. IP অ্যাড্রেসিং ও VLAN পরিকল্পনা করুন" },
          { t: "ul", v: [
            "স্টাফের কম্পিউটার, গেস্ট Wi-Fi, CCTV ও সার্ভারকে আলাদা VLAN ও সাবনেটে ভাগ করুন।",
            "অফিসের জন্য 192.168.0.0/24 বা 192.168.1.0/24-এর মতো সাধারণ ডিফল্ট এড়িয়ে চলুন। স্টাফ VPN দিয়ে যুক্ত হলে বাসার নেটওয়ার্কের সাথে এগুলোর সংঘর্ষ হয়।",
            "কিছু কনফিগার করার আগে IP পরিকল্পনা লিখে ফেলুন।"
          ] },
          { t: "h", v: "৩. কাজের জন্য সঠিক যন্ত্রপাতি বেছে নিন" },
          { t: "ul", v: [
            "রাউটার বা ফায়ারওয়াল: শুধু পোর্টের সংখ্যা দেখে নয়, বাস্তব থ্রুপুট আর প্রয়োজনীয় ফিচার দেখে সাইজ ঠিক করুন।",
            "সুইচ: VLAN লাগলে ম্যানেজড সুইচ নিন, আর সেগুলো দিয়ে ক্যামেরা বা অ্যাক্সেস পয়েন্ট চালালে PoE বাজেট দেখে নিন।",
            "Wi-Fi: বাক্সের গায়ে লেখা স্পিড নয়, কভারেজ আর কয়টি ডিভাইস যুক্ত হবে তা দেখে অ্যাক্সেস পয়েন্ট বাছুন।"
          ] },
          { t: "h", v: "৪. ক্যাবলিং ঠিকভাবে করুন" },
          { t: "ul", v: [
            "প্রতিটি ক্যাবলের দুই প্রান্তে লেবেল লাগান আর একটি patch panel তালিকা রাখুন।",
            "কপার Ethernet-এর প্রতিটি রান ৯০ মিটারের সীমার মধ্যে রাখুন।",
            "র‍্যাক, গোছানো patching, আর রাউটার ও কোর সুইচের জন্য UPS ব্যবহার করুন।"
          ] },
          { t: "h", v: "৫. সিকিউরিটি ও নির্ভরযোগ্যতা যোগ করুন" },
          { t: "ul", v: [
            "সব ডিফল্ট পাসওয়ার্ড বদলান আর যে সার্ভিস ব্যবহার করেন না তা বন্ধ করুন।",
            "গেস্ট Wi-Fi স্টাফ নেটওয়ার্ক থেকে আলাদা রাখুন।",
            "প্রতিটি পরিবর্তনের পর রাউটার ও সুইচের কনফিগারেশনের ব্যাকআপ নিন।",
            "ডাউনটাইম ব্যয়বহুল হলে স্বয়ংক্রিয় ফেইলওভারসহ দ্বিতীয় ইন্টারনেট লাইন যোগ করুন।"
          ] },
          { t: "h", v: "৬. ডকুমেন্টেশন বুঝিয়ে দিন" },
          { t: "p", v: "শেষে মালিকের হাতে IP পরিকল্পনা, ডিভাইসের তালিকা, একটি সহজ টপোলজি ডায়াগ্রাম আর কনফিগারেশন ব্যাকআপ থাকা উচিত। তাহলে পরে যিনিই নেটওয়ার্কে কাজ করবেন, আমি হই বা অন্য কেউ, অনুমান না করে কয়েক মিনিটেই কাজ শুরু করতে পারবেন।" },
          { t: "p", v: "ঢাকায় অফিস নেটওয়ার্ক পরিকল্পনা বা সেটআপে সাহায্য লাগলে প্যাকেজ পেজ দেখুন, বা যোগাযোগ পেজ থেকে আমাকে মেসেজ করুন।" }
        ]
      },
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
      bn: {
        title: "প্রতিটি নতুন MikroTik রাউটারের সিকিউরিটি চেকলিস্ট",
        excerpt: "নতুন বা হাতে পাওয়া MikroTik রাউটারের সবচেয়ে সাধারণ ফাঁকগুলো বন্ধ করার আটটি দ্রুত সেটিং।",
        coverAlt: "ঢালের ভেতরে MikroTik-এর আটটি সিকিউরিটি সেটিংয়ের চেকলিস্ট: আপডেট, অ্যাডমিন ইউজার, সার্ভিস, Winbox ও SSH, ফায়ারওয়াল, নেইবার ডিসকভারি, DNS ও ব্যাকআপ",
        body: [
          { t: "p", v: "MikroTik রাউটার শক্তিশালী, কিন্তু বাক্স থেকে বের করার পর খোলা ইন্টারনেটের জন্য এটি তালাবদ্ধ থাকে না। নতুন রাউটার সেটআপ করার সময় বা অন্য কারও রাউটার হাতে নিলে আমি এই তালিকা ধরে এগোই।" },
          { t: "h", v: "চেকলিস্ট" },
          { t: "ul", v: [
            "RouterOS আর রাউটারের ফার্মওয়্যার একটি বর্তমান stable রিলিজে আপডেট করুন।",
            "শক্তিশালী পাসওয়ার্ডসহ একটি নতুন admin অ্যাকাউন্ট খুলুন, আর ডিফল্ট admin ইউজার মুছে দিন বা নিষ্ক্রিয় করুন।",
            "IP Services তালিকা খুলে যেগুলো ব্যবহার করেন না সেগুলো বন্ধ করুন, যেমন telnet, FTP, ওয়েব ইন্টারফেস ও API। শুধু Winbox বা SSH রাখুন।",
            "যে সার্ভিসগুলো রাখছেন সেগুলো allowed address সেটিং দিয়ে বিশ্বস্ত অ্যাড্রেসে সীমাবদ্ধ করুন (যেমন অফিসের LAN বা VPN)।",
            "ফায়ারওয়ালের input chain এমনভাবে বানান যেন তা established ও related কানেকশন গ্রহণ করে, invalid কানেকশন ফেলে দেয়, শুধু প্রয়োজনীয়টুকু অনুমতি দেয়, আর WAN থেকে আসা বাকি সবকিছু drop করে।",
            "WAN দিকে neighbor discovery আর MAC server বন্ধ করুন।",
            "রাউটার যেন ইন্টারনেট থেকে আসা DNS রিকোয়েস্টের উত্তর না দেয়। সত্যিই দরকার না হলে remote DNS requests বন্ধ রাখুন।",
            "কনফিগারেশনের নিয়মিত export আর একটি binary backup নিন, আর রাউটার থেকে আলাদা জায়গায় রাখুন।"
          ] },
          { t: "h", v: "এগুলো কেন জরুরি" },
          { t: "p", v: "খোলা ম্যানেজমেন্ট সার্ভিস আর দুর্বল পাসওয়ার্ডওয়ালা রাউটার স্বয়ংক্রিয় স্ক্যানে খুঁজে পাওয়া যায় ও আক্রান্ত হয়, আর খোলা DNS resolver অন্যদের ওপর আক্রমণে অপব্যবহার হতে পারে। ওপরের প্রতিটি ধাপে কয়েক মিনিট লাগে এবং একটি সাধারণ ঢোকার পথ বন্ধ করে দেয়।" },
          { t: "h", v: "মৌলিক বিষয়ের পরে" },
          { t: "ul", v: [
            "bandwidth limit আর queue যোগ করুন, যাতে একটি ডিভাইস পুরো লিংক দখল করতে না পারে।",
            "দূর থেকে কাজ করা স্টাফের জন্য ম্যানেজমেন্ট পোর্ট খোলা না রেখে VPN ব্যবহার করুন।",
            "বারবার ব্যর্থ লগইনের জন্য মাঝে মাঝে লগ দেখুন।"
          ] },
          { t: "p", v: "আমি routing, bandwidth management ও security-র জন্য MikroTik RouterOS নিয়ে কাজ করি। আপনার রাউটার পরীক্ষা বা কনফিগার করাতে চাইলে যোগাযোগ পেজ থেকে আমাকে জানাতে পারেন।" }
        ]
      },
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
      bn: {
        title: "আমার নতুন পোর্টফোলিওতে স্বাগতম",
        excerpt: "এখানে যা পাবেন: আমার কাজ, গবেষণার পথচলা, আর IT ও নেটওয়ার্কিং নিয়ে পোস্ট।",
        coverAlt: "ঢাকার IT ও নেটওয়ার্ক সিস্টেমস ইঞ্জিনিয়ার দিদারুল ইসলাম রানার পোর্টফোলিওর স্বাগত ব্যানার",
        body: [
          { t: "p", v: "এটি আমার কাজের নতুন ঠিকানা। এখানে আপনি Steelmark Group-এ আমার বর্তমান দায়িত্ব, কম্পিউটার সায়েন্সে আমার পড়াশোনা আর গবেষণার দিকে আমার পথচলা সম্পর্কে পড়তে পারবেন।" },
          { t: "h", v: "যা আশা করতে পারেন" },
          { t: "ul", v: [
            "বাস্তব IT ও নেটওয়ার্ক অ্যাডমিনিস্ট্রেশনের অভিজ্ঞতা থেকে নোট।",
            "আমার গবেষণার আপডেট, আর সময়মতো প্রকাশনা।",
            "নিজের জন্য অর্ডার করা বা অন্য কাউকে উপহার দেওয়া যায় এমন সার্ভিস প্যাকেজ।"
          ] },
          { t: "p", v: "একসাথে কাজ করতে চাইলে যোগাযোগ পেজে যান।" }
        ]
      },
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
      bn: {
        title: "নেটওয়ার্ক বন্ধ হলে কী কী দেখবেন: একটি ব্যবহারিক চেকলিস্ট",
        excerpt: "যে ক্রমে আমি জিনিসগুলো পরীক্ষা করি, যাতে ডাউনটাইম কম থাকে।",
        coverAlt: "নেটওয়ার্ক বিভ্রাটের সমস্যা খোঁজার ছয় ধাপের ক্রম: ফিজিক্যাল, গেটওয়ে, রাউটার, WAN, DNS ও ট্রাফিক",
        body: [
          { t: "p", v: "ইউজাররা যখন জানান ইন্টারনেট বন্ধ, তখন নির্দিষ্ট ক্রমে পরীক্ষা করলে অনেক সময় বাঁচে। আমি এই ক্রমটি অনুসরণ করি।" },
          { t: "h", v: "নিচ থেকে ওপরের দিকে কাজ করুন" },
          { t: "ul", v: [
            "ফিজিক্যাল লেয়ার: ক্যাবল, সুইচ পোর্ট, লিংক লাইট ও পাওয়ার।",
            "গেটওয়ে: ডিভাইসটি কি তার ডিফল্ট গেটওয়েতে পৌঁছাতে পারছে?",
            "রাউটার: রাউটারের ইন্টারফেসের অবস্থা, লগ আর CPU লোড দেখুন।",
            "WAN: ISP-র সমস্যা আর অভ্যন্তরীণ সমস্যা আলাদা করতে একটি বাইরের IP অ্যাড্রেসে ping করুন।",
            "DNS: একটি ডোমেইন নামে ping করুন; শুধু নাম কাজ না করলে সমস্যা DNS-এ।",
            "ট্রাফিক: কোনো একটি ডিভাইস পুরো লিংক দখল করে আছে কি না দেখুন, তারপর queue বা limit বসান।"
          ] },
          { t: "p", v: "কী পেলেন আর কীসে ঠিক হলো তা লিখে রাখুন। সময়ের সাথে এই লগই আপনার সেরা ট্রাবলশুটিং গাইড হয়ে উঠবে।" }
        ]
      },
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
