const gallery = document.getElementById("gallery");
const fetchBtn = document.getElementById("fetchBtn");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const grayToggle = document.getElementById("grayToggle");

// Funksioni kryesor per ngarkimin e fotove
function loadPhotos(count, reset = false) {
  if (reset) {
    gallery.innerHTML = "";
  }

  for (let i = 0; i < count; i++) {
    const wrapper = document.createElement("div");
    wrapper.className = "photo-wrapper";

    const img = document.createElement("img");
    const imageUrl = `https://picsum.photos/400/300?random=${Math.random()}`;
    img.src = imageUrl;
    img.className = "photo";

    if (grayToggle.checked) {
      img.classList.add("grayscale");
    }

    const info = document.createElement("div");
    info.className = "photo-info";
    info.innerHTML = `
      <div>Ermal Todori</div>
      <a href="${imageUrl}" target="_blank">View Image</a>
    `;

    wrapper.appendChild(img);
    wrapper.appendChild(info);
    gallery.appendChild(wrapper);
  }
}

// 4 foto ne fillim
loadPhotos(4, true);

// Load More → shton +2 foto
loadMoreBtn.addEventListener("click", () => {
  loadPhotos(2);
});

// Fetch New → rifillon me 4 foto
fetchBtn.addEventListener("click", () => {
  loadPhotos(4, true);
});

// Grayscale ON/OFF per te gjitha fotot
grayToggle.addEventListener("change", () => {
  document.querySelectorAll(".photo").forEach(img => {
    img.classList.toggle("grayscale");
  });
});
