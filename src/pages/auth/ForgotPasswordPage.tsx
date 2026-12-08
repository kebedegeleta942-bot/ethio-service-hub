import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const { addToast } = useToast();
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneOrEmail) return;

    setIsLoading(true);
    await new Promise(r => setTimeout(r, 400));
    setIsLoading(false);
    setIsSent(true);
    addToast('SMS verification code sent to your Ethiopian mobile number!', 'success');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 text-left">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Log In</span>
        </Link>

        {!isSent ? (
          <>
            <div className="space-y-1">
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Reset Password
              </h1>
              <p className="text-xs text-slate-500">
                Enter your registered mobile number or email address to receive a 6-digit SMS verification code.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Registered Mobile or Email"
                placeholder="+251 91 123 4567"
                value={phoneOrEmail}
                onChange={e => setPhoneOrEmail(e.target.value)}
                required
              />

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                isLoading={isLoading}
              >
                Send Reset Code
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center py-4 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Reset Code Dispatched
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              We sent a 6-digit authentication token to <strong className="text-slate-900 dark:text-white">{phoneOrEmail}</strong>. (In this demo frontend mode, check your phone simulation).
            </p>
            <div className="pt-2">
              <Link
                to="/login"
                className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Return to Login Screen
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
