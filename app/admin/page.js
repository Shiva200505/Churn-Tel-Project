'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { Shield, CheckCircle, XCircle, AlertTriangle, Search, Eye, EyeOff } from 'lucide-react';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function AdminDashboard() {
  return (
    <ProtectedRoute adminOnly={true}>
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}

function AdminDashboardContent() {
  const { user, isAdmin } = useAuth();
  const router = useRouter();
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showSecretKey, setShowSecretKey] = useState(false);
  
  // const { user, isAdmin } = useAuth();
  // const router = useRouter();

  // Protect admin route
  useEffect(() => {
    if (!user || !isAdmin) {
      router.push('/login');
    }
  }, [user, isAdmin, router]);

  // Load companies from localStorage
  useEffect(() => {
    const loadCompanies = () => {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const companyUsers = users.filter(user => user.role === 'company');
      setCompanies(companyUsers);
      setFilteredCompanies(companyUsers);
    };

    loadCompanies();
  }, []);

  // Filter companies based on search and status
  useEffect(() => {
    let filtered = companies;
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(company => 
        company.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(company => company.status === statusFilter);
    }
    
    setFilteredCompanies(filtered);
  }, [searchTerm, statusFilter, companies]);

  // Handle company approval/rejection
  const handleStatusChange = (companyId, newStatus) => {
    // Update in state
    const updatedCompanies = companies.map(company => {
      if (company.id === companyId) {
        return { ...company, status: newStatus };
      }
      return company;
    });
    
    setCompanies(updatedCompanies);
    
    // Update in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map(user => {
      if (user.id === companyId) {
        return { ...user, status: newStatus };
      }
      return user;
    });
    
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    // Close detail view if open
    if (selectedCompany && selectedCompany.id === companyId) {
      setSelectedCompany({ ...selectedCompany, status: newStatus });
    }
  };

  // Status badge component
  const StatusBadge = ({ status }) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: <AlertTriangle className="h-4 w-4" /> },
      approved: { color: 'bg-green-100 text-green-800', icon: <CheckCircle className="h-4 w-4" /> },
      rejected: { color: 'bg-red-100 text-red-800', icon: <XCircle className="h-4 w-4" /> }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${config.color}`}>
        {config.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-1 text-gray-600">Manage company access requests</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-primary-50 px-4 py-2 text-primary-700">
          <Shield className="h-5 w-5" />
          <span>Admin Access</span>
        </div>
      </div>
      
      {/* Filters */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-3 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500"
            placeholder="Search companies..."
          />
        </div>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Companies List */}
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="grid grid-cols-12 border-b border-gray-200 bg-gray-50 px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              <div className="col-span-5">Company</div>
              <div className="col-span-3">Industry</div>
              <div className="col-span-2">Size</div>
              <div className="col-span-2">Status</div>
            </div>
            
            <div className="divide-y divide-gray-200">
              {filteredCompanies.length > 0 ? (
                filteredCompanies.map(company => (
                  <div 
                    key={company.id}
                    onClick={() => setSelectedCompany(company)}
                    className="grid cursor-pointer grid-cols-12 items-center px-6 py-4 hover:bg-gray-50"
                  >
                    <div className="col-span-5">
                      <div className="font-medium text-gray-900">{company.companyName}</div>
                      <div className="text-sm text-gray-500">{company.email}</div>
                    </div>
                    <div className="col-span-3 text-sm text-gray-500">
                      {company.industry}
                    </div>
                    <div className="col-span-2 text-sm text-gray-500">
                      {company.size}
                    </div>
                    <div className="col-span-2">
                      <StatusBadge status={company.status} />
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-6 py-8 text-center text-gray-500">
                  No companies found matching your criteria
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Company Details */}
        <div className="lg:col-span-1">
          {selectedCompany ? (
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-gray-900">{selectedCompany.companyName}</h3>
              
              <div className="mb-6">
                <StatusBadge status={selectedCompany.status} />
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-medium uppercase text-gray-500">Email</h4>
                  <p className="text-gray-900">{selectedCompany.email}</p>
                </div>
                
                <div>
                  <h4 className="text-xs font-medium uppercase text-gray-500">Industry</h4>
                  <p className="text-gray-900">{selectedCompany.industry}</p>
                </div>
                
                <div>
                  <h4 className="text-xs font-medium uppercase text-gray-500">Company Size</h4>
                  <p className="text-gray-900">{selectedCompany.size}</p>
                </div>
                
                <div>
                  <h4 className="text-xs font-medium uppercase text-gray-500">Registration Date</h4>
                  <p className="text-gray-900">
                    {new Date(selectedCompany.createdAt).toLocaleDateString()}
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-medium uppercase text-gray-500">Secret Key</h4>
                    <button
                      onClick={() => setShowSecretKey(!showSecretKey)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      {showSecretKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <p className="font-mono text-gray-900">
                    {showSecretKey ? selectedCompany.secretKey : '••••••••••••••••'}
                  </p>
                </div>
              </div>
              
              <div className="mt-8 space-y-3">
                {selectedCompany.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleStatusChange(selectedCompany.id, 'approved')}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    >
                      <CheckCircle className="h-5 w-5" />
                      Approve Access
                    </button>
                    
                    <button
                      onClick={() => handleStatusChange(selectedCompany.id, 'rejected')}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                    >
                      <XCircle className="h-5 w-5" />
                      Reject Access
                    </button>
                  </>
                )}
                
                {selectedCompany.status === 'approved' && (
                  <button
                    onClick={() => handleStatusChange(selectedCompany.id, 'rejected')}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  >
                    <XCircle className="h-5 w-5" />
                    Revoke Access
                  </button>
                )}
                
                {selectedCompany.status === 'rejected' && (
                  <button
                    onClick={() => handleStatusChange(selectedCompany.id, 'approved')}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                  >
                    <CheckCircle className="h-5 w-5" />
                    Grant Access
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
              <div className="max-w-xs">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                  <Shield className="h-6 w-6 text-gray-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">Company Details</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Select a company from the list to view details and manage access
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}