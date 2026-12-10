/*
  ============================================================
  CONTENT FILE: the only file you edit to publish.
  ============================================================

  1) SUBSCRIBE_ENDPOINT
     Paste your Google Apps Script web app URL here (see SETUP.md).
     Until you do, the subscribe form shows a "not connected yet" note.

  2) DAILY NOTES
     No longer edited here. Each note is its own file in the _posts folder.
     See NEW-NOTE-TEMPLATE.md for the two-minute routine.

  3) PUBLISHED ARTICLES (articles list)
     Your pieces in magazines and other sites. Fields:
       title, outlet, date ("YYYY-MM" or "YYYY-MM-DD"), track,
       url:    full link once it is live; leave "" while forthcoming
       status: "Published" or "Forthcoming"
*/

window.SITE_CONFIG = {
  SUBSCRIBE_ENDPOINT: "https://script.google.com/macros/s/AKfycbwvdPq1GdybxLeiD-VylwbRYYixAZ-mhce6ojcgL4WuxfUlP-9yJs2GPpbRHAAAyt38/exec",          // e.g. "https://script.google.com/macros/s/XXXX/exec"
  AUTHOR: "Chaiitanya Bulusu",
  EMAIL: "bulusu@bulusuhub.com",
  LINKEDIN: "https://www.linkedin.com/in/bulusuchaiitanya",
  POPUP_DELAY_SECONDS: 25,          // popup appears after this many seconds...
  POPUP_SCROLL_PERCENT: 50,         // ...or after scrolling this far, whichever comes first
  POPUP_REPEAT_DAYS: 7,             // after closing, do not show again for this many days

  // ---- Home page: announcement bar at the very top ----
  // Change "id" whenever you change the text, so people who closed the old one see the new one.
  // Set show: false to hide the bar.
  ANNOUNCE: {
    show: true,
    id: "conversations-2027",
    text: "Working on industrial AI? Let's have a 30-minute conversation.",
    cta: "Book a time",
    link: "#start"
  },

  // ---- Home page: the word that rotates in the headline ----
  HERO_ROTATE: ["manufacturers", "factories", "plant teams", "production lines", "operations leaders", "process plants", "discrete manufacturers"],

  // ---- Booking page for the 30-minute conversations (Google Calendar appointment schedule) ----
  // Paste its public link between the quotes. Every "Book" button on the site then opens it,
  // and Google adds a Meet link to each booking. Leave empty to send people to the note form instead.
  BOOKING_URL: "",

  // ---- "Send a note" form ----
  // Keep false until the updated Google Apps Script (apps-script/Code.gs) is deployed as a new version.
  // While false, the form opens the visitor's email app with their message filled in.
  // When true, notes are saved to the "Inquiries" tab of your Google Sheet and emailed to you.
  INQUIRY_READY: false,

  // ---- Speaking: talks and events pulled live from your Sessionize speaker profile ----
  SESSIONIZE_JSON: "https://sessionize.com/api/speaker/json/2gu6hsq5sd",
  SESSIONIZE_PROFILE: "https://sessionize.com/chaitanya-bulusu",

  // ---- LinkedIn: featured posts on the home page ----
  // On LinkedIn open a post, click "..." then "Copy link to post", and paste the link
  // as a new line at the TOP of this list (newest first). 3 to 6 posts look best.
  LINKEDIN_POSTS: [
    "https://www.linkedin.com/posts/bulusuchaiitanya_industrialai-operations-share-7525735124903260160-foAt/",
    "https://www.linkedin.com/posts/bulusuchaiitanya_physicalai-industrialai-share-7525734584488214529-VMfE/",
  ],
  // Optional: a paid widget's embed code (e.g. Tagembed) between the backticks. Leave empty otherwise.
  LINKEDIN_EMBED: ``,

  // ---- Community: discussions (Giscus, powered by GitHub Discussions; see SETUP.md step 5) ----
  // Copy these four values from giscus.app after enabling Discussions on your repository.
  GISCUS: {
    repo: "bulusuchaitanya-ctrl/bulusuhub",
    repoId: "",        // e.g. "R_kgDOxxxxxx"
    category: "General",
    categoryId: ""     // e.g. "DIC_kwDOxxxxxx"
  }
};

// Speaking photos shown on the home page (Speaking section). The strip stays hidden while this list is empty.
// Put the image files in assets/speaking/ and list them here, newest first.
window.SPEAKING_PHOTOS = [
  { src: "assets/speaking/thakur-2022-audience.jpg", caption: "Speaker, Converting Innovation to Start-up, IIF and Thakur College of Engineering, Mumbai, 2022" },
  { src: "assets/speaking/spjain-lecture.jpg", caption: "Guest lecture on B2B go-to-market and segmentation, SP Jain School of Global Management, Mumbai" },
  { src: "assets/speaking/machinemaker-pune-2023.jpg", caption: "Panelist, Machine Maker knowledge session on manufacturing innovation, PCCoE Pune, 2023" },
  { src: "assets/speaking/thakur-2022-panel.jpg", caption: "On the dais, IIF Western Region and Greater Mumbai Chapter, 2022" },
  { src: "assets/speaking/spjain-cohort.jpg", caption: "With the Graduate Certificate in Global Management cohort, SP Jain, Mumbai" },
  { src: "assets/speaking/ahmedabad-2019-keynote.jpg", caption: "Keynote on Pharma 4.0, Ahmedabad University with UC San Diego, 2019" }
];

