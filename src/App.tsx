import { SearchX } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BioHero } from "./components/BioHero";
import { CartDrawer } from "./components/CartDrawer";
import { CatalogControls, type SortOption } from "./components/CatalogControls";
import { FloatingCartBar } from "./components/FloatingCartBar";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { ProductCard } from "./components/ProductCard";
import { ProductModal } from "./components/ProductModal";
import { StoreInfoModal, type InfoTab } from "./components/StoreInfoModal";
import { Toast } from "./components/Toast";
import { STORE_CONFIG } from "./config/store";
import {
  CATEGORIES,
  getCategoryLabel,
  getProductById,
  PRODUCTS,
} from "./data/products";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type {
  CartItem,
  CategoryId,
  CheckoutForm,
  OrderRecord,
  Product,
} from "./types/store";
import {
  buildCartKey,
  calculateUnitPrice,
  getDefaultOptions,
} from "./utils/format";

const DEFAULT_CUSTOMER: CheckoutForm = {
  customerName: "",
  notes: "",
};

const EMPTY_CART: CartItem[] = [];
const EMPTY_FAVORITES: string[] = [];
const EMPTY_ORDERS: OrderRecord[] = [];

export function App() {
  const [cart, setCart] = useLocalStorage<CartItem[]>("th_cart", EMPTY_CART);
  const [favorites, setFavorites] = useLocalStorage<string[]>(
    "th_favorites",
    EMPTY_FAVORITES,
  );
  const [orders, setOrders] = useLocalStorage<OrderRecord[]>(
    "th_orders",
    EMPTY_ORDERS,
  );
  const [savedCustomer, setSavedCustomer] = useLocalStorage<CheckoutForm>(
    "th_customer",
    DEFAULT_CUSTOMER,
  );

  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("todos");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [infoTab, setInfoTab] = useState<InfoTab>("grip");

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Deep-link support: open ?producto=<slug> on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("producto");
    if (slug) {
      const match = PRODUCTS.find((p) => p.slug === slug);
      if (match) {
        setActiveProduct(match);
      }
    }
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { todos: PRODUCTS.length } as Record<CategoryId, number>;
    for (const cat of CATEGORIES) {
      if (cat.id !== "todos") {
        counts[cat.id] = PRODUCTS.filter((p) => p.category === cat.id).length;
      }
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (showFavoritesOnly && !favorites.includes(product.id)) {
        return false;
      }
      if (!showFavoritesOnly && selectedCategory !== "todos") {
        if (product.category !== selectedCategory) return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.shortDesc,
          product.description,
          getCategoryLabel(product.category),
          ...product.tags,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "es"));
        break;
      case "featured":
      default:
        sorted.sort(
          (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
        );
        break;
    }

    return sorted;
  }, [selectedCategory, showFavoritesOnly, favorites, searchQuery, sortBy]);

  const cartSummary = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    const byProduct: Record<string, number> = {};
    const byKey: Record<string, number> = {};

    for (const item of cart) {
      const product = getProductById(item.productId);
      if (!product) continue;
      count += item.quantity;
      subtotal +=
        calculateUnitPrice(product, item.selectedOptions) * item.quantity;
      byProduct[item.productId] =
        (byProduct[item.productId] ?? 0) + item.quantity;
      byKey[item.key] = (byKey[item.key] ?? 0) + item.quantity;
    }

    return {
      count,
      subtotal: Math.round(subtotal * 100) / 100,
      byProduct,
      byKey,
    };
  }, [cart]);

  const handleAddToCart = useCallback(
    (
      product: Product,
      selectedOptions: Record<string, string>,
      quantity = 1,
    ) => {
      const key = buildCartKey(product.id, selectedOptions);
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }
        return [
          ...prev,
          { key, productId: product.id, quantity, selectedOptions },
        ];
      });
      showToast(`${product.name} sumado al bolso`);
    },
    [setCart, showToast],
  );

  const handleQuickAdd = useCallback(
    (product: Product) => {
      handleAddToCart(product, getDefaultOptions(product), 1);
    },
    [handleAddToCart],
  );

  const handleUpdateQty = useCallback(
    (key: string, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + delta }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    },
    [setCart],
  );

  const handleDecrementDefault = useCallback(
    (product: Product) => {
      const key = buildCartKey(product.id, getDefaultOptions(product));
      handleUpdateQty(key, -1);
    },
    [handleUpdateQty],
  );

  const handleRemoveItem = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
    },
    [setCart],
  );

  const handleToggleFavorite = useCallback(
    (productId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast("Quitado de guardados");
          return prev.filter((id) => id !== productId);
        }
        showToast("Guardado en tu lista");
        return [...prev, productId];
      });
    },
    [setFavorites, showToast],
  );

  const handleOrderConfirmed = useCallback(
    (order: OrderRecord) => {
      setOrders((prev) => [order, ...prev].slice(0, 15));
      setCart([]);
      showToast("Pedido abierto en WhatsApp");
    },
    [setOrders, setCart, showToast],
  );

  const handleOpenInfo = useCallback((tab: InfoTab) => {
    setInfoTab(tab);
    setIsInfoOpen(true);
  }, []);

  const handleSelectCategory = useCallback((category: CategoryId) => {
    setShowFavoritesOnly(false);
    setSelectedCategory(category);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSelectedCategory("todos");
    setShowFavoritesOnly(false);
    setSearchQuery("");
    setSortBy("featured");
  }, []);

  const handleLogoClick = useCallback(() => {
    handleResetFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [handleResetFilters]);

  const handleShareStore = useCallback(async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: STORE_CONFIG.name,
          text: `${STORE_CONFIG.name} — ${STORE_CONFIG.tagline}`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall back to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Enlace copiado");
    } catch {
      showToast("No se pudo copiar el enlace");
    }
  }, [showToast]);

  const handleShareProduct = useCallback(
    async (product: Product) => {
      const shareUrl = `${window.location.origin}${window.location.pathname}?producto=${product.slug}`;
      if (navigator.share) {
        try {
          await navigator.share({
            title: `${product.name} — ${STORE_CONFIG.name}`,
            text: product.shortDesc,
            url: shareUrl,
          });
          return;
        } catch {
          // Fall back to clipboard
        }
      }
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Enlace del artículo copiado");
      } catch {
        showToast("No se pudo copiar el enlace");
      }
    },
    [showToast],
  );

  const handleExploreCatalog = useCallback(() => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div
      className={`concrete-court-bg min-h-screen text-ink ${
        cartSummary.count > 0 ? "pb-24" : ""
      }`}
    >
      <Navbar
        cartCount={cartSummary.count}
        favoritesCount={favorites.length}
        ordersCount={orders.length}
        showFavoritesOnly={showFavoritesOnly}
        onLogoClick={handleLogoClick}
        onToggleFavorites={() => {
          setShowFavoritesOnly((prev) => !prev);
          handleExploreCatalog();
        }}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenInfo={handleOpenInfo}
      />

      <main>
        <BioHero
          cartCount={cartSummary.count}
          cartSubtotal={cartSummary.subtotal}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenProduct={setActiveProduct}
          onOpenInfo={handleOpenInfo}
          onShareStore={handleShareStore}
          onExploreCatalog={handleExploreCatalog}
        />

        <section
          id="catalogo"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-9 sm:px-6 sm:pt-12 lg:px-8"
        >
          <div className="mb-6 flex flex-col justify-between gap-2 border-b-2 border-ink/15 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-court">
                // ZONA DE EQUIPAMIENTO
              </p>
              <h2 className="mt-1 font-display text-4xl font-black uppercase italic leading-none tracking-wide text-ink sm:text-5xl">
                {showFavoritesOnly
                  ? "Tus Artículos Guardados"
                  : selectedCategory === "todos"
                    ? "Catálogo Oficial de Cancha"
                    : getCategoryLabel(selectedCategory)}
              </h2>
            </div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-muted">
              Selecciona tus artículos y pide en 1 clic por WhatsApp
            </p>
          </div>

          <CatalogControls
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            categoryCounts={categoryCounts}
            favoritesCount={favorites.length}
            showFavoritesOnly={showFavoritesOnly}
            onToggleFavorites={() => setShowFavoritesOnly((prev) => !prev)}
            resultsCount={filteredProducts.length}
          />

          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-2xl border-2 border-ink/15 bg-surface px-6 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-concrete text-court">
                <SearchX className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-3xl font-black uppercase italic text-ink">
                Sin resultados en cancha
              </h3>
              <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-muted">
                Prueba otra palabra o restablece los filtros para ver todos los
                artículos disponibles de Tennis House.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 cursor-pointer rounded-lg border-2 border-arena bg-volt px-5 py-2.5 font-display text-base font-black uppercase tracking-wider text-arena shadow-[3px_3px_0px_#07140E] transition-colors hover:bg-volt-hover"
              >
                Ver todo el catálogo
              </button>
            </div>
          ) : (
            <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => {
                const defaultKey = buildCartKey(
                  product.id,
                  getDefaultOptions(product),
                );
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={favorites.includes(product.id)}
                    totalInCart={cartSummary.byProduct[product.id] ?? 0}
                    defaultVariantQty={cartSummary.byKey[defaultKey] ?? 0}
                    onOpenDetail={setActiveProduct}
                    onToggleFavorite={handleToggleFavorite}
                    onQuickAdd={handleQuickAdd}
                    onDecrementDefault={handleDecrementDefault}
                  />
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenInfo={handleOpenInfo}
      />

      <FloatingCartBar
        itemCount={cartSummary.count}
        subtotal={cartSummary.subtotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <ProductModal
        product={activeProduct}
        isFavorite={
          activeProduct ? favorites.includes(activeProduct.id) : false
        }
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
        onShareProduct={handleShareProduct}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        savedCustomer={{
          customerName: savedCustomer?.customerName ?? "",
          notes: savedCustomer?.notes ?? "",
        }}
        onSaveCustomer={setSavedCustomer}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onQuickAddProduct={handleQuickAdd}
        onOrderConfirmed={handleOrderConfirmed}
        onNotify={showToast}
      />

      <StoreInfoModal
        isOpen={isInfoOpen}
        activeTab={infoTab}
        orders={orders}
        onTabChange={setInfoTab}
        onClose={() => setIsInfoOpen(false)}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
