let searchInput = document.getElementById("search-input");
let appsList = document.querySelectorAll("app-card");
let noMatchMsg = document.getElementById("no-match");
console.log(appsList);
let debounce = 200;
let timer = null;

// Hide error message initially
if (noMatchMsg) noMatchMsg.style.display = "none";

// Function to apply search filter
function filterApps(searchTerm) {
  const term = searchTerm.toLowerCase();
  let hiddens = 0;
  appsList.forEach((card) => {
    const name = card.getAttribute("name") || "";
    if (name.toLowerCase().includes(term)) {
      card.hidden = false;
    } else {
      card.hidden = true;
      hiddens++;
    }
  });

  if (hiddens === appsList.length && term !== "") {
    searchInput.setAttribute("aria-invalid", "true");
    if (noMatchMsg) noMatchMsg.style.display = "block";
  } else {
    searchInput.removeAttribute("aria-invalid");
    if (noMatchMsg) noMatchMsg.style.display = "none";
  }
}

// Check URL search parameter on load
const urlParams = new URLSearchParams(window.location.search);
const initialSearch = urlParams.get("search");
if (initialSearch) {
  searchInput.value = initialSearch;
  filterApps(initialSearch);
}

let shareLink = document.getElementById("share-link");
let shareMsg = document.getElementById("share-msg");

if (shareLink) {
  shareLink.addEventListener("click", (e) => {
    e.preventDefault();
    const url = new URL(window.location.origin + window.location.pathname);
    const searchTerm = searchInput.value.trim();

    // Check if there is something in the search field with at least one result
    if (searchTerm) {
      let visibleCount = 0;
      appsList.forEach((card) => {
        if (!card.hidden) visibleCount++;
      });
      if (visibleCount > 0) {
        url.searchParams.set("search", searchTerm);
      }
    }

    navigator.clipboard
      .writeText(url.toString())
      .then(() => {
        if (shareMsg) {
          shareMsg.style.display = "inline";
          setTimeout(() => {
            shareMsg.style.display = "none";
          }, 2000);
        }
      })
      .catch((err) => {
        console.error("Failed to copy link: ", err);
      });
  });
}

searchInput.addEventListener("input", (e) => {
  console.log(e);
  clearTimeout(timer);
  searchInput.removeAttribute("aria-invalid");
  if (noMatchMsg) noMatchMsg.style.display = "none";

  timer = setTimeout(() => {
    filterApps(e.target.value);
  }, debounce);
});
