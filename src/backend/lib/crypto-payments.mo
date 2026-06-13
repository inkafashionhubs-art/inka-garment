import CryptoTypes "../types/crypto-payments";

module {
  public type CryptoConfig = CryptoTypes.CryptoConfig;

  /// Default empty config — no wallets configured.
  public func initConfig() : { var bitcoin : ?Text; var zcash : ?Text; var monero : ?Text; var usdc_eth : ?Text; var usdt_tron : ?Text; var icp : ?Text } {
    {
      var bitcoin = null;
      var zcash = null;
      var monero = null;
      var usdc_eth = null;
      var usdt_tron = null;
      var icp = null;
    };
  };

  /// Read the mutable state into a shareable CryptoConfig record.
  public func getConfig(state : { var bitcoin : ?Text; var zcash : ?Text; var monero : ?Text; var usdc_eth : ?Text; var usdt_tron : ?Text; var icp : ?Text }) : CryptoConfig {
    {
      bitcoin = state.bitcoin;
      zcash = state.zcash;
      monero = state.monero;
      usdc_eth = state.usdc_eth;
      usdt_tron = state.usdt_tron;
      icp = state.icp;
    };
  };

  /// Write an incoming CryptoConfig into the mutable state.
  public func setConfig(state : { var bitcoin : ?Text; var zcash : ?Text; var monero : ?Text; var usdc_eth : ?Text; var usdt_tron : ?Text; var icp : ?Text }, config : CryptoConfig) {
    state.bitcoin := config.bitcoin;
    state.zcash := config.zcash;
    state.monero := config.monero;
    state.usdc_eth := config.usdc_eth;
    state.usdt_tron := config.usdt_tron;
    state.icp := config.icp;
  };

  /// Returns true if at least one wallet address has been set.
  public func isConfigured(state : { var bitcoin : ?Text; var zcash : ?Text; var monero : ?Text; var usdc_eth : ?Text; var usdt_tron : ?Text; var icp : ?Text }) : Bool {
    switch (state.bitcoin) { case (?_) { return true }; case null {} };
    switch (state.zcash)   { case (?_) { return true }; case null {} };
    switch (state.monero)  { case (?_) { return true }; case null {} };
    switch (state.usdc_eth){ case (?_) { return true }; case null {} };
    switch (state.usdt_tron){ case (?_) { return true }; case null {} };
    switch (state.icp)     { case (?_) { return true }; case null {} };
    false;
  };
};
