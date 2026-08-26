//LENIS SCROLLING

const navbar = document.querySelector(".navbar");

if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  });
}

const lenis = new Lenis({
  autoRaf: true,
  anchors: true,
  duration: 2,
});

// APP STATE

const appState = {
  currentPage: "home",

  selectedField: null,
  selectedCareer: null,

  quizAnswers: [],
  quizCurrentQuestion: 0,
  quizCompleted: false,
  bookmarks: [],
};

// BOOKMARK STORAGE

const BOOKMARK_STORAGE_KEY = "nextstepBookmarks";

function readStorageJson(key, fallback = []) {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) return fallback;

    const parsed = JSON.parse(saved);

    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch (error) {
    console.warn(`Unable to load ${key}:`, error);

    return fallback;
  }
}

function writeStorageJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`Unable to save ${key}:`, error);
    return false;
  }
}

function getBookmarks() {
  try {
    const storedBookmarks = localStorage.getItem(BOOKMARK_STORAGE_KEY);

    if (!storedBookmarks) return [];

    const parsedBookmarks = JSON.parse(storedBookmarks);

    if (!Array.isArray(parsedBookmarks)) return [];

    return parsedBookmarks.filter(
      (entry) =>
        entry &&
        typeof entry === "object" &&
        typeof entry.type === "string" &&
        typeof entry.id === "string",
    );
  } catch (error) {
    console.warn("Unable to load bookmarks:", error);

    return [];
  }
}

function saveBookmarks(bookmarks) {
  try {
    localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(bookmarks));
    appState.bookmarks = bookmarks;

    return true;
  } catch (error) {
    console.warn("Unable to save bookmarks:", error);

    return false;
  }
}

function isBookmarked(type, id) {
  if (!type || !id) return false;

  return appState.bookmarks.some(
    (entry) => entry.type === type && entry.id === id,
  );
}

function toggleBookmark(type, id) {
  if (!type || !id) return false;

  const bookmarks = getBookmarks();

  const alreadyBookmarked = bookmarks.some(
    (entry) => entry.type === type && entry.id === id,
  );

  const updatedBookmarks = alreadyBookmarked
    ? bookmarks.filter((entry) => !(entry.type === type && entry.id === id))
    : [...bookmarks, { type, id }];

  return saveBookmarks(updatedBookmarks);
}

// BOOKMARK BUTTON

function getBookmarkButtonHTML(type, id, label) {
  const saved = isBookmarked(type, id);

  return `
    <button
      type="button"
      class="bookmark-btn${saved ? " is-bookmarked" : ""}"
      data-action="toggle-bookmark"
      data-bookmark-type="${type}"
      data-bookmark-id="${id}"
      aria-label="${saved ? "Remove" : "Save"} ${label}"
      aria-pressed="${saved}"
    >
      <i class="${saved ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark"}"></i>
    </button>
  `;
}

function refreshBookmarkButton(button) {
  if (!button) return;
  const type = button.dataset.bookmarkType;
  const id = button.dataset.bookmarkId;
  const saved = isBookmarked(type, id);
  button.classList.toggle("is-bookmarked", saved);
  button.setAttribute("aria-pressed", saved);
  button.innerHTML = saved
    ? '<i class="fa-solid fa-bookmark"></i>'
    : '<i class="fa-regular fa-bookmark"></i>';
}

function handleBookmarkButtonClick(event) {
  const button = event.target.closest('[data-action="toggle-bookmark"]');
  if (!button) return false;
  event.stopPropagation();
  const type = button.dataset.bookmarkType;
  const id = button.dataset.bookmarkId;
  if (!type || !id) return true;
  toggleBookmark(type, id);
  refreshBookmarkButton(button);
  return true;
}

const appMain = document.getElementById("app-main")
const navItems = [
  { id: "home", label: "Home" },
  { id: "career-bank", label: "Career Bank" },
  { id: "interest-quiz", label: "Interest Quiz" },
  { id: "multimedia", label: "Multimedia" },
  { id: "success-stories", label: "Success Stories" },
  { id: "resource-library", label: "Resource Library" },
  { id: "admission-coaching", label: "Admission & Coaching" },
  { id: "bookmarks", label: "Bookmarks" },
  { id: "feedback", label: "Feedback" },
  { id: "contact", label: "Contact Us" },
  { id: "about", label: "About Us" },
];

// INTEREST QUIZ DATA
const interestQuizData = [
  {
    question: "What kind of problem sounds most interesting to you?",
    options: [
      {
        text: "Building an app or digital system",
        scores: {
          technology: 3,
          engineering: 1,
        },
      },

      {
        text: "Helping someone solve a health problem",
        scores: {
          healthcare: 3,
          "public-service": 1,
        },
      },

      {
        text: "Growing a company or business",
        scores: {
          business: 3,
          technology: 1,
        },
      },

      {
        text: "Designing something people can experience",
        scores: {
          creative: 3,
          technology: 1,
        },
      },
    ],
  },

  {
    question: "Which type of work would you enjoy most?",

    options: [
      {
        text: "Writing code and solving technical problems",
        scores: {
          technology: 3,
          engineering: 1,
        },
      },

      {
        text: "Researching science and understanding people",
        scores: {
          healthcare: 3,
          engineering: 1,
        },
      },

      {
        text: "Leading people and making strategic decisions",
        scores: {
          business: 3,
          "public-service": 1,
        },
      },

      {
        text: "Creating visuals, stories or experiences",
        scores: {
          creative: 3,
          business: 1,
        },
      },
    ],
  },

  {
    question: "What would you rather spend an afternoon doing?",

    options: [
      {
        text: "Experimenting with technology",
        scores: {
          technology: 3,
        },
      },

      {
        text: "Learning how the human body works",
        scores: {
          healthcare: 3,
          engineering: 1,
        },
      },

      {
        text: "Planning a project or business idea",
        scores: {
          business: 3,
        },
      },

      {
        text: "Designing or creating something",
        scores: {
          creative: 3,
        },
      },
    ],
  },

  {
    question: "Which strength sounds most like you?",

    options: [
      {
        text: "Logical thinking",
        scores: {
          technology: 2,
          engineering: 2,
        },
      },

      {
        text: "Empathy and patience",
        scores: {
          healthcare: 3,
          "public-service": 1,
        },
      },

      {
        text: "Leadership and communication",
        scores: {
          business: 3,
          "public-service": 2,
        },
      },

      {
        text: "Creativity and imagination",
        scores: {
          creative: 3,
          technology: 1,
        },
      },
    ],
  },

  {
    question: "What kind of impact would make you proud?",

    options: [
      {
        text: "Building technology people depend on",
        scores: {
          technology: 3,
          engineering: 1,
        },
      },

      {
        text: "Improving people's health and wellbeing",
        scores: {
          healthcare: 3,
        },
      },

      {
        text: "Creating opportunities and organizations",
        scores: {
          business: 3,
        },
      },

      {
        text: "Influencing society or helping communities",
        scores: {
          "public-service": 3,
          creative: 1,
        },
      },
    ],
  },

  {
    question: "Which environment sounds most appealing?",

    options: [
      {
        text: "A technology-focused environment",
        scores: {
          technology: 3,
        },
      },

      {
        text: "A medical or scientific environment",
        scores: {
          healthcare: 3,
          engineering: 1,
        },
      },

      {
        text: "A fast-moving company or startup",
        scores: {
          business: 3,
          technology: 1,
        },
      },

      {
        text: "A studio, agency or creative environment",
        scores: {
          creative: 3,
        },
      },
    ],
  },
];

// MULTIMEDIA DATA

const multimediaData = [
  {
    id: "media-01",
    type: "video",
    category: "career",
    number: "01",
    title: "How Software Careers Actually Work",
    description:
      "Explore how software engineering turns problem solving and programming into real products and systems.",
    icon: "fa-solid fa-play",
    duration: "VIDEO",
    searchQuery: "software engineering career guide",
  },

  {
    id: "media-02",
    type: "video",
    category: "technology",
    number: "02",
    title: "A Beginner's Guide to AI",
    description:
      "Understand the basic ideas behind artificial intelligence, machine learning and intelligent systems.",
    icon: "fa-solid fa-brain",
    duration: "VIDEO",
    searchQuery: "artificial intelligence beginner career guide",
  },

  {
    id: "media-03",
    type: "guide",
    category: "education",
    number: "03",
    title: "Choosing the Right Career Field",
    description:
      "A practical starting point for comparing your interests, strengths and possible career directions.",
    icon: "fa-solid fa-compass",
    duration: "GUIDE",
    searchQuery: "choosing a career field guide",
  },

  {
    id: "media-04",
    type: "article",
    category: "business",
    number: "04",
    title: "What Does a Business Analyst Do?",
    description:
      "Explore the role of business analysts and how data, communication and strategy come together.",
    icon: "fa-solid fa-chart-line",
    duration: "ARTICLE",
    searchQuery: "business analyst career guide",
  },

  {
    id: "media-05",
    type: "video",
    category: "healthcare",
    number: "05",
    title: "Exploring Careers in Healthcare",
    description:
      "Discover the variety of career directions available across medicine, research and health technology.",
    icon: "fa-solid fa-heart-pulse",
    duration: "VIDEO",
    searchQuery: "healthcare careers overview",
  },

  {
    id: "media-06",
    type: "guide",
    category: "creative",
    number: "06",
    title: "Creative Careers Beyond Graphic Design",
    description:
      "Explore UI/UX, motion, content, media and other modern creative career paths.",
    icon: "fa-solid fa-wand-magic-sparkles",
    duration: "GUIDE",
    searchQuery: "creative careers guide",
  },

  {
    id: "media-07",
    type: "article",
    category: "engineering",
    number: "07",
    title: "Where Engineering Can Take You",
    description:
      "Compare engineering disciplines and understand how mathematics and science become real-world solutions.",
    icon: "fa-solid fa-gears",
    duration: "ARTICLE",
    searchQuery: "engineering careers guide",
  },

  {
    id: "media-08",
    type: "guide",
    category: "public-service",
    number: "08",
    title: "Careers That Create Public Impact",
    description:
      "Learn about careers focused on government, communities, policy and public service.",
    icon: "fa-solid fa-building-columns",
    duration: "GUIDE",
    searchQuery: "public service careers guide",
  },
];

// CAREER FIELD DATA
// Used by the Field Detail page

const careerFieldData = {
  technology: {
    number: "01 / 06",
    name: "Technology",
    icon: "fa-solid fa-code",

    tagline: "Build the systems shaping tomorrow.",

    description:
      "Technology brings together logic, creativity and problem-solving to build the software, systems and digital experiences people rely on every day.",

    focus: ["Programming", "Problem Solving", "Logic", "Creativity"],

    pathways: [
      {
        id: "software-engineer",
        number: "01",
        name: "Software Engineering",
        description:
          "Design and build applications, platforms and digital systems used by people and organizations.",
        icon: "fa-solid fa-laptop-code",
        tags: ["Programming", "Systems", "Problem Solving"],
      },

      {
        id: "ai-specialist",
        number: "02",
        name: "AI & Machine Learning",
        description:
          "Work with data, models and intelligent systems to build software that can learn and make predictions.",
        icon: "fa-solid fa-brain",
        tags: ["Python", "Mathematics", "Machine Learning"],
      },

      {
        id: "cloud-architect",
        number: "03",
        name: "Cloud & Infrastructure",
        description:
          "Design reliable cloud systems and infrastructure that allow modern applications to scale.",
        icon: "fa-solid fa-cloud",
        tags: ["Cloud", "Networking", "Infrastructure"],
      },

      {
        id: "cybersecurity-specialist",
        number: "04",
        name: "Cybersecurity",
        description:
          "Protect applications, networks and information from security threats and vulnerabilities.",
        icon: "fa-solid fa-shield-halved",
        tags: ["Security", "Networks", "Analysis"],
      },

      {
        id: "data-analyst",
        number: "05",
        name: "Data & Analytics",
        description:
          "Turn complex information into useful insights that help organizations make better decisions.",
        icon: "fa-solid fa-chart-simple",
        tags: ["Data", "Statistics", "Analysis"],
      },

      {
        id: "ui-ux-designer",
        number: "06",
        name: "UI / UX & Product Design",
        description:
          "Create intuitive digital experiences by combining visual design, research and user-centered thinking.",
        icon: "fa-solid fa-pen-ruler",
        tags: ["Design", "Research", "Creativity"],
      },
    ],
  },

  healthcare: {
    number: "02 / 06",
    name: "Healthcare",
    icon: "fa-solid fa-heart-pulse",

    tagline: "Combine science, compassion and technology.",

    description:
      "Healthcare combines scientific knowledge, human care and technology to improve health and wellbeing.",

    focus: ["Science", "Care", "Research", "Communication"],

    pathways: [],
  },

  business: {
    number: "03 / 06",
    name: "Business",
    icon: "fa-solid fa-chart-line",

    tagline: "Turn ideas into organizations and opportunities.",

    description:
      "Business combines strategy, communication, analysis and leadership to solve problems and create opportunities.",

    focus: ["Strategy", "Leadership", "Communication", "Analysis"],

    pathways: [],
  },

  engineering: {
    number: "04 / 06",
    name: "Engineering",
    icon: "fa-solid fa-gears",

    tagline: "Turn mathematics and science into solutions.",

    description:
      "Engineering applies mathematical and scientific thinking to design, build and improve real-world systems.",

    focus: ["Mathematics", "Design", "Problem Solving", "Precision"],

    pathways: [],
  },

  creative: {
    number: "05 / 06",
    name: "Creative",
    icon: "fa-solid fa-wand-magic-sparkles",

    tagline: "Turn imagination into experiences people remember.",

    description:
      "Creative careers combine artistic thinking, communication and technology to create meaningful experiences.",

    focus: ["Creativity", "Design", "Storytelling", "Expression"],

    pathways: [],
  },

  "public-service": {
    number: "06 / 06",
    name: "Public Service",
    icon: "fa-solid fa-building-columns",

    tagline: "Serve communities and create meaningful impact.",

    description:
      "Public service focuses on leadership, responsibility and improving communities through meaningful work.",

    focus: ["Leadership", "Service", "Responsibility", "Communication"],

    pathways: [],
  },
};

// RESOURCE LIBRARY DATA

