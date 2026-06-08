export default function Footer() {
  return (
    <footer className="bg-inverse-surface transition-colors">
      <div className="w-full py-section-padding-desktop px-gutter max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <span className="font-headline-sm text-headline-sm font-bold text-surface-bright">
            BrowserStack
          </span>
          <p className="font-body-md text-body-md text-secondary-fixed">
            © 2026 BrowserStack. All rights reserved. Built for radical
            inclusivity.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-label-md text-secondary-fixed uppercase tracking-wider mb-2">
            Product
          </h4>
          <a
            className="font-body-md text-body-md text-surface-variant hover:text-secondary-container underline transition-all opacity-80 hover:opacity-100"
            href="#"
          >
            Accessibility Features
          </a>
          <a
            className="font-body-md text-body-md text-surface-variant hover:text-secondary-container underline transition-all opacity-80 hover:opacity-100"
            href="#"
          >
            Automated Testing
          </a>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-label-md text-secondary-fixed uppercase tracking-wider mb-2">
            Resources
          </h4>
          <a
            className="font-body-md text-body-md text-surface-variant hover:text-secondary-container underline transition-all opacity-80 hover:opacity-100"
            href="#"
          >
            WCAG Guide
          </a>
          <a
            className="font-body-md text-body-md text-surface-variant hover:text-secondary-container underline transition-all opacity-80 hover:opacity-100"
            href="#"
          >
            Contact Support
          </a>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-label-md text-secondary-fixed uppercase tracking-wider mb-2">
            Legal
          </h4>
          <a
            className="font-body-md text-body-md text-surface-variant hover:text-secondary-container underline transition-all opacity-80 hover:opacity-100"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="font-body-md text-body-md text-surface-variant hover:text-secondary-container underline transition-all opacity-80 hover:opacity-100"
            href="#"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
