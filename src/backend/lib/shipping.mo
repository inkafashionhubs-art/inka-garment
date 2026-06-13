import Types "../types/shipping";

module {
  let defaultContent = "Standard Shipping: 5–7 business days — CA$9.99\nExpress Shipping: 2–3 business days — CA$19.99\nFree standard shipping on orders over CA$75.\n\nOrders are processed within 1–2 business days. You will receive a tracking number by email once your order ships.\n\nWe currently ship within Canada and the United States. International shipping is not available at this time.\n\nReturns & Exchanges: Unworn items in original condition may be returned within 30 days of delivery for a full refund or exchange. Sale items are final sale.";

  public type ShippingState = {
    content : { var value : Text };
  };

  public func initState() : ShippingState {
    {
      content = { var value = defaultContent };
    };
  };

  public func getShipping(state : ShippingState) : Types.ShippingContent {
    { content = state.content.value };
  };

  public func updateShipping(state : ShippingState, input : Types.UpdateShippingInput) : () {
    switch (input.content) {
      case (?v) { state.content.value := v };
      case null {};
    };
  };
};