const resourceLibraryData = [
  {
    id: "career-guide",
    title: "Career Exploration Guide",
    description:
      "A practical guide to understanding career fields, comparing possibilities and choosing your next step.",
    category: "career-guides",
    type: "Guide",
    icon: "fa-solid fa-compass",
    tags: ["Careers", "Planning", "Students"],
  },

  {
    id: "scholarship-guide",
    title: "Scholarship Search Guide",
    description:
      "Learn how to find scholarships, organize requirements and prepare a stronger application.",
    category: "scholarships",
    type: "Scholarship",
    icon: "fa-solid fa-award",
    tags: ["Scholarships", "Applications", "Funding"],
  },

  {
    id: "programming-roadmap",
    title: "Programming Learning Roadmap",
    description:
      "A structured starting point for learning programming fundamentals and building practical projects.",
    category: "courses",
    type: "Roadmap",
    icon: "fa-solid fa-code",
    tags: ["Programming", "Technology", "Learning"],
  },

  {
    id: "cv-guide",
    title: "CV & Resume Guide",
    description:
      "Understand what makes a CV clear, relevant and useful when applying for opportunities.",
    category: "career-guides",
    type: "Guide",
    icon: "fa-solid fa-file-lines",
    tags: ["CV", "Jobs", "Applications"],
  },

  {
    id: "certification-guide",
    title: "Certification Planning Guide",
    description:
      "Explore how certifications can complement your education and support your career direction.",
    category: "certifications",
    type: "Guide",
    icon: "fa-solid fa-certificate",
    tags: ["Certifications", "Skills", "Career"],
  },

  {
    id: "study-resources",
    title: "Study Resource Hub",
    description:
      "A curated starting point for organizing your study materials, notes and learning resources.",
    category: "study-resources",
    type: "Resource",
    icon: "fa-solid fa-book-open",
    tags: ["Study", "Learning", "Students"],
  },
];

// RESOURCE LIBRARY HTML

function getResourceLibraryHTML() {
  return `
    <section id="resource-library" class="resource-library section">

      <div class="background-outline-text resource-outline-text">
        RESOURCES
      </div>

      <div class="container">

        <!-- HEADER -->
        <div class="section-heading resource-heading">

          <div class="section-eyebrow">
            <span class="section-eyebrow-dot"></span>
            <span>06 / RESOURCE LIBRARY</span>
          </div>

          <h1 class="section-title">
            Useful resources for
            <span class="text-accent">your next step.</span>
          </h1>

          <p class="section-description">
            Find guides, learning materials, scholarships and practical
            resources designed to help you move forward with confidence.
          </p>

        </div>

        <!-- EXPLORER -->
        <div class="resource-explorer">

          <div class="resource-controls">

            <div class="resource-search">

              <i class="fa-solid fa-magnifying-glass"></i>

              <input
                type="search"
                id="resource-search-input"
                placeholder="Search resources..."
                autocomplete="off"
              />

            </div>

            <div class="resource-filter-list">

              <button
                type="button"
                class="resource-filter active"
                data-category="all"
              >
                All
              </button>

              <button
                type="button"
                class="resource-filter"
                data-category="scholarships"
              >
                Scholarships
              </button>

              <button
                type="button"
                class="resource-filter"
                data-category="courses"
              >
                Courses
              </button>

              <button
                type="button"
                class="resource-filter"
                data-category="career-guides"
              >
                Career Guides
              </button>

              <button
                type="button"
                class="resource-filter"
                data-category="certifications"
              >
                Certifications
              </button>

              <button
                type="button"
                class="resource-filter"
                data-category="study-resources"
              >
                Study Resources
              </button>

            </div>

          </div>

          <div
            class="resource-grid"
            id="resource-grid"
          ></div>

          <div
            class="resource-empty"
            id="resource-empty"
            hidden
          >
            <div class="resource-empty-icon">
              <i class="fa-solid fa-magnifying-glass"></i>
            </div>

            <h3>No resources found.</h3>

            <p>
              Try a different search term or choose another category.
            </p>
          </div>

        </div>

      </div>

    </section>
  `;
}

// RESOURCE LIBRARY FUNCTIONALITY

function resourceLibraryFunctionality() {
  const searchInput = document.getElementById("resource-search-input");
  const resourceGrid = document.getElementById("resource-grid");
  const emptyState = document.getElementById("resource-empty");
  const filterButtons = document.querySelectorAll(".resource-filter");

  if (!searchInput || !resourceGrid || !emptyState) {
    return;
  }

  let activeCategory = "all";

  function renderResources() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const filteredResources = resourceLibraryData.filter((resource) => {
      const matchesCategory =
        activeCategory === "all" || resource.category === activeCategory;

      const searchableText = [
        resource.title,
        resource.description,
        resource.type,
        ...resource.tags,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(searchTerm);

      return matchesCategory && matchesSearch;
    });

    resourceGrid.innerHTML = "";
    emptyState.hidden = filteredResources.length !== 0;

    filteredResources.forEach((resource) => {
      const card = document.createElement("article");
      card.className = "resource-card";
      card.dataset.resourceId = resource.id;

      card.innerHTML = `
        <div class="resource-card-top">

          <span class="resource-card-type">
            ${resource.type}
          </span>

          <span class="resource-card-icon">
            <i class="${resource.icon}"></i>
          </span>

        </div>

        <div class="resource-card-body">

          <h3>
            ${resource.title}
          </h3>

          <p>
            ${resource.description}
          </p>

        </div>

        <div class="resource-card-footer">

          <div class="resource-card-tags">
            ${resource.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </div>

          <div class="resource-card-actions">

            ${getBookmarkButtonHTML("resource", resource.id, resource.title)}

            <button
              type="button"
              class="resource-card-action"
              data-action="open-resource"
              data-resource-id="${resource.id}"
              aria-label="Open ${resource.title}"
            >
              <i class="fa-solid fa-arrow-right"></i>
            </button>

          </div>

        </div>
      `;

      resourceGrid.appendChild(card);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));

      button.classList.add("active");

      activeCategory = button.dataset.category;

      renderResources();
    });
  });

  searchInput.addEventListener("input", renderResources);

  resourceGrid.addEventListener("click", (event) => {
    if (handleBookmarkButtonClick(event)) return;

    const action = event.target.closest('[data-action="open-resource"]');

    if (!action) return;

    const resourceId = action.dataset.resourceId;

    openResource(resourceId);
  });

  renderResources();
}

// OPEN RESOURCE

function openResource(resourceId) {
  const resource = resourceLibraryData.find((item) => item.id === resourceId);
  if (!resource) return;
  console.log("Opening resource:", resource);
  alert(`${resource.title}\n\n${resource.description}`);
}

// ADMISSION & COACHING DATA
const admissionGuidanceData = [
  {
    id: "college-admissions",
    title: "College Admissions",
    description:
      "Understand admission requirements, application steps, documents and important deadlines.",
    icon: "fa-solid fa-building-columns",
    category: "admissions",
    tags: ["Applications", "Requirements", "Deadlines"],
  },

  {
    id: "university-planning",
    title: "University Planning",
    description:
      "Compare study options, think about your goals and build a practical university plan.",
    icon: "fa-solid fa-graduation-cap",
    category: "admissions",
    tags: ["University", "Planning", "Students"],
  },

  {
    id: "application-preparation",
    title: "Application Preparation",
    description:
      "Prepare the information, documents and responses needed for a stronger application.",
    icon: "fa-solid fa-file-circle-check",
    category: "applications",
    tags: ["Applications", "Documents", "Preparation"],
  },

  {
    id: "career-coaching",
    title: "Career Coaching",
    description:
      "Get structured guidance when comparing career choices, skills and possible next steps.",
    icon: "fa-solid fa-compass",
    category: "coaching",
    tags: ["Career", "Guidance", "Planning"],
  },

  {
    id: "study-planning",
    title: "Study Planning",
    description:
      "Build a realistic study strategy around your current level, goals and available time.",
    icon: "fa-solid fa-calendar-check",
    category: "coaching",
    tags: ["Study", "Planning", "Goals"],
  },

  {
    id: "skills-guidance",
    title: "Skills & Learning Guidance",
    description:
      "Identify useful skills and learning directions that can support your chosen career path.",
    icon: "fa-solid fa-lightbulb",
    category: "coaching",
    tags: ["Skills", "Learning", "Career"],
  },
];

const coachingAdvisors = [
  {
    id: "career-guide",
    name: "Career Guidance",
    role: "Career Planning",
    description:
      "Structured conversations around career choices, strengths and possible directions.",
    icon: "fa-solid fa-compass",
  },

  {
    id: "admission-guide",
    name: "Admission Guidance",
    role: "Applications & Planning",
    description:
      "Get help understanding admission preparation, requirements and application planning.",
    icon: "fa-solid fa-graduation-cap",
  },

  {
    id: "study-guide",
    name: "Study Planning",
    role: "Learning Strategy",
    description: "Build a practical learning and study plan around your goals.",
    icon: "fa-solid fa-book-open",
  },
];

// ADMISSION & COACHING HTML

function getAdmissionCoachingHTML() {
  return `
    <section
      id="admission-coaching"
      class="admission-coaching section"
    >

      <div class="background-outline-text admission-outline-text">
        GUIDANCE
      </div>

      <div class="container">

        <!-- HEADER -->

        <div class="section-heading admission-heading">

          <div class="section-eyebrow">
            <span class="section-eyebrow-dot"></span>
            <span>07 / ADMISSION & COACHING</span>
          </div>

          <h1 class="section-title">
            Make your next move with
            <span class="text-accent">clarity.</span>
          </h1>

          <p class="section-description">
            Explore admission guidance, planning resources and
            coaching options designed to help you make informed
            decisions about your future.
          </p>

        </div>

        <!-- GUIDANCE -->

        <section class="admission-guidance">

          <div class="admission-section-heading">

            <div>
              <span class="admission-kicker">
                GUIDANCE CENTER
              </span>

              <h2>
                Where do you need
                <span>help?</span>
              </h2>
            </div>

            <span class="admission-live-status">
              <span class="status-dot"></span>
              AVAILABLE
            </span>

          </div>

          <div
            class="admission-guidance-grid"
            id="admission-guidance-grid"
          ></div>

        </section>

        <!-- COACHING -->

        <section class="coaching-section">

          <div class="admission-section-heading">

            <div>
              <span class="admission-kicker">
                COACHING
              </span>

              <h2>
                Find the right kind of
                <span>guidance.</span>
              </h2>
            </div>

          </div>

          <div
            class="coaching-advisor-grid"
            id="coaching-advisor-grid"
          ></div>

        </section>

        <!-- REQUEST FORM -->

        <section class="coaching-request glass-panel">

          <div class="coaching-request-intro">

            <span class="admission-kicker">
              REQUEST GUIDANCE
            </span>

            <h2>
              Tell us where you're
              <span>heading.</span>
            </h2>

            <p>
              Submit a quick request and we'll keep your
              goals and preferred guidance type in one place.
            </p>

          </div>

          <form
            id="coaching-request-form"
            class="coaching-form"
            novalidate
          >

            <div class="coaching-form-grid">

              <div class="form-field">
                <label for="coaching-name">
                  Name
                </label>

                <input
                  type="text"
                  id="coaching-name"
                  name="name"
                  placeholder="Your name"
                  autocomplete="name"
                  required
                />

                <span
                  class="form-error"
                  data-error-for="coaching-name"
                ></span>
              </div>

              <div class="form-field">
                <label for="coaching-email">
                  Email
                </label>

                <input
                  type="email"
                  id="coaching-email"
                  name="email"
                  placeholder="you@example.com"
                  autocomplete="email"
                  required
                />

                <span
                  class="form-error"
                  data-error-for="coaching-email"
                ></span>
              </div>

              <div class="form-field">
                <label for="coaching-type">
                  Guidance Type
                </label>

                <select
                  id="coaching-type"
                  name="type"
                  required
                >
                  <option value="">
                    Choose guidance
                  </option>

                  <option value="admission">
                    Admission Guidance
                  </option>

                  <option value="career">
                    Career Guidance
                  </option>

                  <option value="study">
                    Study Planning
                  </option>

                  <option value="skills">
                    Skills & Learning
                  </option>
                </select>

                <span
                  class="form-error"
                  data-error-for="coaching-type"
                ></span>
              </div>

              <div class="form-field">
                <label for="coaching-goal">
                  Your Goal
                </label>

                <input
                  type="text"
                  id="coaching-goal"
                  name="goal"
                  placeholder="What are you trying to achieve?"
                  required
                />

                <span
                  class="form-error"
                  data-error-for="coaching-goal"
                ></span>
              </div>

            </div>

            <div class="form-field">
              <label for="coaching-message">
                Tell us more
              </label>

              <textarea
                id="coaching-message"
                name="message"
                rows="5"
                placeholder="Tell us what you need help with..."
                required
              ></textarea>

              <span
                class="form-error"
                data-error-for="coaching-message"
              ></span>
            </div>

            <div class="coaching-form-footer">

              <span class="coaching-form-note">
                <i class="fa-solid fa-lock"></i>
                Your request stays in this browser.
              </span>

              <button
                type="submit"
                class="btn btn-primary"
              >
                <span>Send Request</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>

            </div>

            <div
              id="coaching-success"
              class="coaching-success"
              hidden
            >
              <span class="coaching-success-icon">
                <i class="fa-solid fa-check"></i>
              </span>

              <div>
                <strong>Request saved.</strong>
                <p>
                  Your guidance request has been saved locally.
                </p>
              </div>
            </div>

          </form>

        </section>

      </div>

    </section>
  `;
}

// ADMISSION & COACHING FUNCTIONALITY

