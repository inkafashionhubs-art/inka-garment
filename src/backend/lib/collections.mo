import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/collections";
import Common "../types/common";

module {
  public func listCollections(collections : List.List<Types.Collection>) : [Types.Collection] {
    collections.toArray();
  };

  public func getCollection(collections : List.List<Types.Collection>, id : Common.CollectionId) : ?Types.Collection {
    collections.find(func(c) { c.id == id });
  };

  public func addCollection(collections : List.List<Types.Collection>, nextId : Nat, input : Types.CollectionInput) : Common.CollectionId {
    let now = Time.now();
    let collection : Types.Collection = {
      id = nextId;
      name = input.name;
      description = input.description;
      image = input.image;
      createdAt = now;
      updatedAt = now;
    };
    collections.add(collection);
    nextId;
  };

  public func updateCollection(collections : List.List<Types.Collection>, id : Common.CollectionId, input : Types.CollectionUpdate) : Bool {
    var found = false;
    collections.mapInPlace(func(c) {
      if (c.id == id) {
        found := true;
        { c with
          name = input.name;
          description = input.description;
          image = input.image;
          updatedAt = Time.now();
        };
      } else { c };
    });
    found;
  };

  public func deleteCollection(collections : List.List<Types.Collection>, id : Common.CollectionId) : Bool {
    let sizeBefore = collections.size();
    let filtered = collections.filter(func(c) { c.id != id });
    collections.clear();
    collections.append(filtered);
    collections.size() < sizeBefore;
  };

  // Encode a public image URL as an ExternalBlob.
  func urlBlob(url : Text) : Blob {
    ("!caf!url:" # url).encodeUtf8();
  };

  // Inline SVG data URIs for collections — self-contained fallbacks, no external dependencies.
  // NOTE: The frontend overrides these with generated photo-realistic JPG mockups.
  let TEES_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20800%20450%27%3E%3Crect%20width%3D%27800%27%20height%3D%27450%27%20fill%3D%27%231a1a1a%27%2F%3E%3Cpath%20d%3D%27M290%2080%20L240%20120%20L270%20136%20L270%20370%20L530%20370%20L530%20136%20L560%20120%20L510%2080%20L455%20108%20Q400%20124%20345%20108%20Z%27%20fill%3D%27%23111%27%20stroke%3D%27%23CC0000%27%20stroke-width%3D%273%27%2F%3E%3Ctext%20x%3D%27400%27%20y%3D%27430%27%20font-family%3D%27Arial%20Black%2Csans-serif%27%20font-weight%3D%27900%27%20font-size%3D%2738%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%20letter-spacing%3D%278%27%3ETEES%3C%2Ftext%3E%3Crect%20x%3D%270%27%20y%3D%27444%27%20width%3D%27800%27%20height%3D%276%27%20fill%3D%27%23CC0000%27%2F%3E%3C%2Fsvg%3E";

  let HOODIES_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20800%20450%27%3E%3Crect%20width%3D%27800%27%20height%3D%27450%27%20fill%3D%27%231a1a1a%27%2F%3E%3Cpath%20d%3D%27M340%2070%20Q340%2030%20400%2030%20Q460%2030%20460%2070%20L500%20120%20L560%20148%20L560%20390%20L240%20390%20L240%20148%20L300%20120%20Z%27%20fill%3D%27%23222%27%20stroke%3D%27%23374151%27%20stroke-width%3D%272%27%2F%3E%3Cpath%20d%3D%27M340%2070%20Q340%2030%20400%2030%20Q460%2030%20460%2070%27%20fill%3D%27none%27%20stroke%3D%27%23CC0000%27%20stroke-width%3D%273%27%2F%3E%3Crect%20x%3D%27320%27%20y%3D%27260%27%20width%3D%27160%27%20height%3D%2790%27%20rx%3D%278%27%20fill%3D%27none%27%20stroke%3D%27%23374151%27%20stroke-width%3D%272%27%2F%3E%3Ctext%20x%3D%27400%27%20y%3D%27430%27%20font-family%3D%27Arial%20Black%2Csans-serif%27%20font-weight%3D%27900%27%20font-size%3D%2732%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%20letter-spacing%3D%276%27%3EHOODIES%3C%2Ftext%3E%3Crect%20x%3D%270%27%20y%3D%27444%27%20width%3D%27800%27%20height%3D%276%27%20fill%3D%27%23CC0000%27%2F%3E%3C%2Fsvg%3E";

  let HATS_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20800%20450%27%3E%3Crect%20width%3D%27800%27%20height%3D%27450%27%20fill%3D%27%231a1a1a%27%2F%3E%3Cpath%20d%3D%27M180%20255%20Q180%20145%20270%20120%20Q400%2098%20530%20120%20Q620%20145%20620%20255%27%20fill%3D%27%23222%27%20stroke%3D%27%23374151%27%20stroke-width%3D%272%27%2F%3E%3Cellipse%20cx%3D%27400%27%20cy%3D%27255%27%20rx%3D%27220%27%20ry%3D%2732%27%20fill%3D%27%23111%27%20stroke%3D%27%23374151%27%20stroke-width%3D%272%27%2F%3E%3Cpath%20d%3D%27M400%20262%20Q540%20268%20590%20258%20Q612%20250%20582%20242%20Q540%20248%20400%20255%27%20fill%3D%27%230a0a0a%27%20stroke%3D%27%23374151%27%20stroke-width%3D%271%27%2F%3E%3Ccircle%20cx%3D%27400%27%20cy%3D%27193%27%20r%3D%2732%27%20fill%3D%27none%27%20stroke%3D%27%23CC0000%27%20stroke-width%3D%273%27%2F%3E%3Ctext%20x%3D%27400%27%20y%3D%27201%27%20font-family%3D%27Arial%20Black%2Csans-serif%27%20font-weight%3D%27900%27%20font-size%3D%2724%27%20fill%3D%27%23CC0000%27%20text-anchor%3D%27middle%27%3ET%3C%2Ftext%3E%3Ccircle%20cx%3D%27400%27%20cy%3D%27116%27%20r%3D%277%27%20fill%3D%27%23CC0000%27%2F%3E%3Ctext%20x%3D%27400%27%20y%3D%27430%27%20font-family%3D%27Arial%20Black%2Csans-serif%27%20font-weight%3D%27900%27%20font-size%3D%2738%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%20letter-spacing%3D%278%27%3EHATS%3C%2Ftext%3E%3Crect%20x%3D%270%27%20y%3D%27444%27%20width%3D%27800%27%20height%3D%276%27%20fill%3D%27%23CC0000%27%2F%3E%3C%2Fsvg%3E";

  let MEN_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20800%20450%27%3E%3Crect%20width%3D%27800%27%20height%3D%27450%27%20fill%3D%27%231a1a1a%27%2F%3E%3Ccircle%20cx%3D%27400%27%20cy%3D%2780%27%20r%3D%2745%27%20fill%3D%27%23333%27%20stroke%3D%27%23374151%27%20stroke-width%3D%272%27%2F%3E%3Cpath%20d%3D%27M320%20130%20L280%20160%20L260%20200%20L300%20210%20L310%20370%20L390%20370%20L400%20250%20L410%20370%20L490%20370%20L500%20210%20L540%20200%20L520%20160%20L480%20130%20Q440%20160%20360%20130%20Z%27%20fill%3D%27%23222%27%20stroke%3D%27%23374151%27%20stroke-width%3D%272%27%2F%3E%3Cpath%20d%3D%27M350%20145%20L360%20195%20L440%20195%20L450%20145%27%20fill%3D%27%23CC0000%27%20opacity%3D%270.7%27%2F%3E%3Ctext%20x%3D%27400%27%20y%3D%27430%27%20font-family%3D%27Arial%20Black%2Csans-serif%27%20font-weight%3D%27900%27%20font-size%3D%2740%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%20letter-spacing%3D%2712%27%3EMEN%3C%2Ftext%3E%3Crect%20x%3D%270%27%20y%3D%27444%27%20width%3D%27800%27%20height%3D%276%27%20fill%3D%27%23CC0000%27%2F%3E%3C%2Fsvg%3E";

  let WOMEN_SVG = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20800%20450%27%3E%3Crect%20width%3D%27800%27%20height%3D%27450%27%20fill%3D%27%231a1a1a%27%2F%3E%3Ccircle%20cx%3D%27400%27%20cy%3D%2778%27%20r%3D%2742%27%20fill%3D%27%23333%27%20stroke%3D%27%23374151%27%20stroke-width%3D%272%27%2F%3E%3Cpath%20d%3D%27M330%20126%20L290%20165%20L270%20210%20L320%20220%20L330%20370%20L380%20370%20L400%20260%20L420%20370%20L470%20370%20L480%20220%20L530%20210%20L510%20165%20L470%20126%20Q440%20155%20360%20126%20Z%27%20fill%3D%27%23222%27%20stroke%3D%27%23374151%27%20stroke-width%3D%272%27%2F%3E%3Cpath%20d%3D%27M350%20132%20Q380%20165%20420%20165%20Q450%20165%20458%20132%27%20fill%3D%27%23ffffff%27%20opacity%3D%270.12%27%2F%3E%3Cpath%20d%3D%27M370%20150%20L380%20195%20L420%20195%20L430%20150%27%20fill%3D%27%23CC0000%27%20opacity%3D%270.8%27%2F%3E%3Ctext%20x%3D%27400%27%20y%3D%27430%27%20font-family%3D%27Arial%20Black%2Csans-serif%27%20font-weight%3D%27900%27%20font-size%3D%2734%27%20fill%3D%27%23fff%27%20text-anchor%3D%27middle%27%20letter-spacing%3D%2710%27%3EWOMEN%3C%2Ftext%3E%3Crect%20x%3D%270%27%20y%3D%27444%27%20width%3D%27800%27%20height%3D%276%27%20fill%3D%27%23CC0000%27%2F%3E%3C%2Fsvg%3E";

  // Seed 5 placeholder collections on first init — caller is responsible for calling only once
  public func seedPlaceholders(collections : List.List<Types.Collection>, nextId : { var value : Nat }) : () {
    let now = Time.now();
    let placeholders : [(Text, Text, Text)] = [
      (
        "Tees",
        "Classic and graphic tees for every occasion.",
        TEES_SVG,
      ),
      (
        "Hoodies",
        "Cozy hoodies and sweatshirts for any season.",
        HOODIES_SVG,
      ),
      (
        "Hats",
        "Caps and beanies to top off any look.",
        HATS_SVG,
      ),
      (
        "Men",
        "Curated styles made for men.",
        MEN_SVG,
      ),
      (
        "Women",
        "Curated styles made for women.",
        WOMEN_SVG,
      ),
    ];
    for ((name, description, imageUrl) in placeholders.vals()) {
      let collection : Types.Collection = {
        id = nextId.value;
        name;
        description;
        image = urlBlob(imageUrl);
        createdAt = now;
        updatedAt = now;
      };
      collections.add(collection);
      nextId.value += 1;
    };
  };
};
