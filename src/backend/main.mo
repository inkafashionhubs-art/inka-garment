import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import ProductTypes "types/products";
import FaqTypes "types/faqs";
import CollectionTypes "types/collections";
import ProductsMixin "mixins/products-api";
import FaqsMixin "mixins/faqs-api";
import SiteMixin "mixins/site-api";
import CollectionsMixin "mixins/collections-api";
import SiteLib "lib/site";
import ProductsLib "lib/products";
import CollectionsLib "lib/collections";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Stripe "mo:caffeineai-stripe/stripe";
import CryptoMixin "mixins/crypto-payments-api";
import CryptoLib "lib/crypto-payments";
import ShippingMixin "mixins/shipping-api";
import ShippingLib "lib/shipping";
import Map "mo:core/Map";
import OrderTypes "types/orders";
import OrdersMixin "mixins/orders-api";






actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Allows the very first authenticated caller to claim the admin role.
  // If no admin exists yet, grants admin to caller and returns true.
  // If admin already exists, does nothing and returns whether caller is already admin.
  // Safe to call anytime — anonymous callers are ignored (returns false).
  public shared ({ caller }) func claimAdminIfNone() : async Bool {
    if (caller.isAnonymous()) { return false };
    if (not accessControlState.adminAssigned) {
      accessControlState.userRoles.add(caller, #admin);
      accessControlState.adminAssigned := true;
      true;
    } else {
      switch (accessControlState.userRoles.get(caller)) {
        case (? #admin) { true };
        case (_) { false };
      };
    };
  };

  // Object storage (for product images)
  include MixinObjectStorage();

  // Products state
  let products = List.empty<ProductTypes.Product>();
  let nextProductId = { var value : Nat = 0 };
  // Idempotent seed: always re-seed placeholder products if the list is empty.
  // This ensures the store always wakes up with the 6 placeholder T-shirts,
  // even after a draft redeploy or canister upgrade that resets actor state.
  if (products.isEmpty()) {
    ProductsLib.seedPlaceholders(products, nextProductId);
  };
  include ProductsMixin(accessControlState, products, nextProductId);

  // Collections state
  let collections = List.empty<CollectionTypes.Collection>();
  let nextCollectionId = { var value : Nat = 0 };
  // Idempotent seed: always re-seed placeholder collections if the list is empty.
  if (collections.isEmpty()) {
    CollectionsLib.seedPlaceholders(collections, nextCollectionId);
  };
  include CollectionsMixin(accessControlState, collections, nextCollectionId);

  // FAQs state
  let faqs = List.empty<FaqTypes.Faq>();
  let nextFaqId = { var value : Nat = 0 };
  include FaqsMixin(accessControlState, faqs, nextFaqId);

  // Site content state — all text fields with defaults
  let siteState = SiteLib.initState();
  include SiteMixin(accessControlState, siteState);

  // Crypto payments state — wallet addresses for accepted cryptocurrencies
  let cryptoState = CryptoLib.initConfig();
  include CryptoMixin(accessControlState, cryptoState);

  // Shipping info state — single editable text block
  let shippingState = ShippingLib.initState();
  include ShippingMixin(accessControlState, shippingState);

  // Orders state
  let orders = Map.empty<Text, OrderTypes.Order>();
  let nextOrderId = { var value : Nat = 0 };
  include OrdersMixin(accessControlState, orders, nextOrderId);

  // Stripe — HTTP outcall transform required for consensus
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Stripe configuration (admin-managed secret key)
  let stripeSecretKey : { var value : Text } = { var value = "" };
  let stripeEnabled : { var value : Bool } = { var value = false };

  public shared func setStripeConfiguration(secretKey : Text) : async () {
    if (not (await isCallerAdmin())) { return };
    stripeSecretKey.value := secretKey;
    stripeEnabled.value := true;
  };

  public query func isStripeConfigured() : async Bool {
    stripeEnabled.value;
  };

  public shared ({ caller }) func createCheckoutSession(items : [{ productId : Nat; name : Text; description : Text; priceCAD : Float; quantity : Nat }]) : async Text {
    if (items.size() == 0) { return "error:empty_cart" };
    if (not stripeEnabled.value) { return "error:stripe_not_configured" };
    let configuration : Stripe.StripeConfiguration = {
      secretKey = stripeSecretKey.value;
      allowedCountries = ["CA", "US"];
    };
    let stripeItems = items.map(func(item) {
      let cents = item.priceCAD * 100.0;
      let rounded = Float.nearest(cents);
      let asInt = rounded.toInt();
      let priceInCents = if (asInt < 0) { 0 } else { asInt.toNat() };
      {
        currency = "cad";
        productName = item.name;
        productDescription = item.description;
        priceInCents;
        quantity = item.quantity;
      };
    });
    await Stripe.createCheckoutSession(
      configuration,
      caller,
      stripeItems,
      "/checkout?success=true",
      "/checkout?cancelled=true",
      transform,
    );
  };

  public shared func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    if (not stripeEnabled.value) {
      return #failed({ error = "Stripe not configured" });
    };
    let configuration : Stripe.StripeConfiguration = {
      secretKey = stripeSecretKey.value;
      allowedCountries = ["CA", "US"];
    };
    await Stripe.getSessionStatus(configuration, sessionId, transform);
  };
};
