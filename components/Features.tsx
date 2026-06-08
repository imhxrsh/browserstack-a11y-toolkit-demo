import Icon from "@/components/Icon";

const features = [
  {
    icon: "visibility",
    title: "A11y Issue Detection Agent",
    description:
      "Auto-detect complex accessibility issues across your application, powered by advanced heuristics and computer vision models.",
  },
  {
    icon: "auto_fix_high",
    title: "A11y Remediation Agent",
    description:
      "Get AI-generated fixes with ready-to-use code snippets. Accelerate resolution of contrast, ARIA, and structural violations.",
  },
  {
    icon: "devices",
    title: "Real Devices",
    description:
      "Test on 3000+ real mobile and desktop browsers hosted in our secure cloud infrastructure.",
  },
  {
    icon: "analytics",
    title: "Compliance Reporting",
    description:
      "Generate detailed audits for legal safety. Export actionable reports to share with stakeholders.",
  },
];

export default function Features() {
  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-low px-gutter border-y border-outline-variant">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16 max-w-2xl mx-auto gap-4 flex flex-col">
          <h2 className="font-headline-md text-headline-md text-text-main">
            Comprehensive Testing Suite
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Everything you need to ship accessible software faster, combining
            the speed of automation with the precision of AI-powered analysis.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-surface-container-lowest p-6 rounded-lg border border-outline-variant hover:shadow-[0_8px_24px_rgba(20,52,82,0.08)] transition-shadow group flex flex-col gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-surface-alt flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Icon name={feature.icon} className="text-2xl" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-text-main">
                {feature.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
