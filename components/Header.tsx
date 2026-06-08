import Image from "next/image";
import Icon from "@/components/Icon";

export default function Header() {
  return (
    <nav className="bg-surface sticky top-0 w-full z-50 border-b border-outline-variant transition-colors duration-200">
      <div className="flex justify-between items-center px-gutter max-w-container-max mx-auto h-16">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt=""
            width={32}
            height={32}
            className="w-8 h-8 rounded object-cover"
          />
          <span className="font-headline-sm text-headline-sm font-bold text-text-main">
            BrowserStack Accessibility
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Products
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Solutions
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Pricing
          </a>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="hidden md:block font-label-md text-label-md text-text-main hover:text-primary transition-colors"
          >
            Sign In
          </button>
          <button
            type="button"
            className="font-label-md text-label-md bg-surface-container-highest text-primary px-4 py-2 rounded border border-surface-tint hover:bg-surface-tint hover:text-on-primary transition-colors duration-150 scale-95 hover:scale-100"
          >
            Sign Up
          </button>
          <button type="button" className="md:hidden text-text-main">
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </nav>
  );
}
