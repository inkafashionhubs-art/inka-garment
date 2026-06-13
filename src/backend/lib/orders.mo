import Map "mo:core/Map";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Types "../types/orders";
import Float "mo:core/Float";
import List "mo:core/List";

module {
  // Generate order number in format TEE-YYYYMMDD-XXXX
  public func generateOrderNumber(counter : Nat) : Text {
    let nowNs : Int = Time.now();
    // Convert nanoseconds to seconds
    let nowSec : Int = nowNs / 1_000_000_000;
    // Days since epoch
    let days : Int = nowSec / 86400;
    // Rough year/month/day calculation from epoch days
    // Using a simple integer approximation
    let y400 = days / 146097;
    let remaining = days - y400 * 146097;
    let y100 = Int.min(remaining / 36524, 3);
    let remaining2 = remaining - y100 * 36524;
    let y4 = remaining2 / 1461;
    let remaining3 = remaining2 - y4 * 1461;
    let y1 = Int.min(remaining3 / 365, 3);
    let year = y400 * 400 + y100 * 100 + y4 * 4 + y1 + 1970;
    let dayOfYear = remaining3 - y1 * 365;
    // Simplified month/day (not exact but good enough for order numbers)
    let month = (dayOfYear / 30) + 1;
    let day = (dayOfYear % 30) + 1;
    let clampedMonth = if (month > 12) { 12 } else { month };
    let clampedDay = if (day > 31) { 31 } else { day };
    let yearText = year.toText();
    let monthText = if (clampedMonth < 10) { "0" # clampedMonth.toText() } else { clampedMonth.toText() };
    let dayText = if (clampedDay < 10) { "0" # clampedDay.toText() } else { clampedDay.toText() };
    let seq = counter % 10000;
    let seqText = if (seq < 10) { "000" # seq.toText() } else if (seq < 100) { "00" # seq.toText() } else if (seq < 1000) { "0" # seq.toText() } else { seq.toText() };
    "TEE-" # yearText # monthText # dayText # "-" # seqText;
  };

  public func createOrder(
    orders : Map.Map<Text, Types.Order>,
    counter : Nat,
    input : Types.CreateOrderInput,
  ) : Types.Order {
    let orderId = counter.toText();
    let now = Time.now();
    let order : Types.Order = {
      id = orderId;
      orderNumber = generateOrderNumber(counter);
      customerName = input.customerName;
      customerEmail = input.customerEmail;
      customerAddress = input.customerAddress;
      items = input.items;
      totalCAD = input.totalCAD;
      paymentMethod = input.paymentMethod;
      paymentStatus = input.paymentStatus;
      status = if (input.paymentStatus == "paid") { "Awaiting Shipment" } else { "Pending Payment" };
      trackingUrl = null;
      trackingEmailSent = false;
      confirmationEmailSent = false;
      createdAt = now;
      updatedAt = now;
    };
    orders.add(orderId, order);
    order;
  };

  public func getOrder(orders : Map.Map<Text, Types.Order>, orderId : Text) : ?Types.Order {
    orders.get(orderId);
  };

  public func getAllOrders(orders : Map.Map<Text, Types.Order>) : [Types.Order] {
    let buf = List.empty<Types.Order>();
    for ((_, order) in orders.entries()) {
      buf.add(order);
    };
    buf.toArray();
  };

  public func updateOrderStatus(orders : Map.Map<Text, Types.Order>, orderId : Text, newStatus : Text) : Bool {
    switch (orders.get(orderId)) {
      case null { false };
      case (?order) {
        orders.add(orderId, { order with status = newStatus; updatedAt = Time.now() });
        true;
      };
    };
  };

  public func setTrackingUrl(orders : Map.Map<Text, Types.Order>, orderId : Text, url : Text) : ?Types.Order {
    switch (orders.get(orderId)) {
      case null { null };
      case (?order) {
        let updated : Types.Order = { order with trackingUrl = ?url; updatedAt = Time.now() };
        orders.add(orderId, updated);
        ?updated;
      };
    };
  };

  public func markConfirmationEmailSent(orders : Map.Map<Text, Types.Order>, orderId : Text) : Bool {
    switch (orders.get(orderId)) {
      case null { false };
      case (?order) {
        orders.add(orderId, { order with confirmationEmailSent = true; updatedAt = Time.now() });
        true;
      };
    };
  };

  public func markTrackingEmailSent(orders : Map.Map<Text, Types.Order>, orderId : Text) : Bool {
    switch (orders.get(orderId)) {
      case null { false };
      case (?order) {
        orders.add(orderId, { order with trackingEmailSent = true; updatedAt = Time.now() });
        true;
      };
    };
  };

  // Build HTML confirmation email body
  public func buildConfirmationEmailHtml(order : Types.Order) : Text {
    var itemsHtml = "";
    for (item in order.items.vals()) {
      itemsHtml #= "<tr><td style='padding:8px;border-bottom:1px solid #333;'>" # item.productName # "</td><td style='padding:8px;border-bottom:1px solid #333;text-align:center;'>" # item.variantSize # " / " # item.variantColor # "</td><td style='padding:8px;border-bottom:1px solid #333;text-align:center;'>" # item.quantity.toText() # "</td><td style='padding:8px;border-bottom:1px solid #333;text-align:right;'>CA$" # floatToText(item.priceCAD * floatFromNat(item.quantity)) # "</td></tr>";
    };
    "<!DOCTYPE html><html><body style='background:#1a1a1a;color:#fff;font-family:Arial,sans-serif;margin:0;padding:0;'><div style='max-width:600px;margin:0 auto;padding:32px 24px;'><div style='text-align:center;margin-bottom:32px;'><h1 style='color:#CC0000;font-size:28px;letter-spacing:4px;margin:0;'>TEE STORE</h1><div style='width:60px;height:3px;background:#CC0000;margin:12px auto;'></div></div><h2 style='color:#fff;font-size:20px;'>Order Confirmed ✓</h2><p style='color:#ccc;'>Hi " # order.customerName # ", thank you for your order! We're thrilled to have you as a customer.</p><div style='background:#222;border-radius:8px;padding:20px;margin:24px 0;'><p style='margin:0 0 8px;color:#999;font-size:13px;letter-spacing:2px;'>ORDER NUMBER</p><p style='margin:0;font-size:22px;font-weight:bold;color:#CC0000;letter-spacing:2px;'>" # order.orderNumber # "</p></div><h3 style='color:#fff;border-bottom:2px solid #CC0000;padding-bottom:8px;'>Order Summary</h3><table style='width:100%;border-collapse:collapse;'><thead><tr><th style='text-align:left;padding:8px;color:#999;font-size:13px;'>ITEM</th><th style='text-align:center;padding:8px;color:#999;font-size:13px;'>SIZE / COLOR</th><th style='text-align:center;padding:8px;color:#999;font-size:13px;'>QTY</th><th style='text-align:right;padding:8px;color:#999;font-size:13px;'>PRICE</th></tr></thead><tbody>" # itemsHtml # "</tbody><tfoot><tr><td colspan='3' style='padding:12px 8px;text-align:right;font-weight:bold;color:#ccc;'>Total:</td><td style='padding:12px 8px;text-align:right;font-size:18px;font-weight:bold;color:#CC0000;'>CA$" # floatToText(order.totalCAD) # "</td></tr></tfoot></table><h3 style='color:#fff;border-bottom:2px solid #CC0000;padding-bottom:8px;margin-top:32px;'>Shipping To</h3><p style='color:#ccc;'>" # order.customerAddress # "</p><div style='text-align:center;margin-top:40px;padding-top:24px;border-top:1px solid #333;'><p style='color:#666;font-size:13px;'>We'll send you a shipping confirmation with tracking info once your order ships.</p><p style='color:#CC0000;font-size:13px;letter-spacing:2px;'>STAY BOLD.</p></div></div></body></html>";
  };

  // Build HTML tracking email body
  public func buildTrackingEmailHtml(order : Types.Order, trackingUrl : Text) : Text {
    var firstName = order.customerName;
    var iter = order.customerName.split(#char ' ');
    switch (iter.next()) {
      case (?fn) { firstName := fn };
      case null {};
    };
    "<!DOCTYPE html><html><body style='background:#1a1a1a;color:#fff;font-family:Arial,sans-serif;margin:0;padding:0;'><div style='max-width:600px;margin:0 auto;padding:32px 24px;'><div style='text-align:center;margin-bottom:32px;'><h1 style='color:#CC0000;font-size:28px;letter-spacing:4px;margin:0;'>TEE STORE</h1><div style='width:60px;height:3px;background:#CC0000;margin:12px auto;'></div></div><h2 style='color:#fff;font-size:20px;'>Your Order Has Shipped!</h2><p style='color:#ccc;'>Hey " # firstName # ", great news - your order is on its way!</p><div style='background:#222;border-radius:8px;padding:20px;margin:24px 0;'><p style='margin:0 0 8px;color:#999;font-size:13px;letter-spacing:2px;'>ORDER NUMBER</p><p style='margin:0;font-size:22px;font-weight:bold;color:#CC0000;letter-spacing:2px;'>" # order.orderNumber # "</p></div><div style='text-align:center;margin:32px 0;'><a href='" # trackingUrl # "' style='display:inline-block;background:#CC0000;color:#fff;text-decoration:none;padding:16px 40px;font-size:16px;font-weight:bold;letter-spacing:2px;border-radius:4px;'>TRACK YOUR ORDER</a></div><p style='color:#ccc;text-align:center;'>Or copy this link into your browser:</p><p style='background:#222;padding:12px;border-radius:4px;word-break:break-all;color:#aaa;font-size:13px;text-align:center;'>" # trackingUrl # "</p><div style='text-align:center;margin-top:40px;padding-top:24px;border-top:1px solid #333;'><p style='color:#666;font-size:13px;'>Thank you for your order. We hope you love it!</p><p style='color:#CC0000;font-size:13px;letter-spacing:2px;'>STAY BOLD.</p></div></div></body></html>";
  };

  // Simple float formatting helper (2 decimal places)
  func floatToText(f : Float) : Text {
    let cents = Float.floor(f * 100.0 + 0.5).toInt();
    let absCents = if (cents < 0) { -cents } else { cents };
    let dollars = absCents / 100;
    let rem = absCents % 100;
    let neg = if (f < 0.0) { "-" } else { "" };
    let remText = if (rem < 10) { "0" # rem.toText() } else { rem.toText() };
    neg # dollars.toText() # "." # remText;
  };

  func floatFromNat(n : Nat) : Float {
    n.toFloat();
  };
};
