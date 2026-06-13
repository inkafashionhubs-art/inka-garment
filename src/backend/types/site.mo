module {
  public type SiteContent = {
    // Legacy fields (kept for backward compat)
    title : Text;
    tagline : Text;
    // Nav labels
    navHome : Text;
    navFaq : Text;
    navAdmin : Text;
    // Hero section
    heroBadge : Text;
    heroTitle : Text;
    heroTagline : Text;
    // Products grid section
    gridSectionLabel : Text;
    gridHeading : Text;
    gridCardHint : Text;
    // CTA band
    ctaLabel : Text;
    ctaHeading : Text;
    ctaCopy : Text;
    ctaButton : Text;
    // Product page
    productBackButton : Text;
    productBadge : Text;
    productColorsHeading : Text;
    productColorsCopy : Text;
    // FAQ page
    faqPageLabel : Text;
    faqPageHeading : Text;
    faqPageSubheading : Text;
    // Shop All page
    navShopAll : Text;
    shopAllPageHeading : Text;
    shopAllPageSubheading : Text;
    // Shipping page
    navShipping : Text;
    shippingPageHeading : Text;
    shippingPageSubheading : Text;
    // Footer
    footerBrand : Text;
    footerTagline : Text;
    footerCopyright : Text;
  };

  public type UpdateSiteContentInput = {
    title : ?Text;
    tagline : ?Text;
    navHome : ?Text;
    navFaq : ?Text;
    navAdmin : ?Text;
    heroBadge : ?Text;
    heroTitle : ?Text;
    heroTagline : ?Text;
    gridSectionLabel : ?Text;
    gridHeading : ?Text;
    gridCardHint : ?Text;
    ctaLabel : ?Text;
    ctaHeading : ?Text;
    ctaCopy : ?Text;
    ctaButton : ?Text;
    productBackButton : ?Text;
    productBadge : ?Text;
    productColorsHeading : ?Text;
    productColorsCopy : ?Text;
    faqPageLabel : ?Text;
    faqPageHeading : ?Text;
    faqPageSubheading : ?Text;
    navShopAll : ?Text;
    shopAllPageHeading : ?Text;
    shopAllPageSubheading : ?Text;
    navShipping : ?Text;
    shippingPageHeading : ?Text;
    shippingPageSubheading : ?Text;
    footerBrand : ?Text;
    footerTagline : ?Text;
    footerCopyright : ?Text;
  };
};
