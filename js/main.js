const btnToggle = document.querySelector(".header__toggle");
const iconToggle = document.querySelector(".header__toggle--icon");
const tbToggle = document.querySelector(".header__table");
const listToggle = document.querySelectorAll(".header__table--item");
const body = document.body;
btnToggle.addEventListener("click", () => {
  tbToggle.classList.toggle("display-none");
});

listToggle.forEach((element, index) => {
  element.addEventListener("click", () => {
    listToggle.forEach((e) => {
      e.classList.remove("header__table--item-active");
    });
    element.classList.add("header__table--item-active");
    if (index == 0)
      iconToggle.innerHTML = ` <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2"></path>
          <path d="M12 20v2"></path>
          <path d="m4.93 4.93 1.41 1.41"></path>
          <path d="m17.66 17.66 1.41 1.41"></path>
          <path d="M2 12h2"></path>
          <path d="M20 12h2"></path>
          <path d="m6.34 17.66-1.41 1.41"></path>
          <path d="m19.07 4.93-1.41 1.41"></path>
        </svg>`;
    body.classList.remove("dark-theme");

    if (index == 1) {
      iconToggle.innerHTML = ` <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon-star">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
            <path d="M19 3v4"></path>
            <path d="M21 5h-4"></path>
          </svg>`;
      body.classList.add("dark-theme");
    }

    if (index == 2) {
      applySystemTheme();
    }
  });
});

function applySystemTheme() {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (prefersDark) {
    body.classList.add("dark-theme");
    iconToggle.innerHTML = ` 
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
           viewBox="0 0 24 24" fill="none" stroke="currentColor" 
           stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
           class="lucide lucide-moon-star">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
        <path d="M19 3v4"></path>
        <path d="M21 5h-4"></path>
      </svg>`;
  } else {
    body.classList.remove("dark-theme");
    iconToggle.innerHTML = ` 
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
           viewBox="0 0 24 24" fill="none" stroke="currentColor" 
           stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
           class="lucide lucide-sun">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2"></path>
        <path d="M12 20v2"></path>
        <path d="m4.93 4.93 1.41 1.41"></path>
        <path d="m17.66 17.66 1.41 1.41"></path>
        <path d="M2 12h2"></path>
        <path d="M20 12h2"></path>
        <path d="m6.34 17.66-1.41 1.41"></path>
        <path d="m19.07 4.93-1.41 1.41"></path>
      </svg>`;
  }
}

applySystemTheme();

window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", applySystemTheme);

function copyValue() {
  const text = "duongbangha19102004@gmail.com";
  navigator.clipboard.writeText(text);
}

const email = document.querySelectorAll(".button--email");
email.forEach((element) => {
  element.addEventListener("click", () => {
    element.classList.add("copy");
    copyValue();
    setTimeout(() => {
      element.classList.remove("copy");
    }, 2000);
  });
});
