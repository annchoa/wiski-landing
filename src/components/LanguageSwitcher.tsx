import { CaretDownIcon } from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";

const LANGUAGES = ["es", "en"];

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  return (
    <div className="relative flex items-center">
      <select
        aria-label={t("header.language")}
        value={i18n.resolvedLanguage}
        onChange={(event) => i18n.changeLanguage(event.target.value)}
        className="language-select cursor-pointer appearance-none bg-transparent py-2 pr-9 pl-4 text-base font-medium rounded-full outline-none transition-all duration-200 hover:bg-secondary/60 motion-safe:hover:-translate-y-0.5"
      >
        {LANGUAGES.map((language) => (
          <option key={language} value={language}>
            {language}
          </option>
        ))}
      </select>
      <CaretDownIcon aria-hidden className="pointer-events-none absolute right-4 size-4" />
    </div>
  );
}
