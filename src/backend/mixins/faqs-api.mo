import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import FaqTypes "../types/faqs";
import Common "../types/common";
import FaqsLib "../lib/faqs";

mixin (
  accessControlState : AccessControl.AccessControlState,
  faqs : List.List<FaqTypes.Faq>,
  nextFaqId : { var value : Nat },
) {
  // Public — no auth required
  public query func listFaqs() : async [FaqTypes.Faq] {
    FaqsLib.listFaqs(faqs);
  };

  // Admin only
  public shared ({ caller }) func addFaq(input : FaqTypes.FaqInput) : async Common.FaqId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add FAQs");
    };
    let id = FaqsLib.addFaq(faqs, nextFaqId.value, input);
    nextFaqId.value += 1;
    id;
  };

  public shared ({ caller }) func updateFaq(id : Common.FaqId, input : FaqTypes.FaqInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update FAQs");
    };
    FaqsLib.updateFaq(faqs, id, input);
  };

  public shared ({ caller }) func deleteFaq(id : Common.FaqId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete FAQs");
    };
    FaqsLib.deleteFaq(faqs, id);
  };

  public shared ({ caller }) func reorderFaq(id : Common.FaqId, newOrder : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reorder FAQs");
    };
    FaqsLib.reorderFaq(faqs, id, newOrder);
  };
};
