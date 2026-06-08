import Icon from "@/components/Icon";

export default function Spectra() {
  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop bg-inverse-surface text-inverse-on-surface px-gutter">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 flex flex-col gap-6 bg-surface p-8 rounded-xl border border-outline-variant shadow-lg text-on-surface">
          <div className="flex items-center gap-4 mb-2">
            <Icon name="memory" className="text-3xl text-primary" />
            <h3 className="font-headline-sm text-headline-sm text-text-main">
              Spectra Architecture
            </h3>
          </div>
          <div className="font-code-sm text-code-sm text-on-surface-variant bg-surface-container-low p-4 rounded border border-outline-variant overflow-x-auto">
            <code>
              {`// Spectra Rule Execution Example
engine.analyze({
    target: DOMNode,
    ruleset: ['WCAG_2_2_AA', 'ARIA_STRICT'],
    context: { framework: 'react' }
}).then(results => {
    report.generate(results);
});`}
            </code>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2">
            Our proprietary engine utilizes advanced DOM traversal and abstract
            syntax tree analysis to pinpoint precise violation locations across
            complex dynamic web applications.
          </p>
        </div>
        <div className="order-1 md:order-2 flex flex-col gap-6">
          <h2 className="font-headline-md text-headline-md text-surface-bright">
            Powered by the Spectra Rule Engine
          </h2>
          <p className="font-body-lg text-body-lg text-surface-variant">
            At the core of our platform lies the Spectra Rule Engine—a
            high-performance, deterministic evaluation system built for the
            modern web. It enables robust testing across design, code, and
            post-development environments.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
            <div className="flex items-start gap-4">
              <Icon name="speed" className="text-secondary-container mt-1" />
              <div>
                <h4 className="font-label-md text-label-md text-surface-bright mb-1">
                  High-Performance Evaluation
                </h4>
                <p className="font-body-md text-body-md text-surface-variant text-sm">
                  Scans complex single-page applications in milliseconds,
                  minimizing CI/CD pipeline overhead.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Icon
                name="account_tree"
                className="text-secondary-container mt-1"
              />
              <div>
                <h4 className="font-label-md text-label-md text-surface-bright mb-1">
                  Deep DOM Inspection
                </h4>
                <p className="font-body-md text-body-md text-surface-variant text-sm">
                  Analyzes shadow DOM boundaries and dynamically injected
                  content for comprehensive coverage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
