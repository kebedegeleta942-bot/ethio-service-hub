import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { addToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) {
      addToast('Please fill in your name and message.', 'error');
      return;
    }
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 400));
    setIsSubmitting(false);
    addToast('Your inquiry has been received. Our Adama team will reach out shortly!', 'success');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left">
      <div className="max-w-2xl space-y-3">
        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
          Contact Us
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          We are Here to Help
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Have questions about booking a technician, verifying your business profile, or service availability in your area? Contact our Adama support team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Card */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold">Adama Operations Hub</h2>

          <div className="space-y-4 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">Physical Location</strong>
                <span className="text-slate-400">Kebele 02 Commercial Complex, 3rd Floor, Posta Bet Corridor, Adama, Oromia, Ethiopia</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">Direct Telephone</strong>
                <span className="text-slate-400">+251 22 111 8899 / +251 91 100 0001</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">Email Inquiries</strong>
                <span className="text-slate-400">support@ethioservicehub.com</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">Support Operating Hours</strong>
                <span className="text-slate-400">Monday - Saturday: 8:00 AM – 7:00 PM EAT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Your Full Name"
                placeholder="e.g. Dawit Haile"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
              <Input
                label="Phone Number"
                placeholder="+251 91 234 5678"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
            </div>

            <Input
              type="email"
              label="Email Address (Optional)"
              placeholder="dawit@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Message or Question
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Tell us what you need assistance with..."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              leftIcon={<Send className="w-4 h-4" />}
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
