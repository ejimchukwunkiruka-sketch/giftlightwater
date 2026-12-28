import { useState } from 'react';
import {
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  Star,
} from 'lucide-react';
import { CustomerReview } from '../data/factoryData';
import {
  buildReferralLink,
  buildWhatsAppChatUrl,
  DEFAULT_REFERRAL_CODE,
  FACTORY_EMAIL,
  FACTORY_LOCATION,
  PHONE_DISPLAY,
  PHONE_TEL_LINK,
  SHORT_LINK_NAME,
} from '../utils/download';

interface ReviewsContactSectionProps {
  reviews: CustomerReview[];
  onAddReview: (review: CustomerReview) => void;
  activeReferralCode: string;
  onShareReferral: () => void;
}

export function ReviewsContactSection({
  reviews,
  onAddReview,
  activeReferralCode,
  onShareReferral,
}: ReviewsContactSectionProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewNotice, setReviewNotice] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const referralCodeToShare = activeReferralCode || DEFAULT_REFERRAL_CODE;
  const referralUrl = buildReferralLink(referralCodeToShare);
  const shareWhatsAppUrl = buildWhatsAppChatUrl(
    `Order pure sachet water and bottled water in bulk from Gift & Light Water Factory Abakaliki. Use my referral link: ${referralUrl}`
  );

  const handleCopyShareLink = async () => {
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
    setCopiedNotice(true);
    window.setTimeout(() => setCopiedNotice(false), 3000);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    onAddReview({
      id: `rev-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'Customer · Abakaliki',
      rating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString('en-NG', { dateStyle: 'medium' }),
    });
    setName('');
    setRole('');
    setRating(5);
    setComment('');
    setReviewNotice(true);
    window.setTimeout(() => setReviewNotice(false), 4000);
  };

  return (
    <>
      <section className="py-14 bg-[#0f4c81] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm text-sky-100 font-medium mb-1.5">
              Share App · Short Link{' '}
              <span className="font-mono font-semibold text-white">{SHORT_LINK_NAME}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Share Gift &amp; Light Water With Shops &amp; Marketers
            </h2>
            <p className="text-sm sm:text-base text-sky-100 mt-2">
              Referral link format:{' '}
              <span className="font-mono font-semibold text-white">
                {SHORT_LINK_NAME}/?ref={referralCodeToShare}
              </span>{' '}
              (actual link uses <span className="font-mono text-white">/?ref={referralCodeToShare}</span>)
            </p>
            <p className="mt-3 px-3.5 py-2.5 rounded-lg bg-white/10 border border-white/20 font-mono text-xs sm:text-sm text-white break-all">
              {referralUrl}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-white text-[#0f4c81] hover:bg-sky-50 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedNotice ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
              {copiedNotice ? 'Link Copied' : 'Copy Link'}
            </button>

            <a
              href={shareWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onShareReferral}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              Share to WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="reviews" className="py-16 bg-[#f4f7fb] border-b border-slate-200/90 scroll-mt-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm text-[#0f4c81] font-medium mb-2">Customer Feedback</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Reviews from Abakaliki Buyers
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Trusted by shop owners, wholesale marketers, and event planners across Ebonyi State.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="p-5 rounded-xl bg-white border border-slate-200 flex flex-col"
                >
                  <div className="flex items-center gap-1 text-amber-500 mb-3" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed flex-1">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <p className="text-sm font-semibold text-slate-950">{review.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {review.role} · {review.date}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <form
              onSubmit={handleSubmitReview}
              className="lg:col-span-5 p-6 rounded-xl bg-white border border-slate-200 space-y-4"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-950">Write a Review</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Share your experience buying from Gift &amp; Light Water Factory.
                </p>
              </div>

              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/30"
              />

              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Shop / Business / Area (optional)"
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/30"
              />

              <div>
                <span className="block text-xs font-medium text-slate-700 mb-1.5">Rating</span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      className={`p-2 rounded-lg border cursor-pointer transition-colors ${
                        num <= rating
                          ? 'border-amber-300 bg-amber-50 text-amber-500'
                          : 'border-slate-200 bg-white text-slate-300'
                      }`}
                      aria-label={`Rate ${num} star${num > 1 ? 's' : ''}`}
                    >
                      <Star className={`w-4 h-4 ${num <= rating ? 'fill-amber-400' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell others about the water quality, delivery speed, or staff service..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/30 resize-none"
              />

              <button
                type="submit"
                className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-[#0f4c81] hover:bg-[#0c3c66] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Post Review
              </button>

              {reviewNotice && (
                <p className="text-xs font-medium text-emerald-700">
                  Thank you! Your review has been added.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 bg-white scroll-mt-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm text-[#0f4c81] font-medium mb-2">Get In Touch</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Contact Gift &amp; Light Water Factory
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Reach our sales desk, cashier office, or bulk supply dispatch directly in Abakaliki.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col">
              <MapPin className="w-5 h-5 text-[#0f4c81] mb-3" />
              <h3 className="text-base font-semibold text-slate-950">Factory Location</h3>
              <p className="text-sm text-slate-600 mt-1.5 flex-1">{FACTORY_LOCATION}</p>
              <p className="text-xs text-slate-500 mt-3">
                Walk-in orders and supply mini-bus loading open daily.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col">
              <Phone className="w-5 h-5 text-[#0f4c81] mb-3" />
              <h3 className="text-base font-semibold text-slate-950">Phone &amp; WhatsApp</h3>
              <p className="font-mono text-base font-semibold text-slate-900 mt-1.5">
                {PHONE_DISPLAY}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={PHONE_TEL_LINK}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[42px] rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-800 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  Call Us
                </a>
                <a
                  href={buildWhatsAppChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[42px] rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col">
              <Mail className="w-5 h-5 text-[#0f4c81] mb-3" />
              <h3 className="text-base font-semibold text-slate-950">Official Email</h3>
              <a
                href={`mailto:${FACTORY_EMAIL}`}
                className="text-sm font-medium text-[#0f4c81] hover:underline mt-1.5 break-all"
              >
                {FACTORY_EMAIL}
              </a>
              <p className="text-xs text-slate-500 mt-3">
                For wholesale supply agreements, school/event orders, and distributor inquiries.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
