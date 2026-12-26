import test from "node:test";
import assert from "node:assert/strict";
import { siteConfig } from "../site/site.config.js";
import { translations } from "../site/translations.js";

test("profile has the fields required by the page", () => {
  for (const field of ["name", "handle", "initials", "photo"]) {
    assert.equal(typeof siteConfig.profile[field], "string", `${field} should be text`);
    assert.ok(siteConfig.profile[field].length > 0, `${field} should not be empty`);
  }
  assert.equal(typeof siteConfig.profile.location, "string");
  for (const language of Object.keys(translations)) {
    assert.ok(siteConfig.profile.bio[language], `profile bio should be translated to ${language}`);
  }
});

test("links have unique labels and safe, supported destinations", () => {
  const labels = siteConfig.links.map((link) => link.label);
  assert.equal(new Set(labels).size, labels.length, "link labels should be unique");

  for (const link of siteConfig.links) {
    assert.ok(link.label);
    assert.ok(link.icon);
    assert.match(link.url, /^(https?:\/\/|mailto:)/, `${link.label} should use a supported URL`);
    assert.doesNotThrow(() => new URL(link.url));
    for (const language of Object.keys(translations)) {
      assert.ok(
        typeof link.description === "string" || link.description[language],
        `${link.label} description should be available in ${language}`,
      );
    }
    if (link.favicon) {
      assert.match(link.favicon, /^https:\/\//, `${link.label} favicon should use HTTPS`);
      assert.doesNotThrow(() => new URL(link.favicon));
    }
  }
});

test("interface translations cover all supported languages", () => {
  for (const [language, copy] of Object.entries(translations)) {
    for (const field of [
      "languageName",
      "languageLabel",
      "profilePhoto",
      "titleSuffix",
      "metaDescription",
      "linksHeading",
      "linksNavigation",
      "footer",
      "theme",
    ]) {
      assert.ok(copy[field], `${language} should define ${field}`);
    }

    for (const mode of ["system", "light", "dark"]) {
      assert.ok(copy.themeModes[mode], `${language} should define the ${mode} theme label`);
    }
  }
  assert.ok(translations.ar, "Arabic should be available for right-to-left layout");
});
