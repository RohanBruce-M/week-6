import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useApplications, JobApplication } from '@/contexts/ApplicationsContext';
import { toast } from 'sonner';
import gsap from 'gsap';
import AnimatedPage from '@/components/AnimatedPage';
import { Search, Filter, ArrowUpDown, ChevronLeft, ChevronRight, Edit, Trash2, X, Check, FileText } from 'lucide-react';

const ITEMS_PER_PAGE = 5;

const Applications: React.FC = () => {
  const { applications, updateApplication, deleteApplication } = useApplications();
  const [search, setSearch] = useState('');
  const [filterJobType, setFilterJobType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortField, setSortField] = useState<'appliedDate' | 'companyName'>('appliedDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<JobApplication>>({});
  
  const tableRef = useRef<HTMLTableElement>(null);

  useEffect(() => {
    if (tableRef.current) {
      const rows = tableRef.current.querySelectorAll('tbody tr');
      gsap.fromTo(rows,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.05, ease: 'power3.out' }
      );
    }
  }, [applications, currentPage, search, filterJobType, filterStatus, sortField, sortOrder]);

  const filteredAndSorted = useMemo(() => {
    let result = [...applications];

    // Search
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(app =>
        app.companyName.toLowerCase().includes(searchLower) ||
        app.jobTitle.toLowerCase().includes(searchLower)
      );
    }

    // Filter by job type
    if (filterJobType !== 'All') {
      result = result.filter(app => app.jobType === filterJobType);
    }

    // Filter by status
    if (filterStatus !== 'All') {
      result = result.filter(app => app.status === filterStatus);
    }

    // Sort
    result.sort((a, b) => {
      const aVal = sortField === 'appliedDate' ? new Date(a.appliedDate).getTime() : a.companyName.toLowerCase();
      const bVal = sortField === 'appliedDate' ? new Date(b.appliedDate).getTime() : b.companyName.toLowerCase();
      
      if (sortOrder === 'asc') {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      }
    });

    return result;
  }, [applications, search, filterJobType, filterStatus, sortField, sortOrder]);

  const totalPages = Math.ceil(filteredAndSorted.length / ITEMS_PER_PAGE);
  const paginatedData = filteredAndSorted.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSort = (field: 'appliedDate' | 'companyName') => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleEdit = (app: JobApplication) => {
    setEditingId(app.id);
    setEditData({ ...app });
  };

  const handleSaveEdit = () => {
    if (editingId && editData) {
      updateApplication(editingId, editData);
      toast.success('Application updated successfully!');
      setEditingId(null);
      setEditData({});
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleDelete = (id: string) => {
    deleteApplication(id);
    toast.success('Application deleted successfully!');
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Applied': return 'status-applied';
      case 'Interview Scheduled': return 'status-interview';
      case 'Selected': return 'status-selected';
      case 'Rejected': return 'status-rejected';
      default: return '';
    }
  };

  return (
    <AnimatedPage className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">Applications</h1>
              <p className="text-muted-foreground">Manage your job applications</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="glass-card rounded-2xl p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by company or job title..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            {/* Job Type Filter */}
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <select
                value={filterJobType}
                onChange={(e) => { setFilterJobType(e.target.value); setCurrentPage(1); }}
                className="pl-12 pr-8 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none cursor-pointer"
              >
                <option value="All">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <select
                value={filterStatus}
                onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
                className="pl-12 pr-8 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none cursor-pointer"
              >
                <option value="All">All Status</option>
                <option value="Applied">Applied</option>
                <option value="Interview Scheduled">Interview Scheduled</option>
                <option value="Rejected">Rejected</option>
                <option value="Selected">Selected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table ref={tableRef} className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold">
                    <button
                      onClick={() => handleSort('companyName')}
                      className="flex items-center gap-2 hover:text-primary transition-colors"
                    >
                      Company
                      <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold">Job Title</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold hidden md:table-cell">Job Type</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold">Status</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold hidden lg:table-cell">Location</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold hidden sm:table-cell">
                    <button
                      onClick={() => handleSort('appliedDate')}
                      className="flex items-center gap-2 hover:text-primary transition-colors"
                    >
                      Date
                      <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="text-right px-6 py-4 text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">
                      No applications found. Try adjusting your filters.
                    </td>
                  </tr>
                ) : (
                  paginatedData.map(app => (
                    <tr key={app.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4">
                        {editingId === app.id ? (
                          <input
                            type="text"
                            value={editData.companyName || ''}
                            onChange={(e) => setEditData({ ...editData, companyName: e.target.value })}
                            className="w-full px-2 py-1 rounded border border-border bg-background"
                          />
                        ) : (
                          <span className="font-medium">{app.companyName}</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {editingId === app.id ? (
                          <input
                            type="text"
                            value={editData.jobTitle || ''}
                            onChange={(e) => setEditData({ ...editData, jobTitle: e.target.value })}
                            className="w-full px-2 py-1 rounded border border-border bg-background"
                          />
                        ) : (
                          <span className="text-muted-foreground">{app.jobTitle}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        {editingId === app.id ? (
                          <select
                            value={editData.jobType || ''}
                            onChange={(e) => setEditData({ ...editData, jobType: e.target.value as JobApplication['jobType'] })}
                            className="px-2 py-1 rounded border border-border bg-background"
                          >
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Internship">Internship</option>
                            <option value="Contract">Contract</option>
                          </select>
                        ) : (
                          <span className="text-sm">{app.jobType}</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {editingId === app.id ? (
                          <select
                            value={editData.status || ''}
                            onChange={(e) => setEditData({ ...editData, status: e.target.value as JobApplication['status'] })}
                            className="px-2 py-1 rounded border border-border bg-background"
                          >
                            <option value="Applied">Applied</option>
                            <option value="Interview Scheduled">Interview Scheduled</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Selected">Selected</option>
                          </select>
                        ) : (
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusClass(app.status)}`}>
                            {app.status}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 hidden lg:table-cell">
                        {editingId === app.id ? (
                          <input
                            type="text"
                            value={editData.location || ''}
                            onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                            className="w-full px-2 py-1 rounded border border-border bg-background"
                          />
                        ) : (
                          <span className="text-sm text-muted-foreground">{app.location}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 hidden sm:table-cell">
                        <span className="text-sm text-muted-foreground">
                          {new Date(app.appliedDate).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {editingId === app.id ? (
                            <>
                              <button
                                onClick={handleSaveEdit}
                                className="p-2 rounded-lg hover:bg-success/10 text-success transition-colors"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                onClick={handleCancelEdit}
                                className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => handleEdit(app)}
                                className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(app.id)}
                                className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredAndSorted.length)} of {filteredAndSorted.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="px-4 py-2 text-sm font-medium">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Applications;
