/* ==========================================================================
   Nutrition with Kritika — Interactive Website Behavior & Verified Content
   ========================================================================== */

(function () {
  "use strict";

  // 1. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // 2. Active Section Highlighting in Desktop Navigation
  const navLinks = document.querySelectorAll(".desktop-nav a");
  const sections = [...navLinks]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
              );
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // 3. The 6 Nutrition Rules Kritika Lives By (from pinned Feb 12, 2024 post)
  const rulesData = [
    {
      emoji: "🥚🫘",
      title: "1. Protein in most, if not all of my meals",
      body:
        "Anchoring meals with adequate protein (dal, tofu, paneer, yogurt, eggs, or lean meats) slows glucose absorption, keeps you satisfied longer, and supports muscle, metabolic, and hormonal health."
    },
    {
      emoji: "🥖🌾",
      title: "2. Whole-grain carbs for ~70% of meals, refined moderately",
      body:
        "No need to villainize carbs. Choosing whole grains like oats, millets, whole wheat roti, and brown rice for around 70% of meals boosts fiber and micronutrients while leaving room for simple carbs occasionally."
    },
    {
      emoji: "🍎🥦",
      title: "3. 4–5 portions of fruits & vegetables a day",
      body:
        "Usually 2 fruits and 2–3 different vegetables daily—aligned with WHO recommendations associated with lower risk of cardiovascular disease, certain cancers, and improved longevity."
    },
    {
      emoji: "🏷️🔍",
      title: "4. Reading nutrition labels thoughtfully",
      body:
        "Looking past front-of-pack health buzzwords to check real ingredient lists, added sugars, fiber, and protein per serving so everyday choices are genuinely informed."
    },
    {
      emoji: "🍪💛",
      title: "5. Not depriving myself of cravings",
      body:
        "Banning favorite foods backfires into binge cycles. Addressing daytime under-fuelling first and enjoying cravings mindfully builds a calm relationship with food."
    },
    {
      emoji: "✨🌱",
      title: "6. Not being strict with the rules above (Most Important!)",
      body:
        "Health is a lifetime commitment, not a 3-to-4-month diet. Flexibility around Rules 1–5 is the single biggest secret to actually sustaining them for years."
    }
  ];

  const rulePills = document.querySelectorAll(".rule-pill");
  const ruleEmoji = document.getElementById("ruleEmoji");
  const ruleHeading = document.getElementById("ruleHeading");
  const ruleBody = document.getElementById("ruleBody");
  const rulesStepBadge = document.getElementById("rulesStepBadge");

  rulePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const idx = Number(pill.dataset.rule);
      const item = rulesData[idx];
      if (!item) return;

      rulePills.forEach((p) => {
        p.classList.remove("active");
        p.setAttribute("aria-selected", "false");
      });
      pill.classList.add("active");
      pill.setAttribute("aria-selected", "true");

      ruleEmoji.textContent = item.emoji;
      ruleHeading.textContent = item.title;
      ruleBody.textContent = item.body;
      rulesStepBadge.textContent = `Rule ${idx + 1} of 6`;
    });
  });

  // 4. Interactive Intake Helper / Waitlist Brief Builder
  const clientGoal = document.getElementById("clientGoal");
  const dietPref = document.getElementById("dietPref");
  const timezone = document.getElementById("timezone");
  const biggestChallenge = document.getElementById("biggestChallenge");
  const motivationRange = document.getElementById("motivationRange");
  const motivationValue = document.getElementById("motivationValue");
  const flexConsent = document.getElementById("flexConsent");
  const summaryPreviewText = document.getElementById("summaryPreviewText");
  const copySummaryBtn = document.getElementById("copySummaryBtn");
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function updateSummary() {
    if (!summaryPreviewText) return;
    const score = motivationRange.value;
    motivationValue.textContent = `${score} / 10`;
    const flexText = flexConsent.checked
      ? "Comfortable with tweaking existing meals (no strict charts)."
      : "Wants to discuss meal structure during discovery call.";

    summaryPreviewText.textContent =
      `Goal: ${clientGoal.value} | Diet: ${dietPref.value} | Time zone: ${timezone.value} | Key challenge: ${biggestChallenge.value} | Motivation: ${score}/10 | Approach: ${flexText}`;
  }

  [clientGoal, dietPref, timezone, biggestChallenge, motivationRange, flexConsent].forEach(
    (el) => {
      if (el) el.addEventListener("input", updateSummary);
      if (el) el.addEventListener("change", updateSummary);
    }
  );
  updateSummary();

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener("click", async () => {
      const text = summaryPreviewText ? summaryPreviewText.textContent : "";
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Copied your consultation note! Paste it into the Google Form or DM.");
      } catch {
        showToast("Summary ready above—select and copy before opening the form.");
      }
    });
  }

  // 5. Interactive "The Eating Out Toolkit" (Tabs + 80/20 Meal Explorer)
  const tkTabs = document.querySelectorAll(".tk-tab");
  const tkPanels = {
    rule8020: document.getElementById("panel-rule8020"),
    cuisines: document.getElementById("panel-cuisines"),
    checklist: document.getElementById("panel-checklist")
  };

  tkTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tkTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      Object.entries(tkPanels).forEach(([key, panel]) => {
        if (!panel) return;
        const match = key === target;
        panel.classList.toggle("active", match);
        panel.hidden = !match;
      });
    });
  });

  const ratioBtns = document.querySelectorAll(".ratio-btn");
  const mealDotsContainer = document.getElementById("mealDots");
  const ratioHeadline = document.getElementById("ratioHeadline");
  const ratioSubtext = document.getElementById("ratioSubtext");

  function renderMealDots(pctNutritious) {
    if (!mealDotsContainer) return;
    const total = 21;
    const nutritiousCount = Math.round((pctNutritious / 100) * total);
    const flexCount = total - nutritiousCount;

    ratioHeadline.textContent = `${nutritiousCount} Nutritious Meals + ${flexCount} Flexible Meals`;
    ratioSubtext.textContent = `${pctNutritious}/${100 - pctNutritious} weekly split across 21 main meals (3 meals/day)`;

    mealDotsContainer.innerHTML = "";
    for (let i = 1; i <= total; i++) {
      const cell = document.createElement("div");
      const isNutritious = i <= nutritiousCount;
      cell.className = `meal-dot ${isNutritious ? "nutritious" : "flexible"}`;
      cell.title = isNutritious
        ? `Meal ${i}: Whole, balanced meal`
        : `Meal ${i}: Flexible dining out / treat`;
      cell.textContent = isNutritious ? `M${i}` : `★${i}`;
      mealDotsContainer.appendChild(cell);
    }
  }

  ratioBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      ratioBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderMealDots(Number(btn.dataset.ratio));
    });
  });
  renderMealDots(80);

  // 6. Real Verified Instagram Content from @nutritionwithkritika
  const postsData = [
    {
      category: "philosophy",
      tag: "Pinned · 1:1 Coaching",
      title: "You don’t need more discipline. You need a system.",
      date: "April 10, 2026",
      stats: "34 likes · 17 comments",
      url: "https://www.instagram.com/nutritionwithkritika/p/DW9P6pdmMHX/",
      excerpt:
        "Most people struggle not because they don't know what to eat, but because rigid plans fail on busy, low-motivation days.",
      fullBody:
        "You don’t need more discipline. You need a system that works for you.\n\nMost people don’t struggle because they don’t know what to eat. They struggle because they don’t know how to make it work in their real life.\n\nThat’s exactly what we focus on inside my coaching program: not perfect plans, and no extreme diets—but a structure that helps you stay consistent (even on busy, low-motivation days!).\n\nIf you’ve been starting over again and again, this is where that changes."
    },
    {
      category: "philosophy",
      tag: "Pinned · Welcome & Credentials",
      title: "Root-cause nutrition beyond the surface symptoms",
      date: "February 3, 2024",
      stats: "320 likes · 23 comments",
      url: "https://www.instagram.com/nutritionwithkritika/p/C25I0WBIOno/",
      excerpt:
        "BSc in Food & Nutrition (University of Delhi) + MSc Clinical Nutrition (London), helping people take charge sustainably.",
      fullBody:
        "Hello and welcome! I’m Kritika, a Clinical Nutritionist helping people take control of their health in a sustainable manner.\n\nEquipped with a BSc in Food and Nutrition from the University of Delhi, MSc Clinical Nutrition from London, and 3+ years of experience in India and UK, my approach goes beyond symptoms to truly heal and nourish.\n\nExpect root-cause analysis insights, strategies for weight management and disease prevention + management, practical holistic wellness habits, and evidence-based science."
    },
    {
      category: "cravings",
      tag: "Cravings & Blood Sugar",
      title: "Why you ‘lose control’ around food every evening",
      date: "July 10, 2026",
      stats: "31 likes · 8 comments",
      url: "https://www.instagram.com/nutritionwithkritika/p/DanNFX4mg0C/",
      excerpt:
        "Before blaming willpower for nighttime cravings, check whether your body has been under-fuelled all day.",
      fullBody:
        "They call it lack of discipline / willpower. I call it a body that’s been under-fuelled all day.\n\nWhen meals are skipped or too light earlier in the day, blood sugar and satiety hormones push harder for fast energy at night.\n\nSometimes the answer is simple: eating enough, CONSISTENTLY :)"
    },
    {
      category: "women",
      tag: "Hormone Routine · Collab",
      title: "Your Hormones Want A Routine (20s & 30s)",
      date: "July 10, 2026",
      stats: "41 likes · 9 comments",
      url: "https://www.instagram.com/decodingdraupadi/p/Dam0_bWSfPF/",
      excerpt:
        "Most women don't experience it as a 'hormone problem'—they feel it as 'why do I feel off and have no idea why?'",
      fullBody:
        "You know your body is trying to tell you something. You just don't always know how to listen.\n\nMost women don't experience hormone imbalances clinically at first—they experience them as 'why do I feel off and have no idea why.'\n\nIn this live session with @decodingdraupadi, Kritika walks through how everyday food, sleep, stress, and movement choices quietly shape your hormones—and why the fix is rarely a strict diet, it's a sustainable habit."
    },
    {
      category: "women",
      tag: "Gut Health Reel",
      title: "Gut issues aren’t ONLY about what you eat",
      date: "June 30, 2026",
      stats: "81 likes · 19 comments",
      url: "https://www.instagram.com/nutritionwithkritika/reel/DaNt7ogCR9K/",
      excerpt:
        "The gut–mind connection and shifting into 'rest and digest' matter just as much as eliminating foods.",
      fullBody:
        "You need to hear this if you’ve been struggling with gut issues: sometimes it’s not JUST about what you eat :)\n\nStress, rushed meals, sleep quality, and nervous system regulation directly influence digestive motility, sensitivity, and bloating. Supporting your gut–mind connection (#RestAndDigest) is often the missing link."
    },
    {
      category: "philosophy",
      tag: "Behavior Science · WHO",
      title: "Knowing isn’t the same as doing (5-a-day & AI)",
      date: "July 31, 2026",
      stats: "35 likes · 3 comments",
      url: "https://www.instagram.com/nutritionwithkritika/reel/DbdCc63iCuY/",
      excerpt:
        "Information is everywhere—actually building daily portions (~2 fruit + 3 veggies) takes behavior change.",
      fullBody:
        "AI can never replace clinical habit coaching—because most people already know fruits and vegetables are good for them, yet intake stays far below recommendations.\n\nEating around 5 servings (~2 of fruit and 3 of vegetables) per day is associated with lower risk of cardiovascular disease, certain cancers, and premature mortality (WHO evidence). Real change happens in translating knowledge into daily routines."
    },
    {
      category: "women",
      tag: "Midlife & Bone Health",
      title: "6 Habits to support moms in perimenopause & menopause",
      date: "May 9, 2026",
      stats: "49 likes · 6 comments",
      url: "https://www.instagram.com/nutritionwithkritika/p/DYHrN4lmp6-/",
      excerpt:
        "Stop normalizing fatigue, body aches, sleep dips, and low energy during midlife transitions.",
      fullBody:
        "Our mothers spend years reminding us to eat better, rest more, and take care of ourselves—yet somewhere along the way, many women start normalizing their own fatigue, poor sleep, body aches, mood shifts, weight fluctuations, and low energy during perimenopause and menopause.\n\nSmall, evidence-based daily nutrition and bone/strength habits can genuinely transform energy and longevity through midlife."
    },
    {
      category: "cravings",
      tag: "The Whole Truth Collab",
      title: "Blood Sugar 101: Energy crashes & metabolic health",
      date: "July 30, 2026",
      stats: "29 likes · 9 comments",
      url: "https://www.instagram.com/nutritionwithkritika/p/Dba4s0Lis_d/",
      excerpt:
        "Interactive Seeker Session unpacking practical, non-restrictive tools for steady blood glucose and calmer cravings.",
      fullBody:
        "Collaborating with The Whole Truth for an interactive Seeker Session on understanding and supporting your blood sugar for better daytime energy, fewer cravings, and long-term metabolic health—designed for anyone tired of restrictive rules who wants practical, evidence-based tools they can actually implement."
    },
    {
      category: "philosophy",
      tag: "Pinned · Clinical Rules",
      title: "Nutrition myths & the 6 rules Kritika lives by",
      date: "February 12, 2024",
      stats: "177 likes · 17 comments",
      url: "https://www.instagram.com/nutritionwithkritika/p/C3P9T49NOX3/",
      excerpt:
        "Social media influencers often share nutrition trends without evidence—here is how a Clinical Nutritionist eats.",
      fullBody:
        "Nutrition is much more nuanced than social media trends suggest—there is no one-size-fits-all.\n\nBefore making any change, ask yourself: For how long can I sustain this? Health is a lifetime commitment, not a 3-to-4-month diet.\n\n1. Protein in most meals\n2. Whole-grain carbs ~70% of meals\n3. 4–5 portions of fruits & veg daily\n4. Reading nutrition labels\n5. Not depriving cravings\n6. Not being strict with the rules above!"
    }
  ];

  const insightsGrid = document.getElementById("insightsGrid");
  const filterChips = document.querySelectorAll(".filter-chip");
  const postModal = document.getElementById("postModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalTag = document.getElementById("modalTag");
  const modalDate = document.getElementById("modalDate");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalStats = document.getElementById("modalStats");
  const modalOriginalLink = document.getElementById("modalOriginalLink");
  let lastFocusedTrigger = null;

  function openPostModal(post, triggerEl) {
    lastFocusedTrigger = triggerEl || document.activeElement;
    modalTag.textContent = post.tag;
    modalDate.textContent = post.date;
    modalTitle.textContent = post.title;
    modalBody.textContent = post.fullBody;
    modalStats.textContent = post.stats;
    modalOriginalLink.href = post.url;
    postModal.hidden = false;
    postModal.setAttribute("aria-hidden", "false");
    modalCloseBtn.focus();
  }

  function closePostModal() {
    postModal.hidden = true;
    postModal.setAttribute("aria-hidden", "true");
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  if (modalCloseBtn && postModal) {
    modalCloseBtn.addEventListener("click", closePostModal);
    postModal.addEventListener("click", (e) => {
      if (e.target === postModal) closePostModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !postModal.hidden) closePostModal();
    });
  }

  function renderPosts(filterKey) {
    if (!insightsGrid) return;
    const filtered =
      filterKey === "all"
        ? postsData
        : postsData.filter((p) => p.category === filterKey);

    insightsGrid.innerHTML = "";
    filtered.forEach((post) => {
      const card = document.createElement("article");
      card.className = "insight-card";
      card.innerHTML = `
        <div class="insight-top">
          <span class="ws-pill">${post.tag}</span>
          <span class="insight-date">${post.date}</span>
        </div>
        <h3>${post.title}</h3>
        <p class="insight-excerpt">${post.excerpt}</p>
        <div class="insight-foot">
          <span>${post.stats}</span>
          <button type="button" class="read-post-btn">Read full note →</button>
        </div>
      `;
      card.querySelector(".read-post-btn").addEventListener("click", (e) => {
        openPostModal(post, e.currentTarget);
      });
      insightsGrid.appendChild(card);
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderPosts(chip.dataset.filter);
    });
  });
  renderPosts("all");

  // 7. FAQ Accordion
  const accTriggers = document.querySelectorAll(".acc-trigger");
  accTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      const content = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!isExpanded));
      if (content) content.hidden = isExpanded;
    });
  });

  // 8. Footer Year & Scroll Reveal Animations
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const revObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
