const languageButtons = document.querySelectorAll(".lang-btn");
const translatableNodes = document.querySelectorAll("[data-cn][data-en]");

function setLanguage(lang) {
  const key = lang === "en" ? "en" : "cn";
  document.documentElement.lang = key === "cn" ? "zh-CN" : "en";

  translatableNodes.forEach((node) => {
    node.innerHTML = node.dataset[key];
  });

  languageButtons.forEach((button) => {
    const active = button.dataset.lang === key;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

setLanguage("cn");
