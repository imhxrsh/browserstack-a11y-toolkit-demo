import Icon from "@/components/Icon";

const standards = [
  "WCAG 2.1 & 2.2 (A, AA, AAA)",
  "Americans with Disabilities Act (ADA)",
  "European Accessibility Act (EAA)",
  "Section 508 & EN 301 549",
];

export default function Compliance() {
  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop px-gutter max-w-container-max mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 flex flex-col gap-6">
          <h2 className="font-headline-md text-headline-md text-text-main">
            Global Compliance Standards
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Ensure your digital properties meet the legal and ethical
            requirements of diverse jurisdictions worldwide. Our platform is
            continuously updated to test against the latest accessibility
            guidelines.
          </p>
          <ul className="flex flex-col gap-4 mt-4">
            {standards.map((standard) => (
              <li key={standard} className="flex items-center gap-3">
                <Icon name="check_circle" className="text-success-green" />
                <span className="font-body-md text-body-md text-text-main font-semibold">
                  {standard}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:w-1/2 grid grid-cols-2 gap-4">
          {["A", "AA", "AAA"].map((level) => (
            <div
              key={level}
              className="bg-surface-container p-6 rounded-lg border border-outline-variant flex flex-col items-center justify-center text-center gap-2 h-40"
            >
              <span className="font-display-lg text-display-lg text-primary">
                {level}
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant">
                WCAG Level {level}
              </span>
            </div>
          ))}
          <div className="bg-surface-container p-6 rounded-lg border border-outline-variant flex flex-col items-center justify-center text-center gap-2 h-40">
            <Icon name="policy" className="text-5xl text-primary" />
            <span className="font-label-md text-label-md text-on-surface-variant">
              Global Acts
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
