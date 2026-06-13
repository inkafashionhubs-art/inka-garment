import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface OrderItem {
    variantColor: string;
    productId: string;
    productName: string;
    variantSize: string;
    quantity: bigint;
    priceCAD: number;
}
export interface FaqInput {
    question: string;
    answer: string;
}
export interface UpdateShippingInput {
    content?: string;
}
export interface UpdateSiteContentInput {
    faqPageSubheading?: string;
    footerTagline?: string;
    title?: string;
    navFaq?: string;
    gridSectionLabel?: string;
    gridCardHint?: string;
    navShopAll?: string;
    navAdmin?: string;
    tagline?: string;
    productColorsCopy?: string;
    ctaButton?: string;
    shopAllPageHeading?: string;
    productColorsHeading?: string;
    footerBrand?: string;
    productBackButton?: string;
    heroBadge?: string;
    ctaCopy?: string;
    gridHeading?: string;
    faqPageLabel?: string;
    navShipping?: string;
    ctaLabel?: string;
    footerCopyright?: string;
    faqPageHeading?: string;
    navHome?: string;
    productBadge?: string;
    heroTitle?: string;
    shippingPageHeading?: string;
    ctaHeading?: string;
    shopAllPageSubheading?: string;
    shippingPageSubheading?: string;
    heroTagline?: string;
}
export interface ShippingContent {
    content: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type FaqId = bigint;
export interface CreateOrderInput {
    customerName: string;
    paymentStatus: string;
    paymentMethod: string;
    totalCAD: number;
    customerAddress: string;
    items: Array<OrderItem>;
    customerEmail: string;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface SiteContent {
    faqPageSubheading: string;
    footerTagline: string;
    title: string;
    navFaq: string;
    gridSectionLabel: string;
    gridCardHint: string;
    navShopAll: string;
    navAdmin: string;
    tagline: string;
    productColorsCopy: string;
    ctaButton: string;
    shopAllPageHeading: string;
    productColorsHeading: string;
    footerBrand: string;
    productBackButton: string;
    heroBadge: string;
    ctaCopy: string;
    gridHeading: string;
    faqPageLabel: string;
    navShipping: string;
    ctaLabel: string;
    footerCopyright: string;
    faqPageHeading: string;
    navHome: string;
    productBadge: string;
    heroTitle: string;
    shippingPageHeading: string;
    ctaHeading: string;
    shopAllPageSubheading: string;
    shippingPageSubheading: string;
    heroTagline: string;
}
export type CollectionId = bigint;
export interface ProductInput {
    collectionId?: CollectionId;
    name: string;
    description: string;
    enabledSizes: Array<string>;
    image: ExternalBlob;
    price: number;
    enabledColors: Array<string>;
}
export interface CollectionUpdate {
    name: string;
    description: string;
    image: ExternalBlob;
}
export interface Order {
    id: string;
    customerName: string;
    status: string;
    trackingUrl?: string;
    paymentStatus: string;
    paymentMethod: string;
    confirmationEmailSent: boolean;
    createdAt: bigint;
    totalCAD: number;
    updatedAt: bigint;
    customerAddress: string;
    items: Array<OrderItem>;
    orderNumber: string;
    customerEmail: string;
    trackingEmailSent: boolean;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface Faq {
    id: FaqId;
    question: string;
    order: bigint;
    createdAt: Timestamp;
    answer: string;
    updatedAt: Timestamp;
}
export interface Collection {
    id: CollectionId;
    name: string;
    createdAt: Timestamp;
    description: string;
    updatedAt: Timestamp;
    image: ExternalBlob;
}
export type ProductId = bigint;
export interface CryptoConfig {
    icp?: string;
    usdc_eth?: string;
    zcash?: string;
    usdt_tron?: string;
    monero?: string;
    bitcoin?: string;
}
export interface Product {
    id: ProductId;
    collectionId?: CollectionId;
    name: string;
    createdAt: Timestamp;
    description: string;
    enabledSizes: Array<string>;
    updatedAt: Timestamp;
    image: ExternalBlob;
    price: number;
    enabledColors: Array<string>;
}
export interface CollectionInput {
    name: string;
    description: string;
    image: ExternalBlob;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCollection(input: CollectionInput): Promise<CollectionId>;
    addFaq(input: FaqInput): Promise<FaqId>;
    addProduct(input: ProductInput): Promise<ProductId>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    claimAdminIfNone(): Promise<boolean>;
    createCheckoutSession(items: Array<{
        name: string;
        description: string;
        productId: bigint;
        quantity: bigint;
        priceCAD: number;
    }>): Promise<string>;
    createOrder(input: CreateOrderInput): Promise<string>;
    deleteCollection(id: CollectionId): Promise<boolean>;
    deleteFaq(id: FaqId): Promise<boolean>;
    deleteProduct(id: ProductId): Promise<boolean>;
    getAllOrders(): Promise<Array<Order>>;
    getCallerUserRole(): Promise<UserRole>;
    getCollection(id: CollectionId): Promise<Collection | null>;
    getCryptoConfiguration(): Promise<CryptoConfig>;
    getOrder(orderId: string): Promise<Order | null>;
    getProduct(id: ProductId): Promise<Product | null>;
    getShipping(): Promise<ShippingContent>;
    getSiteContent(): Promise<SiteContent>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    isCallerAdmin(): Promise<boolean>;
    isCryptoConfigured(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    listCollections(): Promise<Array<Collection>>;
    listFaqs(): Promise<Array<Faq>>;
    listProducts(): Promise<Array<Product>>;
    reorderFaq(id: FaqId, newOrder: bigint): Promise<boolean>;
    sendCryptoOrderReceipt(orderId: string): Promise<boolean>;
    setCryptoConfiguration(config: CryptoConfig): Promise<void>;
    setStripeConfiguration(secretKey: string): Promise<void>;
    setTrackingUrl(orderId: string, url: string): Promise<boolean>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateCollection(id: CollectionId, input: CollectionUpdate): Promise<boolean>;
    updateFaq(id: FaqId, input: FaqInput): Promise<boolean>;
    updateOrderStatus(orderId: string, newStatus: string): Promise<boolean>;
    updateProduct(id: ProductId, input: ProductInput): Promise<boolean>;
    updateShipping(input: UpdateShippingInput): Promise<void>;
    updateSiteContent(input: UpdateSiteContentInput): Promise<void>;
}
