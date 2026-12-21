// The overview, answers, comparison and chapter lists are static HTML.
const steps = document.querySelector(".steps");
const buttons = steps.querySelectorAll("button");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((option) => {
      const active = option === button;
      option.setAttribute("aria-pressed", String(active));
      document.getElementById(option.getAttribute("aria-controls")).hidden = !active;
    });
  });
});
steps.hidden = false;

const filters = document.querySelector(".filters");
const input = filters.querySelector("input");
const select = filters.querySelector("select");
const clear = filters.querySelector("button");
const count = document.querySelector("#count");
const chapters = [...document.querySelectorAll(".group")].map((group) => ({
  group,
  total: group.querySelector(".total"),
  rows: [...group.querySelectorAll("li")].map((row) => ({
    row,
    text: (row.textContent + " " + row.dataset.topics).toLowerCase(),
  })),
}));
const size = chapters.reduce((n, chapter) => n + chapter.rows.length, 0);

function filter() {
  const query = input.value.trim().toLowerCase();
  const number = query.match(/^#?(\d+)$/);
  const words = query.split(/\s+/);
  const active = Boolean(query || select.value);
  let hits = 0;
  for (const { group, rows, total } of chapters) {
    const included = !select.value || select.value === group.id;
    let matched = 0;
    for (const { row, text } of rows) {
      const match = number
        ? Number(number[1]) === Number(row.dataset.number)
        : words.every((word) => text.includes(word));
      row.hidden = !included || !match;
      if (!row.hidden) matched++;
    }
    group.hidden = !matched;
    group.open = active || group === chapters[0].group || group.matches(":target");
    total.textContent = matched + (matched === 1 ? " article" : " articles");
    hits += matched;
  }
  clear.hidden = !active;
  count.textContent = hits
    ? `${hits} of ${size} articles`
    : "No articles found. Try a different topic or clear the filters.";
}

function reset() {
  input.value = select.value = "";
  filter();
}
input.addEventListener("input", filter);
select.addEventListener("change", filter);
clear.addEventListener("click", () => {
  reset();
  input.focus();
});
window.addEventListener("hashchange", () => {
  if (document.querySelector(".group:target")) reset();
});
filter();
filters.hidden = false;
// A direct link from an essay can arrive before the filters become visible.
if (input.matches(":target")) input.focus();
