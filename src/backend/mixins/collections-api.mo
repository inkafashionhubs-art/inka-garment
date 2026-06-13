import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CollectionTypes "../types/collections";
import Common "../types/common";
import CollectionsLib "../lib/collections";

mixin (
  accessControlState : AccessControl.AccessControlState,
  collections : List.List<CollectionTypes.Collection>,
  nextCollectionId : { var value : Nat },
) {
  // Public — no auth required
  public query func listCollections() : async [CollectionTypes.Collection] {
    CollectionsLib.listCollections(collections);
  };

  public query func getCollection(id : Common.CollectionId) : async ?CollectionTypes.Collection {
    CollectionsLib.getCollection(collections, id);
  };

  // Admin only
  public shared ({ caller }) func addCollection(input : CollectionTypes.CollectionInput) : async Common.CollectionId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add collections");
    };
    let id = CollectionsLib.addCollection(collections, nextCollectionId.value, input);
    nextCollectionId.value += 1;
    id;
  };

  public shared ({ caller }) func updateCollection(id : Common.CollectionId, input : CollectionTypes.CollectionUpdate) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update collections");
    };
    CollectionsLib.updateCollection(collections, id, input);
  };

  public shared ({ caller }) func deleteCollection(id : Common.CollectionId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete collections");
    };
    CollectionsLib.deleteCollection(collections, id);
  };
};
