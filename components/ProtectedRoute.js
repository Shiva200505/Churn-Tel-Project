'use client';

import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProtectedRoute({ 
  children, 
  adminOnly = false,
  requireApproval = true 
}) {
  const { user, loading, isAdmin, isCompany, isApproved } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      // If no user is logged in, redirect to login
      if (!user) {
        router.push('/login');
        return;
      }

      // If admin-only route and user is not admin
      if (adminOnly && !isAdmin) {
        router.push('/');
        return;
      }

      // If company user needs approval but isn't approved
      if (isCompany && requireApproval && !isApproved) {
        router.push('/pending-approval');
        return;
      }
    }
  }, [user, loading, isAdmin, isCompany, isApproved, adminOnly, requireApproval, router]);

  // Show nothing while checking authentication
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-600 border-t-transparent"></div>
      </div>
    );
  }

  // If all checks pass, render children
  return children;
}
