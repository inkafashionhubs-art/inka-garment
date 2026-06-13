import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import SiteTypes "../types/site";
import SiteLib "../lib/site";

mixin (
  accessControlState : AccessControl.AccessControlState,
  siteState : SiteLib.SiteState,
) {
  // Public — no auth required
  public query func getSiteContent() : async SiteTypes.SiteContent {
    SiteLib.getSiteContent(siteState);
  };

  // Admin only
  public shared ({ caller }) func updateSiteContent(input : SiteTypes.UpdateSiteContentInput) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update site content");
    };
    SiteLib.updateSiteContent(siteState, input);
  };
};
