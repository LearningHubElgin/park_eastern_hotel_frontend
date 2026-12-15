import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  ShieldCheck,
  Phone,
  Mail,
  MessageSquare,
  CalendarClock,
  FileText,
} from 'lucide-react';
import { hotelInfo } from '../data/hotelData';
import RevealOnScroll from './RevealOnScroll';

export default function CancellationPolicyPage({
  onBackHome,
  onOpenBooking,
  onOpenPrivacyPolicy,
  onOpenTermsConditions,
}) {
  const policyTiers = [
    {
      window: 'Before 48 Hours',
      subtitle: 'Cancelled more than 48 hours prior to check-in',
      refundLabel: '100% Full Refund',
      badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      accentClass: 'border-t-emerald-700',
      icon: CheckCircle2,
      iconClass: 'text-emerald-700',
      details:
        'Guests cancelling a confirmed reservation more than 48 hours before the scheduled check-in time receive a 100% full refund of the booking payment.',
    },
    {
      window: '48 Hours to 24 Hours',
      subtitle: 'Cancelled between 48 hours and 24 hours prior to check-in',
      refundLabel: '50% Half Payment Refund',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      accentClass: 'border-t-[#B38E5D]',
      icon: AlertTriangle,
      iconClass: 'text-[#B38E5D]',
      details:
        'Cancellations requested between 48 hours and 24 hours prior to the scheduled check-in time are eligible for a 50% (half) refund of the total booking payment. The remaining 50% is retained as a late-cancellation charge.',
    },
    {
      window: '24 Hours to 0 Hours',
      subtitle: 'Cancelled within 24 hours of check-in or No-Show',
      refundLabel: 'No Refund (0%)',
      badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
      accentClass: 'border-t-rose-700',
      icon: XCircle,
      iconClass: 'text-rose-700',
      details:
        'No payment refund is applicable for cancellations made between 24 hours and 0 hours prior to check-in, or if the guest does not arrive (no-show).',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#191C21] animate-fade-in">
      {/* Top Dark Emerald Header Banner */}
      <section className="bg-[#123326] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#DFB77C] hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Park Eastern Hotel, Kolkata</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#DFB77C] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/15">
            <FileText className="w-3.5 h-3.5" />
            <span>Official Booking &amp; Refund Guidelines</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-tight text-white mb-4">
            Cancellation &amp; Refund Policy
          </h1>
          <p className="text-sm sm:text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            Clear, transparent terms for room reservations at Park Eastern Hotel, Kolkata. All cancellation windows are calculated relative to our standard check-in time ({hotelInfo.checkIn}).
          </p>

          {/* Policy Switcher Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mt-8">
            <span className="px-4 py-2 rounded-full text-xs font-medium bg-[#B38E5D] text-white border border-[#B38E5D] shadow-sm">
              Cancellation &amp; Refund Policy
            </span>
            {onOpenPrivacyPolicy && (
              <button
                type="button"
                onClick={onOpenPrivacyPolicy}
                className="px-4 py-2 rounded-full text-xs font-medium bg-white/10 text-stone-200 hover:bg-white/20 border border-white/15 transition-colors"
              >
                Privacy Policy
              </button>
            )}
            {onOpenTermsConditions && (
              <button
                type="button"
                onClick={onOpenTermsConditions}
                className="px-4 py-2 rounded-full text-xs font-medium bg-white/10 text-stone-200 hover:bg-white/20 border border-white/15 transition-colors"
              >
                Terms &amp; Conditions
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Policy Details */}
      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 3-Tier Policy Cards */}
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#191C21] mb-2">
              Cancellation Schedule
            </h2>
            <p className="text-xs sm:text-sm text-[#555C68] font-light mb-8">
              Refund eligibility depends on how far in advance of your check-in date and time the cancellation request is received.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {policyTiers.map((tier, idx) => {
                const Icon = tier.icon;
                return (
                  <RevealOnScroll key={tier.window} delay={idx * 90} className="h-full">
                    <div
                      className={`h-full bg-white rounded-2xl p-6 border border-stone-200 border-t-4 ${tier.accentClass} shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <Icon className={`w-6 h-6 ${tier.iconClass}`} />
                          <span
                            className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${tier.badgeClass}`}
                          >
                            {tier.refundLabel}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl text-[#191C21] mb-1">
                          {tier.window}
                        </h3>
                        <p className="text-xs font-medium text-[#B38E5D] mb-3">
                          {tier.subtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed">
                          {tier.details}
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>

          {/* Summary Table */}
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
            <div className="px-6 py-4 bg-[#123326]/5 border-b border-stone-200 flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-[#123326]" />
              <h3 className="font-serif text-lg text-[#191C21]">
                Quick Refund Reference Table
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 bg-stone-50">
                    <th className="py-3.5 px-6 font-semibold">Cancellation Window</th>
                    <th className="py-3.5 px-6 font-semibold">Refund Amount</th>
                    <th className="py-3.5 px-6 font-semibold">Deduction</th>
                    <th className="py-3.5 px-6 font-semibold">Settlement Timeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-[#191C21]">
                  <tr>
                    <td className="py-4 px-6 font-medium">More than 48 hours before check-in</td>
                    <td className="py-4 px-6 text-emerald-700 font-semibold">100% Full Payment Refund</td>
                    <td className="py-4 px-6 text-stone-500">None (0%)</td>
                    <td className="py-4 px-6 text-stone-600">After 7 days of cancellation</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium">Between 48 hours &amp; 24 hours before check-in</td>
                    <td className="py-4 px-6 text-[#9E7B4D] font-semibold">50% (Half) Payment Refund</td>
                    <td className="py-4 px-6 text-stone-500">50% cancellation charge</td>
                    <td className="py-4 px-6 text-stone-600">After 7 days of cancellation</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium">Between 24 hours &amp; 0 hours before check-in / No-Show</td>
                    <td className="py-4 px-6 text-rose-700 font-semibold">No Payment Refund (0%)</td>
                    <td className="py-4 px-6 text-stone-500">100% booking amount</td>
                    <td className="py-4 px-6 text-stone-500">Not applicable</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 7-Day Refund Processing Highlight */}
          <div className="bg-[#123326] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 text-[#DFB77C]" />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#DFB77C] font-semibold block">
                Refund Disbursement Timeline
              </span>
              <h3 className="font-serif text-2xl font-normal">
                Refund Payment Issued After 7 Days
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                Once your booking cancellation is confirmed, the eligible refund amount (100% full refund before 48 hours, or 50% half refund between 48 and 24 hours) is processed and credited back to your original payment method after 7 days. You will receive a cancellation confirmation message with your reference number.
              </p>
            </div>
          </div>

          {/* Additional Terms & How to Cancel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-stone-200 space-y-3">
              <div className="flex items-center gap-2 text-[#123326]">
                <ShieldCheck className="w-5 h-5 text-[#B38E5D]" />
                <h3 className="font-serif text-xl text-[#191C21]">Important Terms &amp; Notes</h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#555C68] font-light list-disc pl-5 leading-relaxed">
                <li>
                  Standard check-in time is <strong className="font-medium text-[#191C21]">{hotelInfo.checkIn}</strong> and check-out time is <strong className="font-medium text-[#191C21]">{hotelInfo.checkOut}</strong>. Cancellation hours are measured prior to {hotelInfo.checkIn} on your arrival date.
                </li>
                <li>
                  Early check-out after arrival is treated as a same-day cancellation for unused nights within the 24-hour window.
                </li>
                <li>
                  Date modifications are subject to room availability; if a modified booking is later cancelled, the original check-in timeline applies.
                </li>
                <li>
                  Refunds are always returned to the original payment source used during reservation.
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-stone-200 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <h3 className="font-serif text-xl text-[#191C21]">
                  How to Cancel Your Booking
                </h3>
                <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed">
                  To cancel or modify an existing reservation, please contact our Reservations Desk with your booking reference number and guest name:
                </p>
                <div className="space-y-2.5 pt-2 text-xs sm:text-sm">
                  <a
                    href={`tel:${hotelInfo.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2.5 text-[#191C21] hover:text-[#B38E5D] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#B38E5D]" />
                    <span>{hotelInfo.phone}</span>
                  </a>
                  <a
                    href={`mailto:${hotelInfo.email}?subject=Booking%20Cancellation%20Request`}
                    className="flex items-center gap-2.5 text-[#191C21] hover:text-[#B38E5D] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#B38E5D]" />
                    <span>{hotelInfo.email}</span>
                  </a>
                  <a
                    href={`https://wa.me/${hotelInfo.whatsapp.replace('+', '')}?text=Hello%20Park%20Eastern%20Hotel,%20I%20would%20like%20to%20request%20a%20booking%20cancellation.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-[#191C21] hover:text-[#B38E5D] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#B38E5D]" />
                    <span>WhatsApp Reservations Desk</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="px-5 py-3 border border-stone-300 hover:border-[#123326] text-xs font-semibold uppercase tracking-[0.18em] text-[#191C21] transition-colors"
                >
                  Back to Home
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="px-6 py-3 bg-[#B38E5D] hover:bg-[#9E7B4D] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors shadow-md"
                >
                  Book a Stay
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
