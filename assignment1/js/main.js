/* ==========================================================================
   Assignment 1: Interactive Behaviors (jQuery + JavaScript)
   ========================================================================== */

(function () {
  "use strict";

  // Theme initialization before paint-heavy interactions
  const savedTheme = localStorage.getItem("site-theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  function updateThemeButtonLabel(theme) {
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    }
  }

  function initVanillaFallback() {
    updateThemeButtonLabel(savedTheme);

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("site-theme", next);
        updateThemeButtonLabel(next);
      });
    }

    const menuBtn = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("open");
      });
    }
  }

  // Run jQuery enhancements when jQuery is loaded; fallback otherwise
  if (typeof window.jQuery !== "undefined") {
    const $ = window.jQuery;

    $(function () {
      updateThemeButtonLabel(savedTheme);

      // 1. Dark / Light Theme Toggle
      $("#themeToggle").on("click", function () {
        const current = $("html").attr("data-theme");
        const next = current === "dark" ? "light" : "dark";
        $("html").attr("data-theme", next);
        localStorage.setItem("site-theme", next);
        updateThemeButtonLabel(next);
      });

      // 2. Responsive Mobile Navigation Toggle
      $("#menuToggle").on("click", function () {
        $("#navLinks").toggleClass("open");
      });

      // 3. Highlight Active Navigation Link based on current filename
      const currentPage = window.location.pathname.split("/").pop() || "index.html";
      $("#navLinks a").each(function () {
        const href = $(this).attr("href");
        if (href === currentPage) {
          $(this).addClass("active");
        }
      });

      // 4. Skill Category Filter on Resume Page
      $(".filter-btn").on("click", function () {
        const category = $(this).data("filter");
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        if (category === "all") {
          $(".skill-card").fadeIn(180);
        } else {
          $(".skill-card").hide();
          $('.skill-card[data-category="' + category + '"]').fadeIn(180);
        }
      });

      // 5. Print / Save as PDF Trigger
      $(".print-btn").on("click", function () {
        window.print();
      });

      // 6. Back-to-Top Floating Button
      $(window).on("scroll", function () {
        if ($(this).scrollTop() > 240) {
          $("#backToTop").fadeIn(180);
        } else {
          $("#backToTop").fadeOut(180);
        }
      });

      $("#backToTop").on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 300);
      });

      // 7. Contact Form Validation & Interactive Feedback
      $("#contactForm").on("submit", function (e) {
        e.preventDefault();
        const name = $.trim($("#senderName").val());
        const email = $.trim($("#senderEmail").val());
        const message = $.trim($("#senderMessage").val());
        const $feedback = $("#formFeedback");

        $feedback.removeClass("success error");

        if (name.length < 2) {
          $feedback
            .addClass("error")
            .text("Please enter your full name (at least 2 characters).")
            .fadeIn(150);
          return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          $feedback
            .addClass("error")
            .text("Please enter a valid email address.")
            .fadeIn(150);
          return;
        }

        if (message.length < 10) {
          $feedback
            .addClass("error")
            .text("Please enter a message of at least 10 characters.")
            .fadeIn(150);
          return;
        }

        $feedback
          .addClass("success")
          .text("Thank you, " + name + "! Your message has been validated and recorded.")
          .fadeIn(150);
        this.reset();
      });
    });
  } else {
    document.addEventListener("DOMContentLoaded", initVanillaFallback);
  }
})();
