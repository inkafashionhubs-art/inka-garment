module {
  public type OrderItem = {
    productId : Text;
    productName : Text;
    variantSize : Text;
    variantColor : Text;
    quantity : Nat;
    priceCAD : Float;
  };

  public type Order = {
    id : Text;
    orderNumber : Text;
    customerName : Text;
    customerEmail : Text;
    customerAddress : Text;
    items : [OrderItem];
    totalCAD : Float;
    paymentMethod : Text;
    paymentStatus : Text;
    status : Text;
    trackingUrl : ?Text;
    trackingEmailSent : Bool;
    confirmationEmailSent : Bool;
    createdAt : Int;
    updatedAt : Int;
  };

  public type CreateOrderInput = {
    customerName : Text;
    customerEmail : Text;
    customerAddress : Text;
    items : [OrderItem];
    totalCAD : Float;
    paymentMethod : Text;
    paymentStatus : Text;
  };
};
