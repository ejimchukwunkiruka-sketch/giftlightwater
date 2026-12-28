import { useEffect, useState } from 'react';
import {
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { RecordedOrder } from '../data/factoryData';
import {
  buildReferralLink,
  buildWhatsAppChatUrl,
  DEFAULT_REFERRAL_CODE,
  FACTORY_EMAIL,
  FACTORY_LOCATION,
  formatNaira,
  PHONE_DISPLAY,
  PHONE_TEL_LINK,
  SHORT_LINK_NAME,
} from '../utils/download';
import { PWAInstallButton } from './PWAInstallButton';

interface AccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  orders: RecordedOrder[];
  referralCode: string;
  onShareReferral: () => void;
  onOpenAdmin: () => void;
}

export function AccountDrawer({
  isOpen,
  onClose,
  orders,
  referralCode,
  onShareReferral,
  onOpenAdmin,
}: AccountDrawerProps) {
  const [copied, setCopied] = useState(false);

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

  const activeCode = referralCode || DEFAULT_REFERRAL_CODE;
  const referralUrl = buildReferralLink(activeCode);

  const handleCopyLink = async () => {
    onShareReferral();
    try {
      await navigator.clipboard.writeText(referralUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = referralUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Account and App Settings"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/pwa-192x192.png"
              alt="Gift & Light Water"
              className="w-9 h-9 rounded-lg border border-slate-200 shrink-0"
            />
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-950 truncate">
                Gift &amp; Light Water
              </h2>
              <p className="text-xs text-slate-500 truncate">
                Customer Account &amp; App
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 min-w-[42px] min-h-[42px] rounded-lg text-slate-600 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
            aria-label="Close Account menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          <PWAInstallButton variant="full" />

          <div className="p-4 rounded-xl bg-[#e8f1fa] border border-[#0f4c81]/20 space-y-3">
            <div>
              <p className="text-xs font-semibold text-[#0f4c81]">
                Short Link · <span className="font-mono">{SHORT_LINK_NAME}</span>
              </p>
              <p className="font-mono text-2xl font-bold text-slate-950 tracking-wide mt-0.5">
                {activeCode}
              </p>
              <p className="text-[11px] font-mono text-slate-600 mt-1 break-all">
                /?ref={activeCode}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg bg-[#0f4c81] hover:bg-[#0c3c66] text-white text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
                {copied ? 'Copied' : 'Copy Link'}
              </button>
              <a
                href={buildWhatsAppChatUrl(
                  `Order pure sachet water and bottled water in bulk from Gift & Light Water Abakaliki: ${referralUrl}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onShareReferral}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-medium whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900">
                Recent Orders ({orders.length})
              </h3>
            </div>
            {orders.length === 0 ? (
              <p className="p-4 text-xs text-slate-500">
                No orders saved on this phone yet. Add sachet or bottled water
                from Shop to order via WhatsApp.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {orders.slice(0, 5).map((order) => (
                  <li
                    key={order.id}
                    className="px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-semibold text-slate-900">
                        {order.id}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {order.createdAt} · {order.status}
                      </p>
                    </div>
                    <p className="font-mono text-sm font-semibold text-[#0f4c81] tabular-nums shrink-0">
                      {formatNaira(order.totalNaira)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-700">
              Contact Factory Direct
            </p>
            <a
              href={buildWhatsAppChatUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
            <a
              href={PHONE_TEL_LINK}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold"
            >
              <Phone className="w-4 h-4" />
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${FACTORY_EMAIL}`}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium break-all"
            >
              <Mail className="w-4 h-4 shrink-0" />
              {FACTORY_EMAIL}
            </a>
            <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500 pt-1">
              <MapPin className="w-3.5 h-3.5" />
              {FACTORY_LOCATION}
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 shrink-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAdmin();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#0f4c81]" />
            Open Admin Dashboard ({DEFAULT_REFERRAL_CODE})
          </button>
        </div>
      </div>
    </div>
  );
}
