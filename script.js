const destinations = [
  { name: "Paris", image:"https://source.unsplash.com/250x150/?bali" },
  { name: "Bali", image: "https://source.unsplash.com/250x150/?bali" },
  { name: "Tokyo", image: "https://source.unsplash.com/250x150/?tokyo" },
];

const container = document.getElementById("destinations");
if (container) {
  function renderDestinations(filter = "") {
    container.innerHTML = "";
    destinations
      .filter(dest => dest.name.toLowerCase().includes(filter.toLowerCase()))
      .forEach(dest => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${dest.image}" alt="${dest.name}" />
          <h3>${dest.name}</h3>
        `;
        container.appendChild(card);
      });
  }

  const searchInput = document.getElementById("search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      renderDestinations(e.target.value);
    });
  }

  renderDestinations();
}

// Page transition logic
document.querySelectorAll("a").forEach(link => {
  if (link.href && link.target !== "_blank") {
    link.addEventListener("click", function (e) {
      const href = link.getAttribute("href");
      if (href && !href.startsWith("#")) {
        e.preventDefault();
        document.body.classList.remove("fade-in");
        document.body.classList.add("fade-out");

        setTimeout(() => {
          window.location.href = href;
        }, 400); // Match fadeOut duration
      }
    });
  }
});