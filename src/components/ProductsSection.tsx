import { useState } from 'react';
import { Check, ShoppingBag, ShoppingCart } from 'lucide-react';
import { PRODUCT_CATALOG, ProductCatalogItem } from '../data/factoryData';
import { formatNaira } from '../utils/download';
import { SafeImage } from './SafeImage';

interface ProductsSectionProps {
  onAddToCart: (product: ProductCatalogItem) => void;
  onOrderNow: (product: ProductCatalogItem) => void;
  onOpenPhoto: (photoId: string) => void;
}

type ProductFilter = 'all' | 'sachet' | 'bottled';

const FILTERS: { id: ProductFilter; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'sachet', label: 'Sachet Water' },
  { id: 'bottled', label: 'Bottled Water' },
];

export function ProductsSection({
  onAddToCart,
  onOrderNow,
  onOpenPhoto,
}: ProductsSectionProps) {
  const [filter, setFilter] = useState<ProductFilter>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleProducts =
    filter === 'all'
      ? PRODUCT_CATALOG
      : PRODUCT_CATALOG.filter((item) => item.category === filter);

  const handleAdd = (product: ProductCatalogItem) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section id="products" className="py-16 bg-[#f4f7fb] border-b border-slate-200/90 scroll-mt-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm text-[#0f4c81] font-medium mb-2">
              Factory Gate &amp; Bulk Supply Packs
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Products &amp; Wholesale Bundles
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Fresh pure sachet water and bottled water available in single packs or ready mini-bus
              bulk quantities for marketers and shops in Abakaliki.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filter products"
          >
            {FILTERS.map((opt) => {
              const isActive = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(opt.id)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0f4c81] text-white'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((product) => {
            const added = justAddedId === product.id;
            return (
              <article
                key={product.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onOpenPhoto(product.photoId)}
                  className="aspect-[16/10] w-full bg-slate-100 overflow-hidden block cursor-zoom-in text-left"
                  aria-label={`View photo for ${product.name}`}
                >
                  <SafeImage
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                  />
                </button>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <span>{product.category === 'sachet' ? 'Sachet Water' : 'Bottled Water'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.packSizeLabel}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-950">{product.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1.5 flex-1">
                    {product.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-baseline justify-between gap-3">
                    <p className="font-mono text-2xl font-bold text-[#0f4c81] tabular-nums">
                      {formatNaira(product.priceNaira)}
                    </p>
                    <p className="text-xs text-slate-500">{product.unitDetail}</p>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        added
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                          : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="w-4 h-4" />
                          Added
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          Add to Cart
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onOrderNow(product)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg bg-[#0f4c81] hover:bg-[#0c3c66] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Order Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
