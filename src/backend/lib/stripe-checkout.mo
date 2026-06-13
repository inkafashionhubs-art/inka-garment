import Text "mo:core/Text";
import Float "mo:core/Float";
import Runtime "mo:core/Runtime";
import Stripe "mo:caffeineai-stripe/stripe";
import CheckoutTypes "../types/stripe-checkout";

module {
  /// Convert a CAD float price to cents (integer).
  /// e.g. 34.99 -> 3499
  public func toCents(price : Float) : Nat {
    let cents = price * 100.0;
    let rounded = Float.nearest(cents);
    let asInt = rounded.toInt();
    if (asInt < 0) { 0 } else { asInt.toNat() };
  };

  /// Map CartItem array to Stripe ShoppingItem array.
  public func toStripeItems(items : [CheckoutTypes.CartItem]) : [Stripe.ShoppingItem] {
    items.map<CheckoutTypes.CartItem, Stripe.ShoppingItem>(func(item) {
      {
        currency = "cad";
        productName = item.name;
        productDescription = item.description;
        priceInCents = toCents(item.priceCAD);
        quantity = item.quantity;
      };
    });
  };

  /// Extract the Stripe checkout URL from the raw JSON response.
  /// Stripe returns `{"url":"https://checkout.stripe.com/..."}` among other fields.
  public func extractUrl(json : Text) : Text {
    let pattern = "\"url\":\"";
    if (json.contains(#text pattern)) {
      let parts = json.split(#text pattern);
      switch (parts.next()) {
        case (null) { Runtime.trap("Unexpected Stripe response format") };
        case (?_) {
          switch (parts.next()) {
            case (?afterPattern) {
              switch (afterPattern.split(#text "\"").next()) {
                case (?url) { url };
                case (null) { Runtime.trap("Could not parse Stripe checkout URL") };
              };
            };
            case (null) { Runtime.trap("Stripe response missing url field") };
          };
        };
      };
    } else {
      Runtime.trap("Stripe response does not contain a checkout URL: " # json);
    };
  };
};
