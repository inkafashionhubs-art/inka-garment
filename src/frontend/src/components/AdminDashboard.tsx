import type { FaqInput, ProductInput } from "@/backend";
import type { Faq, Product } from "@/backend";
import CollectionFormComponent from "@/components/CollectionForm";
import CryptoWalletSettings from "@/components/CryptoWalletSettings";
import FaqFormComponent from "@/components/FaqForm";
import OrdersTab from "@/components/OrdersTab";
import ProductFormComponent from "@/components/ProductForm";
import SiteSettingsForm from "@/components/SiteSettingsForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useAddCollection,
  useCollections,
  useDeleteCollection,
  useUpdateCollection,
} from "@/hooks/useCollections";
import {
  useAddFaq,
  useDeleteFaq,
  useFaqs,
  useUpdateFaq,
} from "@/hooks/useFaqs";
import {
  useAddProduct,
  useDeleteProduct,
  useProducts,
  useUpdateProduct,
} from "@/hooks/useProducts";
import { useShipping, useUpdateShipping } from "@/hooks/useShipping";
import { useSiteContent, useUpdateSiteContent } from "@/hooks/useSiteContent";
import type { Collection, CollectionInput, CollectionUpdate } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import {
  Bitcoin,
  Grid3X3,
  HelpCircle,
  ListOrdered,
  Loader2,
  LogOut,
  Package,
  Pencil,
  Plus,
  Save,
  Settings,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function AdminDashboard() {
  const { clear } = useInternetIdentity();
  const queryClient = useQueryClient();

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  return (
    <div data-ocid="admin.dashboard" className="min-h-screen bg-background">
      {/* Admin header bar */}
      <div className="bg-secondary border-b border-secondary/50 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary" />
          <span className="font-display font-semibold text-secondary-foreground text-sm tracking-wide uppercase">
            Admin Control Panel
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          data-ocid="admin.logout_button"
          className="text-secondary-foreground/60 hover:text-secondary-foreground hover:bg-white/10"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Tabs defaultValue="products" data-ocid="admin.tabs">
          <TabsList className="mb-8 bg-muted/60 flex-wrap h-auto gap-1">
            <TabsTrigger value="orders" data-ocid="admin.orders_tab">
              <ListOrdered className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="products" data-ocid="admin.products_tab">
              <Package className="w-4 h-4 mr-2" />
              Products
            </TabsTrigger>
            <TabsTrigger value="collections" data-ocid="admin.collections_tab">
              <Grid3X3 className="w-4 h-4 mr-2" />
              Collections
            </TabsTrigger>
            <TabsTrigger value="shopall" data-ocid="admin.shopall_tab">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Shop All
            </TabsTrigger>
            <TabsTrigger value="shipping" data-ocid="admin.shipping_tab">
              <Truck className="w-4 h-4 mr-2" />
              Shipping
            </TabsTrigger>
            <TabsTrigger value="faqs" data-ocid="admin.faqs_tab">
              <HelpCircle className="w-4 h-4 mr-2" />
              FAQs
            </TabsTrigger>
            <TabsTrigger value="content" data-ocid="admin.content_tab">
              <Settings className="w-4 h-4 mr-2" />
              Site Settings
            </TabsTrigger>
            <TabsTrigger value="payments" data-ocid="admin.payments_tab">
              <Bitcoin className="w-4 h-4 mr-2" />
              Payments
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <OrdersTab />
          </TabsContent>
          <TabsContent value="products">
            <ProductsTab />
          </TabsContent>
          <TabsContent value="collections">
            <CollectionsTab />
          </TabsContent>
          <TabsContent value="shopall">
            <ShopAllTab />
          </TabsContent>
          <TabsContent value="shipping">
            <ShippingTab />
          </TabsContent>
          <TabsContent value="faqs">
            <FaqsTab />
          </TabsContent>
          <TabsContent value="content">
            <ContentTab />
          </TabsContent>
          <TabsContent value="payments">
            <PaymentsTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// ---- Products Tab ----

function ProductsTab() {
  const { data: products, isLoading } = useProducts();
  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const cancel = () => {
    setShowAdd(false);
    setEditingId(null);
  };

  const handleSaveNew = async (input: ProductInput) => {
    try {
      await addProduct.mutateAsync(input);
      toast.success("Product added!");
      cancel();
    } catch {
      toast.error("Failed to add product");
    }
  };

  const handleUpdate = async (id: bigint, input: ProductInput) => {
    try {
      await updateProduct.mutateAsync({ id, input });
      toast.success("Product updated!");
      cancel();
    } catch {
      toast.error("Failed to update product");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteProduct.mutateAsync(id);
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    }
  };

  return (
    <div data-ocid="admin.products_section">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display font-bold text-xl text-foreground">
            Products
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage your T-shirt catalogue
          </p>
        </div>
        {!showAdd && (
          <Button
            data-ocid="admin.add_product_button"
            onClick={() => {
              setShowAdd(true);
              setEditingId(null);
            }}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        )}
      </div>

      {showAdd && (
        <ProductFormComponent
          onSave={handleSaveNew}
          onCancel={cancel}
          isPending={addProduct.isPending}
          label="New Product"
        />
      )}

      {isLoading ? (
        <ProductsSkeleton />
      ) : !products?.length ? (
        <div
          data-ocid="admin.products_empty_state"
          className="text-center py-16 border-2 border-dashed border-border rounded-xl text-muted-foreground"
        >
          <Package className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No products yet</p>
          <p className="text-sm mt-1">Add your first T-shirt above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((p: Product, i: number) => (
            <div key={p.id.toString()} data-ocid={`admin.product.${i + 1}`}>
              {editingId === p.id.toString() ? (
                <ProductFormComponent
                  initial={{
                    name: p.name,
                    description: p.description,
                    price: p.price,
                    imageUrl: p.image.getDirectURL(),
                    collectionId: p.collectionId,
                    enabledSizes: p.enabledSizes,
                    enabledColors: p.enabledColors,
                  }}
                  onSave={(input) => handleUpdate(p.id, input)}
                  onCancel={cancel}
                  isPending={updateProduct.isPending}
                  label="Edit Product"
                />
              ) : (
                <ProductRow
                  product={p}
                  index={i + 1}
                  onEdit={() => {
                    setEditingId(p.id.toString());
                    setShowAdd(false);
                  }}
                  onDelete={() => handleDelete(p.id)}
                  isDeleting={deleteProduct.isPending}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface ProductRowProps {
  product: Product;
  index: number;
  onEdit: () => void;
  onDelete: () => void;
  isDeleting: boolean;
}

function ProductRow({
  product,
  index,
  onEdit,
  onDelete,
  isDeleting,
}: ProductRowProps) {
  return (
    <div className="flex items-center gap-4 p-4 border border-border rounded-xl bg-card hover:border-border/80 transition-smooth">
      <img
        src={product.image.getDirectURL()}
        alt={product.name}
        className="w-14 h-14 object-cover rounded-lg shrink-0 border border-border"
      />
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-foreground truncate">
          {product.name}
        </div>
        <div className="text-sm text-muted-foreground truncate mt-0.5">
          {product.description || "No description"}
        </div>
        <div className="text-sm font-medium text-primary mt-1">
          CA${product.price.toFixed(2)}
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <Button
          data-ocid={`admin.edit_product_button.${index}`}
          variant="ghost"
          size="icon"
          onClick={onEdit}
          aria-label="Edit product"
        >
          <Pencil className="w-4 h-4" />
        </Button>
        <Button
          data-ocid={`admin.delete_product_button.${index}`}
          variant="ghost"
          size="icon"
          onClick={onDelete}
          disabled={isDeleting}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
          aria-label="Delete product"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function ProductsSkeleton() {
  return (
    <div data-ocid="admin.products_loading_state" className="space-y-3">
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className="flex items-center gap-4 p-4 border border-border rounded-xl bg-card animate-pulse"
        >
          <div className="w-14 h-14 rounded-lg bg-muted shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-muted rounded w-1/3" />
            <div className="h-3 bg-muted rounded w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ---- Collections Tab ----

function CollectionsTab() {
  const { data: collections, isLoading } = useCollections();
  const addCollection = useAddCollection();
  const updateCollection = useUpdateCollection();
  const deleteCollection = useDeleteCollection();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const cancel = () => {
    setShowAdd(false);
    setEditingId(null);
  };

  const handleSaveNew = async (input: CollectionInput) => {
    try {
      await addCollection.mutateAsync(input);
      toast.success("Collection added!");
      cancel();
    } catch {
      toast.error("Failed to add collection");
    }
  };

  const handleUpdate = async (id: bigint, input: CollectionUpdate) => {
    try {
      await updateCollection.mutateAsync({ id, input });
      toast.success("Collection updated!");
      cancel();
    } catch {
      toast.error("Failed to update collection");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteCollection.mutateAsync(id);
      toast.success("Collection deleted");
    } catch {
      toast.error("Failed to delete collection");
    }
  };

  return (
    <div data-ocid="admin.collections_section">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display font-bold text-xl text-foreground">
            Collections
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage shop categories (Tees, Hoodies, Hats, Men, Women, etc.)
          </p>
        </div>
        {!showAdd && (
          <Button
            data-ocid="admin.add_collection_button"
            onClick={() => {
              setShowAdd(true);
              setEditingId(null);
            }}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Collection
          </Button>
        )}
      </div>

      {showAdd && (
        <CollectionFormComponent
          onSave={handleSaveNew}
          onCancel={cancel}
          isPending={addCollection.isPending}
          label="New Collection"
        />
      )}

      {isLoading ? (
        <CollectionsSkeleton />
      ) : !collections?.length ? (
        <div
          data-ocid="admin.collections_empty_state"
          className="text-center py-16 border-2 border-dashed border-border rounded-xl text-muted-foreground"
        >
          <Grid3X3 className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No collections yet</p>
          <p className="text-sm mt-1">
            Add your first collection above (e.g. Tees, Hoodies, Hats).
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {collections.map((c: Collection, i: number) => (
            <div key={c.id.toString()} data-ocid={`admin.collection.${i + 1}`}>
              {editingId === c.id.toString() ? (
                <CollectionFormComponent
                  initial={{
                    name: c.name,
                    description: c.description,
                    imageUrl: c.image.getDirectURL(),
                  }}
                  onSave={(input) => handleUpdate(c.id, input)}
                  onCancel={cancel}
                  isPending={updateCollection.isPending}
                  label="Edit Collection"
                />
              ) : (
                <CollectionRow
                  collection={c}
                  index={i + 1}
                  onEdit={() => {
                    setEditingId(c.id.toString());
                    setShowAdd(false);
                  }}
                  onDelete={() => handleDelete(c.id)}
                  isDeleting={deleteCollection.isPending}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface CollectionRowProps {
  collection: Collection;
  index: number;
  onEdit: () => void;
  onDelete: () => void;
  isDeleting: boolean;
}

function CollectionRow({
  collection,
  index,
  onEdit,
  onDelete,
  isDeleting,
}: CollectionRowProps) {
  return (
    <div className="flex items-center gap-4 p-4 border border-border rounded-xl bg-card hover:border-border/80 transition-smooth">
      <img
        src={collection.image.getDirectURL()}
        alt={collection.name}
        className="w-14 h-14 object-cover rounded-lg shrink-0 border border-border"
      />
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-foreground truncate">
          {collection.name}
        </div>
        <div className="text-sm text-muted-foreground truncate mt-0.5">
          {collection.description || "No description"}
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <Button
          data-ocid={`admin.edit_collection_button.${index}`}
          variant="ghost"
          size="icon"
          onClick={onEdit}
          aria-label="Edit collection"
        >
          <Pencil className="w-4 h-4" />
        </Button>
        <Button
          data-ocid={`admin.delete_collection_button.${index}`}
          variant="ghost"
          size="icon"
          onClick={onDelete}
          disabled={isDeleting}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
          aria-label="Delete collection"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function CollectionsSkeleton() {
  return (
    <div data-ocid="admin.collections_loading_state" className="space-y-3">
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className="flex items-center gap-4 p-4 border border-border rounded-xl bg-card animate-pulse"
        >
          <div className="w-14 h-14 rounded-lg bg-muted shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-muted rounded w-1/3" />
            <div className="h-3 bg-muted rounded w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

function FaqsTab() {
  const { data: faqs, isLoading } = useFaqs();
  const addFaq = useAddFaq();
  const updateFaq = useUpdateFaq();
  const deleteFaq = useDeleteFaq();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const cancel = () => {
    setShowAdd(false);
    setEditingId(null);
  };

  const handleSaveNew = async (input: FaqInput) => {
    try {
      await addFaq.mutateAsync(input);
      toast.success("FAQ added!");
      cancel();
    } catch {
      toast.error("Failed to add FAQ");
    }
  };

  const handleUpdate = async (id: bigint, input: FaqInput) => {
    try {
      await updateFaq.mutateAsync({ id, input });
      toast.success("FAQ updated!");
      cancel();
    } catch {
      toast.error("Failed to update FAQ");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteFaq.mutateAsync(id);
      toast.success("FAQ deleted");
    } catch {
      toast.error("Failed to delete FAQ");
    }
  };

  return (
    <div data-ocid="admin.faqs_section">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display font-bold text-xl text-foreground">
            FAQs
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage frequently asked questions
          </p>
        </div>
        {!showAdd && (
          <Button
            data-ocid="admin.add_faq_button"
            onClick={() => {
              setShowAdd(true);
              setEditingId(null);
            }}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add FAQ
          </Button>
        )}
      </div>

      {showAdd && (
        <FaqFormComponent
          onSave={handleSaveNew}
          onCancel={cancel}
          isPending={addFaq.isPending}
          label="New FAQ"
        />
      )}

      {isLoading ? (
        <div data-ocid="admin.faqs_loading_state" className="space-y-3">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="p-4 border border-border rounded-xl bg-card animate-pulse space-y-2"
            >
              <div className="h-4 bg-muted rounded w-1/2" />
              <div className="h-3 bg-muted rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : !faqs?.length ? (
        <div
          data-ocid="admin.faqs_empty_state"
          className="text-center py-16 border-2 border-dashed border-border rounded-xl text-muted-foreground"
        >
          <HelpCircle className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No FAQs yet</p>
          <p className="text-sm mt-1">Add your first FAQ above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((f: Faq, i: number) => (
            <div key={f.id.toString()} data-ocid={`admin.faq.${i + 1}`}>
              {editingId === f.id.toString() ? (
                <FaqFormComponent
                  initial={{ question: f.question, answer: f.answer }}
                  onSave={(input) => handleUpdate(f.id, input)}
                  onCancel={cancel}
                  isPending={updateFaq.isPending}
                  label="Edit FAQ"
                />
              ) : (
                <div className="flex items-start gap-4 p-4 border border-border rounded-xl bg-card hover:border-border/80 transition-smooth">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-foreground mb-1">
                      {f.question}
                    </div>
                    <div className="text-sm text-muted-foreground line-clamp-2">
                      {f.answer}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      data-ocid={`admin.edit_faq_button.${i + 1}`}
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditingId(f.id.toString());
                        setShowAdd(false);
                      }}
                      aria-label="Edit FAQ"
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      data-ocid={`admin.delete_faq_button.${i + 1}`}
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(f.id)}
                      disabled={deleteFaq.isPending}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      aria-label="Delete FAQ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---- Site Content Tab ----

function ContentTab() {
  return (
    <div data-ocid="admin.content_section">
      <div className="mb-6">
        <h2 className="font-display font-bold text-xl text-foreground">
          Site Text Labels
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Edit every piece of text shown on your store — navigation, hero,
          products, FAQ page, and footer
        </p>
      </div>
      <SiteSettingsForm />
    </div>
  );
}

// ---- Shop All Tab ----

function ShopAllTab() {
  const { data: content, isLoading } = useSiteContent();
  const updateContent = useUpdateSiteContent();
  const [heading, setHeading] = useState("");
  const [subheading, setSubheading] = useState("");
  const [navLabel, setNavLabel] = useState("");

  useEffect(() => {
    if (content) {
      setHeading(content.shopAllPageHeading || "Shop All");
      setSubheading(
        content.shopAllPageSubheading ||
          "Browse our complete collection of premium T-shirts.",
      );
      setNavLabel(content.navShopAll || "Shop All");
    }
  }, [content]);

  const handleSave = async () => {
    try {
      await updateContent.mutateAsync({
        shopAllPageHeading: heading,
        shopAllPageSubheading: subheading,
        navShopAll: navLabel,
      });
      toast.success("Shop All page updated!");
    } catch {
      toast.error("Failed to update Shop All page");
    }
  };

  if (isLoading) {
    return (
      <div
        data-ocid="admin.shopall_loading_state"
        className="flex items-center gap-2 text-muted-foreground py-8"
      >
        <Loader2 className="w-4 h-4 animate-spin" />
        Loading...
      </div>
    );
  }

  return (
    <div data-ocid="admin.shopall_section">
      <div className="mb-6">
        <h2 className="font-display font-bold text-xl text-foreground">
          Shop All Page
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Edit the header text for the Shop All page. Products are managed in
          the Products tab.
        </p>
      </div>

      <div className="border border-border rounded-xl bg-card p-6 space-y-5 max-w-xl">
        <div className="space-y-1.5">
          <Label
            htmlFor="shopall-nav-label"
            className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
          >
            Nav link label
          </Label>
          <Input
            id="shopall-nav-label"
            data-ocid="admin.shopall_nav_label_input"
            value={navLabel}
            onChange={(e) => setNavLabel(e.target.value)}
            placeholder="Shop All"
            className="text-sm"
          />
          <p className="text-xs text-muted-foreground">
            Label shown in the header navigation
          </p>
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="shopall-heading"
            className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
          >
            Page heading
          </Label>
          <Input
            id="shopall-heading"
            data-ocid="admin.shopall_heading_input"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
            placeholder="Shop All"
            className="text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="shopall-subheading"
            className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
          >
            Page subheading
          </Label>
          <Input
            id="shopall-subheading"
            data-ocid="admin.shopall_subheading_input"
            value={subheading}
            onChange={(e) => setSubheading(e.target.value)}
            placeholder="Browse our complete collection..."
            className="text-sm"
          />
        </div>

        <div className="pt-2 flex items-center gap-4">
          <Button
            data-ocid="admin.shopall_save_button"
            onClick={handleSave}
            disabled={updateContent.isPending}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {updateContent.isPending ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            {updateContent.isPending ? "Saving..." : "Save Changes"}
          </Button>
          {updateContent.isSuccess && (
            <p
              data-ocid="admin.shopall_success_state"
              className="text-sm text-primary font-medium"
            >
              ✓ Saved
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Shipping Tab ----

function ShippingTab() {
  const { data: shipping, isLoading } = useShipping();
  const updateShipping = useUpdateShipping();
  const [content, setContent] = useState("");

  useEffect(() => {
    if (shipping) {
      setContent(shipping.content || "");
    }
  }, [shipping]);

  const handleSave = async () => {
    try {
      await updateShipping.mutateAsync({ content });
      toast.success("Shipping info updated!");
    } catch {
      toast.error("Failed to update shipping info");
    }
  };

  if (isLoading) {
    return (
      <div
        data-ocid="admin.shipping_loading_state"
        className="flex items-center gap-2 text-muted-foreground py-8"
      >
        <Loader2 className="w-4 h-4 animate-spin" />
        Loading...
      </div>
    );
  }

  return (
    <div data-ocid="admin.shipping_section">
      <div className="mb-6">
        <h2 className="font-display font-bold text-xl text-foreground">
          Shipping Info
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Write your shipping policy, delivery times, and rates. This text will
          be displayed on the public Shipping page.
        </p>
      </div>

      <div className="border border-border rounded-xl bg-card p-6 space-y-5 max-w-2xl">
        <div className="space-y-1.5">
          <Label
            htmlFor="shipping-content"
            className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
          >
            Shipping content
          </Label>
          <textarea
            id="shipping-content"
            data-ocid="admin.shipping_content_textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={14}
            placeholder="Free standard shipping on all orders over $75 CAD. Standard Shipping (5-7 business days): $8.99. Express Shipping (2-3 business days): $18.99. Orders are processed within 1-2 business days."
            className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground resize-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring leading-relaxed"
          />
          <p className="text-xs text-muted-foreground">
            Supports multiple paragraphs — press Enter for a new line.
          </p>
        </div>

        <div className="pt-1 flex items-center gap-4">
          <Button
            data-ocid="admin.shipping_save_button"
            onClick={handleSave}
            disabled={updateShipping.isPending}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {updateShipping.isPending ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            {updateShipping.isPending ? "Saving..." : "Save Changes"}
          </Button>
          {updateShipping.isSuccess && (
            <p
              data-ocid="admin.shipping_success_state"
              className="text-sm text-primary font-medium"
            >
              ✓ Saved
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Payments Tab ----

function PaymentsTab() {
  return (
    <div data-ocid="admin.payments_section">
      <div className="mb-6">
        <h2 className="font-display font-bold text-xl text-foreground">
          Crypto Wallet Addresses
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Set the wallet addresses customers will send crypto payments to. Leave
          a field blank to hide that option at checkout.
        </p>
      </div>
      <CryptoWalletSettings />
    </div>
  );
}
