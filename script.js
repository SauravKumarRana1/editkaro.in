// FILTER BUTTONS
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

filters.forEach(btn => {
  btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const cat = btn.dataset.filter;
    cards.forEach(card => {
      const c = card.dataset.category.split(" ");
      card.style.display = (cat === "all" || c.includes(cat)) ? "block" : "none";
    });
  });
});

// VIDEO HOVER AUTOPLAY (LIVE GESTURE)
document.querySelectorAll(".thumb video").forEach(video => {
  video.addEventListener("mouseenter", () => video.play());
  video.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
  });
});

// LIGHTBOX
const lightbox = document.getElementById("lightbox");
const lightVideo = document.getElementById("lightbox-video");

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    lightVideo.src = card.dataset.video;
    lightbox.style.display = "flex";
  });
});

document.getElementById("closeBtn").onclick = () => {
  lightbox.style.display = "none";
  lightVideo.pause();
  lightVideo.src = "";
};

// MODE TOGGLE
document.getElementById("modeToggle").addEventListener("change", () => {
  document.body.classList.toggle("light");
});

// MOBILE NAV TOGGLE
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

// AUTO CLOSE NAV WHEN A LINK IS CLICKED
const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});