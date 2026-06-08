import Image from "next/image";
import Icon from "@/components/Icon";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDLKkUFd-E2DQ-xxgXXKIhOAuI8DFnjU2B-6HKwZAA_H8B1hjO-Ni6xO_ft07EuMvKsUz7EbNDNuToB4gKx8kDl7TN6IHVpIxw3W_LOWuOyunMNQP0YtGNNpc_mUmHil9T2jQgL0tqx5czygzraajXfgnaB7uiuhn2HMxWQpKH69LZH9tgPjssVt8sLF7Rsrq5LSuM-8am11axmoHLKhDxu3hiynS-JZP-wSDx_lDDZ2Uq-_ObNuGdI_9SicFrze8NM29a1CYv_rE8";

export default function Hero() {
  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop px-gutter max-w-container-max mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-text-main">
            Digital Accessibility for Everyone
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            Seamlessly test for WCAG compliance across 3000+ real browsers and
            devices. Build inclusive digital experiences with automated scanning
            and manual assistive technology testing.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-2">
            <button
              type="button"
              className="bg-secondary-container text-on-secondary-container font-label-md text-label-md px-6 py-3 rounded hover:bg-tertiary-container transition-colors shadow-[0_8px_24px_rgba(20,52,82,0.08)]"
            >
              Start Free Trial
            </button>
            <button
              type="button"
              className="bg-surface-container-lowest text-primary border border-outline-variant font-label-md text-label-md px-6 py-3 rounded hover:bg-surface-container-low transition-colors flex items-center gap-2"
            >
              <Icon name="play_circle" />
              Watch Demo
            </button>
          </div>
        </div>
        <div className="lg:col-span-6 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-surface-tint/10 to-transparent rounded-xl transform rotate-3" />
          <Image
            alt=""
            className="relative rounded-xl border border-outline-variant shadow-[0_8px_24px_rgba(20,52,82,0.08)] w-full object-cover"
            src={HERO_IMAGE}
            width={1200}
            height={800}
            priority
          />
        </div>
      </div>
    </section>
  );
}
