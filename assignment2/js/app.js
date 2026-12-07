/* ==========================================================================
   Assignment 2: Client-Side Validation & Interactivity (jQuery + JavaScript)
   ========================================================================== */

(function () {
  "use strict";

  if (typeof window.jQuery === "undefined") {
    return;
  }

  const $ = window.jQuery;

  $(function () {
    const $form = $("#registrationForm");
    const $alertBanner = $("#formAlert");

    // Live character counter for Statement of Purpose
    $("#statement").on("input", function () {
      const len = $(this).val().length;
      $("#charCount").text(len + " / 500 characters");
    });

    // Clear field error state on input/change
    $form.on("input change", "input, select, textarea", function () {
      $(this).removeClass("is-invalid");
      const fieldId = $(this).attr("id");
      if (fieldId) {
        $("#err-" + fieldId).text("");
      }
      if ($(this).attr("name") === "gender") {
        $("#err-gender").text("");
      }
      if ($(this).attr("name") === "agreeTerms") {
        $("#err-agreeTerms").text("");
      }
    });

    function setError(fieldId, message) {
      $("#" + fieldId).addClass("is-invalid");
      $("#err-" + fieldId).text(message);
    }

    // Validate form before submitting to submit.php
    $form.on("submit", function (e) {
      let isValid = true;
      $alertBanner.hide().text("");

      const fullName = $.trim($("#fullName").val());
      const email = $.trim($("#email").val());
      const phone = $.trim($("#phone").val());
      const dob = $("#dob").val();
      const gender = $('input[name="gender"]:checked').val();
      const program = $("#program").val();
      const qualification = $("#qualification").val();
      const address = $.trim($("#address").val());
      const agreed = $("#agreeTerms").is(":checked");

      if (fullName.length < 3) {
        setError("fullName", "Please enter your full name (at least 3 characters).");
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setError("email", "Please enter a valid email address.");
        isValid = false;
      }

      const phoneDigits = phone.replace(/\D/g, "");
      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        setError("phone", "Please enter a valid 10 to 15 digit phone number.");
        isValid = false;
      }

      if (!dob) {
        setError("dob", "Please select your date of birth.");
        isValid = false;
      }

      if (!gender) {
        $("#err-gender").text("Please select your gender.");
        isValid = false;
      }

      if (!program) {
        setError("program", "Please choose a program / course.");
        isValid = false;
      }

      if (!qualification) {
        setError("qualification", "Please select your highest qualification.");
        isValid = false;
      }

      if (address.length < 10) {
        setError("address", "Please enter your complete address (at least 10 characters).");
        isValid = false;
      }

      if (!agreed) {
        $("#err-agreeTerms").text("You must confirm the declaration before submitting.");
        isValid = false;
      }

      if (!isValid) {
        e.preventDefault();
        $alertBanner
          .text("Please correct the highlighted fields below before submitting.")
          .fadeIn(180);

        const $firstInvalid = $(".is-invalid").first();
        if ($firstInvalid.length) {
          $("html, body").animate(
            { scrollTop: $firstInvalid.offset().top - 90 },
            250
          );
        }
      }
    });

    // Reset button clears all errors and counters
    $("#resetBtn").on("click", function () {
      $(".is-invalid").removeClass("is-invalid");
      $(".error-msg").text("");
      $alertBanner.hide().text("");
      $("#charCount").text("0 / 500 characters");
    });
  });
})();
