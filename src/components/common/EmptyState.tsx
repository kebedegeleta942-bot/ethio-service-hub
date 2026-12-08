import React from 'react';
import { SearchX, Inbox, Heart, Star, Bell, MessageSquare } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  iconType?: 'search' | 'inbox' | 'favorites' | 'reviews' | 'notifications' | 'messages';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionText,
  onAction,
  iconType = 'inbox'
}) => {
  const getIcon = () => {
    switch (iconType) {
      case 'search':
        return <SearchX className="w-10 h-10 text-slate-400" />;
      case 'favorites':
        return <Heart className="w-10 h-10 text-slate-400" />;
      case 'reviews':
        return <Star className="w-10 h-10 text-slate-400" />;
      case 'notifications':
        return <Bell className="w-10 h-10 text-slate-400" />;
      case 'messages':
        return <MessageSquare className="w-10 h-10 text-slate-400" />;
      default:
        return <Inbox className="w-10 h-10 text-slate-400" />;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 sm:p-12 bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl my-4">
      <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-2xl mb-4">
        {getIcon()}
      </div>
      <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
        {title}
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">
        {description}
      </p>
      {actionText && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
};
