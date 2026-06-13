import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import CheckoutTypes "../types/stripe-checkout";
import CheckoutLib "../lib/stripe-checkout";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";

mixin (accessControlState : AccessControl.AccessControlState, stripeConfig : { var secretKey : Text; var configured : Bool }) {
  /// Required transform query — strips response headers for consensus.
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  /// Check whether a Stripe secret key has been configured.
  public query func isStripeConfigured() : async Bool {
    stripeConfig.configured;
  };

  /// Admin-only: store the Stripe secret key.
  public shared ({ caller }) func setStripeConfiguration(secretKey : Text) : async () {
    switch (accessControlState.userRoles.get(caller)) {
      case (? #admin) {};
      case (_) { Runtime.trap("Unauthorized") };
    };
    stripeConfig.secretKey := secretKey;
    stripeConfig.configured := true;
  };

  /// Create a Stripe Checkout session for the given cart items.
  /// Returns the Stripe-hosted checkout URL to redirect the visitor to.
  /// Uses CAD currency. On success redirects to /checkout?success=true,
  /// on cancel redirects to /checkout?cancelled=true.
  public shared ({ caller }) func createCheckoutSession(items : [CheckoutTypes.CartItem]) : async Text {
    if (items.size() == 0) {
      return "error:empty_cart";
    };

    let configuration : Stripe.StripeConfiguration = {
      secretKey = stripeConfig.secretKey;
      allowedCountries = ["CA", "US"];
    };

    let stripeItems = CheckoutLib.toStripeItems(items);
    let json = await Stripe.createCheckoutSession(
      configuration,
      caller,
      stripeItems,
      "/checkout?success=true",
      "/checkout?cancelled=true",
      transform,
    );
    CheckoutLib.extractUrl(json);
  };

  /// Retrieve the status of a Stripe Checkout session by session ID.
  /// Returns a JSON text of the session object from Stripe.
  public shared func getStripeSessionStatus(sessionId : Text) : async Text {
    let configuration : Stripe.StripeConfiguration = {
      secretKey = stripeConfig.secretKey;
      allowedCountries = ["CA", "US"];
    };
    let result = await Stripe.getSessionStatus(configuration, sessionId, transform);
    switch (result) {
      case (#completed({ response; userPrincipal = _ })) { response };
      case (#failed({ error })) { "error:" # error };
    };
  };
};
