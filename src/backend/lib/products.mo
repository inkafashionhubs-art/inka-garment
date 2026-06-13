import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/products";
import Common "../types/common";

module {
  public func listProducts(products : List.List<Types.Product>) : [Types.Product] {
    products.toArray();
  };

  public func getProduct(products : List.List<Types.Product>, id : Common.ProductId) : ?Types.Product {
    products.find(func(p) { p.id == id });
  };

  public func addProduct(products : List.List<Types.Product>, nextId : Nat, input : Types.ProductInput) : Common.ProductId {
    let now = Time.now();
    let product : Types.Product = {
      id = nextId;
      name = input.name;
      description = input.description;
      price = input.price;
      image = input.image;
      collectionId = input.collectionId;
      enabledSizes = input.enabledSizes;
      enabledColors = input.enabledColors;
      createdAt = now;
      updatedAt = now;
    };
    products.add(product);
    nextId;
  };

  public func updateProduct(products : List.List<Types.Product>, id : Common.ProductId, input : Types.ProductInput) : Bool {
    var found = false;
    products.mapInPlace(func(p) {
      if (p.id == id) {
        found := true;
        { p with
          name = input.name;
          description = input.description;
          price = input.price;
          image = input.image;
          collectionId = input.collectionId;
          enabledSizes = input.enabledSizes;
          enabledColors = input.enabledColors;
          updatedAt = Time.now();
        };
      } else { p };
    });
    found;
  };

  public func deleteProduct(products : List.List<Types.Product>, id : Common.ProductId) : Bool {
    let sizeBefore = products.size();
    let filtered = products.filter(func(p) { p.id != id });
    products.clear();
    products.append(filtered);
    products.size() < sizeBefore;
  };

  // Encode a public image URL as an ExternalBlob.
  // Uses the "!caf!url:" prefix so the frontend downloadFile handler can detect
  // it as a direct URL rather than a storage hash reference.
  func urlBlob(url : Text) : Blob {
    ("!caf!url:" # url).encodeUtf8();
  };

  // Inline SVG data URIs for each product — self-contained, no external dependencies.
  // Each SVG is percent-encoded so it can be used as a data URI directly.

  let PHANTOM_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20600%20600'%20width%3D'600'%20height%3D'600'%3E%3Crect%20width%3D'600'%20height%3D'600'%20fill%3D'%230a0a0a'%2F%3E%3Crect%20width%3D'600'%20height%3D'600'%20fill%3D'none'%20stroke%3D'%231a1a1a'%20stroke-width%3D'30'%20stroke-dasharray%3D'1%2029'%2F%3E%3Cpath%20d%3D'M180%20160%20L140%20200%20L190%20220%20L190%20430%20L410%20430%20L410%20220%20L460%20200%20L420%20160%20L360%20185%20Q300%20210%20240%20185%20Z'%20fill%3D'%23111111'%20stroke%3D'%232a2a2a'%20stroke-width%3D'1.5'%2F%3E%3Cellipse%20cx%3D'300'%20cy%3D'265'%20rx%3D'55'%20ry%3D'60'%20fill%3D'none'%20stroke%3D'%23ffffff'%20stroke-width%3D'2'%2F%3E%3Crect%20x%3D'272'%20y%3D'245'%20width%3D'22'%20height%3D'22'%20rx%3D'4'%20fill%3D'%230a0a0a'%20stroke%3D'%23DC2626'%20stroke-width%3D'1.5'%2F%3E%3Crect%20x%3D'306'%20y%3D'245'%20width%3D'22'%20height%3D'22'%20rx%3D'4'%20fill%3D'%230a0a0a'%20stroke%3D'%23DC2626'%20stroke-width%3D'1.5'%2F%3E%3Cpath%20d%3D'M292%20277%20L300%20293%20L308%20277%20Z'%20fill%3D'none'%20stroke%3D'%23444444'%20stroke-width%3D'1.5'%2F%3E%3Cpath%20d%3D'M272%20307%20L328%20307%20M280%20307%20L280%20323%20M292%20307%20L292%20323%20M308%20307%20L308%20323%20M320%20307%20L320%20323'%20stroke%3D'%23333333'%20stroke-width%3D'1.5'%2F%3E%3Crect%20x%3D'0'%20y%3D'570'%20width%3D'600'%20height%3D'4'%20fill%3D'%23DC2626'%2F%3E%3Ctext%20x%3D'300'%20y%3D'510'%20font-family%3D'Arial%20Black%2CArial%2Csans-serif'%20font-weight%3D'900'%20font-size%3D'11'%20fill%3D'%23ffffff'%20opacity%3D'0.3'%20text-anchor%3D'middle'%20letter-spacing%3D'8'%3EPHANTOM%20TEE%3C%2Ftext%3E%3Cpath%20d%3D'M0%200%20L40%200%20L0%2040%20Z'%20fill%3D'%23DC2626'%20opacity%3D'0.6'%2F%3E%3C%2Fsvg%3E";

  let STRIKE_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20600%20600'%20width%3D'600'%20height%3D'600'%3E%3Crect%20width%3D'600'%20height%3D'600'%20fill%3D'%23111418'%2F%3E%3Cellipse%20cx%3D'300'%20cy%3D'300'%20rx%3D'160'%20ry%3D'180'%20fill%3D'%23DC2626'%20opacity%3D'0.08'%2F%3E%3Cpolygon%20points%3D'340%2C100%20250%2C280%20310%2C280%20260%2C500%20390%2C260%20320%2C260%20390%2C100'%20fill%3D'%23DC2626'%2F%3E%3Cpolygon%20points%3D'340%2C100%20250%2C280%20310%2C280%20260%2C500%20390%2C260%20320%2C260%20390%2C100'%20fill%3D'none'%20stroke%3D'%23ff4444'%20stroke-width%3D'1.5'%20opacity%3D'0.6'%2F%3E%3Ctext%20x%3D'300'%20y%3D'548'%20font-family%3D'Arial%20Black%2CArial%2Csans-serif'%20font-weight%3D'900'%20font-size%3D'52'%20fill%3D'%23ffffff'%20text-anchor%3D'middle'%20letter-spacing%3D'6'%20opacity%3D'0.9'%3ESTRIKE%3C%2Ftext%3E%3Crect%20x%3D'120'%20y%3D'555'%20width%3D'360'%20height%3D'3'%20fill%3D'%23DC2626'%2F%3E%3Cpath%20d%3D'M30%2030%20L30%2070%20L70%2070'%20fill%3D'none'%20stroke%3D'%23DC2626'%20stroke-width%3D'2'%20opacity%3D'0.7'%2F%3E%3Cpath%20d%3D'M570%20570%20L570%20530%20L530%20530'%20fill%3D'none'%20stroke%3D'%23DC2626'%20stroke-width%3D'2'%20opacity%3D'0.7'%2F%3E%3C%2Fsvg%3E";

  let BLAZE_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20600%20600'%20width%3D'600'%20height%3D'600'%3E%3Crect%20width%3D'600'%20height%3D'600'%20fill%3D'%230c0c0e'%2F%3E%3Cpath%20d%3D'M300%20480%20Q230%20420%20245%20350%20Q220%20380%20210%20320%20Q240%20360%20260%20300%20Q250%20250%20280%20200%20Q290%20260%20300%20230%20Q310%20190%20330%20160%20Q340%20230%20320%20280%20Q360%20230%20370%20170%20Q400%20240%20370%20310%20Q410%20270%20420%20230%20Q440%20310%20390%20370%20Q410%20340%20430%20360%20Q400%20420%20370%20480%20Z'%20fill%3D'%237a1010'%20opacity%3D'0.9'%2F%3E%3Cpath%20d%3D'M300%20470%20Q240%20415%20255%20355%20Q235%20375%20225%20330%20Q252%20358%20268%20305%20Q262%20262%20288%20220%20Q294%20268%20302%20242%20Q312%20208%20328%20182%20Q336%20240%20318%20282%20Q350%20238%20358%20192%20Q382%20252%20358%20314%20Q392%20278%20408%20248%20Q424%20318%20382%20368%20Q398%20344%20414%20362%20Q388%20414%20362%20470%20Z'%20fill%3D'%23DC2626'%20opacity%3D'0.95'%2F%3E%3Cpath%20d%3D'M300%20445%20Q262%20405%20270%20362%20Q255%20378%20252%20348%20Q272%20368%20282%20328%20Q278%20296%20295%20268%20Q299%20296%20304%20278%20Q312%20258%20322%20242%20Q327%20272%20314%20300%20Q335%20270%20340%20248%20Q356%20290%20338%20328%20Q358%20306%20368%20288%20Q378%20340%20352%20372%20Q364%20354%20374%20368%20Q354%20400%20336%20445%20Z'%20fill%3D'%23ef4444'%20opacity%3D'0.8'%2F%3E%3Cellipse%20cx%3D'300'%20cy%3D'350'%20rx%3D'18'%20ry%3D'28'%20fill%3D'%23ffffff'%20opacity%3D'0.15'%2F%3E%3Ctext%20x%3D'300'%20y%3D'548'%20font-family%3D'Arial%20Black%2CArial%2Csans-serif'%20font-weight%3D'900'%20font-size%3D'52'%20fill%3D'%23ffffff'%20text-anchor%3D'middle'%20letter-spacing%3D'6'%20opacity%3D'0.9'%3EBLAZE%3C%2Ftext%3E%3Crect%20x%3D'140'%20y%3D'555'%20width%3D'320'%20height%3D'3'%20fill%3D'%23DC2626'%2F%3E%3C%2Fsvg%3E";

  let STEALTH_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20600%20600'%20width%3D'600'%20height%3D'600'%3E%3Crect%20width%3D'600'%20height%3D'600'%20fill%3D'%230e1014'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'280'%20r%3D'160'%20fill%3D'none'%20stroke%3D'%232a2e36'%20stroke-width%3D'1'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'280'%20r%3D'120'%20fill%3D'none'%20stroke%3D'%232a2e36'%20stroke-width%3D'1'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'280'%20r%3D'80'%20fill%3D'none'%20stroke%3D'%23374151'%20stroke-width%3D'1.5'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'280'%20r%3D'40'%20fill%3D'none'%20stroke%3D'%23374151'%20stroke-width%3D'1.5'%2F%3E%3Cline%20x1%3D'120'%20y1%3D'280'%20x2%3D'250'%20y2%3D'280'%20stroke%3D'%23ffffff'%20stroke-width%3D'1'%20opacity%3D'0.5'%2F%3E%3Cline%20x1%3D'350'%20y1%3D'280'%20x2%3D'480'%20y2%3D'280'%20stroke%3D'%23ffffff'%20stroke-width%3D'1'%20opacity%3D'0.5'%2F%3E%3Cline%20x1%3D'300'%20y1%3D'100'%20x2%3D'300'%20y2%3D'240'%20stroke%3D'%23ffffff'%20stroke-width%3D'1'%20opacity%3D'0.5'%2F%3E%3Cline%20x1%3D'300'%20y1%3D'320'%20x2%3D'300'%20y2%3D'460'%20stroke%3D'%23ffffff'%20stroke-width%3D'1'%20opacity%3D'0.5'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'280'%20r%3D'8'%20fill%3D'%23DC2626'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'280'%20r%3D'4'%20fill%3D'%23ff4444'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'280'%20r%3D'1.5'%20fill%3D'%23ffffff'%2F%3E%3Ctext%20x%3D'300'%20y%3D'548'%20font-family%3D'Arial%20Black%2CArial%2Csans-serif'%20font-weight%3D'900'%20font-size%3D'44'%20fill%3D'%23ffffff'%20text-anchor%3D'middle'%20letter-spacing%3D'6'%20opacity%3D'0.9'%3ESTEALTH%3C%2Ftext%3E%3Crect%20x%3D'110'%20y%3D'555'%20width%3D'380'%20height%3D'2'%20fill%3D'%23DC2626'%20opacity%3D'0.7'%2F%3E%3Cpath%20d%3D'M30%2030%20L30%2060%20L60%2060'%20fill%3D'none'%20stroke%3D'%23374151'%20stroke-width%3D'1.5'%2F%3E%3Cpath%20d%3D'M570%2030%20L570%2060%20L540%2060'%20fill%3D'none'%20stroke%3D'%23374151'%20stroke-width%3D'1.5'%2F%3E%3C%2Fsvg%3E";

  let RAGE_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20600%20600'%20width%3D'600'%20height%3D'600'%3E%3Crect%20width%3D'600'%20height%3D'600'%20fill%3D'%23080808'%2F%3E%3Cpolygon%20points%3D'300%2C270%20180%2C120%20260%2C200'%20fill%3D'%23DC2626'%20opacity%3D'0.85'%2F%3E%3Cpolygon%20points%3D'300%2C270%20420%2C130%20340%2C220'%20fill%3D'%23DC2626'%20opacity%3D'0.75'%2F%3E%3Cpolygon%20points%3D'300%2C290%20490%2C240%20400%2C310'%20fill%3D'%23DC2626'%20opacity%3D'0.7'%2F%3E%3Cpolygon%20points%3D'300%2C300%20450%2C440%20340%2C360'%20fill%3D'%23DC2626'%20opacity%3D'0.8'%2F%3E%3Cpolygon%20points%3D'300%2C300%20150%2C450%20260%2C360'%20fill%3D'%23DC2626'%20opacity%3D'0.7'%2F%3E%3Cpolygon%20points%3D'300%2C290%20110%2C250%20200%2C310'%20fill%3D'%23DC2626'%20opacity%3D'0.75'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'285'%20r%3D'22'%20fill%3D'%23DC2626'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'285'%20r%3D'12'%20fill%3D'%23ff4444'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'285'%20r%3D'5'%20fill%3D'%23ffffff'%20opacity%3D'0.9'%2F%3E%3Ctext%20x%3D'300'%20y%3D'548'%20font-family%3D'Arial%20Black%2CArial%2Csans-serif'%20font-weight%3D'900'%20font-size%3D'72'%20fill%3D'%23ffffff'%20text-anchor%3D'middle'%20letter-spacing%3D'4'%20opacity%3D'0.95'%3ERAGE%3C%2Ftext%3E%3Crect%20x%3D'80'%20y%3D'555'%20width%3D'440'%20height%3D'3'%20fill%3D'%23DC2626'%2F%3E%3C%2Fsvg%3E";

  let CARBON_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20600%20600'%20width%3D'600'%20height%3D'600'%3E%3Crect%20width%3D'600'%20height%3D'600'%20fill%3D'%23131516'%2F%3E%3Cpolygon%20points%3D'300%2C200%20331.7%2C218%20331.7%2C254%20300%2C272%20268.3%2C254%20268.3%2C218'%20fill%3D'%231a1c1e'%20stroke%3D'%23DC2626'%20stroke-width%3D'1.5'%20opacity%3D'0.9'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'236'%20r%3D'10'%20fill%3D'%23DC2626'%20opacity%3D'0.9'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'236'%20r%3D'5'%20fill%3D'%23ff4444'%2F%3E%3Ccircle%20cx%3D'300'%20cy%3D'236'%20r%3D'2'%20fill%3D'%23ffffff'%20opacity%3D'0.8'%2F%3E%3Cline%20x1%3D'0'%20y1%3D'380'%20x2%3D'600'%20y2%3D'200'%20stroke%3D'%23DC2626'%20stroke-width%3D'0.5'%20opacity%3D'0.15'%2F%3E%3Ctext%20x%3D'300'%20y%3D'490'%20font-family%3D'Arial%20Black%2CArial%2Csans-serif'%20font-weight%3D'900'%20font-size%3D'52'%20fill%3D'%23ffffff'%20text-anchor%3D'middle'%20letter-spacing%3D'4'%20opacity%3D'0.9'%3ECARBON%3C%2Ftext%3E%3Crect%20x%3D'100'%20y%3D'498'%20width%3D'400'%20height%3D'2'%20fill%3D'%23DC2626'%2F%3E%3Ctext%20x%3D'300'%20y%3D'520'%20font-family%3D'Arial%2Csans-serif'%20font-size%3D'9'%20fill%3D'%239CA3AF'%20text-anchor%3D'middle'%20letter-spacing%3D'8'%20opacity%3D'0.5'%3EENGINEERED%20PERFORMANCE%3C%2Ftext%3E%3Crect%20x%3D'0'%20y%3D'0'%20width%3D'4'%20height%3D'40'%20fill%3D'%23DC2626'%20opacity%3D'0.5'%2F%3E%3Crect%20x%3D'0'%20y%3D'0'%20width%3D'40'%20height%3D'4'%20fill%3D'%23DC2626'%20opacity%3D'0.5'%2F%3E%3C%2Fsvg%3E";

  let DEFAULT_SIZES : [Text] = ["XS", "S", "M", "L", "XL", "2XL"];
  let DEFAULT_COLORS : [Text] = ["white", "black", "red"];

  // Seed placeholder products on first init — caller is responsible for calling only once
  public func seedPlaceholders(products : List.List<Types.Product>, nextId : { var value : Nat }) : () {
    let now = Time.now();
    let placeholders : [(Text, Text, Float, Text)] = [
      (
        "Phantom Tee",
        "All-black heavyweight tee with minimal branding. Built for the bold.",
        38.99,
        PHANTOM_SVG,
      ),
      (
        "Strike Tee",
        "Crisp white athletic tee with a clean, sharp silhouette. Zero noise.",
        34.99,
        STRIKE_SVG,
      ),
      (
        "Blaze Tee",
        "Limited-drop bold red graphic tee. Loud by design, worn with purpose.",
        42.99,
        BLAZE_SVG,
      ),
      (
        "Stealth Tee",
        "Dark athletic charcoal tee with a heavyweight drop-shoulder cut.",
        38.99,
        STEALTH_SVG,
      ),
      (
        "Rage Tee",
        "Premium black athletic tee built for performance and the streets.",
        39.99,
        RAGE_SVG,
      ),
      (
        "Carbon Tee",
        "Oversized streetwear tee in washed charcoal. Raw and refined.",
        37.99,
        CARBON_SVG,
      ),
    ];
    for ((name, description, price, imageUrl) in placeholders.vals()) {
      let product : Types.Product = {
        id = nextId.value;
        name;
        description;
        price;
        image = urlBlob(imageUrl);
        collectionId = null;
        enabledSizes = DEFAULT_SIZES;
        enabledColors = DEFAULT_COLORS;
        createdAt = now;
        updatedAt = now;
      };
      products.add(product);
      nextId.value += 1;
    };
  };
};
