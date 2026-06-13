import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type Product = {
    id : Common.ProductId;
    name : Text;
    description : Text;
    price : Float;
    image : Storage.ExternalBlob;
    collectionId : ?Common.CollectionId;
    enabledSizes : [Text];
    enabledColors : [Text];
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type ProductInput = {
    name : Text;
    description : Text;
    price : Float;
    image : Storage.ExternalBlob;
    collectionId : ?Common.CollectionId;
    enabledSizes : [Text];
    enabledColors : [Text];
  };
};
