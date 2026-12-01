function showAlert() {
  alert("Please fill out the contact form first!");
}

function searchSection(event) {
  event.preventDefault();

  let search = document.getElementById("searchInput").value.toLowerCase().trim();

  if (search === "") {
    alert("Please fill in the search field first!");
    return;
  }

  let links = document.querySelectorAll(".navbar-nav .nav-link");
  let found = false;

  links.forEach(link => {
    let name = link.innerText.toLowerCase();

    if (name.includes(search)) {
      let href = link.getAttribute("href");

      if (href.startsWith("#")) {
        let section = document.querySelector(href);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
          found = true;
        }
      } else {
        window.location.href = href;
        found = true;
      }
    }
  });

  if (!found) {
    alert("No result found!");
  }
}

async function loadPageData() {
  try {
    const response = await fetch("./js/data.json");
    const data = await response.json();

    // NAVBAR
    document.getElementById("navLogo").innerHTML =
      `<img src="${data.navbar.logo.src}" alt="${data.navbar.logo.alt}">`;

    document.getElementById("mainNav").innerHTML = data.navbar.links
      .map(link => `
        <li class="nav-item">
          <a class="nav-link text-danger fw-bold" ${link.target ? `aria-current="page" target="${link.target}"` : ""} href="${link.href}">${link.text}</a>
        </li>
      `).join("");

    // HERO SECTION
    document.getElementById("home").innerHTML = `
      <div class="hero">
        <img src="${data.hero.image.src}" class="hero-img" alt="${data.hero.image.alt}">
      </div>
      <span class="d-block fw-bolder" style="margin-top: -500px; color: white; font-size: 23px; margin-left: 43px;">${data.hero.tagline} <sup>${data.hero.sup}</sup> </span>
      <h1 class="d-block fw-bolder hero-content" style="margin-top: -10; color: #fff; font-size: 80px; margin-left: 40px;">${data.hero.titleLine1} <br> ${data.hero.titleLine2}</h1>
      <h4 class="hero-content" style="margin-top:200px; margin-left: 40px; font-weight:400;">${data.hero.subtitleLine1} <br> ${data.hero.subtitleLine2}</h4>
      <div class="btnn">
        <div class="d-flex">
          <button type="button" class="btn btn-success hero-contentt bg-light fw-bold"><a href="${data.hero.buttonHref}">${data.hero.buttonText}</a></button>
        </div>
      </div>
    `;

    // MOUNTAIN EXPLORE SECTION
    document.getElementById("exploreHeading").innerHTML = `
      <span>${data.mountainExplore.tagline}</span>
      <h2>${data.mountainExplore.heading}</h2>
      <p>${data.mountainExplore.description}</p>
    `;

    document.getElementById("mountainCards").innerHTML = data.mountainExplore.cards
      .map(card => `
        <div class="col-lg-4 col-md-6 col-12">
          <div class="mountain-card">
            <img src="${card.img}" alt="${card.alt}">
            <div class="mountain-info">
              <span class="mountain-tag">${card.tag}</span>
              <h3>${card.title}</h3>
              <p>${card.description}</p>
              <a href="${card.btnHref}" class="explore-btn">${card.btnText}</a>
            </div>
          </div>
        </div>
      `).join("");

    // EXPEDITIONS - HISTORY
    document.getElementById("historySection").innerHTML = `
      <h2 class="history-hadding">${data.expeditions.history.heading}</h2>
      <p class="history-description">${data.expeditions.history.description}</p>
    `;

    // EXPEDITIONS - ADVENTURE
    document.getElementById("adventureHeading").textContent = data.expeditions.adventure.heading;
    document.getElementById("adventureDescription").textContent = data.expeditions.adventure.description;
    document.getElementById("adventureCards").innerHTML = data.expeditions.adventure.cards
      .map(card => `
        <div class="card adventure-card">
          <img src="${card.img}" alt="${card.alt}">
          <div class="card-body">
            <h5 class="card-title">${card.title}</h5>
            <p class="card-text">${card.text}</p>
          </div>
        </div>
      `).join("");

    // EXPEDITIONS - MISSION
    document.getElementById("missionCard").innerHTML = `
      <img src="${data.expeditions.mission.img}" alt="${data.expeditions.mission.alt}">
      <div class="card-body">
        <h3 class="card-title">${data.expeditions.mission.title}</h3>
        <p class="card-text">${data.expeditions.mission.text}</p>
        <a href="${data.expeditions.mission.btnHref}" class="btn btn-primary">${data.expeditions.mission.btnText}</a>
      </div>
    `;

    // ABOUT US - TRIPS
    document.getElementById("tripHeading").textContent = data.trips.heading;
    document.getElementById("tripDescription").textContent = data.trips.description;
    document.getElementById("tripCardGroups").innerHTML = data.trips.groups
      .map(group => `
        <div class="card-group">
          ${group.map(trip => `
            <div class="card">
              <img src="${trip.img}" class="card-img-top" alt="${trip.alt}">
              <div class="card-body">
                <h3 class="card-title">${trip.title}</h3>
                <p class="card-text">${trip.text}</p>
                <p><strong>Duration:</strong> ${trip.duration}</p>
                <p><strong>Price:</strong> <span class="text-primary fw-bold">${trip.price}</span> ${trip.per}</p>
                <a href="javascript:void(0);" class="btn btn-primary w-100" onclick="showAlert()">
                  ${trip.btnText}
                </a>
              </div>
            </div>
          `).join("")}
        </div>
      `).join("");

    // GALLERY CAROUSEL
    document.getElementById("galleryInner").innerHTML = data.gallery
      .map((item, index) => `
        <div class="carousel-item ${index === 0 ? "active" : ""}">
          <img src="${item.src}" class="d-block w-100" alt="${item.alt}">
        </div>
      `).join("");

    // CONTACT SECTION
    document.getElementById("contactHeader").innerHTML = `
      <h2 class="fw-bold">${data.contact.heading}</h2>
      <p class="text-muted">${data.contact.subheading}</p>
    `;
    const contactForm = document.getElementById("contactForm");
    contactForm.setAttribute("action", data.contact.action);
    document.getElementById("contactSubjectHidden").value = data.contact.subjectHidden;
    document.getElementById("contactTemplateHidden").value = data.contact.templateHidden;
    document.getElementById("contactSubmitBtn").textContent = data.contact.buttonText;

    // SITEMAP
    document.getElementById("sitemapHeader").innerHTML = `
      <h4 class="fw-bold mb-1">${data.sitemap.heading}</h4>
      <p class="text-muted small mb-0">${data.sitemap.subheading}</p>
    `;
    document.getElementById("sitemapLinks").innerHTML = data.sitemap.links
      .map(link => `
        <li class="nav-item">
          <a class="nav-link fw-bold text-dark px-2" href="${link.href}">${link.text}</a>
        </li>
      `).join("");

    // FOOTER
    document.getElementById("footerRow").innerHTML = `
      <div class="mt-4 mb-2 col-12 col-md-6 col-lg-4">
        <div class="logo-img">
          <img src="${data.footer.logo.src}" alt="${data.footer.logo.alt}">
          <h1></h1>
        </div>
        <p class="mt-3 text-white-50">${data.footer.aboutText}</p>
      </div>
      ${data.footer.columns.map(col => `
        <div class="mt-4 mb-2 col-12 col-md-6 col-lg-4">
          <h1 class="fw-bolder pb-3 " style="font-size: 25px;">${col.title}</h1>
          ${col.items.map(item => `<p class=" text-white-50">${item}</p>`).join("")}
        </div>
      `).join("")}
      <hr class="footer-line">
      <p class="text-center" style="font-size: 13px;">${data.footer.copyright}</p>
    `;

    // TICKER
    document.getElementById("tickerMarquee").innerHTML = data.ticker.marqueeText;
  } catch (error) {
    console.error("Error loading JSON data:", error);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadPageData();

  function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value ?? "";
  }

  // VISITOR COUNTER
  try {
    let visitors = Number(localStorage.getItem("alpineVisitors") || 0);
    visitors++;
    localStorage.setItem("alpineVisitors", visitors);

    let current = Math.max(0, visitors - 25);
    const counterAnim = setInterval(() => {
      current++;
      if (current >= visitors) {
        current = visitors;
        clearInterval(counterAnim);
      }
      const formattedVisitors = String(current).padStart(6, "0");
      setText("visitorCount", formattedVisitors);
      setText("tickerVisitors", formattedVisitors);
    }, 30);
  } catch (error) {
    console.warn("Visitor counter unavailable:", error);
  }

  // DATE AND TIME
  function updateDateTime() {
    setText("dateTime", new Date().toLocaleString());
  }
  updateDateTime();
  setInterval(updateDateTime, 1000);

  // CURRENT LOCATION
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        setText("location", `Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`);
      },
      () => setText("location", "Location unavailable")
    );
  } else {
    setText("location", "Geolocation is not supported.");
  }

  // ACTIVE NAVIGATION
  function updateActiveNavigation() {
    const sections = document.querySelectorAll("section[id]");
    const links = document.querySelectorAll("#mainNav .nav-link");

    let current = "home";

    if (window.scrollY < 120 && window.location.hash) {
      const hashId = window.location.hash.slice(1);
      if (document.getElementById(hashId)) {
        current = hashId;
      }
    } else {
      sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 180) {
          current = section.id;
        }
      });

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
        current = "contact";
      }
    }

    links.forEach(link => {
      const href = link.getAttribute("href");
      const isHomeActive = (current === "home" && (href === "#home" || href === "./index.html"));
      const isSectionActive = (href === "#" + current);

      link.classList.toggle("active", isHomeActive || isSectionActive);
    });
  }

  window.addEventListener("scroll", updateActiveNavigation);
  window.addEventListener("hashchange", updateActiveNavigation);
  updateActiveNavigation();

  // BACK TO TOP
  const topBtn = document.getElementById("topBtn");
  if (topBtn) {
    topBtn.style.display = "none";

    window.addEventListener("scroll", () => {
      topBtn.style.display = window.scrollY > 500 ? "block" : "none";
    });

    topBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // SMOOTH ANCHOR SCROLL
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();

    document.querySelectorAll("#mainNav .nav-link").forEach(navLink => {
      navLink.classList.toggle("active", navLink.getAttribute("href") === href);
    });

    target.scrollIntoView({ behavior: "smooth" });
  });

  // REVEAL ON SCROLL
  function revealOnScroll() {
    document.querySelectorAll(".reveal").forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 100) {
        el.classList.add("active");
      }
    });
  }
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
});

// FORM LOCALSTORAGE PERSISTENCE
const form = document.getElementById("contactForm");
const inputs = form.querySelectorAll("input:not([type='hidden']), textarea");

inputs.forEach(input => {
  const savedValue = localStorage.getItem(input.name);

  if (savedValue !== null) {
    input.value = savedValue;
  }

  input.addEventListener("input", function () {
    localStorage.setItem(input.name, input.value);
  });
});

form.addEventListener("submit", function () {
  inputs.forEach(input => {
    localStorage.removeItem(input.name);
  });
});