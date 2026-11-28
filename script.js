const bgMusic = document.getElementById("bgMusic");
const audioToggleBtn = document.getElementById("audioToggleBtn");
const audioIcon = document.getElementById("audioIcon");
const monogramEl = document.querySelector(".monogram");
const invitationSection = document.getElementById("invitationSection") || document.querySelector(".invitation-section");

if (bgMusic) {
  bgMusic.loop = true;
}

function syncAudioIcon() {
  if (!audioIcon || !bgMusic) return;
  audioIcon.textContent = bgMusic.paused ? "▶" : "❚❚";
}

// Կոճակին սեղմելիս՝ միացնում է երաժշտությունը (եթե կա) և սահուն իջեցնում ներքև
if (audioToggleBtn) {
  audioToggleBtn.addEventListener("click", async () => {
    if (monogramEl) {
      monogramEl.classList.add("is-clicked");
      setTimeout(() => monogramEl.classList.remove("is-clicked"), 4000);
    }

    if (bgMusic && bgMusic.paused) {
      try {
        await bgMusic.play();
      } catch (err) {
        // Եթե աուդիո ֆայլ դեռ չկա, սքրոլը միևնույն է կաշխատի
      }
    }
    syncAudioIcon();

    if (invitationSection) {
      invitationSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

// «Կ & Ա» անիմացիան մնացած տարրերի վրա սքրոլի ժամանակ
const scrollTargets = document.querySelectorAll(
  ".script-title, .lead-text, .invite-highlight, .calendar-box, .countdown-box, .photo-pair img, .event-card, .rsvp-title, .rsvp-form"
);

scrollTargets.forEach((el) => el.classList.add("ka-scroll-anim"));

const scrollObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -30px 0px"
  }
);

scrollTargets.forEach((el) => scrollObserver.observe(el));

// Հետհաշվարկի ժամանակացույց (Countdown)
const countdownBox = document.getElementById("countdownBox");
const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMinutes = document.getElementById("cdMinutes");
const cdSeconds = document.getElementById("cdSeconds");

function updateCountdown() {
  if (!countdownBox || !cdDays || !cdHours || !cdMinutes || !cdSeconds) return;

  const targetStr = countdownBox.dataset.target || "2026-12-16T15:00:00";
  const targetTime = new Date(targetStr).getTime();
  const now = Date.now();
  const diff = targetTime - now;

  if (diff <= 0) {
    cdDays.textContent = "00";
    cdHours.textContent = "00";
    cdMinutes.textContent = "00";
    cdSeconds.textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  cdDays.textContent = String(days).padStart(2, "0");
  cdHours.textContent = String(hours).padStart(2, "0");
  cdMinutes.textContent = String(minutes).padStart(2, "0");
  cdSeconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  },
  {
    threshold: 0.15 // սկսում է, երբ տարրի մոտ 15%-ը երևում է
  }
);

document.querySelectorAll('.ka-scroll-anim').forEach((el) => {
  observer.observe(el);
});