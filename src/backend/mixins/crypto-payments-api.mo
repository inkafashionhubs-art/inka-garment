import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import CryptoTypes "../types/crypto-payments";
import CryptoLib "../lib/crypto-payments";

mixin (
  accessControlState : AccessControl.AccessControlState,
  cryptoState : { var bitcoin : ?Text; var zcash : ?Text; var monero : ?Text; var usdc_eth : ?Text; var usdt_tron : ?Text; var icp : ?Text },
) {
  /// Admin-only: store wallet addresses for accepted cryptocurrencies.
  public shared ({ caller }) func setCryptoConfiguration(config : CryptoTypes.CryptoConfig) : async () {
    switch (accessControlState.userRoles.get(caller)) {
      case (? #admin) {};
      case (_) { Runtime.trap("Unauthorized") };
    };
    CryptoLib.setConfig(cryptoState, config);
  };

  /// Public: return the current crypto wallet configuration.
  public query func getCryptoConfiguration() : async CryptoTypes.CryptoConfig {
    CryptoLib.getConfig(cryptoState);
  };

  /// Public: returns true if at least one wallet address has been configured.
  public query func isCryptoConfigured() : async Bool {
    CryptoLib.isConfigured(cryptoState);
  };
};
