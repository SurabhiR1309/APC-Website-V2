
// how we work

/* =========================================
   AKSHAR PROCESS NAVIGATION
   SINGLE CONTROLLER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const section = document.querySelector("#ak-how-we-work");

  if (!section || section.dataset.ready === "true") return;

  section.dataset.ready = "true";


  /* =========================================
     ELEMENTS
  ========================================= */

  const nodes = [...section.querySelectorAll(".ak-flow-node")];

  const rail = section.querySelector("#akFlowProgress");

  const info = section.querySelector("#akFlowInfo");

  const number = section.querySelector("#akInfoNumber");
  const tag = section.querySelector("#akInfoTag");
  const title = section.querySelector("#akInfoTitle");
  const description = section.querySelector("#akInfoDescription");

  const points = section.querySelector("#akInfoPoints");

  const progressNumber = section.querySelector("#akInfoProgressNumber");
  const progressBar = section.querySelector("#akInfoProgressBar");

  const previous = section.querySelector("#akFlowPrev");
  const next = section.querySelector("#akFlowNext");


  /* =========================================
     PROCESS CONTENT
     ORIGINAL CONTENT PRESERVED
  ========================================= */

  const data = [

    {
      tag: "STEP ONE · UNDERSTANDING",

      title: "Requirement Decoding",

      description:
        "Every successful placement begins with clarity. We understand your organisation's hiring requirements, department, designation, experience expectations, budget and urgency before initiating the search.",

      points: [
        "Department & designation",
        "Salary budget",
        "Experience requirements",
        "Hiring urgency"
      ]
    },

    {
      tag: "STEP TWO · DISCOVERY",

      title: "Target Mapping",

      description:
        "We identify relevant talent through our candidate database, professional portals, specialist networks and focused outreach. Our search is aligned with the role, industry and location.",

      points: [
        "Candidate database",
        "Professional portals",
        "Specialist networks",
        "Targeted outreach"
      ]
    },

    {
      tag: "STEP THREE · EVALUATION",

      title: "Candidate Validation",

      description:
        "We evaluate each candidate for qualifications, relevant experience, eligibility, salary expectations and suitability. This ensures that only relevant and credible profiles move forward.",

      points: [
        "Qualification verification",
        "Experience assessment",
        "Salary alignment",
        "Joining feasibility"
      ]
    },

    {
      tag: "STEP FOUR · PRESENTATION",

      title: "Shortlist Pack",

      description:
        "We present a focused shortlist of the most suitable candidates, supported by updated CVs, screening notes and availability or joining probability to help your team make informed decisions.",

      points: [
        "Top 3–5 candidates",
        "Updated CVs",
        "Screening notes",
        "Joining probability"
      ]
    },

    {
      tag: "STEP FIVE · DELIVERY",

      title: "Joining & Follow-up",

      description:
        "We coordinate interview feedback, offer discussions, documentation and joining. Our follow-up continues after onboarding to support a smooth transition and successful recruitment closure.",

      points: [
        "Offer coordination",
        "Document checks",
        "Joining support",
        "90-day follow-ups"
      ]
    }

  ];


  /* =========================================
     STATE
  ========================================= */

  let current = 0;

  let animationTimer;


  /* =========================================
     RESPONSIVE PROGRESS RAIL
  ========================================= */

  function updateRail(index) {

    const percent = (index / (nodes.length - 1)) * 100;

    if (window.innerWidth <= 650) {

      rail.style.width = "100%";
      rail.style.height = percent + "%";

    } else {

      rail.style.height = "100%";
      rail.style.width = percent + "%";

    }

  }


  /* =========================================
     SELECT PROCESS STEP
  ========================================= */

  function selectStep(index) {

    index = Math.max(0, Math.min(index, data.length - 1));

    if (current === index && section.dataset.initialized === "true") {
      return;
    }

    current = index;

    const step = data[current];

    const formatted = String(current + 1).padStart(2, "0");

    const percent = Math.round(((current + 1) / data.length) * 100);


    /* -----------------------------------------
       UPDATE COLOUR THEME
    ----------------------------------------- */

    section.dataset.step = String(current);


    /* -----------------------------------------
       UPDATE ACTIVE NODES
    ----------------------------------------- */

    nodes.forEach((node, i) => {

      const active = i === current;

      node.classList.toggle("active", active);

      node.setAttribute(
        "aria-pressed",
        active ? "true" : "false"
      );

    });


    /* -----------------------------------------
       PANEL ANIMATION
    ----------------------------------------- */

    clearTimeout(animationTimer);

    info.classList.remove("is-changing");

    void info.offsetWidth;

    info.classList.add("is-changing");


    /* -----------------------------------------
       UPDATE TEXT
    ----------------------------------------- */

    number.textContent = formatted;

    tag.textContent = step.tag;

    title.textContent = step.title;

    description.textContent = step.description;


    /* -----------------------------------------
       UPDATE POINTS
    ----------------------------------------- */

    points.replaceChildren();

    step.points.forEach(item => {

      const chip = document.createElement("span");

      chip.textContent = item;

      points.appendChild(chip);

    });


    /* -----------------------------------------
       UPDATE PERCENTAGE
    ----------------------------------------- */

    progressNumber.textContent = percent;

    progressBar.style.width = percent + "%";


    /* -----------------------------------------
       BUTTON STATES
    ----------------------------------------- */

    previous.disabled = current === 0;

    next.disabled = current === data.length - 1;


    /* -----------------------------------------
       UPDATE JOURNEY RAIL
    ----------------------------------------- */

    updateRail(current);


    section.dataset.initialized = "true";


    /* -----------------------------------------
       REMOVE TRANSITION CLASS
    ----------------------------------------- */

    animationTimer = setTimeout(() => {

      info.classList.remove("is-changing");

    }, 600);

  }


  /* =========================================
     NODE CLICK EVENTS
  ========================================= */

  nodes.forEach((node, index) => {

    node.addEventListener("click", function () {

      selectStep(index);

    });

  });


  /* =========================================
     PREVIOUS BUTTON
  ========================================= */

  previous.addEventListener("click", function () {

    if (current > 0) {

      selectStep(current - 1);

    }

  });


  /* =========================================
     NEXT BUTTON
  ========================================= */

  next.addEventListener("click", function () {

    if (current < data.length - 1) {

      selectStep(current + 1);

    }

  });


  /* =========================================
     KEYBOARD NAVIGATION
  ========================================= */

  section.addEventListener("keydown", function (event) {

    if (
      event.target.closest("button") &&
      (event.key === "ArrowRight" || event.key === "ArrowLeft")
    ) {

      event.preventDefault();

      if (event.key === "ArrowRight") {

        selectStep(current + 1);

      }

      if (event.key === "ArrowLeft") {

        selectStep(current - 1);

      }

    }

  });


  /* =========================================
     RESPONSIVE RESIZE
  ========================================= */

  let resizeTimer;

  window.addEventListener("resize", function () {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(function () {

      updateRail(current);

    }, 120);

  });


  /* =========================================
     INITIALISE
  ========================================= */

  selectStep(0);

});



