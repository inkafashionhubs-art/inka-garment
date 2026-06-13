import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/faqs";
import Common "../types/common";

module {
  public func listFaqs(faqs : List.List<Types.Faq>) : [Types.Faq] {
    let sorted = faqs.sort(func(a, b) {
      if (a.order < b.order) { #less }
      else if (a.order > b.order) { #greater }
      else { #equal };
    });
    sorted.toArray();
  };

  public func getFaq(faqs : List.List<Types.Faq>, id : Common.FaqId) : ?Types.Faq {
    faqs.find(func(f) { f.id == id });
  };

  public func addFaq(faqs : List.List<Types.Faq>, nextId : Nat, input : Types.FaqInput) : Common.FaqId {
    let now = Time.now();
    let order = faqs.size();
    let faq : Types.Faq = {
      id = nextId;
      question = input.question;
      answer = input.answer;
      order = order;
      createdAt = now;
      updatedAt = now;
    };
    faqs.add(faq);
    nextId;
  };

  public func updateFaq(faqs : List.List<Types.Faq>, id : Common.FaqId, input : Types.FaqInput) : Bool {
    var found = false;
    faqs.mapInPlace(func(f) {
      if (f.id == id) {
        found := true;
        { f with
          question = input.question;
          answer = input.answer;
          updatedAt = Time.now();
        };
      } else { f };
    });
    found;
  };

  public func deleteFaq(faqs : List.List<Types.Faq>, id : Common.FaqId) : Bool {
    let sizeBefore = faqs.size();
    let filtered = faqs.filter(func(f) { f.id != id });
    faqs.clear();
    faqs.append(filtered);
    faqs.size() < sizeBefore;
  };

  public func reorderFaq(faqs : List.List<Types.Faq>, id : Common.FaqId, newOrder : Nat) : Bool {
    var found = false;
    faqs.mapInPlace(func(f) {
      if (f.id == id) {
        found := true;
        { f with order = newOrder; updatedAt = Time.now() };
      } else { f };
    });
    found;
  };
};