function admissionCoachingFunctionality() {
  const guidanceGrid = document.getElementById("admission-guidance-grid");

  const advisorGrid = document.getElementById("coaching-advisor-grid");

  const form = document.getElementById("coaching-request-form");

  const successMessage = document.getElementById("coaching-success");

  if (!guidanceGrid || !advisorGrid || !form) {
    return;
  }

  // RENDER GUIDANCE CARDS

  guidanceGrid.innerHTML = admissionGuidanceData
    .map(
      (item) => `
          <article
            class="admission-guidance-card"
            data-guidance-id="${item.id}"
          >

            <div class="admission-card-top">

              <span class="admission-card-category">
                ${item.category}
              </span>

              <span class="admission-card-icon">
                <i class="${item.icon}"></i>
              </span>

            </div>

            <div class="admission-card-body">

              <h3>
                ${item.title}
              </h3>

              <p>
                ${item.description}
              </p>

            </div>

            <div class="admission-card-footer">

              <div class="admission-card-tags">
                ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
              </div>

              <button
                type="button"
                class="admission-card-action"
                data-guidance-id="${item.id}"
                aria-label="Learn more about ${item.title}"
              >
                <i class="fa-solid fa-arrow-right"></i>
              </button>

            </div>

          </article>
        `,
    )
    .join("");

  // RENDER COACHING OPTIONS

  advisorGrid.innerHTML = coachingAdvisors
    .map(
      (advisor) => `
          <article
            class="coaching-advisor-card"
          >

            <div class="coaching-advisor-icon">
              <i class="${advisor.icon}"></i>
            </div>

            <span class="coaching-advisor-role">
              ${advisor.role}
            </span>

            <h3>
              ${advisor.name}
            </h3>

            <p>
              ${advisor.description}
            </p>

            <button
              type="button"
              class="coaching-advisor-action"
              data-coaching-type="${advisor.id}"
            >
              Choose Guidance
              <i class="fa-solid fa-arrow-right"></i>
            </button>

          </article>
        `,
    )
    .join("");

  // GUIDANCE CARD CLICK

  guidanceGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".admission-card-action");

    if (!button) return;

    const item = admissionGuidanceData.find(
      (entry) => entry.id === button.dataset.guidanceId,
    );

    if (!item) return;

    console.log("Selected guidance:", item.title);

    // Scroll user to the request form.
    form.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    const typeSelect = document.getElementById("coaching-type");

    if (!typeSelect) return;

    if (item.category === "admissions") {
      typeSelect.value = "admission";
    } else if (item.category === "coaching") {
      typeSelect.value = "career";
    }
  });

  // COACHING OPTION CLICK

  advisorGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".coaching-advisor-action");

    if (!button) return;

    const type = button.dataset.coachingType;

    const typeSelect = document.getElementById("coaching-type");

    if (!typeSelect) return;

    const typeMap = {
      "career-guide": "career",
      "admission-guide": "admission",
      "study-guide": "study",
    };

    typeSelect.value = typeMap[type] || "";

    form.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  });

  // FORM VALIDATION

  function clearErrors() {
    form.querySelectorAll(".form-error").forEach((error) => {
      error.textContent = "";
    });

    form
      .querySelectorAll("input, select, textarea")
      .forEach((field) => field.classList.remove("is-invalid"));
  }

  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);

    const error = form.querySelector(`[data-error-for="${fieldId}"]`);

    if (field) {
      field.classList.add("is-invalid");
    }

    if (error) {
      error.textContent = message;
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    clearErrors();

    const name = document.getElementById("coaching-name");
    const email = document.getElementById("coaching-email");
    const type = document.getElementById("coaching-type");
    const goal = document.getElementById("coaching-goal");
    const message = document.getElementById("coaching-message");

    let isValid = true;

    if (!name.value.trim()) {
      setError("coaching-name", "Please enter your name.");
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
      setError("coaching-email", "Enter a valid email address.");
      isValid = false;
    }

    if (!type.value) {
      setError("coaching-type", "Choose a guidance type.");
      isValid = false;
    }

    if (!goal.value.trim()) {
      setError("coaching-goal", "Tell us your goal.");
      isValid = false;
    }

    if (!message.value.trim()) {
      setError("coaching-message", "Please describe what you need help with.");
      isValid = false;
    }

    if (!isValid) return;

    const request = {
      id: `request-${Date.now()}`,
      name: name.value.trim(),
      email: email.value.trim(),
      type: type.value,
      goal: goal.value.trim(),
      message: message.value.trim(),
      createdAt: new Date().toISOString(),
    };

    const storedRequests = readStorageJson("nextstepCoachingRequests", []);
    const updatedRequests = Array.isArray(storedRequests)
      ? [...storedRequests, request]
      : [request];

    writeStorageJson("nextstepCoachingRequests", updatedRequests);

    successMessage.hidden = false;

    form.reset();

    window.scrollTo({
      top: successMessage.getBoundingClientRect().top + window.scrollY - 120,
      behavior: "smooth",
    });
  });
}

// FEEDBACK HTML

function getFeedbackHTML() {
  return `
    <section id="feedback" class="feedback section">

      <div class="background-outline-text feedback-outline-text">
        FEEDBACK
      </div>

      <div class="container">

        <!-- HEADER -->

        <div class="section-heading feedback-heading">

          <div class="section-eyebrow">
            <span class="section-eyebrow-dot"></span>
            <span>08 / SHARE YOUR THOUGHTS</span>
          </div>

          <h1 class="section-title">
            Help us make
            <span class="text-accent">NextStep better.</span>
          </h1>

          <p class="section-description">
            Tell us what worked, what could be improved,
            or what you'd like to see added to your journey.
          </p>

        </div>


        <!-- FEEDBACK PANEL -->

        <div class="feedback-panel glass-panel">

          <form
            id="feedback-form"
            class="feedback-form"
            novalidate
          >

            <!-- NAME -->

            <div class="form-field">

              <label for="feedback-name">
                Name
                <span class="text-muted">(Optional)</span>
              </label>

              <input
                type="text"
                id="feedback-name"
                name="name"
                placeholder="Your name"
                maxlength="50"
                autocomplete="name"
              />

              <span
                class="form-error"
                data-error-for="feedback-name"
              ></span>

            </div>


            <!-- CATEGORY -->

            <div class="form-field">

              <label for="feedback-category">
                What are you giving feedback about?
              </label>

              <select
                id="feedback-category" class="feedback-category-select"
                name="category"
                required
              >

                <option value="">
                  Choose a category
                </option>

                <option value="website">
                  Website Experience
                </option>

                <option value="career-bank">
                  Career Bank
                </option>

                <option value="interest-quiz">
                  Interest Quiz
                </option>

                <option value="resources">
                  Resources
                </option>

                <option value="coaching">
                  Admission & Coaching
                </option>

                <option value="other">
                  Something Else
                </option>

              </select>

              <span
                class="form-error"
                data-error-for="feedback-category"
              ></span>

            </div>


            <!-- RATING -->

            <div class="feedback-rating-section">

              <span class="feedback-rating-label">
                How would you rate your experience?
              </span>

              <div
                class="feedback-rating"
                id="feedback-rating"
              >

                <button
                  type="button"
                  class="feedback-star"
                  data-rating="1"
                  aria-label="1 star"
                >
                  <i class="fa-regular fa-star"></i>
                </button>

                <button
                  type="button"
                  class="feedback-star"
                  data-rating="2"
                  aria-label="2 stars"
                >
                  <i class="fa-regular fa-star"></i>
                </button>

                <button
                  type="button"
                  class="feedback-star"
                  data-rating="3"
                  aria-label="3 stars"
                >
                  <i class="fa-regular fa-star"></i>
                </button>

                <button
                  type="button"
                  class="feedback-star"
                  data-rating="4"
                  aria-label="4 stars"
                >
                  <i class="fa-regular fa-star"></i>
                </button>

                <button
                  type="button"
                  class="feedback-star"
                  data-rating="5"
                  aria-label="5 stars"
                >
                  <i class="fa-regular fa-star"></i>
                </button>

              </div>

              <span
                id="feedback-rating-text"
                class="feedback-rating-text"
              >
                Select a rating
              </span>

              <span
                class="form-error"
                data-error-for="feedback-rating"
              ></span>

            </div>


            <!-- MESSAGE -->

            <div class="form-field">

              <label for="feedback-message">
                Your feedback
              </label>

              <textarea
                id="feedback-message"
                name="message"
                rows="6"
                placeholder="Tell us what you think..."
                maxlength="1000"
                required
              ></textarea>

              <span
                class="form-error"
                data-error-for="feedback-message"
              ></span>

            </div>


            <!-- FORM FOOTER -->

            <div class="feedback-form-footer">

              <span class="feedback-note">
                <i class="fa-solid fa-lock"></i>
                Your feedback is stored locally in this browser.
              </span>

              <button
                type="submit"
                class="btn btn-primary"
              >
                <span>Send Feedback</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>

            </div>


            <!-- SUCCESS -->

            <div
              id="feedback-success"
              class="feedback-success"
              hidden
            >

              <span class="feedback-success-icon">
                <i class="fa-solid fa-check"></i>
              </span>

              <div>
                <strong>Thank you for your feedback.</strong>

                <p>
                  Your response has been saved successfully.
                </p>
              </div>

            </div>

          </form>

        </div>

      </div>

    </section>
  `;
}

// FEEDBACK FUNCTIONALITY

function feedbackFunctionality() {
  const form = document.getElementById("feedback-form");

  if (!form) return;

  const nameInput = document.getElementById("feedback-name");
  const categorySelect = document.getElementById("feedback-category");
  const messageInput = document.getElementById("feedback-message");

  const ratingButtons = document.querySelectorAll(".feedback-star");

  const ratingText = document.getElementById("feedback-rating-text");

  const successMessage = document.getElementById("feedback-success");

  let selectedRating = 0;

  const ratingLabels = {
    1: "Very poor",
    2: "Needs improvement",
    3: "It's okay",
    4: "Good experience",
    5: "Excellent experience",
  };

  // RATING

  function updateRating(rating) {
    selectedRating = rating;

    ratingButtons.forEach((button) => {
      const buttonRating = Number(button.dataset.rating);

      const icon = button.querySelector("i");

      if (buttonRating <= rating) {
        button.classList.add("active");

        if (icon) {
          icon.classList.remove("fa-regular");
          icon.classList.add("fa-solid");
        }
      } else {
        button.classList.remove("active");

        if (icon) {
          icon.classList.remove("fa-solid");
          icon.classList.add("fa-regular");
        }
      }
    });

    ratingText.textContent = ratingLabels[rating] || "Select a rating";
  }

  ratingButtons.forEach((button) => {
    button.addEventListener("click", () => {
      updateRating(Number(button.dataset.rating));
    });
  });

  // VALIDATION

  function clearErrors() {
    form.querySelectorAll(".form-error").forEach((error) => {
      error.textContent = "";
    });

    form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.classList.remove("is-invalid");
    });
  }

  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);

    const error = form.querySelector(`[data-error-for="${fieldId}"]`);

    if (field) {
      field.classList.add("is-invalid");
    }

    if (error) {
      error.textContent = message;
    }
  }

  // SUBMIT

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    clearErrors();

    const name = nameInput.value.trim();
    const category = categorySelect.value;
    const message = messageInput.value.trim();

    let isValid = true;

    if (!category) {
      setError("feedback-category", "Please choose a feedback category.");

      isValid = false;
    }

    if (selectedRating === 0) {
      const ratingError = form.querySelector(
        '[data-error-for="feedback-rating"]',
      );

      if (ratingError) {
        ratingError.textContent = "Please select a rating.";
      }

      isValid = false;
    }

    if (!message) {
      setError("feedback-message", "Please enter your feedback.");

      isValid = false;
    }

    if (!isValid) return;

    const feedbackEntry = {
      id: `feedback-${Date.now()}`,
      name: name || "Anonymous",
      category,
      rating: selectedRating,
      message,
      createdAt: new Date().toISOString(),
    };

    // LOAD EXISTING FEEDBACK

    let storedFeedback = [];

    try {
      const saved = localStorage.getItem("nextstepFeedback");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          storedFeedback = parsed;
        }
      }
    } catch (error) {
      console.warn("Unable to load saved feedback:", error);
    }

    // SAVE FEEDBACK

    try {
      storedFeedback.push(feedbackEntry);

      localStorage.setItem("nextstepFeedback", JSON.stringify(storedFeedback));
    } catch (error) {
      console.warn("Unable to save feedback:", error);

      return;
    }

    // SUCCESS

    successMessage.hidden = false;

    form.reset();

    selectedRating = 0;

    updateRating(0);

    successMessage.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  });
}

// BOOKMARKS HTML

function getBookmarksHTML() {
  return `
    <section id="bookmarks" class="bookmarks section">

      <div class="background-outline-text bookmarks-outline-text">
        SAVED
      </div>

      <div class="container">

        <div class="section-heading bookmarks-heading">

          <div class="section-eyebrow">
            <span class="section-eyebrow-dot"></span>
            <span>08 / SAVED PATHWAYS</span>
          </div>

          <h1 class="section-title">
            Your saved
            <span class="text-accent">directions.</span>
          </h1>

          <p class="section-description">
            Keep the career pathways that catch your attention
            in one place so you can come back to them later.
          </p>

        </div>

        <div
          class="bookmarks-grid"
          id="bookmarks-grid"
        ></div>

        <div
          class="bookmarks-empty"
          id="bookmarks-empty"
          hidden
        >

          <div class="bookmarks-empty-icon">
            <i class="fa-regular fa-bookmark"></i>
          </div>

          <h3>No saved pathways yet.</h3>

          <p>
            Explore a career field and save the pathways
            you want to revisit.
          </p>

          <button
            type="button"
            class="btn btn-primary"
            data-action="go-career-bank"
          >
            <span>Explore Career Bank</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>

        </div>

      </div>

    </section>
  `;
}

// BOOKMARKS FUNCTIONALITY
// FIND CAREER FIELD BY CAREER ID

function findCareerFieldId(careerId) {
  return Object.keys(careerFieldData).find((fieldId) =>
    careerFieldData[fieldId].pathways.some((path) => path.id === careerId),
  );
}

// GET BOOKMARKED ENTRIES

function getBookmarkedEntries() {
  const savedBookmarks = getBookmarks();

  return savedBookmarks
    .map((bookmark) => {
      if (bookmark.type === "career") {
        const fieldId = findCareerFieldId(bookmark.id);
        const field = fieldId ? careerFieldData[fieldId] : null;
        const path = field?.pathways.find((item) => item.id === bookmark.id);

        if (!path) return null;

        return {
          type: "career",
          id: path.id,
          typeLabel: "Career",
          title: path.name,
          description: path.description,
          icon: path.icon,
          meta: field.name,
          fieldId,
        };
      }

      if (bookmark.type === "resource") {
        const resource = resourceLibraryData.find(
          (item) => item.id === bookmark.id,
        );

        if (!resource) return null;

        return {
          type: "resource",
          id: resource.id,
          typeLabel: "Resource",
          title: resource.title,
          description: resource.description,
          icon: resource.icon,
          meta: resource.type,
        };
      }

      if (bookmark.type === "multimedia") {
        const media = multimediaData.find((item) => item.id === bookmark.id);

        if (!media) return null;

        return {
          type: "multimedia",
          id: media.id,
          typeLabel: "Multimedia",
          title: media.title,
          description: media.description,
          icon: media.icon,
          meta: media.duration,
        };
      }

      if (bookmark.type === "story") {
        const story = successStoriesData.find(
          (item) => item.id === bookmark.id,
        );

        if (!story) return null;

        return {
          type: "story",
          id: story.id,
          typeLabel: "Success Story",
          title: story.name,
          description: story.summary,
          icon: story.icon,
          meta: story.career,
        };
      }

      return null;
    })
    .filter(Boolean);
}

