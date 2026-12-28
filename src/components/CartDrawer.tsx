import { useEffect, useState } from 'react';
import {
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, RecordedOrder } from '../data/factoryData';
import {
  buildWhatsAppOrderUrl,
  DEFAULT_REFERRAL_CODE,
  formatNaira,
} from '../utils/download';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  referralCode: string;
  onReferralChange: (code: string) => void;
  onRecordOrder: (order: RecordedOrder) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  referralCode,
  onReferralChange,
  onRecordOrder,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [codeDraft, setCodeDraft] = useState(referralCode);
  const [orderRecordedMsg, setOrderRecordedMsg] = useState<string | null>(null);

  useEffect(() => {
    setCodeDraft(referralCode);
  }, [referralCode]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const whatsappUrl = buildWhatsAppOrderUrl({
    items: items.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    })),
    customerName,
    customerPhone,
    deliveryAddress,
    notes,
    referralCode,
  });

  const handleApplyReferral = () => {
    onReferralChange(codeDraft.trim().toUpperCase());
  };

  const handleConfirmAndLog = () => {
    if (items.length === 0) return;
    const newOrder: RecordedOrder = {
      id: `GLW-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customerName: customerName.trim() || 'WhatsApp Customer',
      customerPhone: customerPhone.trim() || 'Provided in WhatsApp',
      deliveryAddress: deliveryAddress.trim() || 'Abakaliki, Ebonyi State',
      notes: notes.trim(),
      referralCode: referralCode.trim().toUpperCase(),
      items: items.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
      })),
      totalNaira: subtotal,
      status: 'Sent to WhatsApp',
    };
    onRecordOrder(newOrder);
    setOrderRecordedMsg(
      `Order ${newOrder.id} saved and opened for WhatsApp confirmation.`
    );
    window.setTimeout(() => setOrderRecordedMsg(null), 5000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="w-5 h-5 text-[#0f4c81]" />
            <h2 className="text-lg font-bold text-slate-950">
              Cart ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {items.length === 0 ? (
            <div className="py-12 text-center">
              <ShoppingCart className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-base font-semibold text-slate-900">Your cart is empty</p>
              <p className="text-sm text-slate-500 mt-1 max-w-xs mx-auto">
                Add sachet water bags or bottled water cartons to send a complete order via
                WhatsApp.
              </p>
              <a
                href="#products"
                onClick={onClose}
                className="inline-flex items-center justify-center mt-5 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#0f4c81] text-white text-sm font-medium hover:bg-[#0c3c66]"
              >
                Browse Products
              </a>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {items.map((item) => (
                  <li key={item.productId} className="p-3.5 bg-white flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      <SafeImage
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-950 truncate">
                          {item.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId)}
                          className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer shrink-0"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 font-mono tabular-nums">
                        {formatNaira(item.unitPrice)} each
                      </p>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-slate-300 rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, -1)}
                            className="p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-sm font-mono font-semibold text-slate-950 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, 1)}
                            className="p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="font-mono text-sm font-semibold text-slate-950 tabular-nums">
                          {formatNaira(item.unitPrice * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-medium text-slate-500 hover:text-rose-600 cursor-pointer"
                >
                  Clear Cart
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#f4f7fb] border border-slate-200 space-y-2.5">
                <label
                  htmlFor="cart-referral"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Referral Code
                </label>
                <div className="flex gap-2">
                  <input
                    id="cart-referral"
                    type="text"
                    value={codeDraft}
                    onChange={(e) => setCodeDraft(e.target.value.toUpperCase())}
                    placeholder={DEFAULT_REFERRAL_CODE}
                    className="flex-1 px-3 py-2 min-h-[42px] rounded-lg border border-slate-300 bg-white text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/30"
                  />
                  <button
                    type="button"
                    onClick={handleApplyReferral}
                    className="px-4 py-2 min-h-[42px] rounded-lg bg-[#0f4c81] text-white text-sm font-medium hover:bg-[#0c3c66] cursor-pointer whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>
                {referralCode && (
                  <p className="text-xs font-medium text-emerald-700 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" />
                    Referral code <span className="font-mono">{referralCode}</span> applied
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-700">
                  Delivery Details (included in WhatsApp message)
                </p>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name / Shop Name"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/30"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Phone Number (e.g. 0803...)"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/30"
                />
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Area / Landmark in Abakaliki"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/30"
                />
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional note (preferred delivery time, 50cl or 75cl)"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/30 resize-none"
                />
              </div>

              {orderRecordedMsg && (
                <p className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2.5">
                  {orderRecordedMsg}
                </p>
              )}
            </>
          )}
        </div>

        <div className="p-5 border-t border-slate-200 bg-white space-y-3 shrink-0">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Total Amount</span>
            <span className="font-mono text-2xl font-bold text-[#0f4c81] tabular-nums">
              {formatNaira(subtotal)}
            </span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleConfirmAndLog}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            {items.length > 0 ? 'Send Order on WhatsApp' : 'Chat on WhatsApp'}
          </a>
        </div>
      </div>
    </div>
  );
}
