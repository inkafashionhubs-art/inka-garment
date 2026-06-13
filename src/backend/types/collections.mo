import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type Collection = {
    id : Common.CollectionId;
    name : Text;
    description : Text;
    image : Storage.ExternalBlob;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type CollectionInput = {
    name : Text;
    description : Text;
    image : Storage.ExternalBlob;
  };

  public type CollectionUpdate = {
    name : Text;
    description : Text;
    image : Storage.ExternalBlob;
  };
};