function bookmarksFunctionality() {
  const grid = document.getElementById("bookmarks-grid");
  const emptyState = document.getElementById("bookmarks-empty");

  if (!grid || !emptyState) return;

  function renderBookmarks() {
    const entries = getBookmarkedEntries();

    grid.innerHTML = "";

    emptyState.hidden = entries.length !== 0;
    grid.hidden = entries.length === 0;

    entries.forEach((entry) => {
      const card = document.createElement("article");

      card.className = "bookmark-card";
      card.dataset.bookmarkType = entry.type;
      card.dataset.bookmarkId = entry.id;

      card.innerHTML = `
        <div class="bookmark-card-top">

          <span class="bookmark-card-field">
            ${entry.typeLabel}${entry.meta ? ` · ${entry.meta}` : ""}
          </span>

          <button
            type="button"
            class="bookmark-remove"
            data-action="remove-bookmark"
            data-bookmark-type="${entry.type}"
            data-bookmark-id="${entry.id}"
            aria-label="Remove ${entry.title} from bookmarks"
          >
            <i class="fa-solid fa-bookmark"></i>
          </button>

        </div>

        <div class="bookmark-card-icon">

          <i class="${entry.icon}"></i>

        </div>

        <div class="bookmark-card-content">

          <h3>
            ${entry.title}
          </h3>

          <p>
            ${entry.description}
          </p>

        </div>

        <div class="bookmark-card-footer">

          <button
            type="button"
            class="bookmark-card-open"
            data-action="open-bookmark"
            data-bookmark-type="${entry.type}"
            data-bookmark-id="${entry.id}"
            data-field-id="${entry.fieldId || ""}"
            aria-label="Open ${entry.title}"
          >
            <span>View</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>

        </div>
      `;

      grid.appendChild(card);
    });
  }

  // Remove bookmark
  grid.addEventListener("click", (event) => {
    const removeButton = event.target.closest(
      '[data-action="remove-bookmark"]',
    );

    if (removeButton) {
      const type = removeButton.dataset.bookmarkType;
      const id = removeButton.dataset.bookmarkId;

      if (type && id) {
        toggleBookmark(type, id);
        renderBookmarks();
      }

      return;
    }

    // Open the saved item on its own page
    const openButton = event.target.closest('[data-action="open-bookmark"]');

    if (!openButton) return;

    const type = openButton.dataset.bookmarkType;
    const id = openButton.dataset.bookmarkId;
    const fieldId = openButton.dataset.fieldId;

    if (type === "career") {
      navigateTo("field-detail", fieldId || undefined);
    } else if (type === "resource") {
      openResource(id);
    } else if (type === "multimedia") {
      navigateTo("multimedia");
    } else if (type === "story") {
      navigateTo("success-stories");
    }
  });

  // Explore Career Bank
  const exploreButton = document.querySelector(
    '[data-action="go-career-bank"]',
  );

  exploreButton?.addEventListener("click", () => {
    navigateTo("career-bank");
  });

  renderBookmarks();
}

// CONTACT US HTML + VALIDATION

function getContactHTML() {
  return `
    <section id="contact" class="contact section">
      <div class="background-outline-text contact-outline-text">CONNECT</div>
      <div class="container">
        <div class="section-heading contact-heading">
          <div class="section-eyebrow"><span class="section-eyebrow-dot"></span><span>GET IN TOUCH</span></div>
          <h1 class="section-title">Let's talk about your <span class="text-accent">next step.</span></h1>
          <p class="section-description">Have a question, suggestion or need help using NextStep Navigator? Send us a message and we'll get back to you.</p>
        </div>
        <div class="contact-layout">
          <div class="contact-info glass-panel">
            <span class="contact-kicker">NEXTSTEP SUPPORT</span>
            <h2>We're here to help you move forward.</h2>
            <p>Tell us what you need and choose the topic that best matches your message.</p>
            <div class="contact-points">
              <div><i class="fa-solid fa-compass"></i><span>Career exploration support</span></div>
              <div><i class="fa-solid fa-book-open"></i><span>Resources and learning guidance</span></div>
              <div><i class="fa-solid fa-lightbulb"></i><span>Ideas and platform suggestions</span></div>
            </div>
          </div>
          <div class="contact-panel glass-panel">
            <form id="contact-form" class="contact-form" novalidate>
              <div class="contact-form-grid">
                <div class="form-field"><label for="contact-name">Your name</label><input id="contact-name" name="name" type="text" placeholder="Enter your name"><span class="form-error" data-error-for="contact-name"></span></div>
                <div class="form-field"><label for="contact-email">Email address</label><input id="contact-email" name="email" type="email" placeholder="you@example.com"><span class="form-error" data-error-for="contact-email"></span></div>
              </div>
              <div class="form-field"><label for="contact-topic">What can we help with?</label><select id="contact-topic" name="topic"><option value="">Choose a topic</option><option value="career">Career guidance</option><option value="admissions">Admissions and coaching</option><option value="resources">Resources or multimedia</option><option value="account">Account or technical issue</option><option value="general">General question</option></select><span class="form-error" data-error-for="contact-topic"></span></div>
              <div class="form-field"><label for="contact-subject">Subject</label><input id="contact-subject" name="subject" type="text" placeholder="What is your message about?"><span class="form-error" data-error-for="contact-subject"></span></div>
              <div class="form-field"><label for="contact-message">Message</label><textarea id="contact-message" name="message" placeholder="Write your message here..."></textarea><span class="form-error" data-error-for="contact-message"></span></div>
              <div class="contact-form-footer"><span><i class="fa-solid fa-shield-halved"></i> Your message stays in this browser in this demo.</span><button class="btn btn-primary" type="submit"><span>Send Message</span><i class="fa-solid fa-paper-plane"></i></button></div>
              <div id="contact-success" class="form-success" hidden><i class="fa-solid fa-circle-check"></i><div><strong>Message sent successfully.</strong><p>Thanks for reaching out. Your message has been saved locally.</p></div></div>
            </form>
          </div>
        </div>
      </div>
    </section>`;
}

function contactFunctionality() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const fields = [
    ["contact-name", "Please enter your name.", (v) => v.trim().length >= 2],
    [
      "contact-email",
      "Please enter a valid email address.",
      (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    ],
    ["contact-topic", "Please choose a topic.", (v) => v !== ""],
    ["contact-subject", "Please enter a subject.", (v) => v.trim().length >= 3],
    [
      "contact-message",
      "Please enter a message of at least 10 characters.",
      (v) => v.trim().length >= 10,
    ],
  ];
  const validate = ([id, message, test]) => {
    const input = document.getElementById(id);
    const error = form.querySelector(`[data-error-for="${id}"]`);
    const valid = test(input.value);
    input.classList.toggle("is-invalid", !valid);
    error.textContent = valid ? "" : message;
    return valid;
  };
  fields.forEach((field) => {
    const input = document.getElementById(field[0]);
    if (input) input.addEventListener("input", () => validate(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = fields.map(validate).every(Boolean);
    if (!valid) return;
    const entry = Object.fromEntries(new FormData(form).entries());
    entry.id = `contact-${Date.now()}`;
    entry.createdAt = new Date().toISOString();

    const savedMessages = readStorageJson("nextstepContactMessages", []);
    const updatedMessages = Array.isArray(savedMessages)
      ? [...savedMessages, entry]
      : [entry];
    writeStorageJson("nextstepContactMessages", updatedMessages);

    form.reset();
    form
      .querySelectorAll(".is-invalid")
      .forEach((el) => el.classList.remove("is-invalid"));
    document.getElementById("contact-success").hidden = false;
    setTimeout(() => {
      const box = document.getElementById("contact-success");
      if (box) box.hidden = true;
    }, 5000);
  });
}

// ABOUT US HTML

function getAboutHTML() {
  return `
    <section id="about" class="about section">
      <div class="background-outline-text about-outline-text">NEXTSTEP</div>
      <div class="container">
        <div class="section-heading about-heading">
          <div class="section-eyebrow"><span class="section-eyebrow-dot"></span><span>OUR PURPOSE</span></div>
          <h1 class="section-title">Clarity for every <span class="text-accent">next step.</span></h1>
          <p class="section-description">NextStep Navigator is a career and education discovery platform designed to help students and early professionals explore possibilities without feeling pressured to have everything figured out.</p>
        </div>
        <div class="about-story glass-panel"><div class="about-story-number">01</div><div><span class="about-kicker">WHY WE EXIST</span><h2>Good decisions start with better exploration.</h2><p>We bring career fields, learning resources, multimedia, coaching options and practical tools into one guided experience. The goal is simple: make it easier to understand your options, compare them and decide what to explore next.</p></div></div>
        <div class="about-values">
          <article class="about-value glass-panel"><i class="fa-solid fa-compass"></i><span>EXPLORE</span><h3>Stay curious.</h3><p>Discover directions before making big commitments.</p></article>
          <article class="about-value glass-panel"><i class="fa-solid fa-layer-group"></i><span>UNDERSTAND</span><h3>See the bigger picture.</h3><p>Connect careers, skills, education and opportunities.</p></article>
          <article class="about-value glass-panel"><i class="fa-solid fa-arrow-up-right-dots"></i><span>MOVE FORWARD</span><h3>Choose your next step.</h3><p>Turn exploration into practical action at your own pace.</p></article>
        </div>
        <div class="about-cta glass-panel"><div><span class="about-kicker">BUILT FOR YOUR JOURNEY</span><h2>Your future doesn't need a perfect plan. It needs a useful next step.</h2></div><button class="btn btn-primary" type="button" data-action="go-career-bank"><span>Explore Career Bank</span><i class="fa-solid fa-arrow-right"></i></button></div>
      </div>
    </section>`;
}

function aboutFunctionality() {
  document
    .querySelector('[data-action="go-career-bank"]')
    ?.addEventListener("click", () => navigateTo("career-bank"));
}

// RENDER PAGE

function renderPage(pageName) {
  appState.currentPage = pageName;

  if (pageName === "home") {
    appMain.innerHTML = getHomeHTML();

    heroFunctionality();
    onboardingFunctionality();
    heroAnimations();
  } else if (pageName === "career-bank") {
    appMain.innerHTML = getCareerBankHTML();

    careerBankFunctionality();
    careerBankAnimation();
  } else if (pageName === "field-detail") {
    appMain.innerHTML = getFieldDetailHTML();

    fieldDetailFunctionality();
    fieldDetailAnimation();
  } else if (pageName === "career-detail") {
    appMain.innerHTML = getCareerDetailHTML();

    careerDetailFunctionality();
    careerDetailAnimation();
  } else if (pageName === "interest-quiz") {
    appMain.innerHTML = getInterestQuizHTML();

    interestQuizFunctionality();
    interestQuizAnimation();
  } else if (pageName === "multimedia") {
    appMain.innerHTML = getMultimediaHTML();

    multimediaFunctionality();
    multimediaAnimation();
  } else if (pageName === "success-stories") {
    appMain.innerHTML = getSuccessStoriesHTML();

    successStoriesFunctionality();
    successStoriesAnimation();
  } else if (pageName === "resource-library") {
    appMain.innerHTML = getResourceLibraryHTML();

    resourceLibraryFunctionality();
    resourceLibraryAnimation();
  } else if (pageName === "admission-coaching") {
    appMain.innerHTML = getAdmissionCoachingHTML();

    admissionCoachingFunctionality();
    admissionCoachingAnimation();
  } else if (pageName === "bookmarks") {
    appMain.innerHTML = getBookmarksHTML();
    bookmarksFunctionality();
    bookmarksAnimation();
  } else if (pageName === "feedback") {
    appMain.innerHTML = getFeedbackHTML();
    feedbackFunctionality();
    feedbackAnimation();
  } else if (pageName === "contact") {
    appMain.innerHTML = getContactHTML();
    contactFunctionality();
    contactAnimation();
  } else if (pageName === "about") {
    appMain.innerHTML = getAboutHTML();
    aboutFunctionality();
    aboutAnimation();
  }
}

// NAVIGATION HELPERS

function updateActiveLink(sectionId) {
  const navInner = document.getElementById("nav-inner");
  if (!navInner) return;

  const navLinks = navInner.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === sectionId);
  });
}

function updateBreadcrumb(sectionId) {
  const breadcrumbCurrent = document.querySelector(".breadcrumb-current");
  const currentItem = navItems.find((item) => item.id === sectionId);
  if (!currentItem || !breadcrumbCurrent) return;

  breadcrumbCurrent.textContent = currentItem.label;
}

function hideInternalNavigation() {
  const breadcrumbBar = document.getElementById("breadcrumb-bar");
  const mainNav = document.getElementById("mainnav");
  const appHeader = document.getElementById("app-header");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");

  breadcrumbBar.classList.add("hidden");
  mainNav.classList.add("hidden");
  appHeader.classList.remove("mobile-menu-open");
  mobileMenuToggle.setAttribute("aria-expanded", "false");
}

function showInternalNavigation() {
  const breadcrumbBar = document.getElementById("breadcrumb-bar");
  const mainNav = document.getElementById("mainnav");

  breadcrumbBar.classList.remove("hidden");
  mainNav.classList.remove("hidden");
}

