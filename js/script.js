// MENU NAVIGASI
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("active");

  if (navMenu.classList.contains("active")) {
    menuToggle.textContent = "✕";
  } else {
    menuToggle.textContent = "☰";
  }
});

// TUTUP MENU SETELAH DIKLIK
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// PENCARIAN DESTINASI
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const destinationCards = document.querySelectorAll(".destination-card");
const noResult = document.getElementById("noResult");

function searchDestination() {
  const keyword = searchInput.value.toLowerCase().trim();

  let found = 0;

  destinationCards.forEach(function (card) {
    const destinationName = card.textContent.toLowerCase();

    if (destinationName.includes(keyword)) {
      card.style.display = "block";
      found++;
    } else {
      card.style.display = "none";
    }
  });

  if (found === 0) {
    noResult.style.display = "block";
  } else {
    noResult.style.display = "none";
  }
}

searchButton.addEventListener("click", searchDestination);

searchInput.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    searchDestination();
  }
});
