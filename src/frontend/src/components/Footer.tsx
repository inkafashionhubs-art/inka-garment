import { useSiteContent } from "@/hooks/useSiteContent";
import { Link } from "@tanstack/react-router";

const year = new Date().getFullYear();
const hostname = typeof window !== "undefined" ? window.location.hostname : "";
const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

export default function Footer() {
  const { data: site } = useSiteContent();

  const brand = site?.footerBrand ?? "IRON TEE CO.";
  const tagline =
    site?.footerTagline ??
    "Premium quality T-shirts forged for everyday strength.";
  const copyright =
    site?.footerCopyright ?? `© ${year} Iron Tee Co. All rights reserved.`;
  const navHome = site?.navHome ?? "Home";
  const navFaq = site?.navFaq ?? "FAQ";

  return (
    <footer
      data-ocid="site.footer"
      className="border-t mt-auto"
      style={{
        background: "oklch(0.18 0.02 280)",
        borderColor: "oklch(0.28 0.01 280)",
      }}
    >
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand block */}
          <div>
            <div className="font-display font-bold text-lg text-white tracking-tight mb-1">
              {brand}
            </div>
            <p className="text-sm text-white/50 max-w-xs">{tagline}</p>
          </div>

          {/* Nav links */}
          <nav
            className="flex flex-col sm:flex-row gap-4 sm:gap-8"
            aria-label="Footer navigation"
          >
            <Link
              to="/"
              data-ocid="footer.home_link"
              className="text-sm text-white/60 hover:text-white transition-colors duration-200"
            >
              {navHome}
            </Link>
            <Link
              to="/faq"
              data-ocid="footer.faq_link"
              className="text-sm text-white/60 hover:text-white transition-colors duration-200"
            >
              {navFaq}
            </Link>
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-8 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderColor: "oklch(0.28 0.01 280)" }}
        >
          <p className="text-xs text-white/40">{copyright}</p>
          <p className="text-xs text-white/30">
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-primary transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
