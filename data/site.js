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
      image: "assets/certificates/btebs-graphics-design-multimedia.jpg",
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
  tools: [
    {
      id: "nub-cover-studio",
      name: "NUB Cover Studio",
      url: "cover/",
      tagline: "Free cover page maker for Northern University Bangladesh students.",
      description: "Pick a design, choose your department and teacher from the list, and download a ready cover page as a PDF. Works in the browser, on phone or computer, with nothing to install.",
      features: ["8 cover designs", "Department-wise teacher list", "One-tap PDF download", "Bangla and English text", "Light and dark mode"],
      tags: ["Education", "Free"],
      note: "Unofficial student tool, not affiliated with Northern University Bangladesh."
    },
    {
      id: "cv-maker",
      name: "CV Maker",
      url: "cv-maker/",
      tagline: "Free CV builder with ready-made templates.",
      description: "Pick a template, fill in your details, watch the live preview and save your CV as a PDF. Works in the browser, on phone or computer, with no sign-up.",
      features: ["3 CV templates", "Live preview", "A4 PDF with selectable text", "JSON backup and import"],
      tags: ["Career", "Free"],
      note: "Your CV is saved only in your own browser."
    }
  ],

  posts: [
    {
      "slug": "bangladesh-bank-cyber-attacks-how-to-stay-safe",
      "cover": "assets/blog/bangladesh-bank-cyber-attacks-how-to-stay-safe.svg",
      "coverAlt": "Bangladesh bank cyber attacks: what happened, how attacks work, and how customers stay safe",
      "title": "Bangladesh bank cyber attacks: what happened, how they work, and how to stay safe",
      "date": "2026-12-21",
      "tags": [
        "Cybersecurity",
        "Banking",
        "AI"
      ],
      "excerpt": "A plain-language summary of the December 2026 bank cyber incidents in Bangladesh: what has been reported, how such attacks work, the role of AI, and a practical safety checklist for customers.",
      "body": [
        {
          "t": "p",
          "v": "In December 2026, Bangladesh's banking sector has been dealing with a run of cyber incidents. Customers of at least two banks reported missing money, and many banks switched off apps, internet banking and transfers as a precaution. Reports differ on how serious it is, and the situation is still changing. This post sums up what has been reported so far, how attacks like these usually work, what role AI plays on both sides, and what you can do to protect your money."
        },
        {
          "t": "p",
          "v": "A note on sources: I am an IT professional, not a bank insider. Everything about the incidents comes from published news reports (listed at the end), and I mark where accounts disagree. The security advice is general good practice."
        },
        {
          "t": "h",
          "v": "What has been reported so far"
        },
        {
          "t": "ul",
          "v": [
            "3 December: Islami Bank customers lost about Tk 38 lakh (Tk 3.8 million) from 76 accounts through internet banking, roughly Tk 50,000 per account. The bank refunded them. The bank has said customers had shared OTPs and that the case is unrelated to the later alert.",
            "6 to 14 December: the national savings certificate online system went down, then was restored on 14 December.",
            "9 December: the government's BGD e-GOV CIRT issued a critical alert about multi-stage intrusions into several state institutions, using weak or stolen passwords and unpatched, outdated systems. Some government sites were defaced to promote online gambling.",
            "15 to 17 December: Sonali Bank halted services including SWIFT messaging, internet banking, RTGS and BEFTN, calling it a precaution. The bank says no attack has occurred. Core banking and ATMs kept working.",
            "19 December: BDBL customers reported money leaving their accounts. One customer reported a transfer of Tk 10 lakh without any OTP, and the bank is investigating. The bank's managing director said internal security stopped the money from leaving the bank.",
            "20 to 21 December: a long list of banks, including Agrani, Rupali, BRAC, City, UCB, Eastern, Dutch-Bangla, Bank Asia and others, suspended or restricted digital services. Depending on the count and date, reports put this at 17 to 25 banks, and bKash was also named."
          ]
        },
        {
          "t": "h",
          "v": "What the official position is"
        },
        {
          "t": "p",
          "v": "Bangladesh Bank's spokesperson said that no bank has reported a major cyber attack or financial loss, and that no customer complaints of lost deposits have reached the central bank. He described the shutdowns as precautionary and said banks should keep services closed until security risks are fully addressed, because protecting deposits and personal data matters more than quick restoration. Prothom Alo, meanwhile, reported that more than 100 customers of two banks lost money. These accounts do not fit together neatly, and no total loss figure has been published."
        },
        {
          "t": "p",
          "v": "It is also not established that the bank thefts are linked to the attacks on government servers. Investigators have not publicly identified who is behind any of it."
        },
        {
          "t": "h",
          "v": "How attacks like these usually work"
        },
        {
          "t": "p",
          "v": "The details of each bank incident are not public. But the pattern in the CIRT alert and in common banking fraud shows a few repeating methods:"
        },
        {
          "t": "ul",
          "v": [
            "Weak, reused or stolen passwords on websites and admin panels.",
            "Known software flaws that were never patched, especially on old internet-facing systems.",
            "Web shells and hidden accounts that let an intruder stay inside and move between servers.",
            "Phishing and social engineering that tricks a customer into giving away an OTP or PIN.",
            "SIM swap fraud, where the criminal takes over your phone number to receive your OTP.",
            "Fake or modified banking apps sent through links, SMS or WhatsApp.",
            "Weak points in third-party software and APIs that connect banks and payment systems."
          ]
        },
        {
          "t": "h",
          "v": "The role of AI"
        },
        {
          "t": "p",
          "v": "AI now matters on both sides. On the attacker side, a Bangladesh Computer Council data centre director reportedly told The Financial Express that the attack on government systems used AI agents, which The Daily Star reported. The FBI warned on 5 December of a broader shift toward automated attacks. Whatever the exact method here, AI makes several things cheaper and faster for criminals:"
        },
        {
          "t": "ul",
          "v": [
            "Writing convincing phishing messages in fluent Bangla and English, at scale.",
            "Cloning a voice to pose as a bank officer or a family member on a call.",
            "Scanning for vulnerable systems and trying stolen passwords automatically.",
            "Fake documents, fake profile photos and fake customer-care pages."
          ]
        },
        {
          "t": "p",
          "v": "On the defender side, AI helps banks spot what humans miss:"
        },
        {
          "t": "ul",
          "v": [
            "Fraud detection that flags unusual transfers, such as a new device, odd hours or an amount far above normal.",
            "Analysing huge volumes of logs to find the quiet signs of an intruder.",
            "Prioritising which software patches to apply first.",
            "Detecting phishing pages and fake apps faster."
          ]
        },
        {
          "t": "p",
          "v": "But AI is not a shield by itself. A Bangladesh Institute of Bank Management survey of 34 banks, reported by The Daily Star, found that only 31% regularly test incident-response plans for banking apps, 44% monitor API traffic in real time, and 34% continuously watch third-party API risks. Basics like patching, strong authentication and monitoring still decide most outcomes, and smarter tools only help if those basics are in place."
        },
        {
          "t": "h",
          "v": "What banks and IT teams should do"
        },
        {
          "t": "ul",
          "v": [
            "Patch internet-facing systems and retire outdated legacy software.",
            "Use multi-factor authentication on all admin panels and remove default or shared accounts.",
            "Segment the network so one breached server cannot reach core banking.",
            "Monitor logins, transactions and API traffic in real time, with alerts a human actually reads.",
            "Review third-party software and vendors that connect to payment systems.",
            "Practise the incident-response plan before an incident, not during one.",
            "Keep offline, tested backups."
          ]
        },
        {
          "t": "h",
          "v": "How customers can stay safe"
        },
        {
          "t": "ul",
          "v": [
            "Never share your OTP, PIN or password with anyone, including someone who says they are from the bank. A real bank officer will not ask for an OTP.",
            "Use a different strong password for each account and turn on two-factor authentication, preferably with an authenticator app or passkey.",
            "Call the bank's official hotline from its website or the back of your card. Do not call a number sent in a message.",
            "Install banking apps only from Google Play or the App Store, never from a link, SMS or WhatsApp file.",
            "Do not click links in unexpected messages, even ones that look like the bank's.",
            "If your phone suddenly loses network for no reason, call your mobile operator at once. It can be a sign of SIM swap fraud.",
            "Set transaction limits and alerts on your app and check your statement often.",
            "Keep your phone locked and updated, and log out on shared computers.",
            "Be careful with voice calls too. AI can copy a voice, so confirm any urgent money request through a second channel."
          ]
        },
        {
          "t": "h",
          "v": "If you think money has been taken"
        },
        {
          "t": "ul",
          "v": [
            "Call your bank's hotline immediately and ask to block the card, wallet or account.",
            "Follow up in writing and keep the transaction ID, time and amount.",
            "Change your banking, email and phone passwords from a clean device.",
            "Contact your mobile operator if you suspect SIM swap.",
            "Report the incident to the police cyber unit, and keep screenshots as evidence."
          ]
        },
        {
          "t": "h",
          "v": "What to do while services are down"
        },
        {
          "t": "p",
          "v": "Many apps and online transfers are suspended until further notice, while ATMs and branches mostly keep working. For urgent needs, use a branch or ATM. Do not trust any message saying services are back and asking you to log in through a link. Check the bank's official page. Scammers will use this confusion."
        },
        {
          "t": "h",
          "v": "The takeaway"
        },
        {
          "t": "p",
          "v": "Whether the banks are suffering real breaches or acting out of caution, the lesson for all of us is the same: attackers go after the weakest link, and that link is often an old server, a reused password or a person under pressure. Keep your own basics strong, stay calm, and verify before you act."
        },
        {
          "t": "p",
          "v": "If you run a small office or business and want your network, passwords and accounts reviewed for basic security, you can contact me from the Contact page."
        },
        {
          "t": "h",
          "v": "Sources"
        },
        {
          "t": "ul",
          "v": [
            "The Daily Star, Cyberattacks on banks and government servers: what's happened so far, what's next (21 Dec 2026)",
            "The Daily Star, Customers lose digital access as 25 banks curb services (21 Dec 2026)",
            "Prothom Alo, Cyberattacks on two banks: customers lose money (21 Dec 2026)",
            "The Daily Ittefaq (BSS), No bank reports major cyber attack: BB (21 Dec 2026)"
          ]
        }
      ],
      "bn": {
        "title": "বাংলাদেশে ব্যাংকে সাইবার হামলা: কী ঘটেছে, কীভাবে হয়, আর কীভাবে নিরাপদ থাকবেন",
        "excerpt": "২০২৬ সালের ডিসেম্বরে বাংলাদেশের ব্যাংকগুলোতে সাইবার ঘটনার সহজ ভাষায় সারসংক্ষেপ: কী প্রকাশিত হয়েছে, এ ধরনের হামলা কীভাবে হয়, AI-এর ভূমিকা কী, আর গ্রাহকের জন্য বাস্তব নিরাপত্তা চেকলিস্ট।",
        "coverAlt": "বাংলাদেশে ব্যাংকে সাইবার হামলা: কী ঘটেছে, হামলা কীভাবে হয়, আর গ্রাহক কীভাবে নিরাপদ থাকবেন",
        "body": [
          {
            "t": "p",
            "v": "২০২৬ সালের ডিসেম্বরে বাংলাদেশের ব্যাংকিং খাতে একের পর এক সাইবার ঘটনার খবর এসেছে। অন্তত দুটি ব্যাংকের গ্রাহক টাকা হারিয়েছেন বলে জানিয়েছেন, আর সতর্কতা হিসেবে অনেক ব্যাংক অ্যাপ, ইন্টারনেট ব্যাংকিং ও ট্রান্সফার বন্ধ করে দিয়েছে। ঘটনার গুরুত্ব নিয়ে বিভিন্ন প্রতিবেদনে ভিন্ন কথা আছে, পরিস্থিতিও বদলাচ্ছে। এই পোস্টে এ পর্যন্ত যা প্রকাশিত হয়েছে, এ ধরনের হামলা সাধারণত কীভাবে হয়, দুই পক্ষেই AI-এর ভূমিকা কী, আর আপনার টাকা সুরক্ষিত রাখতে কী করবেন তা তুলে ধরেছি।"
          },
          {
            "t": "p",
            "v": "তথ্যসূত্র নিয়ে একটি কথা: আমি একজন আইটি প্রফেশনাল, ব্যাংকের ভেতরের কেউ নই। ঘটনাগুলোর তথ্য সবই প্রকাশিত সংবাদ প্রতিবেদন থেকে নেওয়া (শেষে তালিকা আছে), আর যেখানে বিবরণ মেলে না সেখানে তা উল্লেখ করেছি। নিরাপত্তা পরামর্শগুলো সাধারণ ও প্রচলিত ভালো অভ্যাস।"
          },
          {
            "t": "h",
            "v": "এ পর্যন্ত যা জানা গেছে"
          },
          {
            "t": "ul",
            "v": [
              "৩ ডিসেম্বর: ইসলামী ব্যাংকের ৭৬ জন গ্রাহকের হিসাব থেকে ইন্টারনেট ব্যাংকিংয়ের মাধ্যমে প্রায় ৩৮ লাখ টাকা চলে যায়, অর্থাৎ হিসাব প্রতি প্রায় ৫০ হাজার টাকা। ব্যাংক তা ফেরত দিয়েছে। ব্যাংকের বক্তব্য, গ্রাহকরা OTP শেয়ার করেছিলেন এবং ঘটনাটি পরের সতর্কতার সঙ্গে সম্পর্কিত নয়।",
              "৬ থেকে ১৪ ডিসেম্বর: জাতীয় সঞ্চয়পত্রের অনলাইন সিস্টেম বন্ধ ছিল, ১৪ ডিসেম্বর চালু হয়।",
              "৯ ডিসেম্বর: সরকারের BGD e-GOV CIRT একটি 'ক্রিটিক্যাল' সতর্কতা দেয়। তাতে বলা হয়, দুর্বল বা চুরি হওয়া পাসওয়ার্ড এবং প্যাচ না করা পুরোনো সিস্টেম ব্যবহার করে কয়েকটি সরকারি প্রতিষ্ঠানে একাধিক ধাপে অনুপ্রবেশ হয়েছে। কিছু সরকারি ওয়েবসাইটে অনলাইন জুয়ার প্রচার বসিয়ে দেওয়া হয়।",
              "১৫ থেকে ১৭ ডিসেম্বর: সোনালী ব্যাংক SWIFT মেসেজিং, ইন্টারনেট ব্যাংকিং, RTGS ও BEFTN সহ বেশ কিছু সেবা বন্ধ রাখে এবং একে সতর্কতামূলক পদক্ষেপ বলে। ব্যাংকের বক্তব্য, কোনো হামলা হয়নি। কোর ব্যাংকিং ও এটিএম চালু ছিল।",
              "১৯ ডিসেম্বর: বিডিবিএলের কিছু গ্রাহক হিসাব থেকে টাকা চলে যাওয়ার কথা জানান। একজন গ্রাহক জানান, কোনো OTP ছাড়াই তাঁর হিসাব থেকে ১০ লাখ টাকা সরানো হয়েছে, ব্যাংক বিষয়টি তদন্ত করছে। ব্যাংকের ব্যবস্থাপনা পরিচালক বলেছেন, অভ্যন্তরীণ নিরাপত্তা ব্যবস্থার কারণে টাকা ব্যাংকের বাইরে যেতে পারেনি।",
              "২০ ও ২১ ডিসেম্বর: অগ্রণী, রূপালী, ব্র্যাক, সিটি, ইউসিবি, ইস্টার্ন, ডাচ-বাংলা, ব্যাংক এশিয়াসহ অনেক ব্যাংক ডিজিটাল সেবা বন্ধ বা সীমিত করে। গণনা ও সময়ভেদে প্রতিবেদনে এই সংখ্যা ১৭ থেকে ২৫টি ব্যাংক, আর বিকাশের নামও এসেছে।"
            ]
          },
          {
            "t": "h",
            "v": "সরকারি অবস্থান কী"
          },
          {
            "t": "p",
            "v": "বাংলাদেশ ব্যাংকের মুখপাত্র বলেছেন, কোনো ব্যাংক বড় ধরনের সাইবার হামলা বা আর্থিক ক্ষতির কথা জানায়নি, আর গ্রাহকের আমানত হারানোর কোনো অভিযোগও কেন্দ্রীয় ব্যাংকে আসেনি। তিনি সেবা বন্ধ রাখাকে সতর্কতামূলক বলেছেন এবং ব্যাংকগুলোকে নিরাপত্তা ঝুঁকি পুরোপুরি কাটার আগে সেবা চালু না করতে বলেছেন, কারণ দ্রুত স্বাভাবিক অবস্থায় ফেরার চেয়ে আমানত ও ব্যক্তিগত তথ্য সুরক্ষা বেশি জরুরি। অন্যদিকে প্রথম আলো জানিয়েছে, দুটি ব্যাংকের একশোর বেশি গ্রাহক টাকা হারিয়েছেন। এই বিবরণগুলো পুরোপুরি মেলে না, আর মোট ক্ষতির কোনো হিসাব প্রকাশিত হয়নি।"
          },
          {
            "t": "p",
            "v": "ব্যাংকের টাকা চুরি আর সরকারি সার্ভারে হামলা যে একই ঘটনার অংশ, তাও প্রমাণিত নয়। কারা এর পেছনে, তা তদন্তকারীরা প্রকাশ্যে জানাননি।"
          },
          {
            "t": "h",
            "v": "এ ধরনের হামলা সাধারণত কীভাবে হয়"
          },
          {
            "t": "p",
            "v": "প্রতিটি ব্যাংকের ঘটনার বিস্তারিত প্রকাশিত নয়। তবে CIRT-এর সতর্কতা এবং প্রচলিত ব্যাংকিং জালিয়াতির ধরন থেকে কয়েকটি বারবার দেখা পদ্ধতি পাওয়া যায়:"
          },
          {
            "t": "ul",
            "v": [
              "ওয়েবসাইট ও অ্যাডমিন প্যানেলে দুর্বল, বারবার ব্যবহৃত বা চুরি হওয়া পাসওয়ার্ড।",
              "জানা দুর্বলতা, যেগুলোর প্যাচ কখনো বসানো হয়নি, বিশেষ করে ইন্টারনেটমুখী পুরোনো সিস্টেমে।",
              "ওয়েব শেল ও লুকানো অ্যাকাউন্ট, যা দিয়ে হ্যাকার ভেতরে থেকে এক সার্ভার থেকে আরেক সার্ভারে ঢোকে।",
              "ফিশিং ও প্রতারণা, যেখানে গ্রাহককে ধোঁকা দিয়ে OTP বা PIN নিয়ে নেওয়া হয়।",
              "সিম সোয়াপ জালিয়াতি, যেখানে অপরাধী আপনার ফোন নম্বর দখল করে OTP পেয়ে যায়।",
              "লিংক, এসএমএস বা হোয়াটসঅ্যাপে পাঠানো ভুয়া বা বদলানো ব্যাংকিং অ্যাপ।",
              "ব্যাংক ও পেমেন্ট সিস্টেমের সঙ্গে যুক্ত থার্ড-পার্টি সফটওয়্যার ও API-এর দুর্বল জায়গা।"
            ]
          },
          {
            "t": "h",
            "v": "এখানে AI-এর ভূমিকা"
          },
          {
            "t": "p",
            "v": "এখন দুই পক্ষের কাছেই AI গুরুত্বপূর্ণ। আক্রমণকারীর দিকে, বাংলাদেশ কম্পিউটার কাউন্সিলের ডেটা সেন্টারের একজন পরিচালক নাকি দ্য ফিন্যান্সিয়াল এক্সপ্রেসকে বলেছেন যে সরকারি সিস্টেমে হামলায় AI এজেন্ট ব্যবহার হয়েছে, যা দ্য ডেইলি স্টার প্রতিবেদনে উল্লেখ করেছে। ৫ ডিসেম্বর FBI-ও স্বয়ংক্রিয় হামলার দিকে বড় পরিবর্তনের সতর্কতা দিয়েছে। এখানে ঠিক কোন পদ্ধতি ব্যবহার হয়েছে তা যা-ই হোক, AI অপরাধীদের জন্য কয়েকটি কাজ সস্তা ও দ্রুত করে দিচ্ছে:"
          },
          {
            "t": "ul",
            "v": [
              "বিশ্বাসযোগ্য বাংলা ও ইংরেজি ফিশিং মেসেজ বিপুল সংখ্যায় লেখা।",
              "কণ্ঠস্বর নকল করে ফোনে ব্যাংক কর্মকর্তা বা পরিবারের সদস্য সেজে কথা বলা।",
              "দুর্বল সিস্টেম খুঁজে বের করা এবং চুরি হওয়া পাসওয়ার্ড স্বয়ংক্রিয়ভাবে চেষ্টা করা।",
              "ভুয়া কাগজপত্র, ভুয়া প্রোফাইল ছবি ও ভুয়া কাস্টমার কেয়ার পেজ তৈরি।"
            ]
          },
          {
            "t": "p",
            "v": "প্রতিরক্ষার দিকে, AI ব্যাংককে এমন জিনিস ধরতে সাহায্য করে যা মানুষের চোখ এড়িয়ে যায়:"
          },
          {
            "t": "ul",
            "v": [
              "ফ্রড ডিটেকশন: নতুন ডিভাইস, অস্বাভাবিক সময় বা স্বাভাবিকের চেয়ে অনেক বেশি অঙ্কের ট্রান্সফার চিহ্নিত করা।",
              "বিপুল পরিমাণ লগ বিশ্লেষণ করে অনুপ্রবেশকারীর হালকা চিহ্ন খুঁজে পাওয়া।",
              "কোন সফটওয়্যার প্যাচ আগে বসাতে হবে তা অগ্রাধিকার দেওয়া।",
              "ফিশিং পেজ ও ভুয়া অ্যাপ দ্রুত শনাক্ত করা।"
            ]
          },
          {
            "t": "p",
            "v": "তবে AI নিজে কোনো ঢাল নয়। ৩৪টি ব্যাংকের ওপর বাংলাদেশ ইনস্টিটিউট অব ব্যাংক ম্যানেজমেন্টের একটি জরিপে (দ্য ডেইলি স্টারের প্রতিবেদন অনুযায়ী) দেখা গেছে, ব্যাংকিং অ্যাপের জন্য নিয়মিত ইনসিডেন্ট রেসপন্স প্ল্যান পরীক্ষা করে মাত্র ৩১%, রিয়েল টাইমে API ট্রাফিক মনিটর করে ৪৪%, আর থার্ড-পার্টি API ঝুঁকি নিরন্তর নজরে রাখে ৩৪%। প্যাচ, শক্তিশালী অথেনটিকেশন ও মনিটরিংয়ের মতো মৌলিক বিষয়ই বেশিরভাগ ফলাফল ঠিক করে দেয়, আর এগুলো ঠিক থাকলেই কেবল স্মার্ট টুল কাজে লাগে।"
          },
          {
            "t": "h",
            "v": "ব্যাংক ও আইটি টিমের করণীয়"
          },
          {
            "t": "ul",
            "v": [
              "ইন্টারনেটমুখী সিস্টেম প্যাচ করা এবং পুরোনো লিগ্যাসি সফটওয়্যার সরিয়ে ফেলা।",
              "সব অ্যাডমিন প্যানেলে মাল্টি-ফ্যাক্টর অথেনটিকেশন চালু করা এবং ডিফল্ট বা শেয়ার্ড অ্যাকাউন্ট বাদ দেওয়া।",
              "নেটওয়ার্ক সেগমেন্ট করা, যাতে একটি সার্ভার ভাঙলে কোর ব্যাংকিংয়ে পৌঁছানো না যায়।",
              "লগইন, লেনদেন ও API ট্রাফিক রিয়েল টাইমে মনিটর করা, এবং এমন অ্যালার্ট রাখা যা কেউ সত্যিই পড়ে।",
              "পেমেন্ট সিস্টেমের সঙ্গে যুক্ত থার্ড-পার্টি সফটওয়্যার ও ভেন্ডর পর্যালোচনা করা।",
              "ইনসিডেন্ট রেসপন্স প্ল্যান ঘটনার আগেই অনুশীলন করা, ঘটনার মধ্যে নয়।",
              "অফলাইন ও পরীক্ষিত ব্যাকআপ রাখা।"
            ]
          },
          {
            "t": "h",
            "v": "গ্রাহক কীভাবে সতর্ক থাকবেন"
          },
          {
            "t": "ul",
            "v": [
              "আপনার OTP, PIN বা পাসওয়ার্ড কাউকে বলবেন না, ব্যাংকের লোক পরিচয় দিলেও না। প্রকৃত ব্যাংক কর্মকর্তা OTP চান না।",
              "প্রতিটি অ্যাকাউন্টে আলাদা শক্ত পাসওয়ার্ড দিন এবং টু-ফ্যাক্টর অথেনটিকেশন চালু করুন, সম্ভব হলে অথেনটিকেটর অ্যাপ বা পাসকি দিয়ে।",
              "ব্যাংকের ওয়েবসাইট বা কার্ডের পেছনে থাকা অফিসিয়াল হটলাইনে ফোন করুন। মেসেজে আসা নম্বরে নয়।",
              "ব্যাংকিং অ্যাপ শুধু Google Play বা App Store থেকে নামান, লিংক, এসএমএস বা হোয়াটসঅ্যাপের ফাইল থেকে নয়।",
              "অপ্রত্যাশিত মেসেজের লিংকে ক্লিক করবেন না, ব্যাংকের মতো দেখালেও না।",
              "কারণ ছাড়াই ফোনের নেটওয়ার্ক হঠাৎ চলে গেলে সঙ্গে সঙ্গে মোবাইল অপারেটরকে ফোন করুন। এটি সিম সোয়াপের লক্ষণ হতে পারে।",
              "অ্যাপে ট্রানজ্যাকশন লিমিট ও অ্যালার্ট চালু রাখুন এবং নিয়মিত স্টেটমেন্ট দেখুন।",
              "ফোনে স্ক্রিন লক রাখুন, আপডেট দিন, শেয়ার্ড কম্পিউটারে লগআউট করুন।",
              "ফোন কলেও সতর্ক থাকুন। AI কণ্ঠ নকল করতে পারে, তাই জরুরি টাকার অনুরোধ আরেকটি মাধ্যমে যাচাই করুন।"
            ]
          },
          {
            "t": "h",
            "v": "টাকা চলে গেছে মনে হলে"
          },
          {
            "t": "ul",
            "v": [
              "সঙ্গে সঙ্গে ব্যাংকের হটলাইনে ফোন করে কার্ড, ওয়ালেট বা অ্যাকাউন্ট ব্লক করতে বলুন।",
              "লিখিতভাবেও জানান এবং ট্রানজ্যাকশন আইডি, সময় ও অঙ্ক সংরক্ষণ করুন।",
              "আরেকটি নিরাপদ ডিভাইস থেকে ব্যাংকিং, ইমেইল ও ফোনের পাসওয়ার্ড বদলান।",
              "সিম সোয়াপের সন্দেহ হলে মোবাইল অপারেটরের সঙ্গে যোগাযোগ করুন।",
              "পুলিশের সাইবার ইউনিটে অভিযোগ করুন এবং প্রমাণ হিসেবে স্ক্রিনশট রেখে দিন।"
            ]
          },
          {
            "t": "h",
            "v": "সেবা বন্ধ থাকাকালীন কী করবেন"
          },
          {
            "t": "p",
            "v": "অনেক অ্যাপ ও অনলাইন ট্রান্সফার পরবর্তী নির্দেশ না আসা পর্যন্ত বন্ধ, তবে এটিএম ও শাখা মোটামুটি চালু আছে। জরুরি দরকারে শাখা বা এটিএম ব্যবহার করুন। 'সেবা চালু হয়েছে, লিংকে ঢুকে লগইন করুন' ধরনের কোনো মেসেজ বিশ্বাস করবেন না। ব্যাংকের অফিসিয়াল পেজ দেখে নিন। প্রতারকরা এই বিভ্রান্তির সুযোগ নেবে।"
          },
          {
            "t": "h",
            "v": "মূল কথা"
          },
          {
            "t": "p",
            "v": "ব্যাংকগুলো সত্যিই আক্রান্ত হচ্ছে নাকি সতর্কতা নিচ্ছে, যা-ই হোক, আমাদের সবার শিক্ষা একই: আক্রমণকারী সবচেয়ে দুর্বল জায়গাটি খোঁজে, আর সেটি অনেক সময় একটি পুরোনো সার্ভার, বারবার ব্যবহৃত পাসওয়ার্ড বা চাপে থাকা একজন মানুষ। নিজের মৌলিক নিরাপত্তা ঠিক রাখুন, শান্ত থাকুন, আর কিছু করার আগে যাচাই করুন।"
          },
          {
            "t": "p",
            "v": "আপনার ছোট অফিস বা ব্যবসার নেটওয়ার্ক, পাসওয়ার্ড ও অ্যাকাউন্টের মৌলিক নিরাপত্তা যাচাই করাতে চাইলে Contact পেজ থেকে আমার সঙ্গে যোগাযোগ করতে পারেন।"
          },
          {
            "t": "h",
            "v": "তথ্যসূত্র"
          },
          {
            "t": "ul",
            "v": [
              "The Daily Star, Cyberattacks on banks and government servers: what's happened so far, what's next (২১ ডিসেম্বর ২০২৬)",
              "The Daily Star, Customers lose digital access as 25 banks curb services (২১ ডিসেম্বর ২০২৬)",
              "Prothom Alo, Cyberattacks on two banks: customers lose money (২১ ডিসেম্বর ২০২৬)",
              "The Daily Ittefaq (BSS), No bank reports major cyber attack: BB (২১ ডিসেম্বর ২০২৬)"
            ]
          }
        ]
      }
    },
    {
      slug: "top-10-ai-tools-2026",
      cover: "assets/blog/top-10-ai-tools-2026.svg",
      coverAlt: "Top 10 AI tools in 2026: ChatGPT, Gemini, Claude, Perplexity, Microsoft Copilot, Canva, Cursor, Midjourney, ElevenLabs and CapCut",
      title: "Top 10 AI tools in 2026 and what each one is good for",
      date: "2026-12-21",
      tags: ["AI", "Productivity"],
      excerpt: "Ten AI tools that keep showing up in late 2026 usage data and reviews: what each one does, who it suits, and how to choose without wasting time.",
      bn: {
        title: "২০২৬ সালের সেরা ১০টি AI টুল: কোনটি দিয়ে কী কাজ হয়",
        excerpt: "২০২৬ সালের শেষ দিকের ব্যবহারের তথ্য ও রিভিউতে বারবার উঠে আসা দশটি AI টুল: কোনটি কী করে, কার জন্য উপযোগী, আর সময় নষ্ট না করে কীভাবে বেছে নেবেন।",
        coverAlt: "২০২৬ সালের সেরা ১০টি AI টুল: ChatGPT, Gemini, Claude, Perplexity, Microsoft Copilot, Canva, Cursor, Midjourney, ElevenLabs ও CapCut",
        body: [
          { t: "p", v: "প্রায় প্রতি সপ্তাহেই নতুন AI টুল আসছে, কিন্তু বেশিরভাগ মানুষ ব্যবহার করেন তুলনামূলক অল্প কয়েকটি। ২০২৬ সালের শেষ দিকের ব্যবহারের তথ্য ও রিভিউতে বারবার যে দশটি টুল উঠে আসছে, এই পোস্টে সেগুলো নিয়ে লিখেছি: কোনটি কী করে আর কার জন্য উপযোগী। তালিকায় সাধারণ অ্যাসিস্ট্যান্টের পাশাপাশি রিসার্চ, ডিজাইন, কোডিং, ছবি, ভয়েস ও ভিডিওর টুলও আছে, যাতে প্রচারের পেছনে না ছুটে কাজ অনুযায়ী টুল বেছে নিতে পারেন।" },
          { t: "p", v: "কীভাবে বেছেছি: কোন AI সাইটে সবচেয়ে বেশি ভিজিট হয় তা দেখেছি (Exploding Topics, ২০২৬ সালের অক্টোবরের Semrush অনুমান), আর প্রতিটি কাজের জন্য রিভিউয়াররা কী সুপারিশ করছেন তা দেখেছি (Digital Trends, অক্টোবর ২০২৬)। র‍্যাংকিং দ্রুত বদলায়, তাই এটিকে চূড়ান্ত রায় নয়, একটি স্ন্যাপশট হিসেবে নিন।" },
          { t: "h", v: "এক নজরে পছন্দ" },
          { t: "ul", v: [
            "প্রায় সব কাজের দৈনন্দিন অ্যাসিস্ট্যান্ট: ChatGPT, Gemini বা Claude",
            "উৎস দেখে যাচাই করা যায় এমন রিসার্চ: Perplexity",
            "Microsoft Office-এর ভেতরে কাজ: Microsoft 365 Copilot",
            "ডিজাইন ও সোশ্যাল মিডিয়া পোস্ট: Canva",
            "কোড লেখা ও ঠিক করা: Cursor বা GitHub Copilot",
            "স্টাইলের ওপর ভালো নিয়ন্ত্রণসহ ছবি: Midjourney",
            "বাস্তবসম্মত AI ভয়েস: ElevenLabs",
            "AI ফিচারসহ দ্রুত ভিডিও এডিটিং: CapCut"
          ] },
          { t: "h", v: "১. ChatGPT (OpenAI)" },
          { t: "p", v: "ব্যবহারের হিসাবে এটি অনেক ব্যবধানে এগিয়ে। ২০২৬ সালের অক্টোবরে অনুমানিক ৪.৯৯ বিলিয়ন ভিজিট ছিল, যা পরের টুলের চেয়ে অনেক বেশি। এটি একটি সাধারণ চ্যাটবট, যা লেখা তৈরি ও নতুন করে লেখে, প্রশ্নের উত্তর দেয়, ডকুমেন্ট বিশ্লেষণ করে, ওয়েব সার্চ করে, আর কথোপকথনের মাধ্যমে ছবি তৈরি ও এডিট করে।" },
          { t: "ul", v: [
            "কার জন্য ভালো: দৈনন্দিন কাজ, খসড়া লেখা, ডকুমেন্টের সারাংশ আর আইডিয়া ভাবা।",
            "জেনে রাখুন: এটি সাধারণ কাজের টুল, তাই কোডিং বা ডিজাইনের মতো নির্দিষ্ট কাজে বিশেষায়িত টুল প্রায়ই আরও ভালো ফল দেয়।"
          ] },
          { t: "h", v: "২. Google Gemini" },
          { t: "p", v: "Google-এর AI অ্যাসিস্ট্যান্ট, ২০২৬ সালের অক্টোবরে অনুমানিক ১.১৮ বিলিয়ন ভিজিট নিয়ে ব্যবহারে দ্বিতীয়। এটি লেখা, অডিও, ছবি ও ডকুমেন্ট সামলায়, আর যারা ইতিমধ্যে Google-এর সার্ভিস ব্যবহার করেন তাদের জন্য বিশেষভাবে সুবিধাজনক। এর ছবি তৈরির ফিচারও রিভিউতে ভালো মূল্যায়ন পেয়েছে।" },
          { t: "ul", v: [
            "কার জন্য ভালো: যাদের Google অ্যাকাউন্ট ও Google অ্যাপ প্রতিদিনের কাজের অংশ।",
            "জেনে রাখুন: Exploding Topics অনুযায়ী Gemini অ্যাপের মাসিক সক্রিয় ব্যবহারকারী ১ বিলিয়নেরও বেশি।"
          ] },
          { t: "h", v: "৩. Claude (Anthropic)" },
          { t: "p", v: "ব্যবহারে তৃতীয়, অক্টোবর ২০২৬-এ অনুমানিক ১.১৫ বিলিয়ন ভিজিট। Digital Trends একে ChatGPT-র সেরা বিকল্প বলেছে, বিশেষ করে লম্বা লেখা আর দীর্ঘ আলাপের কাজে। ব্রেনস্টর্মিং, ডকুমেন্ট ও ছবি নিয়ে কাজেও এটি ব্যবহৃত হয়।" },
          { t: "ul", v: [
            "কার জন্য ভালো: লম্বা ডকুমেন্ট পড়া, যত্ন নিয়ে লেখা আর ধাপে ধাপে আলোচনা।",
            "জেনে রাখুন: জটিল সফটওয়্যার তৈরির কাজের জন্য Anthropic-এর আলাদা টুল Claude Code আছে।"
          ] },
          { t: "h", v: "৪. Perplexity" },
          { t: "p", v: "এটি একটি AI উত্তর-ইঞ্জিন, যা ওয়েব সার্চ করে উত্তর দেয় আর কোন সূত্র থেকে নিয়েছে তা দেখায়। ২০২৬ সালের অক্টোবরে অনুমানিক ৯.৭৯ কোটি ভিজিট ছিল। Digital Trends ওয়েব রিসার্চের জন্য একে সেরা বলেছে, কারণ সূত্রগুলো সামনেই থাকে।" },
          { t: "ul", v: [
            "কার জন্য ভালো: যে রিসার্চ ও তথ্য খোঁজায় সূত্র যাচাই করতে চান।",
            "জেনে রাখুন: তবুও সূত্রগুলো নিজে খুলে দেখুন, কারণ AI-র সারাংশে ভুল থাকতে পারে।"
          ] },
          { t: "h", v: "৫. Microsoft 365 Copilot" },
          { t: "p", v: "Microsoft-এর অ্যাসিস্ট্যান্ট, যা Word, Excel, PowerPoint, Outlook ও Teams-এর মতো Microsoft 365 অ্যাপের ভেতরেই কাজ করে। Digital Trends একে তাদের জন্য সেরা বলেছে যারা Microsoft 365-এ কাজ করেন। এটি লেখা তৈরি, আইডিয়া ভাবা, ছবি বানানো ও ওয়েবে খোঁজার কাজও করে।" },
          { t: "ul", v: [
            "কার জন্য ভালো: যে অফিস ইতিমধ্যে Microsoft 365-এ চলে: ইমেইল খসড়া, ডকুমেন্ট ও মিটিংয়ের সারাংশ।",
            "জেনে রাখুন: কোম্পানির কোন ডেটা পর্যন্ত এটি পৌঁছাতে পারবে তা প্রতিষ্ঠানের অ্যাডমিন সেটিংয়ের ওপর নির্ভর করে, তাই চালুর আগে IT টিমের অনুমতিগুলো দেখে নেওয়া উচিত।"
          ] },
          { t: "h", v: "৬. Canva" },
          { t: "p", v: "অনলাইন ডিজাইন প্ল্যাটফর্ম, যেখানে AI টুল যুক্ত আছে। ২০২৬ সালের অক্টোবরে অনুমানিক ৮৬.৭ কোটি ভিজিট নিয়ে এটি ব্যবহারে চতুর্থ। Digital Trends দৈনন্দিন ডিজাইনের কাজের জন্য একে সুপারিশ করেছে।" },
          { t: "ul", v: [
            "কার জন্য ভালো: সোশ্যাল মিডিয়া পোস্ট, পোস্টার, প্রেজেন্টেশন, থাম্বনেইল ও দ্রুত গ্রাফিক্স।",
            "জেনে রাখুন: ডিজাইনের অভিজ্ঞতা না থাকলেও টেমপ্লেট দিয়ে শুরু করা যায়।"
          ] },
          { t: "h", v: "৭. Cursor ও GitHub Copilot" },
          { t: "p", v: "এগুলো কোডিংয়ের AI টুল, যা এডিটরের ভেতরেই কোড সাজেস্ট করে, কোড ব্যাখ্যা করে আর বাগ ঠিক করতে সাহায্য করে। Digital Trends Cursor-কে সামগ্রিকভাবে সেরা বলেছে, আর GitHub-কেন্দ্রিক কাজে GitHub Copilot-কে সেরা বলেছে। জটিল ডেভেলপমেন্ট কাজের জন্য তারা Claude Code-ও উল্লেখ করেছে।" },
          { t: "ul", v: [
            "কার জন্য ভালো: ডেভেলপার, আর যারা কোডিং শিখছেন।",
            "জেনে রাখুন: প্রতিটি লাইন নিজে পড়ে নিন। নেটওয়ার্ক বা IT কর্মীরা PowerShell, Python বা Bash স্ক্রিপ্ট লিখতেও এগুলো ব্যবহার করতে পারেন, তবে প্রোডাকশন ডিভাইসে চালানোর আগে ল্যাবে পরীক্ষা করুন।"
          ] },
          { t: "h", v: "৮. Midjourney" },
          { t: "p", v: "Digital Trends স্টাইলের ওপর নিয়ন্ত্রণের কারণে একে সামগ্রিকভাবে সেরা ইমেজ জেনারেটর বলেছে। Tom's Guide-ও এর ফটোরিয়ালিজম ও শৈল্পিক নিয়ন্ত্রণের প্রশংসা করেছে। ছবির ভেতরে স্পষ্ট লেখা দরকার হলে Ideogram-কে সেরা ধরা হয়, আর কথোপকথনের মাধ্যমে ছবি এডিটের জন্য ChatGPT Images ভালো।" },
          { t: "ul", v: [
            "কার জন্য ভালো: শিল্পকর্ম, কনসেপ্ট ইমেজ আর শক্তিশালী লুকওয়ালা থাম্বনেইল।",
            "জেনে রাখুন: ছবি ব্যবসায়িক কাজে ব্যবহারের আগে প্ল্যাটফর্মের লাইসেন্স শর্ত দেখে নিন।"
          ] },
          { t: "h", v: "৯. ElevenLabs" },
          { t: "p", v: "Digital Trends একে সেরা AI ভয়েস জেনারেটর বলেছে। এটি লেখাকে স্বাভাবিক শোনায় এমন কথায় রূপ দেয়, যা ভিডিওর ভয়েসওভার, টিউটোরিয়াল ও বর্ণনার কাজে লাগে।" },
          { t: "ul", v: [
            "কার জন্য ভালো: ভিডিও ও টিউটোরিয়ালের ভয়েসওভার, আর বর্ণনামূলক কনটেন্ট।",
            "জেনে রাখুন: শুধু সেই ভয়েসই ব্যবহার করুন যার অনুমতি আপনার আছে।"
          ] },
          { t: "h", v: "১০. CapCut" },
          { t: "p", v: "ByteDance-এর ভিডিও এডিটিং অ্যাপ, যেখানে AI টুল আছে। ২০২৬ সালের অক্টোবরে অনুমানিক ১০.৮ কোটি ভিজিট নিয়ে ব্যবহারে নবম। লেখা থেকে ভিডিও তৈরি করতে চাইলে Digital Trends Runway-কে সামগ্রিকভাবে সেরা ভিডিও জেনারেটর বলেছে, আর বিকল্প হিসেবে Kling AI-র নাম দিয়েছে।" },
          { t: "ul", v: [
            "কার জন্য ভালো: ছোট ভিডিও, রিলস ও সোশ্যাল কনটেন্ট।",
            "জেনে রাখুন: কিছু ফিচার দেশ ও প্ল্যান অনুযায়ী আলাদা হতে পারে।"
          ] },
          { t: "h", v: "আরও যেগুলো জেনে রাখা ভালো" },
          { t: "ul", v: [
            "DeepSeek: একটি চীনা AI ল্যাবের ওপেন-ওয়েট মডেল ও চ্যাটবট। অক্টোবর ২০২৬-এ ব্যবহারে পঞ্চম।",
            "Grok: X-এর ভেতরে থাকা AI চ্যাটবট।",
            "DeepL: AI অনুবাদ ও লেখার টুল, ১০০-এর বেশি ভাষা সমর্থন করে বলে জানানো হয়েছে।",
            "Character.ai: AI চরিত্রের সাথে কথা বলার প্ল্যাটফর্ম।",
            "Gemini Notebook (আগের নাম NotebookLM): নিজের ডকুমেন্ট নিয়ে কাজের জন্য, Digital Trends-এর সুপারিশ অনুযায়ী।"
          ] },
          { t: "h", v: "কীভাবে বেছে নেবেন" },
          { t: "ul", v: [
            "একটি সাধারণ অ্যাসিস্ট্যান্ট দিয়ে শুরু করুন আর সেটি ভালোভাবে শিখুন, তারপর অন্যগুলো যোগ করুন।",
            "কাজ অনুযায়ী টুল বাছুন: লেখা, রিসার্চ, কোড, ছবি ও ভিডিওর জন্য আলাদা টুল ভালো কাজ করে।",
            "ফ্রি প্ল্যানে আপনার কাজ চলে কি না দেখুন, কারণ ফিচার ও সীমা প্রায়ই বদলায়।",
            "একই কাজ দুটি টুলে চালিয়ে ফল তুলনা করুন।"
          ] },
          { t: "h", v: "কাজে AI নিরাপদে ব্যবহার করুন" },
          { t: "ul", v: [
            "পাসওয়ার্ড, API কী বা গ্রাহকের তথ্য কখনো পেস্ট করবেন না।",
            "IT ও নেটওয়ার্ক কর্মীরা রাউটারের কনফিগারেশন পেস্ট করার আগে পাবলিক IP, ক্রেডেনশিয়াল ও ভেতরের অ্যাড্রেস মুছে নিন।",
            "তথ্য যাচাই করুন, আর কমান্ড বা স্ক্রিপ্ট প্রোডাকশন ডিভাইসে চালানোর আগে ল্যাবে পরীক্ষা করুন।",
            "আপনার প্রতিষ্ঠানের AI নীতি মেনে চলুন।",
            "গ্রাহকের কাছে যাওয়া যেকোনো কিছুতে মানুষের পর্যালোচনা রাখুন।"
          ] },
          { t: "p", v: "কোন টুল আপনার জন্য ঠিক তা আপনার কাজের ওপর নির্ভর করে, আর র‍্যাংকিং বদলাবে। তথ্য ডিসেম্বর ২০২৬-এ যাচাই করা। অফিসের IT সেটআপ বা এসব টুল নিরাপদে চালু করার ক্ষেত্রে সাহায্য লাগলে আমার প্যাকেজ পেজ দেখুন, বা যোগাযোগ পেজ থেকে মেসেজ করুন।" }
        ]
      },
      body: [
        { t: "p", v: "New AI tools launch almost every week, but only a small group are used by most people. This post covers ten that keep showing up in late 2026 usage data and reviews, what each one does, and who it suits. The list mixes general assistants with tools for research, design, coding, images, voice and video, so you can pick by task instead of by hype." },
        { t: "p", v: "How I picked them: I looked at which AI sites get the most visits (Exploding Topics, using Semrush estimates for October 2026) and at what reviewers recommend for each job (Digital Trends, October 2026). Rankings move quickly, so treat this as a snapshot, not a final verdict." },
        { t: "h", v: "Quick picks" },
        { t: "ul", v: [
          "Everyday assistant for almost anything: ChatGPT, Gemini or Claude",
          "Research with sources you can check: Perplexity",
          "Working inside Microsoft Office: Microsoft 365 Copilot",
          "Design and social media posts: Canva",
          "Writing and fixing code: Cursor or GitHub Copilot",
          "Images with strong style control: Midjourney",
          "Realistic AI voices: ElevenLabs",
          "Quick video editing with AI features: CapCut"
        ] },
        { t: "h", v: "1. ChatGPT (OpenAI)" },
        { t: "p", v: "By usage it is far ahead. In October 2026 it had an estimated 4.99 billion visits, well above the next tool. It is a general chatbot that writes and rewrites text, answers questions, analyses documents, searches the web, and creates and edits images through conversation." },
        { t: "ul", v: [
          "Best for: everyday tasks, drafting, summarising documents and brainstorming.",
          "Worth knowing: it is a general tool, so for specific jobs such as coding or design, a specialised tool often does better."
        ] },
        { t: "h", v: "2. Google Gemini" },
        { t: "p", v: "Google's AI assistant, second by usage with an estimated 1.18 billion visits in October 2026. It handles text, audio, images and documents, and it is especially convenient for people who already use Google's services. Its image generation is also well reviewed." },
        { t: "ul", v: [
          "Best for: people whose Google account and Google apps are part of their daily work.",
          "Worth knowing: according to Exploding Topics, the Gemini app has more than 1 billion monthly active users."
        ] },
        { t: "h", v: "3. Claude (Anthropic)" },
        { t: "p", v: "Third by usage, with an estimated 1.15 billion visits in October 2026. Digital Trends names it the best alternative to ChatGPT, particularly for long material and sustained back-and-forth. It is also used for brainstorming and for working with documents and images." },
        { t: "ul", v: [
          "Best for: reading long documents, careful writing and step-by-step discussions.",
          "Worth knowing: for complex software work, Anthropic also offers a separate tool called Claude Code."
        ] },
        { t: "h", v: "4. Perplexity" },
        { t: "p", v: "An AI answer engine that searches the web and shows the sources behind its answers. It had an estimated 97.9 million visits in October 2026. Digital Trends rates it best for web research because the sources stay visible." },
        { t: "ul", v: [
          "Best for: research and fact-finding where you want to check the sources.",
          "Worth knowing: still open the sources yourself, because an AI summary can be wrong."
        ] },
        { t: "h", v: "5. Microsoft 365 Copilot" },
        { t: "p", v: "Microsoft's assistant, which works inside Microsoft 365 apps such as Word, Excel, PowerPoint, Outlook and Teams. Digital Trends recommends it for people who work in Microsoft 365. It also generates text, brainstorms, creates images and searches the web." },
        { t: "ul", v: [
          "Best for: offices that already run on Microsoft 365: email drafts, documents and meeting summaries.",
          "Worth knowing: how much company data it can reach depends on the organisation's admin settings, so IT teams should review permissions before switching it on."
        ] },
        { t: "h", v: "6. Canva" },
        { t: "p", v: "An online design platform with built-in AI tools. It was fourth by usage, with an estimated 867 million visits in October 2026. Digital Trends recommends it for everyday design work." },
        { t: "ul", v: [
          "Best for: social media posts, posters, presentations, thumbnails and quick graphics.",
          "Worth knowing: you can start from templates even without design experience."
        ] },
        { t: "h", v: "7. Cursor and GitHub Copilot" },
        { t: "p", v: "These are AI coding tools that suggest code inside your editor, explain it and help fix bugs. Digital Trends rates Cursor the best overall AI coding tool and GitHub Copilot the best for GitHub-centred workflows. For complex development work it also points to Claude Code." },
        { t: "ul", v: [
          "Best for: developers, and anyone learning to code.",
          "Worth knowing: read every line yourself. Network and IT staff can also use them to write PowerShell, Python or Bash scripts, but test them in a lab before running them on production devices."
        ] },
        { t: "h", v: "8. Midjourney" },
        { t: "p", v: "Digital Trends names it the best overall image generator for its control over style, and Tom's Guide praises its photorealism and fine artistic control. If you need readable text inside an image, Ideogram is rated best for that, and ChatGPT Images is good for editing pictures through conversation." },
        { t: "ul", v: [
          "Best for: artwork, concept images and thumbnails with a strong look.",
          "Worth knowing: check the platform's licence terms before using images commercially."
        ] },
        { t: "h", v: "9. ElevenLabs" },
        { t: "p", v: "Digital Trends calls it the best AI voice generator. It turns text into natural-sounding speech, which is useful for video voiceovers, tutorials and narration." },
        { t: "ul", v: [
          "Best for: voiceovers for videos and tutorials, and narrated content.",
          "Worth knowing: only use voices you have permission to use."
        ] },
        { t: "h", v: "10. CapCut" },
        { t: "p", v: "A video editing app from ByteDance with AI tools built in. It was ninth by usage, with an estimated 108 million visits in October 2026. If you want to generate video from text instead, Digital Trends rates Runway the best overall video generator, with Kling AI as an alternative." },
        { t: "ul", v: [
          "Best for: short videos, reels and social content.",
          "Worth knowing: some features differ by country and plan."
        ] },
        { t: "h", v: "Also worth knowing" },
        { t: "ul", v: [
          "DeepSeek: open-weight models and a chatbot from a Chinese AI lab, fifth by usage in October 2026.",
          "Grok: the AI chatbot built into X.",
          "DeepL: AI translation and writing, reported to support more than 100 languages.",
          "Character.ai: a platform for chatting with AI characters.",
          "Gemini Notebook (formerly NotebookLM): for working with your own documents, as recommended by Digital Trends."
        ] },
        { t: "h", v: "How to choose" },
        { t: "ul", v: [
          "Start with one general assistant and learn it well before adding others.",
          "Match the tool to the task: writing, research, code, images and video each have better specialists.",
          "Check whether the free plan is enough, because features and limits change often.",
          "Run the same task in two tools and compare the results."
        ] },
        { t: "h", v: "Use AI safely at work" },
        { t: "ul", v: [
          "Never paste passwords, API keys or customer data.",
          "IT and network staff: remove public IPs, credentials and internal addresses from router configs before pasting them.",
          "Verify facts, and test commands or scripts in a lab before running them on production devices.",
          "Follow your organisation's AI policy.",
          "Keep a human review step for anything that goes to a customer."
        ] },
        { t: "p", v: "Which tool is right depends on your work, and the rankings will change. Information checked in December 2026. If you need help with your office IT setup, or with rolling these tools out securely, see my packages page or send me a message from the contact page." }
      ]
    },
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
