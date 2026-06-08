import Icon from "@/components/Icon";

export default function ContactNewsletter() {
  return (
    <section className="max-w-container-max mx-auto px-gutter mb-16 mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border border-outline-variant rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(20,52,82,0.08)]">
        <div className="bg-surface-container-lowest p-8 md:p-12">
          <h3 className="font-headline-md text-headline-md text-text-main mb-2">
            Get in Touch
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">
            Need help integrating accessibility into your workflow? Our experts
            are here.
          </p>
          <form className="flex flex-col gap-4">
            <div>
              <label
                className="block font-label-md text-label-md text-text-main mb-1"
                htmlFor="name"
              >
                Name
              </label>
              <input
                className="w-full bg-surface border border-outline-variant rounded p-3 font-body-md focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                id="name"
                placeholder="Jane Doe"
                type="text"
              />
            </div>
            <div>
              <label
                className="block font-label-md text-label-md text-text-main mb-1"
                htmlFor="email"
              >
                Work Email
              </label>
              <input
                className="w-full bg-surface border border-outline-variant rounded p-3 font-body-md focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                id="email"
                placeholder="jane@company.com"
                type="email"
              />
            </div>
            <div>
              <label
                className="block font-label-md text-label-md text-text-main mb-1"
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                className="w-full bg-surface border border-outline-variant rounded p-3 font-body-md focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                id="message"
                placeholder="How can we help?"
                rows={3}
              />
            </div>
            <button
              type="button"
              className="mt-2 bg-primary text-on-primary font-label-md text-label-md px-6 py-3 rounded hover:bg-high-contrast-blue transition-colors self-start"
            >
              Send Message
            </button>
          </form>
        </div>
        <div className="bg-inverse-surface text-inverse-on-surface p-8 md:p-12 flex flex-col justify-center items-start">
          <Icon name="mail" className="text-4xl text-secondary-container mb-4" />
          <h3 className="font-headline-md text-headline-md mb-2">
            Stay Updated
          </h3>
          <p className="font-body-md text-body-md text-surface-variant mb-8 max-w-sm">
            Join our newsletter for the latest insights on web accessibility
            guidelines, compliance tips, and product updates.
          </p>
          <form className="w-full flex flex-col sm:flex-row gap-2">
            <input
              className="flex-1 bg-surface-container-lowest text-on-surface border-none rounded p-3 font-body-md focus:ring-2 focus:ring-secondary-container"
              placeholder="Enter your email"
              type="email"
            />
            <button
              type="button"
              className="bg-secondary-container text-on-secondary-container font-label-md text-label-md px-6 py-3 rounded hover:bg-[#e67600] transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
