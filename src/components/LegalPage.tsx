import { useTranslation } from "react-i18next";
import logo from "@/assets/logo-primary.png";
import { Footer } from "@/components/Footer";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { LEGAL_TEXTS, type LegalBlock, type LegalTextId } from "@/content/legal/legal-text";

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p>{block}</p>;

  return (
    <ul className="flex list-disc flex-col gap-2 pl-5">
      {block.map(({ label, text }) => (
        <li key={label}>
          <strong className="font-semibold text-foreground">{label}</strong> {text}
        </li>
      ))}
    </ul>
  );
}

export function LegalPage({ id }: { id: LegalTextId }) {
  const { t, i18n } = useTranslation();
  const points = LEGAL_TEXTS[id][i18n.resolvedLanguage === "en" ? "en" : "es"];

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b px-6 md:h-20 md:px-12">
        <a href="./" aria-label={t("legal.home")}>
          <img src={logo} alt="" className="h-8 md:h-10" />
        </a>
        <LanguageSwitcher />
      </header>
      <main className="mx-auto flex max-w-[800px] flex-col gap-8 px-6 py-12 md:py-20">
        <h1 className="font-heading text-[32px] leading-[1.1] font-bold md:text-[40px]">
          {t(`footer.${id}`)}
        </h1>
        <p className="rounded-lg bg-secondary p-4 font-semibold">{t("legal.draft")}</p>
        {points.map(({ title, blocks }, index) => (
          <section key={title} className="flex flex-col gap-3 text-muted-foreground">
            <h2 className="font-heading text-xl font-bold text-foreground md:text-2xl">
              {index + 1}. {title}
            </h2>
            {blocks.map((block) => (
              <Block key={typeof block === "string" ? block : block[0]?.label} block={block} />
            ))}
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
