'use client';

import AuthGuard from '@/components/providers/AuthGuard';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardTopBar from '@/components/layout/DashboardTopBar';
import { useAuthStore } from '@/store/auth-store';

export default function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile, firebaseUser } = useAuthStore();

  const userName = profile?.full_name || firebaseUser?.displayName || 'Student';
  const userSubtitle = profile?.university || 'University';
  const userImage = profile?.avatar_url || firebaseUser?.photoURL || undefined;

  return (
    <AuthGuard allowedRoles={['student']}>
      <div className="min-h-screen bg-surface">
        <DashboardSidebar role="student" />
        <main className="ml-64 min-h-screen">
          <DashboardTopBar
            userName={userName}
            userSubtitle={userSubtitle}
            userImage={userImage}
          />
          <div className="p-8 max-w-7xl mx-auto space-y-8">{children}</div>
        </main>
      </div>
    </AuthGuard>
  );
}
