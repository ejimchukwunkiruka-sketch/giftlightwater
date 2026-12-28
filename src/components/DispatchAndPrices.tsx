import { useState } from 'react';
import { Check, MessageCircle, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  PRICE_BOARD_ITEMS,
  RecordedOrder,
  SUPPLY_BUS_ORDERS,
  SupplyBusOrder,
} from '../data/factoryData';
import {
  buildWhatsAppOrderUrl,
  formatNaira,
} from '../utils/download';
import { SafeImage } from './SafeImage';

interface DispatchAndPricesProps {
  onOpenStorePhoto: () => void;
  referralCode: string;
  onRecordOrder: (order: RecordedOrder) => void;
}

type BusStatus = SupplyBusOrder['initialStatus'];

const STATUS_SEQUENCE: BusStatus[] = ['Loading', 'Checked', 'Ready for Gate'];

export function DispatchAndPrices({
  onOpenStorePhoto,
  referralCode,
  onRecordOrder,
}: DispatchAndPricesProps) {
  const [busStatuses, setBusStatuses] = useState<Record<string, BusStatus>>(() =>
    SUPPLY_BUS_ORDERS.reduce(
      (acc, bus) => {
        acc[bus.id] = bus.initialStatus;
        return acc;
      },
      {} as Record<string, BusStatus>
    )
  );

  const [orderQuantities, setOrderQuantities] = useState<Record<string, number>>({
    sachet: 50,
    'bottle-50cl': 20,
    'bottle-75cl': 0,
  });

  const handleCycleStatus = (busId: string) => {
    setBusStatuses((prev) => {
      const current = prev[busId];
      const nextIndex = (STATUS_SEQUENCE.indexOf(current) + 1) % STATUS_SEQUENCE.length;
      return { ...prev, [busId]: STATUS_SEQUENCE[nextIndex] };
    });
  };

  const adjustQuantity = (itemId: string, delta: number) => {
    setOrderQuantities((prev) => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + delta),
    }));
  };

  const applyPreset = (preset: 'bus1' | 'bus2' | 'bus3' | 'clear') => {
    if (preset === 'bus1') {
      setOrderQuantities({ sachet: 0, 'bottle-50cl': 20, 'bottle-75cl': 0 });
    } else if (preset === 'bus2') {
      setOrderQuantities({ sachet: 50, 'bottle-50cl': 0, 'bottle-75cl': 0 });
    } else if (preset === 'bus3') {
      setOrderQuantities({ sachet: 30, 'bottle-50cl': 0, 'bottle-75cl': 0 });
    } else {
      setOrderQuantities({ sachet: 0, 'bottle-50cl': 0, 'bottle-75cl': 0 });
    }
  };

  const totalUnits = Object.values(orderQuantities).reduce((sum, qty) => sum + qty, 0);
  const totalAmountNaira = PRICE_BOARD_ITEMS.reduce(
    (sum, item) => sum + (orderQuantities[item.id] || 0) * item.priceNaira,
    0
  );

  const totalBottledCartons = SUPPLY_BUS_ORDERS.filter(
    (b) => b.productType === 'Bottled Water'
  ).reduce((sum, b) => sum + b.quantity, 0);
  const totalSachetBags = SUPPLY_BUS_ORDERS.filter(
    (b) => b.productType === 'Sachet Water'
  ).reduce((sum, b) => sum + b.quantity, 0);

  return (
    <>
      <section id="dispatch" className="py-16 bg-[#f4f7fb] border-b border-slate-200/90">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm text-[#0f4c81] font-medium mb-2">
              Suppliers &amp; Distribution Yard
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Active Supply Mini-Bus Loads
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Three short delivery buses stationed outside the store bay for marketers and shops
              collecting fresh bottled and sachet water.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col">
              <button
                type="button"
                onClick={onOpenStorePhoto}
                className="relative flex-1 min-h-[260px] cursor-zoom-in block w-full text-left"
                aria-label="Open store and loading bay picture fullscreen"
              >
                <SafeImage
                  src="/src/assets/images/store_loading_buses_1798472989874.jpg"
                  alt="Store warehouse and three supply mini-buses loading water"
                  className="w-full h-full object-cover"
                />
              </button>
              <div className="p-5 border-t border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Compound Loading Total</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    3 mini-buses assigned across bays A–C
                  </p>
                </div>
                <p className="font-mono text-sm font-semibold text-[#0f4c81] tabular-nums whitespace-nowrap">
                  {totalBottledCartons} Ctn · {totalSachetBags} Bags
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-5">Vehicle &amp; Bay</th>
                      <th className="py-3.5 px-4">Product Load</th>
                      <th className="py-3.5 px-4 text-right">Quantity</th>
                      <th className="py-3.5 px-5 text-right">Gate Clearance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 text-sm">
                    {SUPPLY_BUS_ORDERS.map((bus) => {
                      const status = busStatuses[bus.id];
                      const isReady = status === 'Ready for Gate';
                      const isChecked = status === 'Checked';
                      return (
                        <tr key={bus.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-4 px-5">
                            <p className="font-semibold text-slate-950">{bus.busName}</p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {bus.bay} · {bus.destination}
                            </p>
                          </td>
                          <td className="py-4 px-4">
                            <p className="text-slate-900 font-medium">{bus.productType}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{bus.driverNote}</p>
                          </td>
                          <td className="py-4 px-4 text-right whitespace-nowrap">
                            <span className="font-mono text-base font-semibold text-slate-950 tabular-nums">
                              {bus.quantity}
                            </span>{' '}
                            <span className="text-xs text-slate-600">{bus.unit}</span>
                          </td>
                          <td className="py-4 px-5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleCycleStatus(bus.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                                isReady
                                  ? 'bg-[#0f4c81] border-[#0f4c81] text-white'
                                  : isChecked
                                    ? 'bg-[#e8f1fa] border-[#0f4c81]/30 text-[#0f4c81]'
                                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                              }`}
                              title="Click to update dispatch status"
                            >
                              {isReady && <Check className="w-3.5 h-3.5" />}
                              {status}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-200 text-xs text-slate-500">
                Click any gate clearance button to advance a vehicle from Loading to Checked to
                Ready for Gate.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="order" className="py-16 bg-white scroll-mt-16 border-b border-slate-200/90">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm text-[#0f4c81] font-medium mb-2">Front Sales Canopy Board</p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Wholesale Price Board
              </h2>
              <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
                Standard factory gate rates posted at the cashier office and sales desk for
                marketers and walk-in buyers.
              </p>

              <div className="mt-6 rounded-xl bg-[#0f4c81] text-white overflow-hidden">
                <div className="px-6 py-4 border-b border-white/15">
                  <p className="font-display text-lg font-semibold tracking-tight">
                    Gift &amp; Light Water
                  </p>
                  <p className="text-xs text-sky-100 mt-0.5">Official Gate Price List</p>
                </div>

                <ul className="divide-y divide-white/15">
                  {PRICE_BOARD_ITEMS.map((item) => (
                    <li
                      key={item.id}
                      className="px-6 py-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-medium text-white">{item.name}</p>
                        <p className="text-xs text-sky-100/90 mt-0.5">{item.packDetail}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono text-xl font-semibold tabular-nums">
                          {formatNaira(item.priceNaira)}
                        </p>
                        <p className="text-xs text-sky-100/85">per {item.unit}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-950">Quick Order Calculator</h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Estimate cashier receipt totals for walk-in orders or supply buses.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => applyPreset('clear')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear Order
                </button>
              </div>

              <div className="px-6 pt-5 pb-3 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-500 mr-1">Load bus order:</span>
                <button
                  type="button"
                  onClick={() => applyPreset('bus1')}
                  className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-[#f4f7fb] text-[#0f4c81] hover:bg-[#e8f1fa] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Bus 01 (20 Cartons)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('bus2')}
                  className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-[#f4f7fb] text-[#0f4c81] hover:bg-[#e8f1fa] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Bus 02 (50 Bags)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('bus3')}
                  className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-[#f4f7fb] text-[#0f4c81] hover:bg-[#e8f1fa] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Bus 03 (30 Bags)
                </button>
              </div>

              <div className="divide-y divide-slate-100 px-6">
                {PRICE_BOARD_ITEMS.map((item) => {
                  const qty = orderQuantities[item.id] || 0;
                  const lineTotal = qty * item.priceNaira;
                  return (
                    <div
                      key={item.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                        <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                          {formatNaira(item.priceNaira)} / {item.unit}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-5">
                        <div className="inline-flex items-center border border-slate-300 rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() => adjustQuantity(item.id, -5)}
                            className="p-2 text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                            aria-label={`Remove 5 ${item.unit}s of ${item.name}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            min={0}
                            value={qty}
                            onChange={(e) => {
                              const parsed = Math.max(0, parseInt(e.target.value, 10) || 0);
                              setOrderQuantities((prev) => ({ ...prev, [item.id]: parsed }));
                            }}
                            className="w-16 text-center font-mono text-sm font-semibold text-slate-950 py-1.5 border-x border-slate-200 focus:outline-none tabular-nums"
                            aria-label={`${item.name} quantity`}
                          />
                          <button
                            type="button"
                            onClick={() => adjustQuantity(item.id, 5)}
                            className="p-2 text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                            aria-label={`Add 5 ${item.unit}s of ${item.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="font-mono text-sm font-semibold text-slate-950 tabular-nums w-24 text-right">
                          {formatNaira(lineTotal)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-6 bg-[#f4f7fb] border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Estimated Receipt Total</p>
                    <p className="text-xs text-slate-600 mt-0.5 font-mono tabular-nums">
                      {totalUnits} total {totalUnits === 1 ? 'pack' : 'packs'}
                      {referralCode ? ` · Ref: ${referralCode}` : ''}
                    </p>
                  </div>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-[#0f4c81] tabular-nums">
                    {formatNaira(totalAmountNaira)}
                  </p>
                </div>

                <a
                  href={buildWhatsAppOrderUrl({
                    items: PRICE_BOARD_ITEMS.filter(
                      (item) => (orderQuantities[item.id] || 0) > 0
                    ).map((item) => ({
                      name: item.name,
                      quantity: orderQuantities[item.id] || 0,
                      unitPrice: item.priceNaira,
                    })),
                    referralCode,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    const selectedItems = PRICE_BOARD_ITEMS.filter(
                      (item) => (orderQuantities[item.id] || 0) > 0
                    ).map((item) => ({
                      name: item.name,
                      quantity: orderQuantities[item.id] || 0,
                      unitPrice: item.priceNaira,
                    }));
                    if (selectedItems.length === 0) return;
                    onRecordOrder({
                      id: `GLW-${Date.now().toString().slice(-6)}`,
                      createdAt: new Date().toLocaleString('en-NG', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      }),
                      customerName: 'Quick Calculator Order',
                      customerPhone: 'Provided in WhatsApp',
                      deliveryAddress: 'Abakaliki, Ebonyi State',
                      notes: 'Submitted from Quick Order Calculator',
                      referralCode: referralCode.trim().toUpperCase(),
                      items: selectedItems,
                      totalNaira: totalAmountNaira,
                      status: 'Sent to WhatsApp',
                    });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