function navigateTo(sectionId, contextId = null) {
  if (sectionId === "field-detail" && contextId) {
    appState.selectedField = contextId;
  }

  if (sectionId === "career-detail" && contextId) {
    appState.selectedCareer = contextId;
  }

  renderPage(sectionId);

  updateActiveLink(sectionId);
  updateBreadcrumb(sectionId);

  if (sectionId === "home") {
    hideInternalNavigation();
  } else {
    showInternalNavigation();
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

  console.log("Navigating to:", sectionId, contextId);
}

// CAREER BANK HTML

function getCareerBankHTML() {
  return `
    <section id="career-bank" class="career-bank section">
        <div class="background-outline-text career-outline-text">EXPLORE</div>
        <div class="container">
          <!-- SECTION HEADER -->
          <div class="section-heading career-heading">
            <div class="section-eyebrow">
              <span class="section-eyebrow-dot"></span>
              <span> 01 / EXPLORE YOUR OPTIONS </span>
            </div>
            <h2 class="section-title">
              Every path starts with
              <span class="text-accent"> curiosity. </span>
            </h2>
            <p class="section-description">You don't have to know exactly where you're going. Start exploring possibilities, understand what each direction looks like, and discover where you fit.</p>
          </div>

          <!-- CAREER PROCESS -->
          <div class="career-process">
            <div class="career-step">
              <span class="career-step-number"> 01 </span>
              <div class="career-step-content">
                <span class="career-step-label"> EXPLORE </span>
                <h3>Start with possibility.</h3>
                <p>Browse career fields without committing to anything.</p>
              </div>
            </div>

            <div class="career-step">
              <span class="career-step-number"> 02 </span>
              <div class="career-step-content">
                <span class="career-step-label"> COMPARE </span>
                <h3>Look beyond the title.</h3>
                <p>Understand skills, education, opportunities and future paths.</p>
              </div>
            </div>

            <div class="career-step">
              <span class="career-step-number"> 03 </span>
              <div class="career-step-content">
                <span class="career-step-label"> DISCOVER </span>
                <h3>Find what pulls you forward.</h3>
                <p>Connect your interests and strengths with real possibilities.</p>
              </div>
            </div>
          </div>

          <!-- CAREER EXPLORER -->
          <div class="career-explorer">
            <div class="explorer-header">
              <div>
                <span class="explorer-kicker"> POSSIBILITY DATABASE </span>
                <h3 class="explorer-title">
                  Pick a direction
                  <span> to begin exploring. </span>
                </h3>
              </div>

              <div class="explorer-status">
                <span class="status-dot"></span>
                <span> LIVE EXPLORATION </span>
              </div>
            </div>

            <div class="career-fields">
              <button class="career-field active" type="button" data-career="technology">
                <span class="career-field-number">01</span>
                <span class="career-field-name"> Technology </span>
                <span class="career-field-icon">
                  <i class="fa-solid fa-code"></i>
                </span>
              </button>
              <button class="career-field" type="button"  data-career="healthcare">
                <span class="career-field-number">02</span>
                <span class="career-field-name"> Healthcare </span>
                <span class="career-field-icon">
                  <i class="fa-solid fa-heart-pulse"></i>
                </span>
              </button>
              <button class="career-field" type="button" data-career="business">
                <span class="career-field-number">03</span>
                <span class="career-field-name"> Business </span>
                <span class="career-field-icon">
                  <i class="fa-solid fa-chart-line"></i>
                </span>
              </button>
              <button class="career-field" type="button" data-career="engineering">
                <span class="career-field-number">04</span>
                <span class="career-field-name"> Engineering </span>
                <span class="career-field-icon">
                  <i class="fa-solid fa-gears"></i>
                </span>
              </button>
              <button class="career-field" type="button" data-career="creative">
                <span class="career-field-number">05</span>
                <span class="career-field-name"> Creative </span>
                <span class="career-field-icon">
                  <i class="fa-solid fa-wand-magic-sparkles"></i>
                </span>
              </button>
              <button class="career-field" type="button" data-career="public-service">
                <span class="career-field-number">06</span>
                <span class="career-field-name"> Public Service </span>
                <span class="career-field-icon">
                  <i class="fa-solid fa-building-columns"></i>
                </span>
              </button>
            </div>

            <div class="career-preview">
              <div class="preview-top">
                <span class="preview-label"> SELECTED DIRECTION </span>
                <span class="preview-number"> 01 / 06 </span>
              </div>
              <div class="preview-main">
                <div class="preview-icon">
                  <i class="fa-solid fa-code"></i>
                </div>
                <div class="preview-content">
                  <h3>Technology</h3>
                  <p>Build the systems, tools and experiences that shape tomorrow.</p>
                </div>
              </div>

              <div class="preview-meta">
                <div class="preview-stat">
                  <span>EXPLORE</span>
                  <strong>12+ Paths</strong>
                </div>
                <div class="preview-stat">
                  <span>FOCUS</span>
                  <strong>Logic + Creativity</strong>
                </div>
                <div class="preview-stat">
                  <span>OUTLOOK</span>
                  <strong>Growing</strong>
                </div>
              </div>
              <div class="career-preview-actions"><button type="button" class="preview-action btn btn-primary"><span> Explore Technology </span><i class="fa-solid fa-arrow-right"></i></button><button type="button" class="bookmark-btn career-bookmark-btn" data-action="bookmark-career" aria-label="Bookmark Technology"><i class="fa-regular fa-bookmark"></i><span>Save</span></button></div>
            </div>
          </div>
        </div>
      </section>
  `;
}

// MULTIMEDIA HTML

function getMultimediaHTML() {
  return `
    <section id="multimedia" class="multimedia section">

      <div class="background-outline-text multimedia-outline-text">
        MEDIA
      </div>

      <div class="container">

        <!-- HEADER -->

        <div class="section-heading multimedia-heading">

          <div class="section-eyebrow">
            <span class="section-eyebrow-dot"></span>
            <span>02 / LEARN & DISCOVER</span>
          </div>

          <h1 class="section-title">
            See where your
            <span class="text-accent">curiosity</span>
            can take you.
          </h1>

          <p class="section-description">
            Explore career videos, guides and articles designed to help
            you understand different paths before you choose one.
          </p>

        </div>

        <!-- TOOLBAR -->

        <div class="multimedia-toolbar">

          <div class="multimedia-filters">

            <button
              type="button"
              class="media-filter active"
              data-filter="all"
            >
              All
            </button>

            <button
              type="button"
              class="media-filter"
              data-filter="video"
            >
              Videos
            </button>

            <button
              type="button"
              class="media-filter"
              data-filter="guide"
            >
              Guides
            </button>

            <button
              type="button"
              class="media-filter"
              data-filter="article"
            >
              Articles
            </button>

          </div>

          <div class="multimedia-search">
            <i class="fa-solid fa-magnifying-glass"></i>

            <input
              type="search"
              id="multimedia-search"
              placeholder="Search multimedia..."
              autocomplete="off"
            />

          </div>

        </div>

        <!-- MEDIA GRID -->

        <div
          class="multimedia-grid"
          id="multimedia-grid"
        ></div>

        <!-- EMPTY STATE -->

        <div
          class="multimedia-empty"
          id="multimedia-empty"
          hidden
        >
          <div class="multimedia-empty-icon">
            <i class="fa-solid fa-magnifying-glass"></i>
          </div>

          <h3>No results found.</h3>

          <p>
            Try another search term or choose a different category.
          </p>
        </div>

      </div>

      <!-- MEDIA MODAL -->

      <div
        class="media-modal"
        id="media-modal"
        aria-hidden="true"
      >

        <div class="media-modal-backdrop"></div>

        <div
          class="media-modal-panel glass-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="media-modal-title"
        >

          <button
            type="button"
            class="media-modal-close"
            id="media-modal-close"
            aria-label="Close multimedia viewer"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>

          <div class="media-modal-icon">
            <i id="media-modal-icon"></i>
          </div>

          <span
            class="media-modal-type"
            id="media-modal-type"
          ></span>

          <h2 id="media-modal-title"></h2>

          <p id="media-modal-description"></p>

          <div class="media-modal-actions">

            <button
              type="button"
              class="btn btn-secondary"
              id="media-modal-cancel"
            >
              Close
            </button>

            <button
              type="button"
              class="btn btn-primary"
              id="media-modal-open"
            >
              <span>Explore Resource</span>
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </button>

          </div>

        </div>

      </div>

    </section>
  `;
}

// MULTIMEDIA FUNCTIONALITY

function multimediaFunctionality() {
  const grid = document.getElementById("multimedia-grid");
  const emptyState = document.getElementById("multimedia-empty");
  const filters = document.querySelectorAll(".media-filter");
  const searchInput = document.getElementById("multimedia-search");
  const modal = document.getElementById("media-modal");
  const modalClose = document.getElementById("media-modal-close");
  const modalCancel = document.getElementById("media-modal-cancel");
  const modalOpen = document.getElementById("media-modal-open");
  const modalIcon = document.getElementById("media-modal-icon");
  const modalType = document.getElementById("media-modal-type");
  const modalTitle = document.getElementById("media-modal-title");
  const modalDescription = document.getElementById("media-modal-description");

  let activeFilter = "all";
  let searchTerm = "";
  let selectedMedia = null;

  // RENDER MEDIA

  function renderMedia() {
    const filteredMedia = multimediaData.filter((media) => {
      const matchesFilter =
        activeFilter === "all" || media.type === activeFilter;

      const searchableText = `
        ${media.title}
        ${media.description}
        ${media.category}
        ${media.type}
      `.toLowerCase();

      const matchesSearch = searchableText.includes(searchTerm);

      return matchesFilter && matchesSearch;
    });

    grid.innerHTML = "";

    emptyState.hidden = filteredMedia.length !== 0;

    filteredMedia.forEach((media) => {
      const card = document.createElement("article");
      card.className = "multimedia-card";

      card.dataset.mediaId = media.id;

      card.innerHTML = `
        <div class="multimedia-card-top">

          <span class="multimedia-card-number">
            ${media.number}
          </span>

          <div class="card-top-right">
            <span class="multimedia-card-type">
              ${media.duration}
            </span>

            ${getBookmarkButtonHTML("multimedia", media.id, media.title)}
          </div>

        </div>

        <div class="multimedia-card-icon">
          <i class="${media.icon}"></i>
        </div>

        <div class="multimedia-card-content">

          <span class="multimedia-card-category">
            ${media.category.replace("-", " ")}
          </span>

          <h3>
            ${media.title}
          </h3>

          <p>
            ${media.description}
          </p>

        </div>

        <div class="multimedia-card-footer">

          <span>
            Explore
          </span>

          <button
            type="button"
            class="multimedia-card-action"
            data-media-id="${media.id}"
            aria-label="Open ${media.title}"
          >
            <i class="fa-solid fa-arrow-up-right"></i>
          </button>

        </div>
      `;

      grid.appendChild(card);
    });
  }

  // FILTERS

  filters.forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
      filters.forEach((button) => {
        button.classList.remove("active");
      });

      filterButton.classList.add("active");

      activeFilter = filterButton.dataset.filter;

      renderMedia();
    });
  });

  // SEARCH

  searchInput?.addEventListener("input", (event) => {
    searchTerm = event.target.value.trim().toLowerCase();

    renderMedia();
  });

  // OPEN MODAL

  function openMediaModal(mediaId) {
    const media = multimediaData.find((item) => item.id === mediaId);

    if (!media) return;

    selectedMedia = media;

    modalIcon.className = media.icon;
    modalType.textContent = `${media.duration} · ${media.category.replace("-", " ").toUpperCase()}`;
    modalTitle.textContent = media.title;
    modalDescription.textContent = media.description;
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
  }

  // CLOSE MODAL

  function closeMediaModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
  }

  // CARD CLICK

  grid.addEventListener("click", (event) => {
    if (handleBookmarkButtonClick(event)) return;

    const actionButton = event.target.closest(".multimedia-card-action");

    const card = event.target.closest(".multimedia-card");

    if (!card) return;

    const mediaId = actionButton?.dataset.mediaId || card.dataset.mediaId;

    openMediaModal(mediaId);
  });

  // MODAL BUTTONS

  modalClose?.addEventListener("click", closeMediaModal);
  modalCancel?.addEventListener("click", closeMediaModal);

  modal
    ?.querySelector(".media-modal-backdrop")
    ?.addEventListener("click", closeMediaModal);

  modalOpen?.addEventListener("click", () => {
    if (!selectedMedia) return;

    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
      selectedMedia.searchQuery,
    )}`;

    window.open(searchUrl, "_blank", "noopener,noreferrer");
  });

  // ESCAPE

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
      closeMediaModal();
    }
  });

  // INITIAL RENDER

  renderMedia();
}

// SUCCESS STORIES DATA

const successStoriesData = [
  {
    id: "story-01",
    number: "01",
    name: "Ayaan",
    field: "technology",
    career: "Software Engineering",
    achievement: "Built his first full-stack application",
    summary:
      "Started with curiosity about websites and gradually turned that curiosity into a serious software-development journey.",
    story:
      "Ayaan began by experimenting with simple HTML pages. Instead of trying to learn everything at once, he focused on small projects and gradually moved into JavaScript, APIs and full-stack development. His first major breakthrough came when he built and deployed an application that solved a real problem for people around him.",
    icon: "fa-solid fa-laptop-code",
  },

  {
    id: "story-02",
    number: "02",
    name: "Maham",
    field: "healthcare",
    career: "Medical Research",
    achievement: "Found her direction through scientific research",
    summary:
      "She discovered that her interest in biology was strongest when she was investigating questions rather than memorizing facts.",
    story:
      "Maham initially thought she wanted a traditional clinical path. During a research project, she discovered how much she enjoyed investigating unanswered questions. That experience introduced her to medical research and showed her that healthcare offers many different ways to make an impact.",
    icon: "fa-solid fa-microscope",
  },

  {
    id: "story-03",
    number: "03",
    name: "Zain",
    field: "business",
    career: "Business Analytics",
    achievement: "Turned an interest in numbers into strategy",
    summary:
      "What started as an interest in spreadsheets eventually became an interest in understanding how businesses make decisions.",
    story:
      "Zain enjoyed numbers but never considered himself a traditional finance person. After working on a small business project, he realized that he enjoyed turning raw information into useful decisions. That led him toward analytics, where statistics, technology and business strategy meet.",
    icon: "fa-solid fa-chart-line",
  },

  {
    id: "story-04",
    number: "04",
    name: "Hiba",
    field: "creative",
    career: "UI / UX Design",
    achievement: "Turned visual creativity into digital product design",
    summary:
      "She loved designing visuals but discovered that her real interest was designing experiences around people.",
    story:
      "Hiba initially focused on graphic design. While working on a website project, she became interested in why certain interfaces felt easier to use than others. She began studying user experience, interface design and user research, eventually moving toward UI/UX and digital product design.",
    icon: "fa-solid fa-pen-ruler",
  },

  {
    id: "story-05",
    number: "05",
    name: "Hamza",
    field: "engineering",
    career: "Mechanical Engineering",
    achievement: "Connected mathematics with physical systems",
    summary:
      "His interest in how things work eventually became a passion for designing and improving machines.",
    story:
      "Hamza always enjoyed taking things apart to understand how they worked. Engineering gave him a structured way to combine that curiosity with mathematics and physics. University projects helped him discover that mechanical engineering was the area where his interests came together most naturally.",
    icon: "fa-solid fa-gears",
  },

  {
    id: "story-06",
    number: "06",
    name: "Sara",
    field: "public-service",
    career: "Public Administration",
    achievement: "Found a path focused on community impact",
    summary:
      "She wanted a career where leadership could directly contribute to improving communities.",
    story:
      "Sara knew she wanted her work to have a public impact but wasn't sure what role suited her. Exploring public administration introduced her to policy, planning and community programs. She discovered that public service could combine leadership, organization and meaningful social impact.",
    icon: "fa-solid fa-building-columns",
  },
];

// SUCCESS STORIES HTML

function getSuccessStoriesHTML() {
  return `
    <section id="success-stories" class="success-stories section">

      <div class="background-outline-text stories-outline-text">
        STORIES
      </div>

      <div class="container">

        <!-- HEADER -->

        <div class="section-heading stories-heading">

          <div class="section-eyebrow">
            <span class="section-eyebrow-dot"></span>
            <span>03 / REAL JOURNEYS</span>
          </div>

          <h1 class="section-title">
            There is no single
            <span class="text-accent">way forward.</span>
          </h1>

          <p class="section-description">
            Explore how different people discovered their direction,
            developed their strengths and turned curiosity into a career path.
          </p>

        </div>

        <!-- FILTERS -->

        <div class="stories-toolbar">

          <div class="stories-filters">

            <button
              type="button"
              class="story-filter active"
              data-filter="all"
            >
              All Stories
            </button>

            <button
              type="button"
              class="story-filter"
              data-filter="technology"
            >
              Technology
            </button>

            <button
              type="button"
              class="story-filter"
              data-filter="healthcare"
            >
              Healthcare
            </button>

            <button
              type="button"
              class="story-filter"
              data-filter="business"
            >
              Business
            </button>

            <button
              type="button"
              class="story-filter"
              data-filter="creative"
            >
              Creative
            </button>

            <button
              type="button"
              class="story-filter"
              data-filter="engineering"
            >
              Engineering
            </button>

            <button
              type="button"
              class="story-filter"
              data-filter="public-service"
            >
              Public Service
            </button>

          </div>

        </div>

        <!-- STORY GRID -->

        <div
          class="stories-grid"
          id="stories-grid"
        ></div>

        <!-- EMPTY STATE -->

        <div
          class="stories-empty"
          id="stories-empty"
          hidden
        >
          <div class="stories-empty-icon">
            <i class="fa-solid fa-compass"></i>
          </div>

          <h3>No stories found.</h3>

          <p>
            Try another career field.
          </p>
        </div>

      </div>

      <!-- STORY MODAL -->

      <div
        class="story-modal"
        id="story-modal"
        aria-hidden="true"
      >

        <div class="story-modal-backdrop"></div>

        <article
          class="story-modal-panel glass-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
        >

          <button
            type="button"
            class="story-modal-close"
            id="story-modal-close"
            aria-label="Close story"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>

          <div class="story-modal-icon">
            <i id="story-modal-icon"></i>
          </div>

          <span
            class="story-modal-field"
            id="story-modal-field"
          ></span>

          <h2 id="story-modal-title"></h2>

          <span
            class="story-modal-career"
            id="story-modal-career"
          ></span>

          <p
            class="story-modal-story"
            id="story-modal-story"
          ></p>

          <div class="story-modal-footer">

            <span class="story-modal-achievement-label">
              KEY MILESTONE
            </span>

            <strong
              id="story-modal-achievement"
            ></strong>

          </div>

        </article>

      </div>

    </section>
  `;
}

// SUCCESS STORIES FUNCTIONALITY

function successStoriesFunctionality() {
  const grid = document.getElementById("stories-grid");
  const emptyState = document.getElementById("stories-empty");
  const filterButtons = document.querySelectorAll(".story-filter");
  const modal = document.getElementById("story-modal");
  const modalClose = document.getElementById("story-modal-close");
  const modalTitle = document.getElementById("story-modal-title");
  const modalField = document.getElementById("story-modal-field");
  const modalCareer = document.getElementById("story-modal-career");
  const modalStory = document.getElementById("story-modal-story");
  const modalAchievement = document.getElementById("story-modal-achievement");
  const modalIcon = document.getElementById("story-modal-icon");

  let activeFilter = "all";
  let selectedStory = null;

  // RENDER STORIES

  function renderStories() {
    const filteredStories = successStoriesData.filter((story) => {
      if (activeFilter === "all") {
        return true;
      }

      return story.field === activeFilter;
    });

    grid.innerHTML = "";
    emptyState.hidden = filteredStories.length !== 0;

    filteredStories.forEach((story) => {
      const card = document.createElement("article");
      card.className = "story-card";
      card.dataset.storyId = story.id;
      card.innerHTML = `
        <div class="story-card-top">

          <span class="story-card-number">
            ${story.number}
          </span>

          <div class="card-top-right">
            <span class="story-card-field">
              ${story.field.replace("-", " ")}
            </span>

            ${getBookmarkButtonHTML("story", story.id, story.name + "'s story")}
          </div>

        </div>

        <div class="story-card-icon">
          <i class="${story.icon}"></i>
        </div>

        <div class="story-card-content">

          <h3>
            ${story.name}
          </h3>

          <span class="story-card-career">
            ${story.career}
          </span>

          <p>
            ${story.summary}
          </p>

        </div>

        <div class="story-card-achievement">

          <span>
            MILESTONE
          </span>

          <strong>
            ${story.achievement}
          </strong>

        </div>

        <div class="story-card-footer">

          <span>
            Read story
          </span>

          <button
            type="button"
            class="story-card-action"
            data-story-id="${story.id}"
            aria-label="Read ${story.name}'s story"
          >
            <i class="fa-solid fa-arrow-right"></i>
          </button>

        </div>
      `;

      grid.appendChild(card);
    });
  }

  // FILTERS

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      activeFilter = button.dataset.filter;

      renderStories();
    });
  });

  // OPEN STORY

  function openStory(storyId) {
    const story = successStoriesData.find((item) => item.id === storyId);

    if (!story) return;

    selectedStory = story;
    modalIcon.className = story.icon;
    modalField.textContent = story.field.replace("-", " ").toUpperCase();
    modalTitle.textContent = story.name;
    modalCareer.textContent = story.career;
    modalStory.textContent = story.story;
    modalAchievement.textContent = story.achievement;

    // Hide the entire app header while the story is open
    const appHeader = document.getElementById("app-header");

    if (appHeader) {
      gsap.killTweensOf(appHeader);

      gsap.to(appHeader, {
        y: -30,
        opacity: 0,
        duration: 0.35,
        ease: "power3.in",
        pointerEvents: "none",
      });
    }

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
  }

  // CLOSE STORY

  function closeStory() {
    const appHeader = document.getElementById("app-header");

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    // Bring the header back
    if (appHeader) {
      gsap.killTweensOf(appHeader);

      gsap.set(appHeader, {
        y: -30,
        opacity: 0,
        pointerEvents: "none",
      });

      gsap.to(appHeader, {
        y: 0,
        opacity: 1,
        duration: 0.55,
        ease: "expo.out",
        pointerEvents: "auto",
      });
    }
  }

  // CARD CLICK

  grid.addEventListener("click", (event) => {
    if (handleBookmarkButtonClick(event)) return;

    const action = event.target.closest(".story-card-action");

    const card = event.target.closest(".story-card");

    if (!card) return;

    const storyId = action?.dataset.storyId || card.dataset.storyId;

    openStory(storyId);
  });

  // CLOSE BUTTON

  modalClose?.addEventListener("click", closeStory);

  // BACKDROP

  modal
    ?.querySelector(".story-modal-backdrop")
    ?.addEventListener("click", closeStory);

  // ESCAPE

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
      closeStory();
    }
  });

  // INITIAL RENDER

  renderStories();
}

// INTEREST QUIZ HTML

function getInterestQuizHTML() {
  return `
    <section id="interest-quiz" class="interest-quiz section">

      <div class="background-outline-text quiz-outline-text">
        DISCOVER
      </div>

      <div class="container">

        <!-- QUIZ HEADER -->

        <div class="quiz-heading section-heading">

          <div class="section-eyebrow">
            <span class="section-eyebrow-dot"></span>

            <span>
              02 / DISCOVER YOUR DIRECTION
            </span>
          </div>

          <h1 class="section-title">
            What kind of
            <span class="text-accent">
              future fits you?
            </span>
          </h1>

          <p class="section-description">
            Answer a few questions about the way you think,
            what interests you and the kind of impact you want
            to make. We'll turn your answers into a few
            directions worth exploring.
          </p>

        </div>


        <!-- QUIZ -->

        <div class="interest-quiz-container glass-panel">

          <!-- QUIZ TOP -->

          <div class="quiz-top">

            <span
              class="quiz-question-number"
              id="quiz-question-number"
            >
              QUESTION 01 / 06
            </span>

            <span
              class="quiz-progress-text"
              id="quiz-progress-text"
            >
              0%
            </span>

          </div>


          <!-- PROGRESS -->

          <div class="quiz-progress">

            <div class="quiz-progress-track">
              <span
                id="quiz-progress-fill"
              ></span>
            </div>

          </div>


          <!-- QUESTION -->

          <div
            id="quiz-content"
            class="quiz-content"
          ></div>

        </div>

      </div>

    </section>
  `;
}

// INTEREST QUIZ FUNCTIONALITY

function interestQuizFunctionality() {
  const quizContent = document.getElementById("quiz-content");
  const questionNumber = document.getElementById("quiz-question-number");
  const progressText = document.getElementById("quiz-progress-text");
  const progressFill = document.getElementById("quiz-progress-fill");

  if (!quizContent) return;

  // Reset quiz when page is opened

  appState.quizAnswers = [];

  appState.quizCurrentQuestion = 0;

  appState.quizCompleted = false;

  // RENDER QUESTION

  function renderQuestion() {
    const questionIndex = appState.quizCurrentQuestion;
    const question = interestQuizData[questionIndex];

    if (!question) {
      showQuizResults();

      return;
    }

    const totalQuestions = interestQuizData.length;
    const questionNumberValue = questionIndex + 1;
    const progress = Math.round((questionIndex / totalQuestions) * 100);
    questionNumber.textContent = `QUESTION ${String(questionNumberValue).padStart(2, "0")} / ${String(totalQuestions).padStart(2, "0")}`;
    progressText.textContent = `${progress}%`;
    progressFill.style.width = `${progress}%`;
    quizContent.innerHTML = `

      <div class="quiz-question">

        <h2>
          ${question.question}
        </h2>

        <p class="quiz-question-hint">
          Choose the option that feels closest to you.
        </p>


        <div class="quiz-options">

          ${question.options
            .map(
              (option, index) => `
                <button
                  type="button"
                  class="quiz-option"
                  data-option-index="${index}"
                >

                  <span class="quiz-option-number">
                    0${index + 1}
                  </span>

                  <span class="quiz-option-text">
                    ${option.text}
                  </span>

                  <span class="quiz-option-arrow">
                    <i class="fa-solid fa-arrow-right"></i>
                  </span>

                </button>
              `,
            )
            .join("")}

        </div>

      </div>

    `;

    const options = quizContent.querySelectorAll(".quiz-option");

    options.forEach((optionButton) => {
      optionButton.addEventListener("click", () => {
        const optionIndex = Number(optionButton.dataset.optionIndex);

        appState.quizAnswers[questionIndex] = optionIndex;

        appState.quizCurrentQuestion += 1;

        renderQuestion();
      });
    });
  }

  // CALCULATE RESULTS

  function calculateResults() {
    const scores = {
      technology: 0,

      healthcare: 0,

      business: 0,

      engineering: 0,

      creative: 0,

      "public-service": 0,
    };

    interestQuizData.forEach((question, questionIndex) => {
      const selectedIndex = appState.quizAnswers[questionIndex];

      if (selectedIndex === undefined) {
        return;
      }

      const selectedOption = question.options[selectedIndex];

      Object.entries(selectedOption.scores).forEach(([field, score]) => {
        scores[field] += score;
      });
    });

    return Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .map(([field, score]) => ({
        field,
        score,
      }));
  }

  // RESULTS PAGE

  function showQuizResults() {
    appState.quizCompleted = true;

    questionNumber.textContent = "RESULTS";

    progressText.textContent = "100%";

    progressFill.style.width = "100%";
    const results = calculateResults();
    const topResults = results.slice(0, 3);
    const maxPossibleScore = interestQuizData.length * 3;

    quizContent.innerHTML = `

      <div class="quiz-results">

        <div class="quiz-results-header">

          <span class="quiz-results-kicker">
            YOUR EXPLORATION PROFILE
          </span>

          <h2>
            These directions
            <span>stand out for you.</span>
          </h2>

          <p>
            Your answers suggest these career fields
            may be worth exploring first.
          </p>

        </div>


        <div class="quiz-result-list">

          ${topResults
            .map((result, index) => {
              const field = careerFieldData[result.field];

              if (!field) return "";

              const percentage = Math.min(
                100,
                Math.round((result.score / maxPossibleScore) * 100),
              );

              return `

                  <article
                    class="quiz-result-card ${
                      index === 0 ? "is-top-result" : ""
                    }"
                  >

                    <div class="quiz-result-rank">
                      0${index + 1}
                    </div>


                    <div class="quiz-result-icon">

                      <i
                        class="${field.icon}"
                      ></i>

                    </div>


                    <div class="quiz-result-content">

                      <span>
                        ${field.number}
                      </span>

                      <h3>
                        ${field.name}
                      </h3>

                      <p>
                        ${field.description}
                      </p>


                      <div class="quiz-result-score">

                        <div
                          class="quiz-result-score-track"
                        >
                          <span
                            style="width:${percentage}%"
                          ></span>
                        </div>

                        <small>
                          ${percentage}% match
                        </small>

                      </div>

                    </div>


                    <button
                      type="button"
                      class="quiz-result-action"
                      data-field="${result.field}"
                    >
                      <i class="fa-solid fa-arrow-right"></i>
                    </button>

                  </article>

                `;
            })
            .join("")}

        </div>


        <div class="quiz-result-actions">

          <button
            type="button"
            class="btn btn-secondary"
            data-action="restart-quiz"
          >
            <i class="fa-solid fa-rotate-left"></i>
            <span>Retake Quiz</span>
          </button>

          <button
            type="button"
            class="btn btn-primary"
            data-action="explore-top-result"
            data-field="${topResults[0]?.field || "technology"}"
          >
            <span>
              Explore My Top Direction
            </span>

            <i class="fa-solid fa-arrow-right"></i>

          </button>

        </div>

      </div>

    `;

    // RESULT FIELD BUTTONS

    const resultButtons = quizContent.querySelectorAll(".quiz-result-action");

    resultButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const fieldId = button.dataset.field;

        if (!fieldId) return;

        navigateTo("field-detail", fieldId);
      });
    });

    // TOP RESULT
    const exploreTopButton = quizContent.querySelector(
      '[data-action="explore-top-result"]',
    );

    exploreTopButton?.addEventListener("click", () => {
      const fieldId = exploreTopButton.dataset.field;

      if (!fieldId) return;

      navigateTo("field-detail", fieldId);
    });

    // RESTART
    const restartButton = quizContent.querySelector(
      '[data-action="restart-quiz"]',
    );

    restartButton?.addEventListener("click", () => {
      appState.quizAnswers = [];

      appState.quizCurrentQuestion = 0;

      appState.quizCompleted = false;

      renderQuestion();
    });
  }

  // Start quiz

  renderQuestion();
}

// FIELD DETAIL HTML
function getFieldDetailHTML() {
  const fieldId = appState.selectedField || "technology";
  const field = careerFieldData[fieldId];

  if (!field) {
    return `
      <section class="field-detail section">
        <div class="container">

          <div class="glass-panel" style="padding: var(--space-2xl);">
            <div class="section-eyebrow">
              <span class="section-eyebrow-dot"></span>
              FIELD NOT FOUND
            </div>

            <h1 class="section-title">
              We couldn't find that field.
            </h1>

            <button
              type="button"
              class="btn btn-secondary"
              data-action="back-career-bank"
            >
              <i class="fa-solid fa-arrow-left"></i>
              <span>Back to Career Bank</span>
            </button>
          </div>

        </div>
      </section>
    `;
  }

  return `
    <section id="field-detail" class="field-detail section">

      <div class="background-outline-text field-detail-outline">
        ${field.name.toUpperCase()}
      </div>

      <div class="container">

        <!-- BACK -->

        <button
          type="button"
          class="btn btn-secondary field-back-button"
          data-action="back-career-bank"
        >
          <i class="fa-solid fa-arrow-left"></i>
          <span>Back to Career Bank</span>
        </button>

        <!-- HEADER -->

        <div class="field-detail-header">

          <div class="section-eyebrow">
            <span class="section-eyebrow-dot"></span>
            <span>${field.number} / ${field.name.toUpperCase()}</span>
          </div>

          <div class="field-detail-heading">

            <div class="field-detail-icon">
              <i class="${field.icon}"></i>
            </div>

            <div>

              <h1 class="section-title">
                ${field.name}
              </h1>

              <h2 class="field-detail-tagline">
                ${field.tagline}
              </h2>

              <p class="section-description">
                ${field.description}
              </p>

            </div>

          </div>

        </div>

        <!-- CORE FOCUS -->

        <section class="field-focus">

          <div class="field-focus-header">

            <span class="field-detail-label">
              CORE FOCUS
            </span>

            <span class="field-detail-count">
              ${field.focus.length} AREAS
            </span>

          </div>

          <div class="field-focus-list">

            ${field.focus
              .map(
                (item, index) => `
                  <div class="field-focus-item">

                    <span class="field-focus-number">
                      0${index + 1}
                    </span>

                    <span class="field-focus-name">
                      ${item}
                    </span>

                  </div>
                `,
              )
              .join("")}

          </div>

        </section>

        <!-- CAREER PATHWAYS -->

        <section class="field-pathways">

          <div class="field-pathways-header">

            <div>

              <span class="field-detail-label">
                CAREER PATHWAYS
              </span>

              <h2>
                Choose a path
                <span>that interests you.</span>
              </h2>

            </div>

            <span class="field-detail-count">
              ${field.pathways.length} PATHWAYS
            </span>

          </div>

          ${
            field.pathways.length
              ? `
                <div class="field-pathway-grid">

                  ${field.pathways
                    .map(
                      (path) => `
                        <article
                          class="field-pathway-card"
                          data-career-id="${path.id}"
                        >

                          <div class="field-pathway-top">

                            <span class="field-pathway-number">
                              ${path.number}
                            </span>

                            <span class="field-pathway-icon">
                              <i class="${path.icon}"></i>
                            </span>

                          </div>

                          <div class="field-pathway-body">

                            <h3>
                              ${path.name}
                            </h3>

                            <p>
                              ${path.description}
                            </p>

                          </div>

                          <div class="field-pathway-footer">

                            <div class="field-pathway-tags">

                              ${path.tags
                                .map(
                                  (tag) => `
                                    <span>${tag}</span>
                                  `,
                                )
                                .join("")}

                            </div>

                            <button
  type="button"
  class="field-pathway-action bookmark-btn${isBookmarked("career", path.id) ? " is-bookmarked" : ""}"
  data-action="toggle-bookmark"
  data-bookmark-type="career"
  data-bookmark-id="${path.id}"
  aria-label="${isBookmarked("career", path.id) ? "Remove" : "Save"} ${path.name}"
  aria-pressed="${isBookmarked("career", path.id)}"
>
  <i class="${
    isBookmarked("career", path.id)
      ? "fa-solid fa-bookmark"
      : "fa-regular fa-bookmark"
  }"></i>
