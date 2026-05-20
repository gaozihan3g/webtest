const buttons = Array.from(document.querySelectorAll(".filter"));
const cards = Array.from(document.querySelectorAll(".work-card"));
const searchInput = document.querySelector("#searchInput");
const emptyState = document.querySelector("#emptyState");

let activeFilter = "all";

function normalize(value) {
  return value.trim().toLowerCase();
}

function applyFilters() {
  const query = normalize(searchInput.value);
  let visibleCount = 0;

  cards.forEach((card) => {
    const categoryMatch =
      activeFilter === "all" || card.dataset.category === activeFilter;
    const textMatch = normalize(card.dataset.text).includes(query);
    const shouldShow = categoryMatch && textMatch;

    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);
