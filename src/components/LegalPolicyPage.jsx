import React from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  FileText,
  Phone,
  Mail,
  MessageSquare,
  Scale,
  Lock,
} from 'lucide-react';
import { hotelInfo } from '../data/hotelData';
import RevealOnScroll from './RevealOnScroll';

const HOTEL_NAME = 'Park Eastern Hotel, Kolkata';

const PRIVACY_SECTIONS = [
  {
    number: '1',
    title: 'Introduction',
    body: `Welcome to ${HOTEL_NAME}. We respect your privacy and are committed to protecting your personal information when you visit our website or use our hotel services.`,
  },
  {
    number: '2',
    title: 'Information We Collect',
    body: 'We may collect personal information such as your full name, mobile number, email address, residential address, identification details, booking information, check-in and check-out dates, and payment-related information when you make a reservation or contact us.',
  },
  {
    number: '3',
    title: 'Use of Personal Information',
    body: 'The information collected is used to process room reservations, confirm bookings, provide hotel services, communicate booking updates, respond to customer enquiries, and improve our services.',
  },
  {
    number: '4',
    title: 'Payment Security',
    body: 'We take appropriate measures to protect payment-related information. Online payments, where available, are processed through authorized payment service providers. We do not intentionally store complete card details on our servers.',
  },
  {
    number: '5',
    title: 'Information Sharing',
    body: 'We do not sell or rent your personal information to third parties. Information may be shared with authorized service providers or government authorities when necessary to provide our services or comply with applicable laws.',
  },
  {
    number: '6',
    title: 'Cookies',
    body: 'Our website may use cookies and similar technologies to improve website functionality, understand visitor activity, and provide a better browsing experience.',
  },
  {
    number: '7',
    title: 'Data Security',
    body: 'We take reasonable technical and organizational measures to protect your personal information against unauthorized access, misuse, loss, alteration, or disclosure.',
  },
  {
    number: '8',
    title: 'Your Privacy Rights',
    body: 'You may contact us to request access to, correction of, or deletion of your personal information, subject to applicable legal and record-retention requirements.',
  },
  {
    number: '9',
    title: 'Policy Updates',
    body: 'We reserve the right to update this Privacy Policy whenever necessary. Any changes will be published on this page.',
  },
  {
    number: '10',
    title: 'Contact Us',
    body: `For questions regarding this Privacy Policy, please contact us at ${hotelInfo.email} or ${hotelInfo.phone}.`,
  },
];

const TERMS_SECTIONS = [
  {
    number: '1',
    title: 'General Terms',
    body: `By accessing our website or making a reservation with ${HOTEL_NAME}, you agree to follow the terms and conditions mentioned on this page.`,
  },
  {
    number: '2',
    title: 'Room Reservations',
    body: 'All room reservations are subject to availability and confirmation by the hotel. Guests must provide accurate personal and contact information while making a booking.',
  },
  {
    number: '3',
    title: 'Check-in and Check-out',
    body: `Guests must follow the hotel's designated check-in (${hotelInfo.checkIn}) and check-out (${hotelInfo.checkOut}) timings. Early check-in and late check-out are subject to availability and may involve additional charges.`,
  },
  {
    number: '4',
    title: 'Guest Identification',
    body: 'All guests are required to provide valid government-approved identification documents during check-in, as required by applicable laws and hotel policies.',
  },
  {
    number: '5',
    title: 'Payment Terms',
    body: 'Guests must complete payments according to the selected booking plan. Any applicable taxes, additional charges, or outstanding balances must be paid as per hotel payment policies.',
  },
  {
    number: '6',
    title: 'Cancellation and Modification',
    body: "Room cancellations and booking modifications are subject to the hotel's cancellation policy. Applicable cancellation charges may be deducted depending on the booking conditions.",
  },
  {
    number: '7',
    title: 'Refund Policy',
    body: 'Eligible refunds will be processed according to the applicable refund policy and original payment method, where possible. Refund processing time may depend on the payment service provider or bank.',
  },
  {
    number: '8',
    title: 'Guest Responsibilities',
    body: 'Guests are expected to maintain cleanliness, respect hotel staff and other guests, and avoid activities that may cause damage to hotel property or disturb others.',
  },
  {
    number: '9',
    title: 'Damage to Hotel Property',
    body: 'Guests may be held responsible for any damage, loss, or destruction of hotel property caused by their negligence or intentional actions.',
  },
  {
    number: '10',
    title: 'Hotel Rights',
    body: 'The hotel reserves the right to refuse or cancel a reservation in cases of fraudulent booking, incorrect information, non-payment, or violation of hotel rules, subject to applicable laws.',
  },
  {
    number: '11',
    title: 'Limitation of Liability',
    body: 'The hotel will take reasonable care to provide safe and comfortable accommodation. Liability for loss, damage, or unforeseen circumstances will be determined in accordance with applicable laws.',
  },
  {
    number: '12',
    title: 'Changes to Terms',
    body: 'The hotel reserves the right to update these Terms & Conditions whenever necessary. Updated terms will be published on our website.',
  },
  {
    number: '13',
    title: 'Contact Information',
    body: `For any questions or assistance regarding these Terms & Conditions, please contact ${HOTEL_NAME} at ${hotelInfo.phone} or ${hotelInfo.email}.`,
  },
];