</button>

                          </div>

                        </article>
                      `,
                    )
                    .join("")}

                </div>
              `
              : `
                <div class="glass-panel field-empty-state">

                  <span class="field-detail-label">
                    PATHWAYS COMING SOON
                  </span>

                  <h3>
                    We're building this direction.
                  </h3>

                  <p>
                    The ${field.name} section is ready for exploration.
                    Detailed career pathways will be added next.
                  </p>

                </div>
              `
          }

        </section>

        <!-- NEXT STEP -->

        <section class="field-detail-cta glass-panel">

          <div>

            <span class="field-detail-label">
              NEXT STEP
            </span>

            <h2>
              Explore where this
              <span>direction</span>
              can take you.
            </h2>

            <p>
              Compare pathways, understand the skills involved,
              and discover what might fit you.
            </p>

          </div>

          <button
            type="button"
            class="btn btn-primary"
            data-action="back-career-bank"
          >
            Explore Other Fields
            <i class="fa-solid fa-arrow-right"></i>
          </button>

        </section>

      </div>

    </section>
  `;
}

// FIELD DETAIL FUNCTIONALITY
function fieldDetailFunctionality() {
  const backButtons = document.querySelectorAll(
    '[data-action="back-career-bank"]',
  );

  // BACK TO CAREER BANK

  backButtons.forEach((button) => {
    button.addEventListener("click", () => {
      navigateTo("career-bank");
    });
  });

  // WHOLE CARD CLICK + BOOKMARK BUTTON
  const pathwayCards = document.querySelectorAll(".field-pathway-card");

  pathwayCards.forEach((card) => {
    card.addEventListener("click", (event) => {
      if (handleBookmarkButtonClick(event)) return;

      const careerId = card.dataset.careerId;

      if (!careerId) return;

      appState.selectedCareer = careerId;

      toggleBookmark("career", careerId);

      updateBookmarkButtons(careerId);
    });
  });

  updateBookmarkButtons();
}

// UPDATE BOOKMARK BUTTONS (career pathways)

function updateBookmarkButtons(careerId = null) {
  const buttons = document.querySelectorAll(
    '.field-pathway-action[data-action="toggle-bookmark"]',
  );

  buttons.forEach((button) => {
    const id = button.dataset.bookmarkId;

    if (careerId && id !== careerId) return;

    refreshBookmarkButton(button);
  });
}

function openCareerField(selectedField) {
  if (!selectedField) return;

  appState.selectedField = selectedField;

  navigateTo("field-detail", selectedField);
}

// HOME / HERO HTML

function getHomeHTML() {
  return `
    <section id="home" class="hero section">
        <div class="hero-background">
          <div class="hero-grid"></div>
          <div class="hero-orb hero-orb-one"></div>
          <div class="hero-orb hero-orb-two"></div>
          <div class="hero-noise"></div>
        </div>

        <div class="container hero-container">
          <div class="hero-intro">
            <div class="section-eyebrow hero-eyebrow">
              <span class="section-eyebrow-dot"></span>
              <span>Career Navigation System</span>
            </div>

            <h1 class="hero-title">
              <span class="hero-title-line"> Don't just </span>
              <span class="hero-title-line"> choose a career. </span>
              <strong class="hero-title-line">Find your<span class="hero-title-accent"> direction. </span></strong>
            </h1>
            <p class="hero-description">Your future isn't a single destination. Explore possibilities, understand your strengths, and discover the path that feels<span class="text-accent"> uniquely yours. </span></p>

            <!-- HERO ACTIONS -->
            <div class="hero-actions">
              <button type="button" class="btn btn-primary hero-main-btn" data-action="start-profile">
                <span> Begin Your Journey </span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>

          <!-- Hero path system -->
          <div class="hero-path-system">
            <div class="path-status glass-panel">
              <span class="path-status-label"> CURRENT POSITION </span>
              <strong> Where You Are Now </strong>
              <span class="path-status-number"> 01 / 04 </span>
            </div>

            <!-- PATH MAP -->
            <div class="path-map">
              <svg class="path-svg" viewBox="0 0 600 600" fill="none" aria-hidden="true">
                <path class="future-path path-main" d="M300 300 C160 250 130 130 260 90 C380 50 470 120 430 200"/>
                <path class="future-path path-branch-one" d="M300 300 C160 350 150 470 250 520"/>
                <path class="future-path path-branch-two" d="M300 300 C400 350 500 400 470 520"/>
              </svg>

              <!-- CENTER NODE -->
              <div class="path-center-node">
                <span class="node-ring"></span>
                <div class="node-core">
                  <span>YOU</span>
                </div>
              </div>

              <!-- DESTINATION 01 -->
              <div class="path-destination destination-tech">
                <span class="destination-icon">
                  <i class="fa-solid fa-code"></i>
                </span>
                <span class="destination-content">
                  <small>01</small>
                  <strong> Technology </strong>
                </span>
              </div>

              <!-- DESTINATION 02 -->
              <div class="path-destination destination-health">
                <span class="destination-icon">
                  <i class="fa-solid fa-heart-pulse"></i>
                </span>
                <span class="destination-content">
                  <small>02</small>
                  <strong> Healthcare </strong>
                </span>
              </div>

              <!-- DESTINATION 03 -->
              <div class="path-destination destination-business">
                <span class="destination-icon">
                  <i class="fa-solid fa-chart-line"></i>
                </span>
                <span class="destination-content">
                  <small>03</small>
                  <strong> Business </strong>
                </span>
              </div>

              <!-- DESTINATION 04 -->
              <div class="path-destination destination-creative">
                <span class="destination-icon">
                  <i class="fa-solid fa-wand-magic-sparkles"></i>
                </span>
                <span class="destination-content">
                  <small>04</small>
                  <strong> Creative </strong>
                </span>
              </div>
            </div>

            <!-- PATH PROGRESS -->
            <div class="path-progress">
              <span class="path-progress-label"> POSSIBILITY MAP </span>
              <div class="path-progress-line">
                <span class="progress-active"></span>
              </div>
              <span class="path-progress-count"> 4 PATHS </span>
            </div>
          </div>
        </div>

        <!-- User onboarding -->
        <div id="user-onboarding" class="user-onboarding" aria-hidden="true">
          <div class="onboarding-backdrop"></div>
          <div class="onboarding-panel glass-panel" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
            <!-- HEADER -->
            <div class="onboarding-header">
              <div>
                <span class="onboarding-kicker">LET'S PERSONALIZE YOUR JOURNEY</span>
                <h2 id="onboarding-title">Before we explore,<span>tell us who you are.</span></h2>
              </div>
              <button type="button" class="onboarding-close" data-action="close-profile" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
            </div>

            <!-- PROGRESS -->
            <div class="onboarding-progress">
              <span class="onboarding-step-number"> STEP 01 / 02 </span>
              <div class="onboarding-progress-line"><span></span></div>
            </div>

            <!-- STEP ONE -->
            <div class="onboarding-step active" data-step="1">
              <!-- USER NAME -->
              <div class="profile-question">
                <label for="username-input"> What should we call you? </label>
                <div class="profile-input-wrapper">
                  <span class="profile-input-icon"><i class="fa-solid fa-user"></i></span>
                  <input type="text" id="username-input" placeholder="Enter your name" autocomplete="name" maxlength="30" />
                </div>
              </div>

              <!-- USER TYPE -->
              <div class="profile-question">
                <span class="profile-question-label">
                  WHERE ARE YOU RIGHT NOW?
                </span>

                <div class="user-type-options">
                  <!-- STUDENT -->
                  <button type="button" class="user-type-card" data-user-type="student" >
                    <span class="user-type-number"> 01 </span>
                    <span class="user-type-icon">
                      <i class="fa-solid fa-graduation-cap"></i>
                    </span>
                    <span class="user-type-content">
                      <strong> Student </strong>
                      <small> Grades 8–12 </small>
                    </span>
                    <span class="user-type-arrow">
                      <i class="fa-solid fa-arrow-right"></i>
                    </span>
                  </button>

                  <!-- GRADUATE -->
                  <button type="button" class="user-type-card" data-user-type="graduate">
                    <span class="user-type-number"> 02 </span>
                    <span class="user-type-icon">
                      <i class="fa-solid fa-university"></i>
                    </span>
                    <span class="user-type-content">
                      <strong> Graduate </strong>
                      <small> Undergraduate / Postgraduate </small>
                    </span>
                    <span class="user-type-arrow">
                      <i class="fa-solid fa-arrow-right"></i>
                    </span>
                  </button>

                  <!-- PROFESSIONAL -->
                  <button type="button" class="user-type-card" data-user-type="professional">
                    <span class="user-type-number"> 03 </span>
                    <span class="user-type-icon">
                      <i class="fa-solid fa-briefcase"></i>
                    </span>
                    <span class="user-type-content">
                      <strong> Working Professional </strong>
                      <small> Professional / Career Changer </small>
                    </span>
                    <span class="user-type-arrow">
                      <i class="fa-solid fa-arrow-right"></i>
                    </span>
                  </button>
                </div>
              </div>

              <!-- CONTINUE -->
              <button type="button" id="profile-continue-btn" class="btn btn-primary profile-continue-btn" disabled>
                <span> Continue </span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>

            <!-- STEP TWO -->
            <div class="onboarding-step" data-step="2">
              <div class="profile-step-heading">
                <span class="onboarding-kicker"> ONE LAST DETAIL </span>
                <h3 id="profile-detail-title">Tell us a little more.</h3>
                <p id="profile-detail-description">This helps us tailor your journey.</p>
              </div>

              <!-- DYNAMIC OPTIONS -->
              <div id="profile-detail-options" class="profile-detail-options"></div>

              <div class="profile-step-actions">
                <button type="button" id="profile-back-btn" class="btn btn-secondary">
                  <i class="fa-solid fa-arrow-left"></i>
                  <span> Back </span>
                </button>
                <button type="button" id="profile-finish-btn" class="btn btn-primary" disabled>
                  <span> Build My Next Step </span>
                  <i class="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
  `;
}

// NAVBAR

function navbarFunctionality() {
  const clockChip = document.getElementById("clock-chip");
  const navInner = document.getElementById("nav-inner");
  const mainNav = document.getElementById("mainnav");
  const appHeader = document.getElementById("app-header");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");

  function updateClock() {
    const now = new Date();
    clockChip.textContent = now.toLocaleTimeString();
  }
  updateClock();
  setInterval(updateClock, 1000);

  function renderNavigation() {
    navInner.innerHTML = "";
    navItems.forEach((item, index) => {
      const navLink = document.createElement("a");
      navLink.href = `#${item.id}`;
      navLink.classList.add("nav-link");
      navLink.dataset.nav = item.id;
      navLink.innerHTML = `
            <span class="nav-index">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <span class="nav-label">
                ${item.label}
            </span>`;
      navInner.appendChild(navLink);
    });
  }
  renderNavigation();

  navInner.addEventListener("click", (e) => {
    const navLink = e.target.closest(".nav-link");
    if (!navLink) return;
    e.preventDefault();

    navigateTo(navLink.dataset.nav);

    appHeader.classList.remove("mobile-menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
  });

  appHeader.addEventListener("click", (e) => {
    const navTarget = e.target.closest("[data-nav]");
    if (!navTarget) return;
    if (navTarget.dataset.nav === "home") {
      e.preventDefault();
      navigateTo("home");
    }
  });

  function toggleMobileMenu() {
    appHeader.classList.toggle("mobile-menu-open");
    const isOpen = appHeader.classList.contains("mobile-menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", isOpen);
  }
  mobileMenuToggle.addEventListener("click", toggleMobileMenu);

  hideInternalNavigation();
}

