(() => {
  // 1. Bilingual Dictionary (EN / বাংলা)
  const i18n = {
    en: {
      brand_sub: "& Logistics · Rangpur",
      nav_services: "Services",
      nav_portfolio: "Portfolio",
      nav_blinds: "Blinds Studio",
      nav_estimator: "Cost Estimator",
      nav_social: "FB Updates",
      nav_contact: "Contact",
      nav_book: "Book Now",
      hero_badge: "১০ বছরের অভিজ্ঞতা · 10+ Years of Excellence",
      hero_title: "Affordable, Ultra-Modern & Tasteful Interior Solutions",
      hero_subtitle: "Complete interior design, custom cabinetry, acoustic conference rooms, zebra window blinds & logistics — trusted across Rangpur, Dhaka, Rajshahi & Chattogram.",
      hero_cta_primary: "Calculate Instant Estimate",
      hero_cta_secondary: "Explore Our Work",
      stat_years: "Years Experience",
      stat_followers: "Facebook Community",
      stat_divisions: "Divisions Served",
      stat_booking: "Online Booking",
      trust_hq: "Rangpur Studio",
      trust_area: "Service Coverage",
      trust_hotline: "Direct Hotline",
      services_eyebrow: "What We Do",
      services_title: "End-to-End Interior & Logistics Expertise",
      services_desc: "From concept 3D planning to on-site carpentry, acoustic ceilings, and nationwide logistics—crafted with precision and budget transparency.",
      srv_1_title: "Conference & Corporate Rooms",
      srv_1_desc: "Geometric acoustic gypsum ceilings, recessed LED lighting, projector integration, and custom U-shaped boardroom tables.",
      srv_2_title: "Executive Office Interiors",
      srv_2_desc: "Glossy wood-tone wall paneling, oval & circular cove LED ceilings, built-in display shelving, and ergonomic workspaces.",
      srv_3_title: "Residential & Custom Carpentry",
      srv_3_desc: "Modern TV unit walls, full-height laminate wardrobes, modular kitchens, carved timber doors, and complete home fit-outs.",
      srv_4_title: "Zebra & Roller Window Blinds",
      srv_4_desc: "Dual-layer day-and-night zebra blinds with 10+ imported textured fabric swatches for homes, clinics, and offices.",
      port_eyebrow: "Real Projects",
      port_title: "Crafted Spaces & On-Site Execution",
      port_desc: "Filter through our featured interior installations, carpentry fit-outs, and zebra blind projects. Click any card for full details.",
      flt_all: "All Projects",
      flt_office: "Conference & Office",
      flt_carpentry: "Carpentry & Fit-Out",
      flt_blinds: "Zebra Blinds",
      blinds_eyebrow: "Interactive Studio",
      blinds_title: "Zebra Blinds Fabric & Light Preview",
      blinds_desc: "Inspired by our extensive Rangpur swatch catalog—pick a fabric tone and adjust the daylight louver slider to preview how it transforms your room.",
      blinds_select_fabric: "1. Choose Fabric Swatch:",
      blinds_light_ctrl: "2. Louver Alignment (Daylight ↔ Privacy):",
      blinds_selected: "Selected Fabric",
      blinds_best_for: "Best Suited For",
      est_eyebrow: "Budget Planner",
      est_title: "Instant Interior Cost Estimator",
      est_desc: "Get a transparent ballpark estimate in BDT (৳) before booking your site visit in Rangpur, Dhaka, Rajshahi, or Chattogram.",
      est_space: "Space Type",
      est_area: "Approximate Area (Sq. Ft.)",
      est_tier: "Finish Tier",
      est_result_label: "Estimated Project Range",
      est_note: "*Includes design consultation, material estimation & installation. Final quote depends on site measurement.",
      est_wa_btn: "Send Estimate on WhatsApp",
      est_form_btn: "Book Free Site Visit",
      fb_eyebrow: "From Our Facebook Page",
      fb_title: "Recent Highlights & Community",
      cnt_eyebrow: "Get In Touch",
      cnt_title: "Book Your Online Consultation",
      cnt_desc: "Always open for online booking. Visit our Rangpur studio or reach us directly via phone or WhatsApp.",
      form_title: "Request a Free Consultation",
      form_name: "Your Name *",
      form_phone: "Phone / WhatsApp *",
      form_div: "Division",
      form_srv: "Service Needed",
      form_notes: "Project Details / Approx. Size",
      form_submit: "Confirm Online Booking",
      form_wa: "Send Directly via WhatsApp"
    },
    bn: {
      brand_sub: "ও লজিস্টিকস · রংপুর",
      nav_services: "সেবাসমূহ",
      nav_portfolio: "প্রজেক্ট",
      nav_blinds: "ব্লাইন্ডস স্টুডিও",
      nav_estimator: "খরচ হিসাব",
      nav_social: "ফেসবুক আপডেট",
      nav_contact: "যোগাযোগ",
      nav_book: "বুকিং দিন",
      hero_badge: "১০ বছরের অভিজ্ঞতা · বিশ্বস্ত ইন্টেরিয়র ও লজিস্টিক সেবা",
      hero_title: "স্বল্প খরচে অত্যাধুনিক ও রুচিশীল ইন্টেরিয়র ডিজাইনের সহজ সমাধান",
      hero_subtitle: "শতভাগ আস্থা, নির্ভরতা ও পেশাদারিত্বে — রংপুর, ঢাকা, রাজশাহী ও চট্টগ্রাম বিভাগে ইন্টেরিয়র ডিজাইন, কাস্টম কার্পেন্ট্রি, জেব্রা ব্লাইন্ডস ও লজিস্টিক সেবা।",
      hero_cta_primary: "খরচের হিসাব দেখুন",
      hero_cta_secondary: "আমাদের কাজ দেখুন",
      stat_years: "বছরের অভিজ্ঞতা",
      stat_followers: "ফেসবুক ফলোয়ার",
      stat_divisions: "বিভাগে সেবা",
      stat_booking: "অনলাইন বুকিং",
      trust_hq: "রংপুর স্টুডিও",
      trust_area: "সেবা এলাকা",
      trust_hotline: "সরাসরি হটলাইন",
      services_eyebrow: "আমাদের সেবাসমূহ",
      services_title: "সম্পূর্ণ ইন্টেরিয়র ডিজাইন ও লজিস্টিক সমাধান",
      services_desc: "থ্রিডি প্ল্যানিং থেকে শুরু করে অন-সাইট কার্পেন্ট্রি, অ্যাকোস্টিক সিলিং এবং দ্রুত ডেলিভারি ও ইনস্টলেশন।",
      srv_1_title: "কনফারেন্স ও কর্পোরেট রুম",
      srv_1_desc: "জিওমেট্রিক অ্যাকোস্টিক জিপসাম সিলিং, রিসেসড এলইডি লাইটিং, প্রজেক্টর সেটআপ ও কাস্টম বোর্ডরুম টেবিল।",
      srv_2_title: "এক্সিকিউটিভ অফিস ইন্টেরিয়র",
      srv_2_desc: "গ্লসি উড-টোন ওয়াল প্যানেলিং, ওভাল ও সার্কুলার কোভ এলইডি সিলিং এবং আধুনিক বিল্ট-ইন ক্যাবিনেট।",
      srv_3_title: "বাসাবাড়ি ও কাস্টম কার্পেন্ট্রি",
      srv_3_desc: "আধুনিক টিভি ওয়াল ইউনিট, ফুল-হাইট ওয়ারড্রোব, মডুলার কিচেন, কাঠের দরজা এবং সম্পূর্ণ হোম ইন্টেরিয়র।",
      srv_4_title: "জেব্রা ও রোলার উইন্ডো ব্লাইন্ডস",
      srv_4_desc: "বাসা, ক্লিনিক ও অফিসের জন্য ১০+ ইমপোর্টেড ফেব্রিক সোয়াচসহ ডে-এন্ড-নাইট জেব্রা ব্লাইন্ডস।",
      port_eyebrow: "বাস্তব প্রজেক্ট",
      port_title: "আমাদের সম্পন্ন ও চলমান কাজসমূহ",
      port_desc: "ক্যাটাগরি অনুযায়ী আমাদের ইন্টেরিয়র, কার্পেন্ট্রি ও জেব্রা ব্লাইন্ডস প্রজেক্ট দেখুন। বিস্তারিত জানতে কার্ডে ক্লিক করুন।",
      flt_all: "সব প্রজেক্ট",
      flt_office: "কনফারেন্স ও অফিস",
      flt_carpentry: "কার্পেন্ট্রি ও ফিট-আউট",
      flt_blinds: "জেব্রা ব্লাইন্ডস",
      blinds_eyebrow: "ইন্টারেক্টিভ স্টুডিও",
      blinds_title: "জেব্রা ব্লাইন্ডস ফেব্রিক ও লাইট প্রিভিউ",
      blinds_desc: "রংপুরে আমাদের বিশাল সোয়াচ ক্যাটালগ থেকে পছন্দের রঙ বেছে নিন এবং স্লাইডার দিয়ে আলো ও প্রাইভেসি পরীক্ষা করুন।",
      blinds_select_fabric: "১. ফেব্রিক সোয়াচ পছন্দ করুন:",
      blinds_light_ctrl: "২. লুভার অ্যালাইনমেন্ট (আলো ↔ প্রাইভেসি):",
      blinds_selected: "নির্বাচিত ফেব্রিক",
      blinds_best_for: "সবচেয়ে উপযোগী",
      est_eyebrow: "বাজেট প্ল্যানার",
      est_title: "তাৎক্ষণিক ইন্টেরিয়র খরচ হিসাব",
      est_desc: "রংপুর, ঢাকা, রাজশাহী বা চট্টগ্রামে সাইট ভিজিট বুক করার আগেই আনুমানিক বাজেট জেনে নিন।",
      est_space: "স্পেসের ধরন",
      est_area: "আনুমানিক আয়তন (স্কয়ার ফিট)",
      est_tier: "ফিনিশ কোয়ালিটি",
      est_result_label: "আনুমানিক প্রজেক্ট বাজেট",
      est_note: "*ডিজাইন পরামর্শ, ম্যাটেরিয়াল ও ইনস্টলেশন অন্তর্ভুক্ত। চূড়ান্ত কোটেশন সাইট মেজারমেন্টের উপর নির্ভরশীল।",
      est_wa_btn: "হোয়াটসঅ্যাপে এস্টিমেট পাঠান",
      est_form_btn: "ফ্রি সাইট ভিজিট বুক করুন",
      fb_eyebrow: "ফেসবুক পেজ থেকে",
      fb_title: "সাম্প্রতিক আপডেট ও কমিউনিটি",
      cnt_eyebrow: "যোগাযোগ করুন",
      cnt_title: "অনলাইন কনসালটেশন বুক করুন",
      cnt_desc: "অনলাইন বুকিং সবসময় খোলা। রংপুর স্টুডিওতে আসুন অথবা ফোন ও হোয়াটসঅ্যাপে সরাসরি কথা বলুন।",
      form_title: "ফ্রি কনসালটেশন রিকোয়েস্ট",
      form_name: "আপনার নাম *",
      form_phone: "ফোন / হোয়াটসঅ্যাপ *",
      form_div: "বিভাগ",
      form_srv: "প্রয়োজনীয় সেবা",
      form_notes: "প্রজেক্টের বিবরণ / আনুমানিক সাইজ",
      form_submit: "অনলাইন বুকিং কনফার্ম করুন",
      form_wa: "সরাসরি হোয়াটসঅ্যাপে পাঠান"
    }
  };

  let currentLang = "en";
  const langToggle = document.getElementById("langToggle");
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "bn" : "en";
    document.documentElement.setAttribute("data-lang", currentLang);
    document.querySelectorAll(".lang-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.langOpt === currentLang);
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (i18n[currentLang][key]) {
        el.textContent = i18n[currentLang][key];
      }
    });
  });

  // 2. Mobile Navigation Drawer
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Portfolio Data, Filtering & Lightbox
  const projects = [
    {
      id: 1,
      category: "office",
      badge: "Conference & Office",
      serviceValue: "Conference Room",
      title: "Modern Corporate Conference Room",
      img: "assets/proj-conference.jpg",
      desc: "Geometric acoustic gypsum ceiling with recessed LED panels, ceiling-mounted projector, wood accent walls & U-shaped white conference table."
    },
    {
      id: 2,
      category: "office",
      badge: "Executive Office",
      serviceValue: "Executive Office",
      title: "Wood-Paneled Executive Cabin",
      img: "assets/proj-office.jpg",
      desc: "Glossy wood-tone wall cladding, circular cove LED false ceiling with spotlights, and built-in display cabinetry."
    },
    {
      id: 3,
      category: "carpentry",
      badge: "Carpentry & Fit-Out",
      serviceValue: "Custom Carpentry & Logistics",
      title: "On-Site Custom Wardrobe & Wall Fit-Out",
      img: "assets/proj-carpentry.jpg",
      desc: "Skilled on-site carpentry execution in Rangpur: white laminate wardrobes, warm timber wall panels, and spotlight ceiling integration."
    },
    {
      id: 4,
      category: "blinds",
      badge: "Zebra Blinds",
      serviceValue: "Zebra Window Blinds",
      title: "Living Space Dual-Layer Zebra Blinds",
      img: "assets/proj-blinds.jpg",
      desc: "Custom-fitted day-and-night zebra roller blinds delivering smooth daylight control and modern privacy for residential & clinic windows."
    },
    {
      id: 5,
      category: "blinds",
      badge: "Fabric Catalog",
      serviceValue: "Zebra Window Blinds",
      title: "Imported Textured Swatch Collection",
      img: "assets/proj-swatch.jpg",
      desc: "Extensive swatch book featuring charcoal, taupe, cream, espresso, and burgundy woven fabrics available for on-site selection."
    },
    {
      id: 6,
      category: "office",
      badge: "Signature Lounge",
      serviceValue: "Residential Interior",
      title: "Fluted Wood & Brass Concept Lounge",
      img: "assets/hero-interior.jpg",
      desc: "Signature HAAD aesthetic combining warm fluted timber, recessed cove illumination, deep teal upholstery, and brass accents."
    }
  ];

  const portfolioGrid = document.getElementById("portfolioGrid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCat = document.getElementById("lightboxCat");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxInquiryBtn = document.getElementById("lightboxInquiryBtn");
  let activeLightboxService = "Residential Interior";

  function renderPortfolio(filter = "all") {
    const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);
    portfolioGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="portfolio-card" data-id="${p.id}" tabindex="0" role="button" aria-label="View ${p.title}">
        <div class="portfolio-thumb">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
          <span class="portfolio-badge">${p.badge}</span>
        </div>
        <div class="portfolio-body">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
        </div>
      </article>`
      )
      .join("");

    portfolioGrid.querySelectorAll(".portfolio-card").forEach((card) => {
      const openCard = () => {
        const proj = projects.find((item) => item.id === Number(card.dataset.id));
        if (!proj) return;
        lightboxImg.src = proj.img;
        lightboxImg.alt = proj.title;
        lightboxCat.textContent = proj.badge;
        lightboxTitle.textContent = proj.title;
        lightboxDesc.textContent = proj.desc;
        activeLightboxService = proj.serviceValue;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      };
      card.addEventListener("click", openCard);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCard();
        }
      });
    });
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPortfolio(btn.dataset.filter);
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
  document.getElementById("lightboxCloseBtn").addEventListener("click", closeLightbox);
  document.getElementById("lightboxCloseBg").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });

  lightboxInquiryBtn.addEventListener("click", () => {
    closeLightbox();
    document.getElementById("clientService").value = activeLightboxService;
    document.getElementById("clientNotes").value = `Interested in a similar design to: ${lightboxTitle.textContent}`;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });

  renderPortfolio("all");

  // 4. Interactive Zebra Blinds Swatch Studio
  const zebraCanvas = document.getElementById("zebraCanvas");
  const lightSlider = document.getElementById("lightSlider");
  const lightModeLabel = document.getElementById("lightModeLabel");
  const selectedFabricName = document.getElementById("selectedFabricName");
  const selectedFabricRoom = document.getElementById("selectedFabricRoom");

  let blindColor = "#3B4248";
  let blindSheer = "rgba(220,224,228,0.45)";

  function renderZebraBlinds() {
    const val = Number(lightSlider.value); // 0 = full privacy, 100 = open daylight
    const solidHeight = 50 - (val / 100) * 18; // 50% down to 32%
    const sheerOpacity = 0.85 - (val / 100) * 0.65;

    if (val < 25) lightModeLabel.textContent = "Full Privacy Mode";
    else if (val > 75) lightModeLabel.textContent = "Maximum Daylight";
    else lightModeLabel.textContent = `${val}% Filtered Daylight`;

    let html = "";
    for (let i = 0; i < 11; i++) {
      html += `<div style="flex:${solidHeight};background:${blindColor};border-bottom:1px solid rgba(255,255,255,0.12);transition:all 0.15s;"></div>`;
      html += `<div style="flex:${100 - solidHeight};background:${blindSheer};opacity:${sheerOpacity};backdrop-filter:blur(2px);transition:all 0.15s;"></div>`;
    }
    zebraCanvas.innerHTML = html;
  }

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".swatch-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      blindColor = btn.dataset.color;
      blindSheer = btn.dataset.sheer;
      selectedFabricName.textContent = btn.dataset.name;
      selectedFabricRoom.textContent = btn.dataset.room;
      renderZebraBlinds();
    });
  });

  lightSlider.addEventListener("input", renderZebraBlinds);
  renderZebraBlinds();

  // 5. Instant Interior Cost Estimator
  const areaSlider = document.getElementById("areaSlider");
  const areaValue = document.getElementById("areaValue");
  const estimatePrice = document.getElementById("estimatePrice");
  const sumSpace = document.getElementById("sumSpace");
  const sumArea = document.getElementById("sumArea");
  const sumTier = document.getElementById("sumTier");
  const whatsappEstimateBtn = document.getElementById("whatsappEstimateBtn");
  const applyToFormBtn = document.getElementById("applyToFormBtn");

  let baseRate = 1450;
  let spaceLabel = "Residential Interior";
  let tierMult = 1.0;
  let tierLabel = "Modern";

  function formatBDT(num) {
    return "৳ " + Math.round(num).toLocaleString("en-IN");
  }

  function updateEstimate() {
    const area = Number(areaSlider.value);
    areaValue.textContent = area;
    const mid = area * baseRate * tierMult;
    const low = mid * 0.9;
    const high = mid * 1.1;

    const rangeText = `${formatBDT(low)} – ${formatBDT(high)}`;
    estimatePrice.textContent = rangeText;
    sumSpace.textContent = spaceLabel;
    sumArea.textContent = `${area} sq. ft.`;
    sumTier.textContent = tierLabel;

    const waMsg = encodeURIComponent(
      `Hello HAAD Interior & Logistics! I used your website Cost Estimator:\n• Space: ${spaceLabel}\n• Area: ${area} sq. ft.\n• Tier: ${tierLabel}\n• Estimated Range: ${rangeText}\nPlease share next steps for a site visit.`
    );
    whatsappEstimateBtn.href = `https://wa.me/8801737854086?text=${waMsg}`;
  }

  document.querySelectorAll("#spaceTypeSelector .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#spaceTypeSelector .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      baseRate = Number(btn.dataset.rate);
      spaceLabel = btn.dataset.label;
      updateEstimate();
    });
  });

  document.querySelectorAll("#tierSelector .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#tierSelector .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      tierMult = Number(btn.dataset.mult);
      tierLabel = btn.dataset.label;
      updateEstimate();
    });
  });

  areaSlider.addEventListener("input", updateEstimate);
  updateEstimate();

  applyToFormBtn.addEventListener("click", () => {
    document.getElementById("clientService").value = spaceLabel;
    document.getElementById("clientNotes").value = `Estimated ${spaceLabel} (${areaSlider.value} sq. ft., ${tierLabel} tier) — Budget ${estimatePrice.textContent}`;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });

  // 6. Online Booking Form & WhatsApp Direct
  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const division = document.getElementById("clientDivision").value;
    const service = document.getElementById("clientService").value;

    if (!name || !phone) {
      formFeedback.textContent = "Please provide your name and phone number.";
      return;
    }

    formFeedback.textContent = `Thank you, ${name}! Your ${service} consultation request (${division}) is ready. Our Rangpur team will contact you at ${phone} shortly — or click "Send Directly via WhatsApp" for instant chat.`;
  });

  document.getElementById("sendFormWhatsapp").addEventListener("click", () => {
    const name = document.getElementById("clientName").value.trim() || "Client";
    const phone = document.getElementById("clientPhone").value.trim() || "N/A";
    const division = document.getElementById("clientDivision").value;
    const service = document.getElementById("clientService").value;
    const notes = document.getElementById("clientNotes").value.trim() || "Looking for interior consultation.";

    const msg = encodeURIComponent(
      `New Consultation Request — HAAD Interior Website\n• Name: ${name}\n• Phone: ${phone}\n• Division: ${division}\n• Service: ${service}\n• Details: ${notes}`
    );
    window.open(`https://wa.me/8801737854086?text=${msg}`, "_blank", "noopener");
  });
})();
