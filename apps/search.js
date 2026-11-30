let searchInput = document.getElementById("search-input");
let appsList = document.querySelectorAll("app-card");
let noMatchMsg = document.getElementById("no-match");
console.log(appsList);
let debounce = 200;
let timer = null;

// Hide error message initially
if (noMatchMsg) noMatchMsg.style.display = "none";

searchInput.addEventListener("input", (e) => {
  console.log(e);
  clearTimeout(timer);
  searchInput.removeAttribute("aria-invalid");
  if (noMatchMsg) noMatchMsg.style.display = "none";

  timer = setTimeout(() => {
    const searchTerm = e.target.value.toLowerCase();
    let hiddens = 0;
    appsList.forEach((card) => {
      console.log(card);
      const name = card.getAttribute("name") || "";
      if (name.toLowerCase().includes(searchTerm)) {
        card.hidden = false;
      } else {
        card.hidden = true;
        hiddens++;
      }
    });

    if (hiddens === appsList.length) {
      searchInput.setAttribute("aria-invalid", "true");
      if (noMatchMsg) noMatchMsg.style.display = "block";
    }
  }, debounce);
});
