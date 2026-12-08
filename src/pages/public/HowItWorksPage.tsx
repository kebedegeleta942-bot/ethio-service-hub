import React from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle2, ShieldCheck, CreditCard, Star, ArrowRight, HelpCircle } from 'lucide-react';
import { Button } from '../../components/common/Button';

export const HowItWorksPage: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Find the Right Trade Professional',
      desc: 'Browse by category or search for specific issues like "kitchen socket short" or "PPR pipe leak". Filter by your neighborhood in Adama or other cities across Ethiopia.',
      tip: 'Check verified status and past customer reviews before booking.'
    },
    {
      num: '02',
      title: 'Send a Detailed Service Request',
      desc: 'Specify your problem description, preferred appointment date, exact house address or landmark, and estimated budget.',
      tip: 'Providers in Adama respond on average within 15–30 minutes.'
    },
    {
      num: '03',
      title: 'Direct Coordination & Job Completion',
      desc: 'The technician arrives at your site with diagnostic equipment and replacement components. Review work progress and test functionality before sign-off.',
      tip: 'You can chat in real time with the provider through our dashboard.'
    },
    {
      num: '04',
      title: 'Direct Settlement in ETB & Honest Review',
      desc: 'Pay the agreed fee in Ethiopian Birr (ETB) directly to the craftsman upon satisfaction and leave a verified review to help neighbors.',
      tip: 'Your feedback keeps our marketplace trusted and accountable.'
    }
  ];

  const faqs = [
    {
      q: 'How does ETHIO SERVICEHUB verify service providers in Adama?',
      a: 'Technicians and trade businesses submit their Kebele ID, Fayda digital identity, TVET trade certificate, or official business license and TIN before receiving the Verified badge.'
    },
    {
      q: 'What currency are prices listed in?',
      a: 'All service starting fees, diagnostic rates, and quotes are strictly denominated in Ethiopian Birr (ETB).'
    },
    {
      q: 'Is there a booking fee for customers?',
      a: 'No, requesting services on ServiceHub is free for customers. You settle payment directly with the provider for the job completed.'
    },
    {
      q: 'Can I reschedule or cancel a booking?',
      a: 'Yes, you can cancel or update your request from your My Bookings dashboard prior to the provider starting on site.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 text-left">
      {/* Hero Header */}
      <div className="max-w-3xl space-y-4">
        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
          How It Works
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Reliable Ethiopian Services Made Simple & Transparent
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          From emergency electrical repairs in Bole Sub-city to home appliance servicing across Adama, here is how ServiceHub connects you with vetted specialists.
        </p>
      </div>

      {/* 4 Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {steps.map(step => (
          <div
            key={step.num}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 relative"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                {step.num}
              </span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {step.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {step.desc}
            </p>
            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
              💡 <span className="font-semibold text-slate-700 dark:text-slate-300">Pro Tip:</span> {step.tip}
            </div>
          </div>
        ))}
      </div>

      {/* FAQs */}
      <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 sm:p-12 space-y-8">
        <div className="max-w-xl space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-slate-500">
            Common questions from homeowners, vehicle owners, and clients in Adama.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map(faq => (
            <div key={faq.q} className="space-y-1.5 text-xs">
              <h4 className="font-bold text-slate-900 dark:text-white flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{faq.q}</span>
              </h4>
              <p className="text-slate-600 dark:text-slate-300 pl-6 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTAs */}
      <div className="text-center pt-4 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          Ready to get your task done?
        </h3>
        <div className="flex justify-center gap-4">
          <Link
            to="/providers"
            className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-md"
          >
            Find a Provider in Adama
          </Link>
          <Link
            to="/become-provider"
            className="px-6 py-3 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Join as Provider
          </Link>
        </div>
      </div>
    </div>
  );
};
