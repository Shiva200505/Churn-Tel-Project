'use client';

import { useAuth } from '../../context/AuthContext';
import { AlertTriangle, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function PendingApprovalPage() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100">
          <AlertTriangle className="h-8 w-8 text-yellow-600" />
        </div>
        
        <h1 className="mb-2 text-center text-2xl font-bold text-gray-900">Pending Approval</h1>
        
        <p className="mb-6 text-center text-gray-600">
          Your company account is pending approval from our administrators. You&apos;ll be notified once your access request has been processed.
        </p>
        
        {user && (
          <div className="mb-6 rounded-lg bg-gray-50 p-4">
            <h3 className="mb-2 font-medium text-gray-900">Company Information</h3>
            <p className="text-sm text-gray-600">Company: <span className="font-medium">{user.companyName}</span></p>
            <p className="text-sm text-gray-600">Email: <span className="font-medium">{user.email}</span></p>
            <p className="text-sm text-gray-600">Status: <span className="font-medium text-yellow-600">Pending</span></p>
          </div>
        )}
        
        <div className="flex flex-col space-y-3">
          <button
            onClick={logout}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
          
          <Link
            href="/login"
            className="text-center text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            Return to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
