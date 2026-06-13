import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useSiteContent } from "@/hooks/useSiteContent";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, ShoppingBag, ShoppingCart, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, login, clear, isInitializing, isLoggingIn } =
    useInternetIdentity();
  const { data: site } = useSiteContent();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const navHome = site?.navHome ?? "Home";
  const navFaq = site?.navFaq ?? "FAQ";
  const navAdmin = site?.navAdmin ?? "Admin";
  const navShopAll = site?.navShopAll ?? "Shop All";
  const navShipping = site?.navShipping ?? "Shipping";

  const navLinks = [
    { label: navHome, to: "/" },
    { label: "Shop Collections", to: "/collections" },
    { label: navShopAll, to: "/shop-all" },
    { label: navShipping, to: "/shipping" },
    { label: navFaq, to: "/faq" },
  ];

  return (
    <header
      data-ocid="site.header"
      className="sticky top-0 z-50 border-b"
      style={{
        background: "oklch(0.18 0.02 280)",
        borderColor: "oklch(0.28 0.01 280)",
      }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          data-ocid="site.logo_link"
          className="font-display font-bold text-xl tracking-tight text-white hover:text-primary transition-colors duration-200 flex items-center gap-2"
        >
          <ShoppingBag className="w-5 h-5 text-primary" />
          <span>{site?.footerBrand ?? "IRON TEE CO."}</span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid={`nav.${link.to === "/" ? "home" : link.to.replace("/", "").replace("-", "_")}_link`}
              className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-200 relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all after:duration-200 hover:after:w-full"
              activeProps={{ className: "text-white after:w-full" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {isAuthenticated && (
            <Link
              to="/admin"
              data-ocid="nav.admin_link"
              className="hidden md:inline-flex text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200"
            >
              {navAdmin}
            </Link>
          )}
          <Button
            data-ocid="auth.login_button"
            variant="outline"
            size="sm"
            onClick={
              isAuthenticated
                ? () => {
                    clear();
                  }
                : () => {
                    login();
                  }
            }
            disabled={isInitializing || isLoggingIn}
            className="hidden md:inline-flex border-white/20 text-white hover:bg-white/10 hover:text-white bg-transparent"
          >
            {isInitializing
              ? "Loading..."
              : isLoggingIn
                ? "Logging in..."
                : isAuthenticated
                  ? "Logout"
                  : "Login"}
          </Button>

          {/* Cart icon */}
          <button
            type="button"
            data-ocid="cart.icon_button"
            aria-label={`Shopping cart${itemCount > 0 ? `, ${itemCount} items` : ""}`}
            onClick={() => navigate({ to: "/checkout" })}
            className="relative text-white/80 hover:text-white transition-colors duration-200 p-1"
          >
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span
                data-ocid="cart.item_count_badge"
                className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                style={{ background: "oklch(0.55 0.22 25)" }}
              >
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            data-ocid="nav.mobile_menu_toggle"
            className="md:hidden text-white/80 hover:text-white p-1"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300",
          menuOpen ? "max-h-64" : "max-h-0",
        )}
        style={{ background: "oklch(0.14 0.015 280)" }}
      >
        <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid={`nav.mobile_${link.to === "/" ? "home" : link.to.replace("/", "").replace("-", "_")}_link`}
              className="text-sm font-medium text-white/80 hover:text-white py-1 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {isAuthenticated && (
            <Link
              to="/admin"
              data-ocid="nav.mobile_admin_link"
              className="text-sm font-medium text-primary hover:text-primary/80 py-1 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {navAdmin}
            </Link>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={
              isAuthenticated
                ? () => {
                    clear();
                    setMenuOpen(false);
                  }
                : () => {
                    login();
                  }
            }
            disabled={isInitializing || isLoggingIn}
            className="border-white/20 text-white hover:bg-white/10 bg-transparent w-fit"
          >
            {isInitializing
              ? "Loading..."
              : isAuthenticated
                ? "Logout"
                : "Login"}
          </Button>
        </div>
      </div>
    </header>
  );
}
