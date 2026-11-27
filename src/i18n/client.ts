import {
  DEFAULT_LOCALE,
  formatLocalizedDate,
  formatLocalizedReadingTime,
  formatMessage,
  isLocale,
  type Locale,
  type TranslationKey,
} from "./translations";

export const LOCALE_CHANGE_EVENT = "blog:locale-change";

export function getActiveLocale(): Locale {
  const fromDom = document.documentElement.dataset.locale;
  if (isLocale(fromDom)) return fromDom;
  try {
    const saved = localStorage.getItem("locale");
    if (isLocale(saved)) return saved;
  } catch {}
  return DEFAULT_LOCALE;
}

export function t(
  key: TranslationKey,
  params?: Record<string, string | number>,
  locale?: Locale,
): string {
  return formatMessage(locale ?? getActiveLocale(), key, params);
}

export function applyTranslationsToDOM(locale: Locale = getActiveLocale()) {
  document.documentElement.lang = locale;
  document.documentElement.dataset.locale = locale;

  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n as TranslationKey | undefined;
    if (!key) return;
    el.textContent = formatMessage(locale, key);
  });

  document
    .querySelectorAll<HTMLInputElement>("[data-i18n-placeholder]")
    .forEach((el) => {
      const key = el.dataset.i18nPlaceholder as TranslationKey | undefined;
      if (!key) return;
      el.placeholder = formatMessage(locale, key);
    });

  document
    .querySelectorAll<HTMLElement>("[data-i18n-aria-label]")
    .forEach((el) => {
      const key = el.dataset.i18nAriaLabel as TranslationKey | undefined;
      if (!key) return;
      el.setAttribute("aria-label", formatMessage(locale, key));
    });

  document
    .querySelectorAll<HTMLElement>("[data-i18n-post-count]")
    .forEach((el) => {
      const count = Number(el.dataset.i18nPostCount ?? "0");
      const key: TranslationKey =
        count === 1 ? "page.postCountOne" : "page.postCountMany";
      el.textContent = formatMessage(locale, key, { count });
    });

  document.querySelectorAll<HTMLElement>("[data-date-iso]").forEach((el) => {
    const iso = el.dataset.dateIso;
    if (!iso) return;
    el.textContent = formatLocalizedDate(iso, locale);
  });

  document
    .querySelectorAll<HTMLElement>("[data-reading-time]")
    .forEach((el) => {
      const raw = el.dataset.readingTime;
      if (!raw) return;
      el.textContent = formatLocalizedReadingTime(raw, locale);
    });
}

export function setActiveLocale(next: Locale) {
  if (!isLocale(next)) return;
  try {
    localStorage.setItem("locale", next);
  } catch {}
  applyTranslationsToDOM(next);
  window.dispatchEvent(
    new CustomEvent(LOCALE_CHANGE_EVENT, { detail: { locale: next } }),
  );
}
