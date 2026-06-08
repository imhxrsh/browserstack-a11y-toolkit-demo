import Icon from "@/components/Icon";

const stages = [
  {
    icon: "design_services",
    title: "1. Design Phase",
    description:
      "Catch contrast and structural issues early with our Figma plugin. Design with confidence knowing your color palettes meet WCAG requirements.",
  },
  {
    icon: "code",
    title: "2. Development Phase",
    description:
      "Integrate our testing suite into GitHub Actions, GitLab CI, or Jenkins. Block PRs that introduce new accessibility regressions.",
  },
  {
    icon: "rocket_launch",
    title: "3. Production Monitoring",
    description:
      "Continuously scan live environments. Set up automated alerts for critical violations introduced by content updates or third-party scripts.",
  },
];

export default function Workflow() {
  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop px-gutter max-w-container-max mx-auto bg-surface-container-lowest border-b border-outline-variant">
      <div className="text-center mb-16 max-w-2xl mx-auto gap-4 flex flex-col">
        <h2 className="font-headline-md text-headline-md text-text-main">
          Seamless Workflow Integration
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Embed accessibility checks seamlessly into your existing development
          lifecycle, from initial design to final production monitoring.
        </p>
      </div>
      <div className="relative">
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-outline-variant -z-10 transform -translate-y-1/2" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stages.map((stage) => (
            <div
              key={stage.title}
              className="bg-surface p-8 rounded-xl border border-outline-variant shadow-[0_4px_12px_rgba(20,52,82,0.05)] relative flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center mb-6 border-4 border-surface shadow-sm">
                <Icon name={stage.icon} className="text-3xl" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-text-main mb-3">
                {stage.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
