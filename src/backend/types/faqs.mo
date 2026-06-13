import Common "common";

module {
  public type Faq = {
    id : Common.FaqId;
    question : Text;
    answer : Text;
    order : Nat;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type FaqInput = {
    question : Text;
    answer : Text;
  };
};
