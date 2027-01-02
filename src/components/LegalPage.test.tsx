import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL_TEXTS } from "@/content/legal/legal-text";

describe("legal page", () => {
  it.each([
    ["terms", "Términos y condiciones", "1. Quiénes somos", "12. Cambios en este texto"],
    [
      "privacy",
      "Política de privacidad",
      "1. Quién responde por tus datos",
      "9. Cambios en este texto",
    ],
  ] as const)("shows the numbered points of the %s", (id, title, first, last) => {
    render(<LegalPage id={id} />);

    const main = within(screen.getByRole("main"));
    const points = main.getAllByRole("heading", { level: 2 });

    expect(main.getByRole("heading", { level: 1, name: title })).toBeInTheDocument();
    expect(points[0]).toHaveTextContent(first);
    expect(points.at(-1)).toHaveTextContent(last);
  });

  it.each(["terms", "privacy"] as const)("fills the %s with the data of Wiski", (id) => {
    render(<LegalPage id={id} />);

    const main = screen.getByRole("main");

    expect(main).toHaveTextContent("wiskiphotobook@gmail.com");
    expect(main).toHaveTextContent("al menos 90 días después de la entrega");
    expect(main).toHaveTextContent("al menos 30 días después de la cancelación");
    expect(main).not.toHaveTextContent(/[{}]|undefined/);
  });

  it("says that the text is a draft while data is missing", () => {
    render(<LegalPage id="terms" />);

    expect(
      screen.getByText("Borrador: faltan datos de Wiski Photobook por completar."),
    ).toBeInTheDocument();
  });

  it("switches the text to English", async () => {
    const user = userEvent.setup();
    render(<LegalPage id="privacy" />);

    await user.selectOptions(screen.getByRole("combobox", { name: "Idioma" }), "en");

    expect(
      screen.getByRole("heading", { level: 2, name: "1. Who is responsible for your data" }),
    ).toBeInTheDocument();
  });

  it("links back to the landing page", () => {
    render(<LegalPage id="terms" />);

    expect(screen.getByRole("link", { name: "Ir al inicio de Wiski Photobook" })).toHaveAttribute(
      "href",
      "./",
    );
  });

  it.each(["terms", "privacy"] as const)("has the same blocks of the %s in each language", (id) => {
    const shape = (language: "es" | "en") =>
      LEGAL_TEXTS[id][language].map(({ blocks }) =>
        blocks.map((block) => (typeof block === "string" ? "paragraph" : block.length)),
      );

    expect(shape("en")).toEqual(shape("es"));
  });
});
