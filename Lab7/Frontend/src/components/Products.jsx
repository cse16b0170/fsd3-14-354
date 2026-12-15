import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

  const categories = [
    { value: "all", label: "All products" },
    { value: "beauty", label: "Beauty" },
    { value: "fragrances", label: "Fragrances" },
    { value: "furniture", label: "Furniture" },
    { value: "groceries", label: "Groceries" },
    { value: "smartphones", label: "Phones" },
    { value: "laptops", label: "Laptops" },
  ];

  useEffect(() => {
    const controller = new AbortController();
    const url =
      activeCategory === "all"
        ? "https://dummyjson.com/products?limit=30"
        : `https://dummyjson.com/products/category/${activeCategory}?limit=30`;

    fetch(url, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.products?.slice(0, 30) ?? []);
        setStatus("ready");
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setStatus("error");
        }
      });

    return () => controller.abort();
  }, [activeCategory]);

  const visibleProducts = products.filter((product) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;

    return (
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });

  const selectCategory = (category) => {
    setStatus("loading");
    setActiveCategory(category);
  };

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-slate-950">
      <nav className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => selectCategory("all")}
            className="flex items-center gap-2"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600 text-lg text-white shadow-lg shadow-violet-200">
              S
            </span>
            <span className="text-lg font-black tracking-tight">Shoply</span>
          </button>

          <button
            type="button"
            className="relative grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-violet-300 hover:text-violet-600"
            aria-label={`Cart with ${cartCount} items`}
          >
            <span aria-hidden="true" className="text-xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-violet-600 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <header className="relative mb-7 overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-10 shadow-xl shadow-slate-200 sm:px-10 sm:py-12">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl" />
          <div className="absolute bottom-0 right-24 h-32 w-32 rounded-full bg-fuchsia-400/20 blur-2xl" />
          <div className="relative max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-violet-300">
              Fresh finds every day
            </p>
            <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl">
              Discover products you will love.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              Explore top-rated essentials, smart tech, beauty favorites and more.
            </p>
          </div>
        </header>

        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => selectCategory(category.value)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                  activeCategory === category.value
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-200"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <label className="relative block lg:w-72">
            <span className="sr-only">Search products</span>
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products"
              className="h-11 w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
            />
          </label>
        </div>

        {status === "loading" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 30 }, (_, index) => (
              <div
                key={index}
                className="h-[420px] animate-pulse rounded-3xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
            Could not load products. Please check your internet connection and refresh.
          </div>
        )}

        {status === "ready" && (
          <>
            {visibleProducts.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white py-20 text-center">
                <p className="text-4xl">🔎</p>
                <h2 className="mt-3 text-lg font-bold">No products found</h2>
                <p className="mt-1 text-sm text-slate-500">Try a different name or category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-violet-200 hover:shadow-[0_20px_45px_-20px_rgba(76,29,149,0.35)]"
              >
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-50">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-amber-700 shadow-sm">
                    <span aria-hidden="true">★</span> {Number(product.rating).toFixed(1)}
                  </span>
                  {product.discountPercentage > 0 && (
                    <span className="absolute left-3 top-3 rounded-full bg-violet-600 px-2.5 py-1 text-xs font-bold text-white shadow-md">
                      -{Math.round(product.discountPercentage)}%
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-violet-600">
                    {product.brand || product.category}
                  </p>
                  <h2 className="line-clamp-1 text-base font-extrabold text-slate-900">
                    {product.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                    {product.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-5">
                    <div>
                      <p className="text-[11px] font-medium text-slate-400">Price</p>
                      <p className="text-xl font-black text-slate-950">
                        ${Number(product.price).toFixed(2)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCartCount((count) => count + 1)}
                      className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-100 transition hover:bg-violet-700 active:scale-95"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