// HERO FUNCTIONALITY

function heroFunctionality() {
  const heroButtons = document.querySelectorAll("#home [data-nav]");

  heroButtons.forEach((button) => {
    button.addEventListener("click", () => {
      console.log("Hero navigation:", button.dataset.nav);
    });
  });
}

// CAREER BANK FUNCTIONALITY

function careerBankFunctionality() {
  const careerData = {
    technology: {
      number: "01 / 06",
      name: "Technology",
      description:
        "Build the systems, tools and experiences that shape tomorrow.",
      icon: "fa-solid fa-code",
      paths: "12+ Paths",
      focus: "Logic + Creativity",
      outlook: "Growing",
    },
    healthcare: {
      number: "02 / 06",
      name: "Healthcare",
      description:
        "Improve lives through science, care and the systems that support human wellbeing.",
      icon: "fa-solid fa-heart-pulse",
      paths: "10+ Paths",
      focus: "Science + Care",
      outlook: "Growing",
    },
    business: {
      number: "03 / 06",
      name: "Business",
      description:
        "Build ideas, lead teams and create solutions that move organizations forward.",
      icon: "fa-solid fa-chart-line",
      paths: "15+ Paths",
      focus: "Strategy + Leadership",
      outlook: "Expanding",
    },
    engineering: {
      number: "04 / 06",
      name: "Engineering",
      description:
        "Design, build and improve the systems and structures that shape the world around us.",
      icon: "fa-solid fa-gears",
      paths: "14+ Paths",
      focus: "Math + Problem Solving",
      outlook: "Strong",
    },
    creative: {
      number: "05 / 06",
      name: "Creative",
      description:
        "Turn ideas, stories and imagination into experiences that connect with people.",
      icon: "fa-solid fa-wand-magic-sparkles",
      paths: "11+ Paths",
      focus: "Imagination + Expression",
      outlook: "Evolving",
    },
    "public-service": {
      number: "06 / 06",
      name: "Public Service",
      description:
        "Support communities, protect society and create meaningful change through service.",
      icon: "fa-solid fa-building-columns",
      paths: "9+ Paths",
      focus: "Service + Leadership",
      outlook: "Meaningful",
    },
  };

  const careerButtons = document.querySelectorAll(".career-field");
  const previewNumber = document.querySelector(".preview-number");
  const previewIcon = document.querySelector(".preview-icon i");
  const previewTitle = document.querySelector(".preview-content h3");
  const previewDescription = document.querySelector(".preview-content p");
  const previewStats = document.querySelectorAll(".preview-stat strong");
  const previewAction = document.querySelector(".preview-action");
  const careerBookmark = document.querySelector(".career-bookmark-btn");

  function updateCareerPreview(careerId) {
    const selectedCareer = careerData[careerId];
    if (!selectedCareer) return;

    careerButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.career === careerId);
    });

    previewNumber.textContent = selectedCareer.number;
    previewIcon.className = selectedCareer.icon;
    previewTitle.textContent = selectedCareer.name;
    previewDescription.textContent = selectedCareer.description;
    previewStats[0].textContent = selectedCareer.paths;
    previewStats[1].textContent = selectedCareer.focus;
    previewStats[2].textContent = selectedCareer.outlook;

    previewAction.innerHTML = `
      <span>Explore ${selectedCareer.name}</span>
      <i class="fa-solid fa-arrow-right"></i>
    `;
    previewAction.dataset.career = careerId;
    if (careerBookmark) {
      careerBookmark.dataset.career = careerId;
      const saved = isBookmarked("career", careerId);
      careerBookmark.classList.toggle("is-bookmarked", saved);
      careerBookmark.querySelector("i").className = saved
        ? "fa-solid fa-bookmark"
        : "fa-regular fa-bookmark";
      careerBookmark.querySelector("span").textContent = saved
        ? "Saved"
        : "Save";
    }
  }

  careerButtons.forEach((button) => {
    button.addEventListener("click", () => {
      updateCareerPreview(button.dataset.career);
    });
  });

  previewAction.addEventListener("click", () => {
    openCareerField(previewAction.dataset.career);
  });

  careerBookmark?.addEventListener("click", () => {
    const careerId = careerBookmark.dataset.career;
    if (!careerId) return;
    toggleBookmark("career", careerId);
    updateCareerPreview(careerId);
  });

  updateCareerPreview("technology");
}

