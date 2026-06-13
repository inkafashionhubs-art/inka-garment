module {
  /// Wallet addresses for accepted cryptocurrencies.
  /// All fields are optional — an absent field means that coin is not accepted.
  public type CryptoConfig = {
    bitcoin : ?Text;
    zcash : ?Text;
    monero : ?Text;
    usdc_eth : ?Text;
    usdt_tron : ?Text;
    icp : ?Text;
  };
};
