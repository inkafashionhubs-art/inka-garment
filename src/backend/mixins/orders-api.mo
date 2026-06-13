import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import EmailClient "mo:caffeineai-email/emailClient";
import OrderTypes "../types/orders";
import OrdersLib "../lib/orders";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orders : Map.Map<Text, OrderTypes.Order>,
  nextOrderId : { var value : Nat },
) {
  // Public — called by frontend after checkout
  public shared func createOrder(input : OrderTypes.CreateOrderInput) : async Text {
    let order = OrdersLib.createOrder(orders, nextOrderId.value, input);
    nextOrderId.value += 1;
    // Send confirmation email immediately for paid Stripe orders
    if (input.paymentMethod == "stripe" and input.paymentStatus == "paid") {
      let html = OrdersLib.buildConfirmationEmailHtml(order);
      let sendResult = await EmailClient.sendServiceEmail(
        "teestore",
        [order.customerEmail],
        "Order Confirmed — Tee Store",
        html,
      );
      switch (sendResult) {
        case (#ok(_)) {
          ignore OrdersLib.markConfirmationEmailSent(orders, order.id);
        };
        case (#err(_)) {};
      };
    };
    order.id;
  };

  // Admin only — list all orders
  public shared ({ caller }) func getAllOrders() : async [OrderTypes.Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    OrdersLib.getAllOrders(orders);
  };

  // Admin only — get single order
  public shared ({ caller }) func getOrder(orderId : Text) : async ?OrderTypes.Order {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view orders");
    };
    OrdersLib.getOrder(orders, orderId);
  };

  // Admin only — update order status
  public shared ({ caller }) func updateOrderStatus(orderId : Text, newStatus : Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    OrdersLib.updateOrderStatus(orders, orderId, newStatus);
  };

  // Admin only — set tracking URL and send tracking email
  public shared ({ caller }) func setTrackingUrl(orderId : Text, url : Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can set tracking URL");
    };
    switch (OrdersLib.setTrackingUrl(orders, orderId, url)) {
      case null { false };
      case (?order) {
        if (not order.trackingEmailSent) {
          let html = OrdersLib.buildTrackingEmailHtml(order, url);
          let sendResult = await EmailClient.sendServiceEmail(
            "teestore",
            [order.customerEmail],
            "Your Order Has Shipped — Tee Store",
            html,
          );
          switch (sendResult) {
            case (#ok(_)) {
              ignore OrdersLib.markTrackingEmailSent(orders, orderId);
            };
            case (#err(_)) {};
          };
        };
        true;
      };
    };
  };

  // Admin only — send confirmation email for crypto/pending orders
  public shared ({ caller }) func sendCryptoOrderReceipt(orderId : Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can send order receipts");
    };
    switch (OrdersLib.getOrder(orders, orderId)) {
      case null { false };
      case (?order) {
        if (not order.confirmationEmailSent) {
          let html = OrdersLib.buildConfirmationEmailHtml(order);
          let sendResult = await EmailClient.sendServiceEmail(
            "teestore",
            [order.customerEmail],
            "Order Confirmed — Tee Store",
            html,
          );
          switch (sendResult) {
            case (#ok(_)) {
              ignore OrdersLib.markConfirmationEmailSent(orders, orderId);
              return true;
            };
            case (#err(_)) { return false };
          };
        };
        true;
      };
    };
  };
};