export default function LegalPolicyPage({
  type = 'privacy',
  onBackHome,
  onOpenBooking,
  onOpenCancellationPolicy,
  onOpenPrivacyPolicy,
  onOpenTermsConditions,
}) {
  const isPrivacy = type === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;
  const BadgeIcon = isPrivacy ? Lock : Scale;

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
              <span>Back to {HOTEL_NAME}</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#DFB77C] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/15">
            <BadgeIcon className="w-3.5 h-3.5" />
            <span>{isPrivacy ? 'Guest Data Protection & Privacy' : 'Guest Agreement & Stay Guidelines'}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-tight text-white mb-4">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="text-sm sm:text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            {isPrivacy
              ? `How ${HOTEL_NAME} collects, protects, and uses your personal information across bookings and hotel services.`
              : `Reservation terms, guest responsibilities, check-in guidelines, and hotel policies at ${HOTEL_NAME}.`}
          </p>

          {/* Policy Switcher Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mt-8">
            <button
              type="button"
              onClick={onOpenCancellationPolicy}
              className="px-4 py-2 rounded-full text-xs font-medium bg-white/10 text-stone-200 hover:bg-white/20 border border-white/15 transition-colors"
            >
              Cancellation &amp; Refund Policy
            </button>
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                isPrivacy
                  ? 'bg-[#B38E5D] text-white border-[#B38E5D] shadow-sm'
                  : 'bg-white/10 text-stone-200 hover:bg-white/20 border-white/15'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenTermsConditions}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                !isPrivacy
                  ? 'bg-[#B38E5D] text-white border-[#B38E5D] shadow-sm'
                  : 'bg-white/10 text-stone-200 hover:bg-white/20 border-white/15'
              }`}
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </section>

      {/* Policy Clauses */}
      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {sections.map((item, idx) => (
              <RevealOnScroll
                key={item.number}
                delay={Math.min(idx * 40, 280)}
                className={sections.length % 2 !== 0 && idx === sections.length - 1 ? 'md:col-span-2' : ''}
              >
                <div className="h-full bg-white rounded-2xl p-6 border border-stone-200 shadow-[0_8px_25px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#123326]/10 text-[#123326] text-xs font-semibold flex items-center justify-center flex-shrink-0">
                        {item.number}
                      </span>
                      <h2 className="font-serif text-xl text-[#191C21] font-normal">
                        {item.title}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-[#555C68] font-light leading-relaxed pl-10">
                      {item.body}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Contact & Quick Navigation Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#123326]">
                <ShieldCheck className="w-5 h-5 text-[#B38E5D]" />
                <span className="text-xs uppercase tracking-wider font-semibold text-[#C58F58]">
                  {HOTEL_NAME} • Official Desk
                </span>
              </div>
              <h3 className="font-serif text-2xl text-[#191C21]">
                Need Assistance With Our Policies?
              </h3>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-[#555C68]">
                <a
                  href={`tel:${hotelInfo.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 text-[#191C21] hover:text-[#B38E5D] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B38E5D]" />
                  <span>{hotelInfo.phone}</span>
                </a>
                <a
                  href={`mailto:${hotelInfo.email}`}
                  className="inline-flex items-center gap-2 text-[#191C21] hover:text-[#B38E5D] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#B38E5D]" />
                  <span>{hotelInfo.email}</span>
                </a>
                <a
                  href={`https://wa.me/${hotelInfo.whatsapp.replace('+', '')}?text=Hello%20Park%20Eastern%20Hotel,%20I%20have%20a%20question%20regarding%20hotel%20policies.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#191C21] hover:text-[#B38E5D] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#B38E5D]" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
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
                className="btn-gold-sheen px-6 py-3 bg-[#B38E5D] hover:bg-[#9E7B4D] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors shadow-md"
              >
                Book a Stay
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
