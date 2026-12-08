import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { ArrowLeft, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center space-y-5">
      <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center mx-auto text-emerald-600 font-mono font-black text-2xl">
        404
      </div>
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Page Not Found
        </h1>
        <p className="text-xs text-slate-500">
          The requested ServiceHub page could not be located or may have been moved.
        </p>
      </div>

      <div className="pt-2 flex justify-center gap-3">
        <Link to="/">
          <Button variant="primary" size="sm" leftIcon={<Home className="w-4 h-4" />}>
            Back to Home
          </Button>
        </Link>
        <Link to="/providers">
          <Button variant="outline" size="sm">
            Find Services
          </Button>
        </Link>
      </div>
    </div>
  );
};
