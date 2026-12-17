// Change the fest date and time here
const FEST_DATE = new Date("2027-03-12T09:00:00");

/* 1. Countdown timer (home page) */
function updateCountdown() {
  const left = Math.max(0, FEST_DATE - new Date());   // milliseconds remaining
  const total = Math.floor(left / 1000);              // seconds remaining
  document.getElementById("days").textContent = Math.floor(total / 86400);
  document.getElementById("hours").textContent = Math.floor(total / 3600) % 24;
  document.getElementById("minutes").textContent = Math.floor(total / 60) % 60;
  document.getElementById("seconds").textContent = total % 60;
}
if (document.getElementById("countdown")) {
  updateCountdown();
  setInterval(updateCountdown, 1000);                 // repeat every second
}

/* 2. Form validation (registration and contact pages) */
function getError(input) {
  const value = input.value.trim();
  if (value === "") return "This field is required.";
  if (input.id === "name" && !/^[A-Za-z .]{3,}$/.test(value)) return "Enter at least 3 letters (letters, spaces and dots only).";
  if (input.id === "usn" && !/^\d[A-Za-z]{2}\d{2}[A-Za-z]{2}\d{3}$/.test(value)) return "Enter a USN like 4GW23CS001.";
  if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
  if (input.id === "phone" && !/^[6-9]\d{9}$/.test(value)) return "Enter a 10-digit number starting with 6-9.";
  return "";
}

$("form").on("submit", function (e) {
  e.preventDefault();                                 // no backend, so never reload
  let valid = true;
  $(this).find("input, select, textarea").each(function () {
    const message = getError(this);
    $(this).toggleClass("invalid", message !== "").next(".error").text(message);
    if (message) valid = false;
  });
  $(this).find(".success").text("");
  if (valid) {
    const done = this.id === "regForm" ? "Registration successful!" : "Message validated successfully!";
    this.reset();
    $(this).find(".success").text(done + " (Demo only: no data is sent or saved.)");
  } else {
    $(this).find(".invalid").first().trigger("focus");
  }
});

// Clear error messages when the form is reset
$("form").on("reset", function () {
  $(this).find(".invalid").removeClass("invalid");
  $(this).find(".error, .success").text("");
});

/* 3. jQuery slideToggle (events page) */
$(".toggle").on("click", function () {
  const open = $(this).attr("aria-expanded") === "true";
  $(this).attr("aria-expanded", !open).text(open ? "Show details" : "Hide details");
  $(this).next(".details").slideToggle();
});

/* 4. jQuery fadeIn gallery, one image after another */
$(".gallery figure").hide().each(function (i) {
  $(this).delay(i * 150).fadeIn(600);
});

/* 5. Lightbox */
$(".gallery img").on("click keydown", function (e) {
  if (e.type === "keydown" && e.key !== "Enter") return;
  $("#lightbox img").attr({ src: this.src, alt: this.alt });
  $("#lightbox").fadeIn();
});
$("#lightbox").on("click", function () { $(this).fadeOut(); });
$(document).on("keydown", function (e) { if (e.key === "Escape") $("#lightbox").fadeOut(); });
