import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSiteContent, useUpdateSiteContent } from "@/hooks/useSiteContent";
import { ChevronDown, ChevronRight, Loader2, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Collapsible Section ──────────────────────────────────────────────────────

interface SectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  ocid: string;
}

function Section({
  title,
  description,
  children,
  defaultOpen = false,
  ocid,
}: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      data-ocid={ocid}
      className="border border-border rounded-xl overflow-hidden"
    >
      <button
        type="button"
        data-ocid={`${ocid}_toggle`}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 bg-card hover:bg-muted/30 transition-colors duration-200 text-left"
      >
        <div>
          <span className="font-display font-semibold text-foreground text-sm uppercase tracking-wide">
            {title}
          </span>
          {description && (
            <p className="text-xs text-muted-foreground mt-0.5">
              {description}
            </p>
          )}
        </div>
        {open ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
        ) : (
          <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-5 py-5 bg-background border-t border-border space-y-4">
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Field Row ────────────────────────────────────────────────────────────────

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  ocid: string;
}

function Field({
  id,
  label,
  hint,
  value,
  onChange,
  placeholder,
  ocid,
}: FieldProps) {
  return (
    <div className="space-y-1.5">
      <Label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
      >
        {label}
      </Label>
      <Input
        id={id}
        data-ocid={ocid}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="text-sm"
      />
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

// ─── Main Form ────────────────────────────────────────────────────────────────

type Fields = {
  navHome: string;
  navFaq: string;
  navAdmin: string;
  navShopAll: string;
  navShipping: string;
  heroBadge: string;
  heroTitle: string;
  heroTagline: string;
  gridSectionLabel: string;
  gridHeading: string;
  gridCardHint: string;
  ctaLabel: string;
  ctaHeading: string;
  ctaCopy: string;
  ctaButton: string;
  productBackButton: string;
  productBadge: string;
  productColorsHeading: string;
  productColorsCopy: string;
  faqPageLabel: string;
  faqPageHeading: string;
  faqPageSubheading: string;
  shippingPageHeading: string;
  shippingPageSubheading: string;
  shopAllPageHeading: string;
  shopAllPageSubheading: string;
  footerBrand: string;
  footerTagline: string;
  footerCopyright: string;
};

const DEFAULTS: Fields = {
  navHome: "Home",
  navFaq: "FAQ",
  navAdmin: "Admin",
  navShopAll: "Shop All",
  navShipping: "Shipping",
  heroBadge: "Premium Quality",
  heroTitle: "FORGED IN STYLE. WORN FOR STRENGTH.",
  heroTagline:
    "Premium quality T-shirts built to last. Limited drops, maximum character.",
  gridSectionLabel: "Best Sellers",
  gridHeading: "Best Sellers",
  gridCardHint: "Tap to view details →",
  ctaLabel: "Questions?",
  ctaHeading: "Need help choosing the right fit?",
  ctaCopy:
    "Browse our frequently asked questions for sizing, shipping, and care instructions.",
  ctaButton: "View FAQ",
  productBackButton: "Back to Shop",
  productBadge: "T-Shirt",
  productColorsHeading: "Available Colors",
  productColorsCopy:
    "Swipe through the images above to preview each color option.",
  faqPageLabel: "Support",
  faqPageHeading: "Frequently Asked Questions",
  faqPageSubheading:
    "Everything you need to know about our T-shirts, ordering, and shipping.",
  shippingPageHeading: "Shipping Information",
  shippingPageSubheading:
    "Everything you need to know about delivery times, rates, and policies.",
  shopAllPageHeading: "Shop All",
  shopAllPageSubheading: "Browse our complete collection of premium T-shirts.",
  footerBrand: "IRON TEE CO.",
  footerTagline: "Premium quality T-shirts forged for everyday strength.",
  footerCopyright: `© ${new Date().getFullYear()} Iron Tee Co. All rights reserved.`,
};

export default function SiteSettingsForm() {
  const { data: content, isLoading } = useSiteContent();
  const updateContent = useUpdateSiteContent();
  const [fields, setFields] = useState<Fields>(DEFAULTS);

  useEffect(() => {
    if (content) {
      setFields({
        navHome: content.navHome || DEFAULTS.navHome,
        navFaq: content.navFaq || DEFAULTS.navFaq,
        navAdmin: content.navAdmin || DEFAULTS.navAdmin,
        navShopAll: content.navShopAll || DEFAULTS.navShopAll,
        navShipping: content.navShipping || DEFAULTS.navShipping,
        heroBadge: content.heroBadge || DEFAULTS.heroBadge,
        heroTitle: content.heroTitle || DEFAULTS.heroTitle,
        heroTagline: content.heroTagline || DEFAULTS.heroTagline,
        gridSectionLabel: content.gridSectionLabel || DEFAULTS.gridSectionLabel,
        gridHeading: content.gridHeading || DEFAULTS.gridHeading,
        gridCardHint: content.gridCardHint || DEFAULTS.gridCardHint,
        ctaLabel: content.ctaLabel || DEFAULTS.ctaLabel,
        ctaHeading: content.ctaHeading || DEFAULTS.ctaHeading,
        ctaCopy: content.ctaCopy || DEFAULTS.ctaCopy,
        ctaButton: content.ctaButton || DEFAULTS.ctaButton,
        productBackButton:
          content.productBackButton || DEFAULTS.productBackButton,
        productBadge: content.productBadge || DEFAULTS.productBadge,
        productColorsHeading:
          content.productColorsHeading || DEFAULTS.productColorsHeading,
        productColorsCopy:
          content.productColorsCopy || DEFAULTS.productColorsCopy,
        faqPageLabel: content.faqPageLabel || DEFAULTS.faqPageLabel,
        faqPageHeading: content.faqPageHeading || DEFAULTS.faqPageHeading,
        faqPageSubheading:
          content.faqPageSubheading || DEFAULTS.faqPageSubheading,
        shippingPageHeading:
          content.shippingPageHeading || DEFAULTS.shippingPageHeading,
        shippingPageSubheading:
          content.shippingPageSubheading || DEFAULTS.shippingPageSubheading,
        shopAllPageHeading:
          content.shopAllPageHeading || DEFAULTS.shopAllPageHeading,
        shopAllPageSubheading:
          content.shopAllPageSubheading || DEFAULTS.shopAllPageSubheading,
        footerBrand: content.footerBrand || DEFAULTS.footerBrand,
        footerTagline: content.footerTagline || DEFAULTS.footerTagline,
        footerCopyright: content.footerCopyright || DEFAULTS.footerCopyright,
      });
    }
  }, [content]);

  const set = (key: keyof Fields) => (value: string) =>
    setFields((prev) => ({ ...prev, [key]: value }));

  const handleSave = async () => {
    try {
      await updateContent.mutateAsync(fields);
      toast.success("Site text updated!");
    } catch {
      toast.error("Failed to update site text");
    }
  };

  if (isLoading) {
    return (
      <div
        data-ocid="admin.settings_loading_state"
        className="flex items-center gap-2 text-muted-foreground py-8"
      >
        <Loader2 className="w-4 h-4 animate-spin" />
        Loading settings...
      </div>
    );
  }

  return (
    <div data-ocid="admin.settings_form" className="space-y-3">
      {/* Navigation */}
      <Section
        title="Navigation"
        description="Labels shown in the header and mobile menu"
        ocid="admin.section_navigation"
        defaultOpen
      >
        <Field
          id="navHome"
          label="Home link label"
          value={fields.navHome}
          onChange={set("navHome")}
          placeholder="Home"
          ocid="admin.nav_home_input"
        />
        <Field
          id="navFaq"
          label="FAQ link label"
          value={fields.navFaq}
          onChange={set("navFaq")}
          placeholder="FAQ"
          ocid="admin.nav_faq_input"
        />
        <Field
          id="navAdmin"
          label="Admin link label"
          value={fields.navAdmin}
          onChange={set("navAdmin")}
          placeholder="Admin"
          ocid="admin.nav_admin_input"
        />
        <Field
          id="navShopAll"
          label="Shop All link label"
          value={fields.navShopAll}
          onChange={set("navShopAll")}
          placeholder="Shop All"
          ocid="admin.nav_shop_all_input"
        />
        <Field
          id="navShipping"
          label="Shipping link label"
          value={fields.navShipping}
          onChange={set("navShipping")}
          placeholder="Shipping"
          ocid="admin.nav_shipping_input"
        />
      </Section>

      {/* Hero */}
      <Section
        title="Hero"
        description="Content in the homepage hero banner"
        ocid="admin.section_hero"
      >
        <Field
          id="heroBadge"
          label="Badge text"
          value={fields.heroBadge}
          onChange={set("heroBadge")}
          placeholder="Premium Quality"
          ocid="admin.hero_badge_input"
        />
        <Field
          id="heroTitle"
          label="Hero title"
          value={fields.heroTitle}
          onChange={set("heroTitle")}
          placeholder="FORGED IN STYLE. WORN FOR STRENGTH."
          ocid="admin.hero_title_input"
        />
        <Field
          id="heroTagline"
          label="Hero tagline"
          value={fields.heroTagline}
          onChange={set("heroTagline")}
          placeholder="Premium quality T-shirts built to last."
          ocid="admin.hero_tagline_input"
        />
      </Section>

      {/* Products Section */}
      <Section
        title="Products Section"
        description="Labels above the product grid on the homepage"
        ocid="admin.section_products"
      >
        <Field
          id="gridSectionLabel"
          label="Section label (small caps)"
          value={fields.gridSectionLabel}
          onChange={set("gridSectionLabel")}
          placeholder="Best Sellers"
          ocid="admin.grid_section_label_input"
        />
        <Field
          id="gridHeading"
          label="Section heading"
          value={fields.gridHeading}
          onChange={set("gridHeading")}
          placeholder="Best Sellers"
          ocid="admin.grid_heading_input"
        />
        <Field
          id="gridCardHint"
          label="Card hint text"
          value={fields.gridCardHint}
          onChange={set("gridCardHint")}
          placeholder="Tap to view details →"
          ocid="admin.grid_card_hint_input"
          hint="Shown at the bottom of each product card"
        />
      </Section>

      {/* CTA Band */}
      <Section
        title="CTA Band"
        description="The FAQ call-to-action section at the bottom of the homepage"
        ocid="admin.section_cta"
      >
        <Field
          id="ctaLabel"
          label="Label (small caps)"
          value={fields.ctaLabel}
          onChange={set("ctaLabel")}
          placeholder="Questions?"
          ocid="admin.cta_label_input"
        />
        <Field
          id="ctaHeading"
          label="Heading"
          value={fields.ctaHeading}
          onChange={set("ctaHeading")}
          placeholder="Need help choosing the right fit?"
          ocid="admin.cta_heading_input"
        />
        <Field
          id="ctaCopy"
          label="Body copy"
          value={fields.ctaCopy}
          onChange={set("ctaCopy")}
          placeholder="Browse our frequently asked questions..."
          ocid="admin.cta_copy_input"
        />
        <Field
          id="ctaButton"
          label="Button label"
          value={fields.ctaButton}
          onChange={set("ctaButton")}
          placeholder="View FAQ"
          ocid="admin.cta_button_input"
        />
      </Section>

      {/* Product Page */}
      <Section
        title="Product Page"
        description="Text shown on individual product detail pages"
        ocid="admin.section_product_page"
      >
        <Field
          id="productBackButton"
          label="Back button text"
          value={fields.productBackButton}
          onChange={set("productBackButton")}
          placeholder="Back to Shop"
          ocid="admin.product_back_button_input"
        />
        <Field
          id="productBadge"
          label="Product badge"
          value={fields.productBadge}
          onChange={set("productBadge")}
          placeholder="T-Shirt"
          ocid="admin.product_badge_input"
        />
        <Field
          id="productColorsHeading"
          label="Colors box heading"
          value={fields.productColorsHeading}
          onChange={set("productColorsHeading")}
          placeholder="Available Colors"
          ocid="admin.product_colors_heading_input"
        />
        <Field
          id="productColorsCopy"
          label="Colors box copy"
          value={fields.productColorsCopy}
          onChange={set("productColorsCopy")}
          placeholder="Swipe through the images above to preview each color option."
          ocid="admin.product_colors_copy_input"
        />
      </Section>

      {/* FAQ Page */}
      <Section
        title="FAQ Page"
        description="Header text on the FAQ page"
        ocid="admin.section_faq_page"
      >
        <Field
          id="faqPageLabel"
          label="Page label (small caps)"
          value={fields.faqPageLabel}
          onChange={set("faqPageLabel")}
          placeholder="Support"
          ocid="admin.faq_page_label_input"
        />
        <Field
          id="faqPageHeading"
          label="Page heading"
          value={fields.faqPageHeading}
          onChange={set("faqPageHeading")}
          placeholder="Frequently Asked Questions"
          ocid="admin.faq_page_heading_input"
        />
        <Field
          id="faqPageSubheading"
          label="Page subheading"
          value={fields.faqPageSubheading}
          onChange={set("faqPageSubheading")}
          placeholder="Everything you need to know..."
          ocid="admin.faq_page_subheading_input"
        />
      </Section>

      {/* Shipping Page */}
      <Section
        title="Shipping Page"
        description="Header text on the Shipping page"
        ocid="admin.section_shipping_page"
      >
        <Field
          id="shippingPageHeading"
          label="Page heading"
          value={fields.shippingPageHeading}
          onChange={set("shippingPageHeading")}
          placeholder="Shipping Information"
          ocid="admin.shipping_page_heading_input"
        />
        <Field
          id="shippingPageSubheading"
          label="Page subheading"
          value={fields.shippingPageSubheading}
          onChange={set("shippingPageSubheading")}
          placeholder="Everything you need to know about delivery times, rates, and policies."
          ocid="admin.shipping_page_subheading_input"
        />
      </Section>

      {/* Shop All Page */}
      <Section
        title="Shop All Page"
        description="Header text on the Shop All page"
        ocid="admin.section_shop_all_page"
      >
        <Field
          id="shopAllPageHeading"
          label="Page heading"
          value={fields.shopAllPageHeading}
          onChange={set("shopAllPageHeading")}
          placeholder="Shop All"
          ocid="admin.shop_all_page_heading_input"
        />
        <Field
          id="shopAllPageSubheading"
          label="Page subheading"
          value={fields.shopAllPageSubheading}
          onChange={set("shopAllPageSubheading")}
          placeholder="Browse our complete collection..."
          ocid="admin.shop_all_page_subheading_input"
        />
      </Section>

      {/* Footer */}
      <Section
        title="Footer"
        description="Branding and copyright text in the site footer"
        ocid="admin.section_footer"
      >
        <Field
          id="footerBrand"
          label="Brand name"
          value={fields.footerBrand}
          onChange={set("footerBrand")}
          placeholder="IRON TEE CO."
          ocid="admin.footer_brand_input"
        />
        <Field
          id="footerTagline"
          label="Footer tagline"
          value={fields.footerTagline}
          onChange={set("footerTagline")}
          placeholder="Premium quality T-shirts forged for everyday strength."
          ocid="admin.footer_tagline_input"
        />
        <Field
          id="footerCopyright"
          label="Copyright text"
          value={fields.footerCopyright}
          onChange={set("footerCopyright")}
          placeholder="© 2025 Iron Tee Co. All rights reserved."
          ocid="admin.footer_copyright_input"
        />
      </Section>

      {/* Save */}
      <div className="pt-2 flex items-center gap-4">
        <Button
          data-ocid="admin.save_settings_button"
          onClick={handleSave}
          disabled={updateContent.isPending || isLoading}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {updateContent.isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          {updateContent.isPending ? "Saving..." : "Save All Changes"}
        </Button>
        {updateContent.isSuccess && (
          <p
            data-ocid="admin.settings_success_state"
            className="text-sm text-primary font-medium"
          >
            ✓ Saved successfully
          </p>
        )}
      </div>
    </div>
  );
}