// Discussion rooms on the Community page. Add, rename or remove freely.
// "id" must stay the same once people have posted in a room.
window.COMMUNITY_TOPICS = [
  { id: "pilot-to-plant",  title: "From pilot to plant",          prompt: "Why do industrial AI pilots stall, and what has actually helped them scale in your plant?" },
  { id: "physical-ai",     title: "Physical AI on the floor",     prompt: "Robots, inspection crawlers, autonomous systems. What is real today and what is still a demo?" },
  { id: "reliability",     title: "Reliability and maintenance",  prompt: "Prescriptive maintenance, alerts that get acted on, and the metrics that matter." },
  { id: "ask-cb",          title: "Ask me anything",              prompt: "Questions on industrial AI strategy, go-to-market, or building a career in this space." }
];

window.SITE_DATA = {
  // Daily notes now live as separate files in the _posts folder (see NEW-NOTE-TEMPLATE.md).
  // This list is kept only as a fallback and can stay empty.
  posts: [],

  articles: [
    {
      title: "Anomaly Detection vs. Supervised Classification: Choosing a Deep Learning Approach When Defects Are Rare",
      outlet: "Vision Systems Design",
      date: "2026-12-10",
      track: "Physical AI",
      note: "/notes/when-defects-are-rare/",   // my summary on this site; the title links here
      url: "https://www.vision-systems.com/nextgen/deep-learning-software/article/55424395/anomaly-detection-vs-supervised-classification-choosing-a-deep-learning-approach-when-defects-are-rare",
      status: "Published"
    },
    {
      title: "Automation Is Not Enough: Why Thailand's Next Factories Need to See",
      outlet: "Thailand Business News",
      date: "2026-12-09",
      track: "Physical AI",
      url: "https://www.thailand-business-news.com/opinion/344694-automation-is-not-enough-why-thailands-next-factories-need-to-see",
      status: "Published"
    },
    {
      title: "Why Cranes Break Differently, and Why Conventional Monitoring Misses It",
      outlet: "Machine Maker",
      date: "2026-11-11",
      track: "Industrial AI",
      url: "https://themachinemaker.com/technology/ladle-crane-condition-monitoring/",
      status: "Published"
    },
    {
      title: "The Two-Factory World: How Industrial AI Stitches India's Manufacturing Rise to America's Industrial Renewal",
      outlet: "Machine Maker",
      date: "2026-10-11",
      track: "Industrial AI",
      url: "https://themachinemaker.com/technology/industrial-ai-india-us-manufacturing/",
      status: "Published"
    },
    {
      title: "Autonomy Is Not a Software Module: Designing the Operating Model Behind the Autonomous Plant",
      outlet: "Machine Maker",
      date: "2026-08-07",
      track: "Industrial AI",
      url: "https://themachinemaker.com/technology/autonomous-plant-operating-model/",
      status: "Published"
    },
    {
      title: "The Reliability Balance Sheet: Converting Uptime Into a Measurable Capital Multiplier",
      outlet: "Machine Maker",
      date: "2026-05-13",
      track: "Industrial AI",
      url: "https://themachinemaker.com/technology/reliability-balance-sheet-uptime-capital/",
      status: "Published"
    },
    {
      title: "The Automation Stack Can Execute Any Decision Except the One That Matters: Why Physical AI Is the Missing Layer of Industrial Reliability",
      outlet: "Machine Maker",
      date: "2026-02-27",
      track: "Physical AI",
      url: "https://themachinemaker.com/technology/physical-ai-industrial-reliability/",
      status: "Published"
    },
    {
      title: "The Install Was Yours. The Annuity Never Was.",
      outlet: "Infinite Uptime Blog",
      date: "2026-10-01",
      track: "Industrial AI",
      url: "https://www.infinite-uptime.com/system-integrators-recurring-revenue-ai-shield/",
      status: "Published"
    },
    {
      title: "How System Integrators Can Deliver Prescriptive Maintenance Without Building It From Scratch",
      outlet: "Infinite Uptime Blog",
      date: "2026-09-16",
      track: "Industrial AI",
      url: "https://www.infinite-uptime.com/prescriptive-maintenance-for-system-integrators/",
      status: "Published"
    },
    {
      title: "The Prescriptive Imperative: Rethinking Mechanical Fault Reliability in EOT & Ladle Cranes",
      outlet: "Overhead Crane & Hoist (whitepaper)",
      date: "2026-08",
      track: "Industrial AI",
      url: "https://www.ochmagazine.com/whitepapers/the-prescriptive-imperative-rethinking-mechanical-fault-reliability-in-eot-ladle-cranes/",
      status: "Published"
    },
    {
      title: "Your Crane Doesn't Fail on a Schedule. So Why Is It Monitored on One?",
      outlet: "Infinite Uptime Blog",
      date: "2026-06-24",
      track: "Industrial AI",
      url: "https://www.infinite-uptime.com/your-crane-doesnt-fail-on-a-schedule-so-why-is-it-monitored-on-one/",
      status: "Published"
    },
    {
      title: "Your Crane Is Already Going Down. You Just Don't Know It Yet",
      outlet: "Infinite Uptime Blog",
      date: "2026",
      track: "Industrial AI",
      url: "https://www.infinite-uptime.com/your-crane-is-already-going-down-you-just-dont-know-it-yet/",
      status: "Published"
    },
    {
      title: "Why Industrial AI Pilots Stall in Indian Plants After the Model Works",
      outlet: "Express Computer",
      date: "2026-11",
      track: "Industrial AI",
      url: "https://www.expresscomputer.in/guest-blogs/why-industrial-ai-pilots-stall-in-indian-plants-after-the-model-works/141556/",
      status: "Published"
    },
    {
      title: "Measure Prescriptions Acted On, Not Alerts Sent",
      outlet: "Reliable Plant",
      date: "",
      track: "Industrial AI",
      url: "",
      status: "Forthcoming"
    },
    {
      title: "Five Early Warnings Your Pump Is Heading for Failure",
      outlet: "Engineering Review",
      date: "",
      track: "Industrial AI",
      url: "",
      status: "Forthcoming"
    },
    {
      title: "Connected Machine Tools: How Indian Builders Can Turn Service into a Competitive Edge",
      outlet: "Modern Manufacturing India",
      date: "",
      track: "Industrial AI",
      url: "",
      status: "Forthcoming"
    }
  ],

  // Interviews and features about you (same fields as articles)
  interviews: [
    {
      title: "\u201cThe Physics Has No Passport\u201d: Chaitanya Bulusu on Building India and America's Industrial AI Bridge",
      outlet: "Machine Maker",
      date: "2026-11-30",
      track: "Industrial AI",
      url: "https://themachinemaker.com/technology/chaitanya-bulusu-industrial-ai-india-us-bridge/",
      status: "Published"
    },
    {
      title: "Interview with Chaitanya Bulusu: Founder (Stealth Start-up)",
      outlet: "Entrepreneur Mindz",
      date: "2020-04-12",
      track: "",
      url: "https://entrepreneurmindz.com/interview-with-chaitanya-bulusu-founder/",
      status: "Published"
    },
    {
      title: "Chaitanya Bulusu Explains Why Cranes Need a Purpose-Built AI Shield",
      outlet: "Alloy Targets",
      date: "2026-08-25",
      track: "Industrial AI",
      url: "https://alloytargets.com/chaitanya-bulusu-explains-why-cranes-need-a-purpose-built-ai-shiel/",
      status: "Published"
    },
    {
      title: "From Data to Decisions: Chaiitanya Bulusu on Overcoming the Dashboard Delusion",
      outlet: "Yonkers Observer",
      date: "2025-07-15",
      track: "Industrial AI",
      url: "https://yonkersobserver.com/from-data-to-decisions-chaiitanya-bulusu-on-overcoming-the-dashboard-delusion/",
      status: "Published"
    },
    {
      title: "Mumbai Startup Pather Launches a Made-in-India Automated Sterilizing Appliance",
      outlet: "Healthy Soch",
      date: "2020-06-19",
      track: "",
      url: "https://healthysoch.com/general/mumbai-based-technology-startup-launches-a-made-in-india-safe-compact-automated-sterilizing-appliance-for-hospital-home-use/",
      status: "Published"
    },
    {
      title: "Automotive Engineering Show Highlights Smart Factories",
      outlet: "The Machinist",
      date: "2015-07-21",
      track: "",
      url: "https://www.themachinist.in/news/1192/automotive-engineering-leads-smart-automotive-factories-future/page/2",
      status: "Published"
    },
    {
      title: "Interview: Redefining Industrial Operations with Agentic AI",
      outlet: "TechBullion",
      date: "2026-02-11",
      track: "Industrial AI",
      url: "https://techbullion.com/interview-redefining-industrial-operations-with-agentic-ai/",
      status: "Published"
    },
    {
      title: "Transforming Manufacturing Reliability: Outcome-Driven Partnerships in the Americas",
      outlet: "The Sun Bulletin",
      date: "2025-08-30",
      track: "Industrial AI",
      url: "https://www.thesunbulletin.com/transforming-manufacturing-reliability-an-interview-with-chaiitanya-bulusu-cb-on-outcome-driven-partnerships-in-the-americas/",
      status: "Published"
    },
    {
      title: "Executive Growth Movers & Shakers Interview",
      outlet: "Frost & Sullivan",
      date: "2025-05-29",
      track: "Industrial AI",
      url: "https://www.frost.com/growth-opportunity-news/industrial/executive-growth-movers-shakers-interview-with-chaiitanya-bulusu-svp-business-head-americas-infinite-uptime/",
      status: "Published"
    }
  ]
};
