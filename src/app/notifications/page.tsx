'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useAuthStore } from '@/store/auth-store';
import { 
  getNotificationsByUser, 
  markAsRead, 
  markAllAsRead,
  deleteNotification 
} from '@/services/notification-service';
import type { Notification } from '@/types';

const typeConfig: Record<string, { icon: string; bg: string }> = {
  'application_update': { icon: 'check_circle', bg: 'bg-secondary-container/20 text-secondary' },
  'new_internship': { icon: 'work', bg: 'bg-primary-container/20 text-primary' },
  'assignment_alert': { icon: 'assignment', bg: 'bg-tertiary-container/20 text-tertiary' },
  'system': { icon: 'info', bg: 'bg-surface-container text-on-surface-variant' },
  'message': { icon: 'chat', bg: 'bg-primary-container/20 text-primary' },
};

export default function NotificationsPage() {
  const { profile } = useAuthStore();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const load = async () => {
      if (!profile?.id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const result = await getNotificationsByUser(profile.id);
        if (result) {
          setNotifications(result.data || []);
        }
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    };
    load();
  }, [profile?.id]);

  const handleMarkRead = async (id: string) => {
    const result = await markAsRead(id);
    if (result.success) {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    }
  };

  const handleMarkAllRead = async () => {
    if (!profile?.id) return;
    const result = await markAllAsRead(profile.id);
    if (result.success) {
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    }
  };

  const handleDelete = async (id: string) => {
    const result = await deleteNotification(id);
    if (result.success) {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.is_read;
    if (filter === 'applications') return n.type === 'application_update';
    if (filter === 'assignments') return n.type === 'assignment_alert';
    return true;
  });

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-8 py-12 min-h-[calc(100vh-160px)]">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-on-surface tracking-tight font-headline">Notifications</h1>
            <p className="text-on-surface-variant mt-1">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <button 
              onClick={handleMarkAllRead}
              className="text-primary text-sm font-bold hover:underline"
            >
              Mark all as read
            </button>
          )}
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['all', 'unread', 'applications', 'assignments'].map((f) => (
            <button 
              key={f} 
              onClick={() => setFilter(f)} 
              className={`px-4 py-2 rounded-full text-xs font-bold capitalize transition-all whitespace-nowrap ${
                filter === f 
                  ? 'bg-primary text-on-primary' 
                  : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(n => (
              <div key={n} className="bg-white rounded-2xl p-5 animate-pulse h-20" />
            ))}
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">notifications_none</span>
            <h3 className="text-xl font-bold text-on-surface mb-2">No notifications</h3>
            <p className="text-on-surface-variant">
              {filter === 'all' 
                ? "You're all caught up! Check back later for updates."
                : `No ${filter} notifications to show.`}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotifications.map((n) => {
              const config = typeConfig[n.type] || typeConfig['system'];
              return (
                <motion.div 
                  key={n.id} 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  className={`flex items-start gap-4 p-5 rounded-2xl transition-all group ${
                    n.is_read 
                      ? 'bg-surface-container-lowest hover:bg-surface-container-low' 
                      : 'bg-white shadow-sm hover:shadow-md border-l-4 border-primary'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center shrink-0`}>
                    <span className="material-symbols-outlined">{config.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{n.title}</p>
                    <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">{n.message}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] text-outline-variant whitespace-nowrap">{formatTime(n.created_at)}</span>
                    {!n.is_read && (
                      <button 
                        onClick={() => handleMarkRead(n.id)}
                        className="p-1 hover:bg-slate-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Mark as read"
                      >
                        <span className="material-symbols-outlined text-sm text-primary">done</span>
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(n.id)}
                      className="p-1 hover:bg-red-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Delete"
                    >
                      <span className="material-symbols-outlined text-sm text-red-500">close</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