// ONBOARDING — SHARED STATE

const profileData = {
  name: "",
  userType: "",
  detail: "",
};

const profileOptions = {
  student: {
    title: "What grade are you currently in?",
    description: "We'll use this to shape your educational exploration.",
    options: ["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"],
  },
  graduate: {
    title: "What stage are you at?",
    description: "Choose the stage that best represents where you are.",
    options: [
      "Undergraduate",
      "Postgraduate",
      "Recently Graduated",
      "Exploring Further Study",
    ],
  },
  professional: {
    title: "What describes your situation best?",
    description: "Tell us where you currently are in your career.",
    options: [
      "Building My Career",
      "Looking for a Career Change",
      "Upskilling",
      "Exploring New Opportunities",
    ],
  },
};

// ONBOARDING OPEN / CLOSE

function openOnboarding() {
  const onboarding = document.getElementById("user-onboarding");
  const onboardingBackdrop = document.querySelector(".onboarding-backdrop");
  const onboardingPanel = document.querySelector(".onboarding-panel");
  const appHeader = document.getElementById("app-header");
  if (!onboarding) return;

  onboarding.classList.add("active");
  onboarding.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // Hide navbar
  gsap.killTweensOf(appHeader);
  gsap.to(appHeader, {
    y: -30,
    opacity: 0,
    duration: 0.35,
    ease: "power3.in",
    pointerEvents: "none",
  });

  // Initial GSAP states
  gsap.set(onboardingBackdrop, { opacity: 0 });
  gsap.set(onboardingPanel, { opacity: 0, y: 50, scale: 0.96 });
  gsap.set(
    [
      ".onboarding-kicker",
      "#onboarding-title",
      ".onboarding-progress",
      ".profile-question",
      ".profile-continue-btn",
    ],
    { opacity: 0, y: 25 },
  );

  // Opening animation
  const tl = gsap.timeline();
  tl.to(onboardingBackdrop, { opacity: 1, duration: 0.45, ease: "power2.out" });
  tl.to(
    onboardingPanel,
    { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "expo.out" },
    "-=0.15",
  );
  tl.to(
    [".onboarding-kicker", "#onboarding-title"],
    { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out" },
    "-=0.4",
  );
  tl.to(
    ".onboarding-progress",
    { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
    "-=0.35",
  );
  tl.to(
    ".profile-question",
    { opacity: 1, y: 0, duration: 0.55, stagger: 0.12, ease: "power3.out" },
    "-=0.3",
  );
  tl.to(
    ".profile-continue-btn",
    { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
    "-=0.35",
  );
}

function closeOnboarding() {
  const onboarding = document.getElementById("user-onboarding");
  const onboardingBackdrop = document.querySelector(".onboarding-backdrop");
  const onboardingPanel = document.querySelector(".onboarding-panel");
  const appHeader = document.getElementById("app-header");
  if (!onboarding) return;

  const tl = gsap.timeline({
    onComplete: () => {
      onboarding.classList.remove("active");
      onboarding.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";

      gsap.set(appHeader, { y: -30 });
      gsap.to(appHeader, {
        y: 0,
        opacity: 1,
        duration: 0.55,
        ease: "expo.out",
        pointerEvents: "auto",
      });
    },
  });

  tl.to(onboardingPanel, {
    opacity: 0,
    y: 35,
    scale: 0.97,
    duration: 0.45,
    ease: "power3.in",
  });
  tl.to(
    onboardingBackdrop,
    { opacity: 0, duration: 0.35, ease: "power2.in" },
    "-=0.25",
  );
}

// ESCAPE KEY — attached ONCE, globally.

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const onboarding = document.getElementById("user-onboarding");
  if (onboarding && onboarding.classList.contains("active")) {
    closeOnboarding();
  }
});

// ONBOARDING FUNCTIONALITY

function onboardingFunctionality() {
  const onboardingBackdrop = document.querySelector(".onboarding-backdrop");
  const startProfileButtons = document.querySelectorAll(
    '[data-action="start-profile"]',
  );
  const closeProfileButton = document.querySelector(
    '[data-action="close-profile"]',
  );
  const usernameInput = document.getElementById("username-input");
  const userTypeCards = document.querySelectorAll(".user-type-card");
  const continueButton = document.getElementById("profile-continue-btn");
  const backButton = document.getElementById("profile-back-btn");
  const finishButton = document.getElementById("profile-finish-btn");
  const detailOptions = document.getElementById("profile-detail-options");
  const detailTitle = document.getElementById("profile-detail-title");
  const detailDescription = document.getElementById(
    "profile-detail-description",
  );
  const stepNumber = document.querySelector(".onboarding-step-number");
  const progressFill = document.querySelector(".onboarding-progress-line span");

  if (!onboardingBackdrop || !usernameInput) return; // safety guard

  function updateContinueButton() {
    const isNameValid = profileData.name.length >= 2;
    const hasUserType = profileData.userType !== "";
    continueButton.disabled = !isNameValid || !hasUserType;
  }

  function buildDetailOptions() {
    const data = profileOptions[profileData.userType];

    detailTitle.textContent = data.title;
    detailDescription.textContent = data.description;
    detailOptions.innerHTML = "";

    data.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "profile-detail-option";
      button.dataset.value = option;
      button.innerHTML = `
        <span class="detail-option-number">0${index + 1}</span>
        <span class="detail-option-name">${option}</span>
        <span class="detail-option-check"><i class="fa-solid fa-check"></i></span>
      `;
      detailOptions.appendChild(button);
    });

    const optionButtons = detailOptions.querySelectorAll(
      ".profile-detail-option",
    );
    optionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        optionButtons.forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");
        profileData.detail = button.dataset.value;
        finishButton.disabled = false;
      });
    });
  }

  function animateToStepTwo() {
    const stepOne = document.querySelector('.onboarding-step[data-step="1"]');
    const stepTwo = document.querySelector('.onboarding-step[data-step="2"]');

    const tl = gsap.timeline();

    tl.to(stepOne, { opacity: 0, x: -40, duration: 0.35, ease: "power3.in" });

    tl.call(() => {
      stepOne.classList.remove("active");
      stepTwo.classList.add("active");
      stepNumber.textContent = "STEP 02 / 02";
      gsap.set(stepTwo, { opacity: 0, x: 40 });
      gsap.set(progressFill, { width: "100%" });
    });

    tl.to(stepTwo, { opacity: 1, x: 0, duration: 0.6, ease: "expo.out" });
  }

  function animateBackToStepOne() {
    const stepOne = document.querySelector('.onboarding-step[data-step="1"]');
    const stepTwo = document.querySelector('.onboarding-step[data-step="2"]');

    const tl = gsap.timeline();

    tl.to(stepTwo, { opacity: 0, x: 40, duration: 0.35, ease: "power3.in" });

    tl.call(() => {
      stepTwo.classList.remove("active");
      stepOne.classList.add("active");
      stepNumber.textContent = "STEP 01 / 02";
      gsap.set(stepOne, { opacity: 0, x: -40 });
      gsap.to(progressFill, {
        width: "50%",
        duration: 0.4,
        ease: "power3.out",
      });
    });

    tl.to(stepOne, { opacity: 1, x: 0, duration: 0.6, ease: "expo.out" });
  }

  // OPEN
  startProfileButtons.forEach((button) => {
    button.addEventListener("click", openOnboarding);
  });

  // CLOSE
  closeProfileButton?.addEventListener("click", closeOnboarding);
  onboardingBackdrop.addEventListener("click", closeOnboarding);

  // SELECT USER TYPE
  userTypeCards.forEach((card) => {
    card.addEventListener("click", () => {
      userTypeCards.forEach((item) => item.classList.remove("selected"));
      card.classList.add("selected");
      profileData.userType = card.dataset.userType;
      updateContinueButton();
    });
  });

  // NAME INPUT
  usernameInput.addEventListener("input", () => {
    profileData.name = usernameInput.value.trim();
    updateContinueButton();
  });

  // GO TO STEP TWO
  continueButton.addEventListener("click", () => {
    if (!profileData.name || !profileData.userType) return;
    buildDetailOptions();
    animateToStepTwo();
  });

  // GO BACK TO STEP ONE
  backButton.addEventListener("click", animateBackToStepOne);

  // FINISH ONBOARDING
  finishButton.addEventListener("click", () => {
    if (!profileData.detail) return;

    console.log("User Profile:", profileData);

    // 1. Save profile
    localStorage.setItem("nextstepProfile", JSON.stringify(profileData));

    // 2. Update header user chip
    updateUserChip();

    // 3. Close onboarding
    closeOnboarding();

    // 4-7. Render Career Bank, show navbar/breadcrumb,
    //      set Career Bank active, scroll to top —
    //      all handled by navigateTo().
    setTimeout(() => {
      navigateTo("career-bank");
    }, 600);
  });
}

// USER CHIP
// (lives in the static header, outside #app-main

function updateUserChip() {
  const userChip = document.getElementById("user-chip");
  const userChipName = document.getElementById("user-chip-name");
  if (!profileData.name || !userChip || !userChipName) return;

  userChipName.textContent = profileData.name;
  userChip.classList.remove("hidden");

  gsap.fromTo(
    userChip,
    { opacity: 0, y: -10 },
    { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" },
  );
}

// FOOTER
function renderFooter() {
  const appFooter = document.getElementById("app-footer");
  if (!appFooter) return;

  const quickLinks = navItems.slice(0, 6);
  const moreLinks = navItems.slice(6);
  const year = new Date().getFullYear();

  appFooter.innerHTML = `
    <div class="container footer-inner">
      <div class="footer-top">

        <div class="footer-col footer-brand-block">
          <a href="#home" class="logo" data-nav="home">
            <span class="logo-mark">N</span>
            <span class="logo-text">NextStep<span>Navigator</span></span>
          </a>
          <p class="footer-tagline">Helping students explore careers, discover the right academic path and take the next step with confidence.</p>
          <div class="footer-social">
            <a href="javascript:void(0)" class="footer-social-link" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="javascript:void(0)" class="footer-social-link" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="javascript:void(0)" class="footer-social-link" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            <a href="javascript:void(0)" class="footer-social-link" aria-label="X / Twitter"><i class="fa-brands fa-x-twitter"></i></a>
          </div>
        </div>

        <div class="footer-col">
          <span class="footer-col-title">Explore</span>
          <ul class="footer-links">
            ${quickLinks
              .map(
                (item) => `
              <li><a href="#${item.id}" data-nav="${item.id}">${item.label}</a></li>
            `,
              )
              .join("")}
          </ul>
        </div>

        <div class="footer-col">
          <span class="footer-col-title">More</span>
          <ul class="footer-links">
            ${moreLinks
              .map(
                (item) => `
              <li><a href="#${item.id}" data-nav="${item.id}">${item.label}</a></li>
            `,
              )
              .join("")}
          </ul>
        </div>

        <div class="footer-col footer-contact-col">
          <span class="footer-col-title">Contact</span>
          <ul class="footer-contact">
            <li><i class="fa-solid fa-envelope"></i><span>support@nextstepnavigator.com</span></li>
            <li><i class="fa-solid fa-location-dot"></i><span>Karachi, Pakistan</span></li>
            <li><i class="fa-solid fa-clock"></i><span>Mon - Fri, 9am - 6pm</span></li>
          </ul>
        </div>

      </div>

      <div class="footer-bottom">
        <span>&copy; ${year} NextStep Navigator. All rights reserved.</span>
        <div class="footer-bottom-links">
          <a href="#about" data-nav="about">About</a>
          <a href="#contact" data-nav="contact">Contact</a>
          <a href="#feedback" data-nav="feedback">Feedback</a>
        </div>
      </div>
    </div>
  `;

  appFooter.addEventListener("click", (e) => {
    const navTarget = e.target.closest("[data-nav]");
    if (!navTarget) return;

    e.preventDefault();
    navigateTo(navTarget.dataset.nav);
  });
}

// RESTORE SAVED PROFILE
function loadSavedProfile() {
  const currentUser = readStorageJson("techwizz-current-user", {});
  const savedData = readStorageJson("nextstepProfile", {});
  if (!savedData || typeof savedData !== "object") return;

  profileData.name = currentUser.name || savedData.name || "";
  profileData.userType = savedData.userType || "";
  profileData.detail = savedData.detail || "";
  updateUserChip();
}

// START
navbarFunctionality();
loadSavedProfile();
renderFooter();

appState.bookmarks = getBookmarks();

renderPage("home");
