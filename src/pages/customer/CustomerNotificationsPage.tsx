import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Bell, CheckCheck, Calendar, MessageSquare, Star, Info } from 'lucide-react';
import { EmptyState } from '../../components/common/EmptyState';

export const CustomerNotificationsPage: React.FC = () => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useData();

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'booking': return <Calendar className="w-4 h-4 text-emerald-600" />;
      case 'message': return <MessageSquare className="w-4 h-4 text-blue-600" />;
      case 'review': return <Star className="w-4 h-4 text-amber-500" />;
      default: return <Info className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6 text-left max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Notifications Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Real-time updates regarding service requests, replies, and reminders.
          </p>
        </div>

        {notifications.some(n => !n.isRead) && (
          <button
            onClick={markAllNotificationsAsRead}
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <CheckCheck className="w-4 h-4" />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      {notifications.length > 0 ? (
        <div className="space-y-3">
          {notifications.map(notif => (
            <div
              key={notif.id}
              onClick={() => markNotificationAsRead(notif.id)}
              className={`p-4 rounded-xl border transition-colors flex items-start gap-3.5 ${
                notif.isRead
                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  : 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-500/30'
              }`}
            >
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0 mt-0.5">
                {getNotifIcon(notif.type)}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {notif.title}
                  </h4>
                  <span className="text-[10px] text-slate-400">
                    {new Date(notif.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {notif.message}
                </p>
                {notif.link && (
                  <Link
                    to={notif.link}
                    className="inline-block text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline pt-1"
                  >
                    View Details →
                  </Link>
                )}
              </div>

              {!notif.isRead && (
                <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0 mt-2" />
              )}
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No notifications yet"
          description="You will receive alerts here when your booking is accepted or when a provider messages you."
          iconType="notifications"
        />
      )}
    </div>
  );
};
