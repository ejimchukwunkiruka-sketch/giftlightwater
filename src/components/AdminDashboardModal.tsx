import { useEffect, useState } from 'react';
import { Check, Copy, Download, ShieldCheck, X } from 'lucide-react';
import { RecordedOrder } from '../data/factoryData';
import {
  buildReferralLink,
  DEFAULT_REFERRAL_CODE,
  FACTORY_EMAIL,
  FACTORY_LOCATION,
  formatNaira,
} from '../utils/download';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: RecordedOrder[];
  onUpdateOrderStatus: (orderId: string, status: RecordedOrder['status']) => void;
  referralVisits: number;
  referralShares: number;
  onShareClick: () => void;
}

const ORDER_STATUSES: RecordedOrder['status'][] = [
  'Sent to WhatsApp',
  'Confirmed',
  'Loaded',
  'Delivered',
];

export function AdminDashboardModal({
  isOpen,
  onClose,
  orders,
  onUpdateOrderStatus,
  referralVisits,
  referralShares,
  onShareClick,
}: AdminDashboardModalProps) {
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

  const referralOrders = orders.filter(
    (o) => o.referralCode.trim().toUpperCase() === DEFAULT_REFERRAL_CODE
  );
  const referralRevenue = referralOrders.reduce((sum, o) => sum + o.totalNaira, 0);
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalNaira, 0);
  const referralUrl = buildReferralLink(DEFAULT_REFERRAL_CODE);

  const handleCopy = async () => {
    onShareClick();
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

  const handleExportCsv = () => {
    const header = 'Order ID,Date,Customer,Phone,Location,Referral Code,Items,Total NGN,Status';
    const rows = orders.map((o) => {
      const itemText = o.items
        .map((i) => `${i.name} x${i.quantity}`)
        .join('; ')
        .replace(/,/g, ' ');
      return [
        o.id,
        `"${o.createdAt}"`,
        `"${o.customerName}"`,
        `"${o.customerPhone}"`,
        `"${o.deliveryAddress}"`,
        o.referralCode || 'NONE',
        `"${itemText}"`,
        o.totalNaira,
        o.status,
      ].join(',');
    });
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'gift-and-light-orders.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Admin Dashboard"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-5xl max-h-[90vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck className="w-5 h-5 text-[#0f4c81] shrink-0" />
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-slate-950 truncate">
                Admin Dashboard — Gift &amp; Light Water Factory
              </h2>
              <p className="text-xs text-slate-500 truncate">
                {FACTORY_LOCATION} · {FACTORY_EMAIL}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 min-w-[40px] min-h-[40px] rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer flex items-center justify-center"
            aria-label="Close Admin Dashboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="p-5 rounded-xl bg-[#e8f1fa] border border-[#0f4c81]/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0f4c81]">Active Referral Code</p>
              <p className="font-mono text-2xl font-bold text-slate-950 mt-0.5 tracking-wide">
                {DEFAULT_REFERRAL_CODE}
              </p>
              <p className="text-xs text-slate-600 mt-1 break-all font-mono">{referralUrl}</p>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#0f4c81] hover:bg-[#0c3c66] text-white text-sm font-medium cursor-pointer shrink-0 whitespace-nowrap"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Link Copied' : 'Copy Referral Link'}
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-white">
              <p className="text-xs text-slate-500">Referral Visits</p>
              <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums mt-1">
                {referralVisits}
              </p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 bg-white">
              <p className="text-xs text-slate-500">Link Shares</p>
              <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums mt-1">
                {referralShares}
              </p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 bg-white">
              <p className="text-xs text-slate-500">{DEFAULT_REFERRAL_CODE} Orders</p>
              <p className="font-mono text-2xl font-bold text-[#0f4c81] tabular-nums mt-1">
                {referralOrders.length}
              </p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 bg-white">
              <p className="text-xs text-slate-500">Referral Order Value</p>
              <p className="font-mono text-xl font-bold text-[#0f4c81] tabular-nums mt-1">
                {formatNaira(referralRevenue)}
              </p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-950">
                  Recorded Orders ({orders.length})
                </h3>
                <p className="text-xs text-slate-500 font-mono tabular-nums">
                  Total recorded value: {formatNaira(totalRevenue)}
                </p>
              </div>

              <button
                type="button"
                disabled={orders.length === 0}
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-medium text-slate-800 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No customer orders placed from this browser yet. Orders submitted through the Cart
                or Order Calculator with referral code{' '}
                <span className="font-mono font-semibold text-slate-800">
                  {DEFAULT_REFERRAL_CODE}
                </span>{' '}
                will appear here immediately.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-600 bg-white">
                      <th className="py-3 px-4">Order</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Items</th>
                      <th className="py-3 px-4">Referral</th>
                      <th className="py-3 px-4 text-right">Total</th>
                      <th className="py-3 px-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50/60">
                        <td className="py-3 px-4 whitespace-nowrap">
                          <p className="font-mono text-xs font-semibold text-slate-900">
                            {order.id}
                          </p>
                          <p className="text-[11px] text-slate-500">{order.createdAt}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-medium text-slate-900">{order.customerName}</p>
                          <p className="text-xs text-slate-500">
                            {order.customerPhone} · {order.deliveryAddress}
                          </p>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-700">
                          {order.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-[#0f4c81]">
                          {order.referralCode || '—'}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-semibold text-slate-950 tabular-nums whitespace-nowrap">
                          {formatNaira(order.totalNaira)}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              onUpdateOrderStatus(
                                order.id,
                                e.target.value as RecordedOrder['status']
                              )
                            }
                            className="text-xs border border-slate-300 rounded-md px-2 py-1.5 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/30"
                            aria-label={`Status for order ${order.id}`}
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
