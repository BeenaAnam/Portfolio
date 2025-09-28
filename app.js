// ===== DOM Elements =====
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const backToTop = document.getElementById("backToTop");
const loadMoreBtn = document.getElementById("loadMore");
const contactForm = document.getElementById("contactForm");
const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section");
const fadeTexts = document.querySelectorAll(".fade-text");
const progressBars = document.querySelectorAll(".progress-bar");
const projectCards = document.querySelectorAll(".project-card");
const filterBtns = document.querySelectorAll(".filter-btn");

// ===== Navbar Toggle =====
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", navLinks.classList.contains("show"));
});

// Close menu when clicking on a link
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== Header Scroll Effect =====
window.addEventListener("scroll", () => {
  // Header background on scroll
  if (window.scrollY > 50) {
    document.querySelector("header").classList.add("scrolled");
  } else {
    document.querySelector("header").classList.remove("scrolled");
  }

  // Back to top button
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }

  // Active nav link
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("active");
    if (item.getAttribute("href") === `#${current}`) {
      item.classList.add("active");
    }
  });
});

// ===== Back to Top =====
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ===== Hero Background Fade-In =====
window.addEventListener("load", () => {
  document.querySelector(".hero").classList.add("loaded");

  // Fade in hero text
  setTimeout(() => {
    fadeTexts.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add("show");
      }, index * 400);
    });
  }, 3200);
});

// ===== Section Scroll Reveal =====
const revealSection = () => {
  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight * 0.8;

    if (sectionTop < triggerPoint) {
      section.classList.add("section-visible");
    }
  });
};

window.addEventListener("scroll", revealSection);
window.addEventListener("load", revealSection);

// ===== Skills Progress Bars =====
const animateProgressBars = () => {
  progressBars.forEach((bar) => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      bar.style.width = bar.getAttribute("data-width");
    }
  });
};

window.addEventListener("scroll", animateProgressBars);
window.addEventListener("load", animateProgressBars);

// ===== Load More Projects =====
if (loadMoreBtn) {
  let visibleCount = 6;

  // Initially hide extra projects
  projectCards.forEach((card, index) => {
    if (index >= visibleCount) {
      card.classList.add("hidden");
    }
  });

  loadMoreBtn.addEventListener("click", () => {
    const hiddenProjects = document.querySelectorAll(".project-card.hidden");

    if (hiddenProjects.length > 0) {
      // Show next 3 projects
      for (let i = 0; i < 3 && i < hiddenProjects.length; i++) {
        hiddenProjects[i].classList.remove("hidden");
        hiddenProjects[i].classList.add("section-visible");
      }

      // Hide button if no more projects
      if (document.querySelectorAll(".project-card.hidden").length === 0) {
        loadMoreBtn.style.display = "none";
      }
    }
  });
}

// ===== Contact Form =====
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Simple validation
    if (name && email && subject && message) {
      // In a real application, you would send this data to a server
      // For now, we'll just show a success message
      alert(
        `Thank you, ${name}! Your message has been sent successfully. I'll get back to you soon.`
      );
      contactForm.reset();
    } else {
      alert("Please fill in all fields.");
    }
  });
}

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  });
});

// ===== Project Filtering =====
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("active"));
    // Add active class to clicked button
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    projectCards.forEach((card) => {
      if (filter === "all" || card.getAttribute("data-category") === filter) {
        card.style.display = "block";
        setTimeout(() => {
          card.classList.add("section-visible");
        }, 100);
      } else {
        card.style.display = "none";
        card.classList.remove("section-visible");
      }
    });
  });
});

// ===== Load More Projects =====
// if (loadMoreBtn) {
//   let visibleCount = 6;

//   // Initially hide extra projects
//   projectCards.forEach((card, index) => {
//     if (index >= visibleCount) {
//       card.classList.add("hidden");
//     }
//   });

//   loadMoreBtn.addEventListener("click", () => {
//     const hiddenProjects = document.querySelectorAll(".project-card.hidden");

//     if (hiddenProjects.length > 0) {
//       // Show next 3 projects
//       for (let i = 0; i < 3 && i < hiddenProjects.length; i++) {
//         hiddenProjects[i].classList.remove("hidden");
//         hiddenProjects[i].classList.add("section-visible");
//       }

//       // Hide button if no more projects
//       if (document.querySelectorAll(".project-card.hidden").length === 0) {
//         loadMoreBtn.style.display = "none";
//       }
//     }
//   });
// }
