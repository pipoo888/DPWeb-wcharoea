const items = document.querySelectorAll("li[data-type]");
const filter = document.querySelector("#filter");
const button = document.querySelector("#random-btn");
const result = document.querySelector("#result");

// show only the chosen type
filter.addEventListener("change", () => {
  items.forEach((item) => {
    item.hidden = filter.value !== "all" && item.dataset.type !== filter.value;
  });
});

// pick one of the visible dishes
button.addEventListener("click", () => {
  const visible = [...items].filter((item) => !item.hidden);
  const pick = visible[Math.floor(Math.random() * visible.length)];
  result.textContent = "วันนี้กิน " + pick.querySelector("span").textContent;
});
