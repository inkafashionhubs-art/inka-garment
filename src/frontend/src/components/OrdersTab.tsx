import type { Order } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useOrders,
  useSendCryptoReceipt,
  useSetTrackingUrl,
  useUpdateOrderStatus,
} from "@/hooks/useOrders";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Loader2,
  Mail,
  RefreshCw,
  Save,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Status config ────────────────────────────────────────────────────────────

const ORDER_STATUSES = [
  "Processing",
  "Pending Payment",
  "Awaiting Shipment",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const statusColors: Record<string, string> = {
  Processing: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Pending Payment": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "Awaiting Shipment": "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Shipped: "bg-primary/10 text-primary border-primary/20",
  Delivered: "bg-green-500/10 text-green-400 border-green-500/20",
  Cancelled: "bg-muted text-muted-foreground border-border",
};

function getStatusClass(status: string) {
  return statusColors[status] ?? "bg-muted text-muted-foreground border-border";
}

function formatDate(ts: bigint) {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─── Order row / detail ───────────────────────────────────────────────────────

function OrderDetail({
  order,
  onClose,
}: { order: Order; onClose: () => void }) {
  const updateStatus = useUpdateOrderStatus();
  const setTracking = useSetTrackingUrl();
  const sendReceipt = useSendCryptoReceipt();

  const [selectedStatus, setSelectedStatus] = useState(order.status);
  const [trackingUrl, setTrackingUrl] = useState(order.trackingUrl ?? "");

  const isCrypto = order.paymentMethod !== "stripe";
  const needsReceipt = isCrypto && !order.confirmationEmailSent;

  const handleSaveStatus = async () => {
    try {
      await updateStatus.mutateAsync({
        orderId: order.id,
        status: selectedStatus,
      });
      toast.success("Order status updated");
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleSaveTracking = async () => {
    if (!trackingUrl.trim()) {
      toast.error("Please enter a tracking URL");
      return;
    }
    try {
      await setTracking.mutateAsync({
        orderId: order.id,
        url: trackingUrl.trim(),
      });
      toast.success("Tracking URL saved — shipping confirmation email sent!");
    } catch {
      toast.error("Failed to save tracking URL");
    }
  };

  const handleSendReceipt = async () => {
    try {
      await sendReceipt.mutateAsync(order.id);
      toast.success("Order receipt sent to customer");
    } catch {
      toast.error("Failed to send receipt");
    }
  };

  return (
    <div
      data-ocid={`admin.order_detail.${order.orderNumber}`}
      className="mt-2 border border-border/50 rounded-xl bg-background/50 p-5 space-y-5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-display font-bold text-foreground">
              Order #{order.orderNumber}
            </span>
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
                order.paymentStatus === "paid"
                  ? "bg-green-500/10 text-green-400 border-green-500/20"
                  : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
              }`}
            >
              {order.paymentStatus === "paid" ? "Paid" : "Pending"}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {formatDate(order.createdAt)} · {order.paymentMethod}
          </p>
        </div>
        <button
          type="button"
          aria-label="Close detail"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors"
          data-ocid="admin.order_detail.close_button"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </div>

      {/* Customer info */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
            Customer
          </p>
          <p className="text-sm font-medium text-foreground">
            {order.customerName}
          </p>
          <p className="text-xs text-muted-foreground">{order.customerEmail}</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
            Ship To
          </p>
          <p className="text-sm text-foreground whitespace-pre-line">
            {order.customerAddress}
          </p>
        </div>
      </div>

      {/* Items */}
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium mb-2">
          Items
        </p>
        <div className="divide-y divide-border/50 rounded-lg border border-border/50 overflow-hidden">
          {order.items.map((item, i) => (
            <div
              key={`${item.productId}-${i}`}
              className="flex items-center justify-between gap-3 px-4 py-2.5 bg-card/40"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {item.productName}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  {item.variantSize && (
                    <span className="text-xs bg-muted px-1.5 py-0.5 rounded font-medium uppercase tracking-wide text-muted-foreground">
                      {item.variantSize}
                    </span>
                  )}
                  {item.variantColor && (
                    <span className="text-xs text-muted-foreground capitalize">
                      {item.variantColor}
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground">
                    × {Number(item.quantity)}
                  </span>
                </div>
              </div>
              <p className="text-sm font-bold text-foreground tabular-nums shrink-0">
                CA${(item.priceCAD * Number(item.quantity)).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center mt-3 px-1">
          <span className="text-sm font-medium text-muted-foreground">
            Total
          </span>
          <span className="text-base font-bold text-primary tabular-nums">
            CA${order.totalCAD.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Status update */}
      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
          Order Status
        </Label>
        <div className="flex items-center gap-2">
          <select
            data-ocid="admin.order_status_select"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="flex-1 bg-muted border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <Button
            type="button"
            data-ocid="admin.order_status_save_button"
            size="sm"
            disabled={updateStatus.isPending || selectedStatus === order.status}
            onClick={handleSaveStatus}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0"
          >
            {updateStatus.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Tracking URL */}
      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-wide text-muted-foreground font-medium flex items-center gap-1.5">
          <Truck className="w-3.5 h-3.5" />
          Carrier Tracking URL
        </Label>
        {order.trackingEmailSent && (
          <p className="text-xs text-green-400 flex items-center gap-1">
            <Mail className="w-3 h-3" /> Tracking email sent to customer
          </p>
        )}
        <div className="flex items-center gap-2">
          <Input
            data-ocid="admin.order_tracking_input"
            value={trackingUrl}
            onChange={(e) => setTrackingUrl(e.target.value)}
            placeholder="https://www.fedex.com/tracking/..."
            className="flex-1 bg-muted border-border text-foreground placeholder:text-muted-foreground"
          />
          <Button
            type="button"
            data-ocid="admin.order_tracking_save_button"
            size="sm"
            disabled={setTracking.isPending || !trackingUrl.trim()}
            onClick={handleSaveTracking}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0"
          >
            {setTracking.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
          </Button>
          {order.trackingUrl && (
            <a
              href={order.trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open tracking link"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-ocid="admin.order_tracking_link"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Crypto receipt button */}
      {needsReceipt && (
        <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-foreground">
              Order receipt not yet sent
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Manually confirm this crypto payment and send the order
              confirmation email.
            </p>
          </div>
          <Button
            type="button"
            data-ocid="admin.order_send_receipt_button"
            size="sm"
            disabled={sendReceipt.isPending}
            onClick={handleSendReceipt}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0"
          >
            {sendReceipt.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Mail className="w-4 h-4 mr-1.5" />
                Send Receipt
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function OrdersTab() {
  const { data: orders, isLoading, refetch, isFetching } = useOrders();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const sorted = [...(orders ?? [])].sort((a, b) =>
    Number(b.createdAt - a.createdAt),
  );

  return (
    <div data-ocid="admin.orders_section">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display font-bold text-xl text-foreground">
            Orders
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {sorted.length} {sorted.length === 1 ? "order" : "orders"} total
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          data-ocid="admin.orders_refresh_button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="border-border text-foreground hover:bg-muted"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 mr-1.5 ${isFetching ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {isLoading ? (
        <div data-ocid="admin.orders_loading_state" className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-16 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <div
          data-ocid="admin.orders_empty_state"
          className="flex flex-col items-center justify-center py-16 text-center"
        >
          <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
            <Truck className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="font-display font-bold text-lg text-foreground">
            No orders yet
          </p>
          <p className="text-sm text-muted-foreground mt-1 max-w-xs">
            Orders will appear here as customers complete checkout.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {/* Table header */}
          <div className="hidden md:grid grid-cols-[1fr_1.2fr_1fr_0.8fr_1fr_0.5fr] gap-3 px-4 py-2 text-xs uppercase tracking-wide text-muted-foreground font-medium">
            <span>Order #</span>
            <span>Customer</span>
            <span>Date</span>
            <span>Total</span>
            <span>Payment</span>
            <span>Status</span>
          </div>

          {sorted.map((order, idx) => (
            <div key={order.id} data-ocid={`admin.orders.item.${idx + 1}`}>
              {/* Row */}
              <button
                type="button"
                data-ocid={`admin.orders.row.${idx + 1}`}
                onClick={() =>
                  setExpandedId(expandedId === order.id ? null : order.id)
                }
                className="w-full text-left bg-card border border-border rounded-xl px-4 py-3 hover:border-primary/40 hover:bg-card/80 transition-all duration-200 group"
              >
                <div className="grid grid-cols-2 md:grid-cols-[1fr_1.2fr_1fr_0.8fr_1fr_0.5fr] gap-3 items-center">
                  {/* Order # */}
                  <span className="font-display font-bold text-foreground text-sm">
                    #{order.orderNumber}
                  </span>

                  {/* Customer */}
                  <div className="hidden md:block min-w-0">
                    <p className="text-sm text-foreground truncate">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {order.customerEmail}
                    </p>
                  </div>

                  {/* Date */}
                  <span className="hidden md:block text-xs text-muted-foreground">
                    {formatDate(order.createdAt)}
                  </span>

                  {/* Total */}
                  <span className="text-sm font-bold text-primary tabular-nums text-right md:text-left">
                    CA${order.totalCAD.toFixed(2)}
                  </span>

                  {/* Payment method */}
                  <span className="hidden md:block text-xs text-muted-foreground capitalize">
                    {order.paymentMethod}
                  </span>

                  {/* Status badge + chevron */}
                  <div className="hidden md:flex items-center justify-between gap-1">
                    <Badge
                      variant="outline"
                      className={`text-xs px-2 py-0 ${getStatusClass(order.status)}`}
                    >
                      {order.status}
                    </Badge>
                    {expandedId === order.id ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    )}
                  </div>

                  {/* Mobile: status + chevron */}
                  <div className="flex md:hidden items-center justify-end gap-2">
                    <Badge
                      variant="outline"
                      className={`text-xs px-2 py-0 ${getStatusClass(order.status)}`}
                    >
                      {order.status}
                    </Badge>
                    {expandedId === order.id ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </button>

              {/* Expanded detail */}
              {expandedId === order.id && (
                <OrderDetail
                  order={order}
                  onClose={() => setExpandedId(null)}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
