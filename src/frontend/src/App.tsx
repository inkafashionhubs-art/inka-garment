import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import Layout from "./Layout";
import { CartProvider } from "./context/CartContext";

const HomePage = lazy(() => import("./pages/Home"));
const FaqPage = lazy(() => import("./pages/Faq"));
const AdminPage = lazy(() => import("./pages/Admin"));
const ProductPage = lazy(() => import("./pages/Product"));
const CheckoutPage = lazy(() => import("./pages/Checkout"));
const CollectionsPage = lazy(() => import("./pages/Collections"));
const CollectionDetailPage = lazy(() => import("./pages/CollectionDetail"));
const ShopAllPage = lazy(() => import("./pages/ShopAll"));
const ShippingPage = lazy(() => import("./pages/Shipping"));

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const faqRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faq",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <FaqPage />
    </Suspense>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminPage />
    </Suspense>
  ),
});

const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/product/$id",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProductPage />
    </Suspense>
  ),
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CheckoutPage />
    </Suspense>
  ),
});

const collectionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/collections",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CollectionsPage />
    </Suspense>
  ),
});

const collectionDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/collections/$id",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CollectionDetailPage />
    </Suspense>
  ),
});

const shopAllRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop-all",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ShopAllPage />
    </Suspense>
  ),
});

const shippingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shipping",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ShippingPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  faqRoute,
  adminRoute,
  productRoute,
  checkoutRoute,
  collectionsRoute,
  collectionDetailRoute,
  shopAllRoute,
  shippingRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}
