import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ShippingTypes "../types/shipping";
import ShippingLib "../lib/shipping";

mixin (
  accessControlState : AccessControl.AccessControlState,
  shippingState : ShippingLib.ShippingState,
) {
  // Public — no auth required
  public query func getShipping() : async ShippingTypes.ShippingContent {
    ShippingLib.getShipping(shippingState);
  };

  // Admin only
  public shared ({ caller }) func updateShipping(input : ShippingTypes.UpdateShippingInput) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update shipping info");
    };
    ShippingLib.updateShipping(shippingState, input);
  };
};
