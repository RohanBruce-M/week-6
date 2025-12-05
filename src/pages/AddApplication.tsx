import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApplications, JobApplication } from '@/contexts/ApplicationsContext';
import { toast } from 'sonner';
import gsap from 'gsap';
import AnimatedPage from '@/components/AnimatedPage';
import { Building, Briefcase, MapPin, Calendar, FileText, Plus, CheckCircle } from 'lucide-react';

const AddApplication: React.FC = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    jobTitle: '',
    jobType: '' as JobApplication['jobType'] | '',
    status: '' as JobApplication['status'] | '',
    location: '',
    appliedDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { addApplication } = useApplications();
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (formRef.current) {
      const elements = formRef.current.querySelectorAll('.form-field');
      gsap.fromTo(elements,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, delay: 0.2, ease: 'power3.out' }
      );
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.jobTitle.trim()) newErrors.jobTitle = 'Job title is required';
    if (!formData.jobType) newErrors.jobType = 'Job type is required';
    if (!formData.status) newErrors.status = 'Status is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.appliedDate) newErrors.appliedDate = 'Applied date is required';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    addApplication({
      companyName: formData.companyName,
      jobTitle: formData.jobTitle,
      jobType: formData.jobType as JobApplication['jobType'],
      status: formData.status as JobApplication['status'],
      location: formData.location,
      appliedDate: formData.appliedDate,
      notes: formData.notes,
    });

    toast.success('Application added successfully!', {
      icon: <CheckCircle className="w-5 h-5 text-success" />,
    });
    navigate('/applications');
  };

  const inputClasses = (name: string) => `
    w-full px-4 py-3 rounded-xl bg-background border transition-all
    ${errors[name] ? 'border-destructive focus:ring-destructive/50' : 'border-border focus:ring-primary/50'}
    focus:outline-none focus:ring-2
  `;

  return (
    <AnimatedPage className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-primary/10 mb-4">
              <Plus className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-display text-3xl font-bold mb-2">Add New Application</h1>
            <p className="text-muted-foreground">Track a new job application</p>
          </div>

          {/* Form */}
          <div className="glass-card rounded-2xl p-8">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {/* Company Name */}
              <div className="form-field">
                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                  <Building className="w-4 h-4 text-muted-foreground" />
                  Company Name
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g., Google, Microsoft"
                  className={inputClasses('companyName')}
                />
                {errors.companyName && (
                  <p className="text-sm text-destructive mt-1">{errors.companyName}</p>
                )}
              </div>

              {/* Job Title */}
              <div className="form-field">
                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                  <Briefcase className="w-4 h-4 text-muted-foreground" />
                  Job Title
                </label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  placeholder="e.g., Frontend Developer"
                  className={inputClasses('jobTitle')}
                />
                {errors.jobTitle && (
                  <p className="text-sm text-destructive mt-1">{errors.jobTitle}</p>
                )}
              </div>

              {/* Two columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Job Type */}
                <div className="form-field">
                  <label className="block text-sm font-medium mb-2">Job Type</label>
                  <select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                    className={inputClasses('jobType')}
                  >
                    <option value="">Select Job Type</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </select>
                  {errors.jobType && (
                    <p className="text-sm text-destructive mt-1">{errors.jobType}</p>
                  )}
                </div>

                {/* Status */}
                <div className="form-field">
                  <label className="block text-sm font-medium mb-2">Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputClasses('status')}
                  >
                    <option value="">Select Status</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview Scheduled">Interview Scheduled</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Selected">Selected</option>
                  </select>
                  {errors.status && (
                    <p className="text-sm text-destructive mt-1">{errors.status}</p>
                  )}
                </div>
              </div>

              {/* Two columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Location */}
                <div className="form-field">
                  <label className="flex items-center gap-2 text-sm font-medium mb-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g., New York, NY"
                    className={inputClasses('location')}
                  />
                  {errors.location && (
                    <p className="text-sm text-destructive mt-1">{errors.location}</p>
                  )}
                </div>

                {/* Applied Date */}
                <div className="form-field">
                  <label className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    Applied Date
                  </label>
                  <input
                    type="date"
                    name="appliedDate"
                    value={formData.appliedDate}
                    onChange={handleChange}
                    className={inputClasses('appliedDate')}
                  />
                  {errors.appliedDate && (
                    <p className="text-sm text-destructive mt-1">{errors.appliedDate}</p>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="form-field">
                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  Notes (Optional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Add any additional notes..."
                  rows={4}
                  className={inputClasses('notes')}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="form-field w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Application
              </button>
            </form>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default AddApplication;
