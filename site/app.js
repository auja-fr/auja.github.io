import { siteConfig } from "./site.config.js";
import { translations } from "./translations.js";

const profileName = document.querySelector("#profile-name");
const profileHandle = document.querySelector("#profile-handle");
const profileLocation = document.querySelector("#profile-location");
const profileBio = document.querySelector("#profile-bio");
const avatar = document.querySelector("#avatar");
const linkList = document.querySelector("#link-list");
const footerNote = document.querySelector("#footer-note");
const languageSelect = document.querySelector("#language-select");
const linksHeading = document.querySelector("#links-heading");
const metaDescription = document.querySelector('meta[name="description"]');

profileName.textContent = siteConfig.profile.name;
profileHandle.textContent = siteConfig.profile.handle;
profileLocation.textContent = siteConfig.profile.location;
profileLocation.hidden = !siteConfig.profile.location;
const avatarFallback = document.createElement("span");
avatarFallback.className = "avatar-fallback";
avatarFallback.textContent = siteConfig.profile.initials;
avatar.append(avatarFallback);

const profilePhoto = document.createElement("img");
profilePhoto.className = "avatar-photo";
profilePhoto.src = siteConfig.profile.photo;
profilePhoto.alt = "";
profilePhoto.addEventListener("load", () => avatar.classList.add("has-photo"));
profilePhoto.addEventListener("error", () => profilePhoto.remove());
avatar.append(profilePhoto);

const linkDescriptions = [];
for (const link of siteConfig.links) {
  const anchor = document.createElement("a");
  anchor.className = `link-card${link.featured ? " link-card-featured" : ""}`;
  anchor.href = link.url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";

  const icon = document.createElement("span");
  icon.className = "link-icon";
  icon.setAttribute("aria-hidden", "true");
  const iconFallback = document.createElement("span");
  iconFallback.className = "link-icon-fallback";
  iconFallback.textContent = link.icon;
  icon.append(iconFallback);

  const linkUrl = new URL(link.url);
  if (linkUrl.protocol === "http:" || linkUrl.protocol === "https:") {
    const favicon = document.createElement("img");
    favicon.src = link.favicon || `${linkUrl.origin}/favicon.ico`;
    favicon.alt = "";
    favicon.referrerPolicy = "no-referrer";
    favicon.addEventListener("load", () => icon.classList.add("has-favicon"));
    favicon.addEventListener("error", () => favicon.remove());
    icon.append(favicon);
  }

  const copy = document.createElement("span");
  copy.className = "link-copy";
  const label = document.createElement("span");
  label.className = "link-label";
  label.textContent = link.label;
  const description = document.createElement("span");
  description.className = "link-description";
  linkDescriptions.push({ element: description, value: link.description });
  copy.append(label, description);

  const arrow = document.createElement("span");
  arrow.className = "link-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";

  anchor.append(icon, copy, arrow);
  linkList.append(anchor);
}

for (const [code, copy] of Object.entries(translations)) {
  const option = document.createElement("option");
  option.value = code;
  option.textContent = copy.languageName;
  languageSelect.append(option);
}

let currentLanguage = localStorage.getItem("site-language");
if (!Object.hasOwn(translations, currentLanguage)) {
  currentLanguage = "en";
}
languageSelect.value = currentLanguage;

function localize(value) {
  return typeof value === "string" ? value : value[currentLanguage];
}

function applyLanguage() {
  const copy = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.title = `${siteConfig.profile.name} — ${copy.titleSuffix}`;
  metaDescription.content = copy.metaDescription;
  avatar.setAttribute("aria-label", `${siteConfig.profile.name} ${copy.profilePhoto}`);
  profileBio.textContent = localize(siteConfig.profile.bio);
  linksHeading.textContent = copy.linksHeading;
  linkList.setAttribute("aria-label", copy.linksNavigation);
  footerNote.textContent = copy.footer;
  languageSelect.setAttribute("aria-label", copy.languageLabel);

  for (const { element, value } of linkDescriptions) {
    element.textContent = localize(value);
  }
}

const themeToggle = document.querySelector("#theme-toggle");
const themeLabel = document.querySelector("#theme-label");
const themeIcon = document.querySelector("#theme-icon");
const themeOptions = ["system", "light", "dark"];
let themePreference = localStorage.getItem("theme-preference");

if (!themeOptions.includes(themePreference)) {
  themePreference = "system";
}

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme() {
  const copy = translations[currentLanguage];
  const theme = themePreference === "system"
    ? (systemTheme.matches ? "dark" : "light")
    : themePreference;

  document.documentElement.dataset.theme = theme;
  themeLabel.textContent = copy.themeModes[themePreference];
  themeIcon.textContent = theme === "dark" ? "☾" : themePreference === "system" ? "◐" : "☼";
  themeToggle.setAttribute("aria-label", `${copy.theme}: ${copy.themeModes[themePreference]}`);
}

languageSelect.addEventListener("change", () => {
  currentLanguage = languageSelect.value;
  localStorage.setItem("site-language", currentLanguage);
  applyLanguage();
  applyTheme();
});

themeToggle.addEventListener("click", () => {
  themePreference = themeOptions[(themeOptions.indexOf(themePreference) + 1) % themeOptions.length];
  localStorage.setItem("theme-preference", themePreference);
  applyTheme();
});

systemTheme.addEventListener("change", () => {
  if (themePreference === "system") {
    applyTheme();
  }
});

applyLanguage();
applyTheme();
