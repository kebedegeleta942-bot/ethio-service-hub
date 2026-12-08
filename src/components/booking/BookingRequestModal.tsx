import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Provider, ProviderServiceItem } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { CheckCircle2, Calendar, MapPin, DollarSign, Clock, MessageSquare, ArrowRight } from 'lucide-react';
import { mockCities } from '../../data/mockCities';

interface BookingRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  provider: Provider | null;
  preselectedServiceId?: string;
}

export const BookingRequestModal: React.FC<BookingRequestModalProps> = ({
  isOpen,
  onClose,
  provider,
  preselectedServiceId
}) => {
  const { user } = useAuth();
  const { createBooking } = useData();
  const { addToast } = useToast();
  const { formatCurrency } = useLanguage();
  const navigate = useNavigate();

  const [step, setStep] = useState<'form' | 'confirmation'>('form');
  const [confirmedBookingCode, setConfirmedBookingCode] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [selectedServiceId, setSelectedServiceId] = useState<string>(preselectedServiceId || '');
  const [city, setCity] = useState<string>(provider?.city || 'Adama');
  const [area, setArea] = useState<string>(provider?.serviceAreas[0] || 'Bole Sub-city');
  const [address, setAddress] = useState<string>(user?.subCityOrKebele || '');
  const [scheduledDate, setScheduledDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [scheduledTime, setScheduledTime] = useState<string>('10:00 AM');
  const [description, setDescription] = useState<string>('');
  const [budget, setBudget] = useState<number>(provider?.startingPrice || 500);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset states whenever modal reopens
  React.useEffect(() => {
    if (isOpen) {
      setStep('form');
      if (preselectedServiceId) {
        setSelectedServiceId(preselectedServiceId);
      } else if (provider?.services && provider.services.length > 0) {
        setSelectedServiceId(provider.services[0].id);
      }
      if (provider) {
        setBudget(provider.startingPrice);
      }
    }
  }, [isOpen, provider, preselectedServiceId]);

  if (!provider) return null;

  const currentService = provider.services.find(s => s.id === selectedServiceId) || provider.services[0];
  const selectedCityObj = mockCities.find(c => c.name.toLowerCase() === city.toLowerCase()) || mockCities[0];

  const handleValidate = () => {
    const errs: Record<string, string> = {};
    if (!description.trim()) {
      errs.description = 'Please describe the service or issue you need handled.';
    }
    if (!address.trim()) {
      errs.address = 'Please specify your compound, house number, or landmark.';
    }
    if (!scheduledDate) {
      errs.scheduledDate = 'Please select a preferred date.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!handleValidate()) return;

    setIsSubmitting(true);
    // Simulate brief network action
    await new Promise(r => setTimeout(r, 400));

    const newBooking = createBooking({
      customerId: user?.id || 'guest_user',
      customerName: user?.name || 'Dawit Haile',
      customerPhone: user?.phone || '+251 91 123 4567',
      providerId: provider.id,
      providerName: provider.businessName,
      providerCategory: provider.category,
      providerAvatar: provider.avatar,
      serviceId: currentService ? currentService.id : 'srv_custom',
      serviceName: currentService ? currentService.name : 'General Service Request',
      scheduledDate,
      scheduledTime,
      city,
      address: `${area}, ${address}`,
      description,
      estimatedBudget: Number(budget) || provider.startingPrice
    });

    setIsSubmitting(false);
    setConfirmedBookingCode(newBooking.bookingCode);
    setStep('confirmation');
    addToast(`Service request sent to ${provider.businessName}!`, 'success');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={step === 'form' ? `Request Service: ${provider.businessName}` : 'Service Request Submitted'}
      description={
        step === 'form'
          ? 'Provide your job requirements, address, and preferred time.'
          : 'Your booking has been registered with the service provider.'
      }
      maxWidth="lg"
    >
      {step === 'form' ? (
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {/* Service Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Select Specific Service
            </label>
            <div className="grid grid-cols-1 gap-2">
              {provider.services.map(srv => {
                const minEst = srv.minPrice || srv.startingPrice;
                const maxEst = srv.maxPrice || srv.startingPrice * 2.2;
                return (
                  <div
                    key={srv.id}
                    onClick={() => {
                      setSelectedServiceId(srv.id);
                      setBudget(srv.startingPrice);
                    }}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      selectedServiceId === srv.id
                        ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/30 dark:border-emerald-500'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {srv.name}
                      </span>
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                        Est: {formatCurrency(minEst)} – {formatCurrency(maxEst)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      <span className="line-clamp-1">{srv.description}</span>
                      <span className="shrink-0 font-medium ml-2 text-slate-400">
                        {srv.isNegotiable !== false ? 'Negotiable' : 'Fixed'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Location details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <Select
              label="City"
              value={city}
              onChange={e => {
                setCity(e.target.value);
                const cityMatch = mockCities.find(c => c.name.toLowerCase() === e.target.value.toLowerCase());
                if (cityMatch && cityMatch.areas.length > 0) {
                  setArea(cityMatch.areas[0]);
                }
              }}
              options={mockCities.map(c => ({ value: c.name, label: c.name }))}
            />

            <Select
              label="Area / Sub-city"
              value={area}
              onChange={e => setArea(e.target.value)}
              options={selectedCityObj.areas.map(a => ({ value: a, label: a }))}
            />
          </div>

          <Input
            label="Street Address / Landmark"
            placeholder="e.g. Near Awash Bank, Compound 14, House #204"
            value={address}
            onChange={e => setAddress(e.target.value)}
            error={errors.address}
          />

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              type="date"
              label="Preferred Date"
              value={scheduledDate}
              onChange={e => setScheduledDate(e.target.value)}
              error={errors.scheduledDate}
            />

            <Select
              label="Preferred Time Window"
              value={scheduledTime}
              onChange={e => setScheduledTime(e.target.value)}
              options={[
                { value: '08:30 AM', label: 'Morning (08:30 AM)' },
                { value: '10:00 AM', label: 'Mid-Morning (10:00 AM)' },
                { value: '02:00 PM', label: 'Afternoon (02:00 PM)' },
                { value: '04:30 PM', label: 'Late Afternoon (04:30 PM)' },
                { value: 'Urgent Dispatch', label: 'Immediate / Urgent Dispatch' }
              ]}
            />
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Job Description & Details
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe the issue, required tools, appliance model, or specific requirements..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {errors.description && (
              <p className="text-xs text-rose-600 mt-1">{errors.description}</p>
            )}
          </div>

          {/* Budget */}
          <div>
            <Input
              type="number"
              label="Estimated Budget / Expected Range (ETB)"
              value={budget}
              onChange={e => setBudget(Number(e.target.value))}
              helperText={`Initial estimate only. Provider starting rate is ${formatCurrency(provider.startingPrice)}.`}
            />
          </div>

          {/* Payment & Estimate Notice */}
          <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 rounded-xl text-xs text-amber-900 dark:text-amber-200 space-y-1">
            <span className="font-bold flex items-center gap-1.5">
              Notice: Direct Manual Payment
            </span>
            <p className="text-[11px] text-amber-800 dark:text-amber-300">
              The service price is an estimate. Final charges are agreed directly with {provider.businessName} after inspecting the work on-site, and paid in cash or via Telebirr/CBE Birr upon job completion.
            </p>
          </div>

          {/* Submit buttons */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" isLoading={isSubmitting}>
              Send Service Request
            </Button>
          </div>
        </form>
      ) : (
        /* Confirmation Screen (Section 28) */
        <div className="py-4 text-center space-y-5">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/60 rounded-full flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              Request Sent Successfully!
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Tracking Reference Code: <span className="font-mono font-bold text-slate-900 dark:text-white">{confirmedBookingCode}</span>
            </p>
          </div>

          {/* Booking Summary Box */}
          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-left space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Provider:</span>
              <span className="font-bold text-slate-900 dark:text-white">{provider.businessName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Service:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{currentService?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Location:</span>
              <span className="text-slate-800 dark:text-slate-200">{city} ({area})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Scheduled Date:</span>
              <span className="text-slate-800 dark:text-slate-200">{scheduledDate} at {scheduledTime}</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-700 font-semibold">
              <span className="text-slate-600 dark:text-slate-300">Status:</span>
              <span className="text-amber-600 dark:text-amber-400">Pending Provider Response</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => {
                onClose();
                navigate('/dashboard/bookings');
              }}
              leftIcon={<Calendar className="w-4 h-4" />}
            >
              View in My Bookings
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                onClose();
                navigate('/dashboard/messages');
              }}
              leftIcon={<MessageSquare className="w-4 h-4" />}
            >
              Message Provider
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};
