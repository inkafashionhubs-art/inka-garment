import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ProductTypes "../types/products";
import Common "../types/common";
import ProductsLib "../lib/products";

mixin (
  accessControlState : AccessControl.AccessControlState,
  products : List.List<ProductTypes.Product>,
  nextProductId : { var value : Nat },
) {
  // Public — no auth required
  public query func listProducts() : async [ProductTypes.Product] {
    ProductsLib.listProducts(products);
  };

  public query func getProduct(id : Common.ProductId) : async ?ProductTypes.Product {
    ProductsLib.getProduct(products, id);
  };

  // Admin only
  public shared ({ caller }) func addProduct(input : ProductTypes.ProductInput) : async Common.ProductId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    let id = ProductsLib.addProduct(products, nextProductId.value, input);
    nextProductId.value += 1;
    id;
  };

  public shared ({ caller }) func updateProduct(id : Common.ProductId, input : ProductTypes.ProductInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    ProductsLib.updateProduct(products, id, input);
  };

  public shared ({ caller }) func deleteProduct(id : Common.ProductId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    ProductsLib.deleteProduct(products, id);
  };
};
