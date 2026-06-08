import Image from "next/image";

const testimonials = [
  {
    quote:
      "BrowserStack has transformed how we approach WCAG compliance. The ability to test on real devices with native screen readers is unparalleled.",
    name: "Sarah Jenkins",
    role: "Lead QA, FinTech Corp",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBLZ8rbnKtjqDlxhJaoTO1DJ6hW-rr2iWgQmxlM7dZ87gYkLDcnN7I8_QvwObSurLRxXBYD8p4pylucYpXJH5arU3m5uOWkUujKq1ECUZ1WzEdA-Luwox3P0DxgOewmZaDbQQwRvbBl4frn_D8iibqjEv1384dNYAvolRgwdElU6Whxfj03zeiw9QhNdbQxfe2QJeKO7eoxn-bipQsTd1kpyyPuPqMyryTilp9x4yRFIPtTfnsgU_SD1SgfQ6KGNDi316ybfNKYCKg",
  },
  {
    quote:
      "The automated scanning catches 80% of our issues before manual testing even begins. It's an indispensable part of our inclusive design process.",
    name: "David Chen",
    role: "VP of Engineering, HealthUI",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA-EORjDxst6zpi-iU2aWRqjs6UEfgA4HDPmNdI8bauYlWNT-vX0B2jq_WGN_eO66eVV9uAZYUQEiE96FfD6m7H2PPzs0cvJQn01og6ZKyHuFhnc0TUqcSLTz_pBmf_VpFjCZ0CxoyZ-AnqhpmP1ONn8PaVhmabyuRYrx5N1QsG70RzC3kpGUzhfhiYXyOp5JibCq_yVn7fW7AKp6lv2MI0F5ndWYB2GkSN-YG1QEcMO6Ey15ZevGe1hCeYs-hp5XNsFbdD6-TmnSQ",
  },
  {
    quote:
      "Generating compliance reports used to take days. Now it takes minutes. BrowserStack gives us the confidence that we are building for everyone.",
    name: "Elena Rodriguez",
    role: "Director of Accessibility, EduTech",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDylFqjiwvXQ9OZHiTAXlfLCoiRbwENc3LTuGGJoHSnhQAvv0zmePd96MfwYaPvHxzHN4Aa28uiwP3mZFyAjU_yBAI5bH7lW1PJOlqj8u6dwEyjh0tFetJlXvDqgdidZTpMq6WMBglx5bh-GMiU3gEYQHsd0NV8os1x9N8JwdSp41aZBi7xGxx7nd7ulZWPsN4nEGllYN5MX0AiU4ApcDbqMVGUBSE4G9HWNDjc8AQ1iwmmIccTc9v3EOOCTtwqA0Gow68qGWCV9LQ",
  },
];

export default function Testimonials() {
  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop px-gutter max-w-container-max mx-auto">
      <h2 className="font-headline-md text-headline-md text-text-main text-center mb-12">
        Trusted by Accessibility Leaders
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.name}
            className="flex flex-col gap-6 bg-surface-container-lowest p-8 border border-outline-variant rounded-xl"
          >
            <p className="font-headline-sm text-headline-sm text-text-main leading-snug">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
            <div className="flex items-center gap-4 mt-auto pt-4 border-t border-surface-container-high">
              <Image
                alt=""
                className="w-12 h-12 rounded-full object-cover border border-outline-variant"
                src={testimonial.image}
                width={48}
                height={48}
              />
              <div>
                <p className="font-label-md text-label-md text-text-main">
                  {testimonial.name}
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                  {testimonial.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
