import {
  AlertCircle,
  BookOpen,
  Building2,
  CheckCircle2,
  FileText,
  GraduationCap,
  HelpCircle,
  Laptop,
  Send,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { getApiErrorMessage } from '../api/client';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Button } from '../components/ui/Button';
import { CareBot } from '../components/ui/CareBot';
import { COMPLAINT_CATEGORIES, COMPLAINT_PRIORITIES } from '../constants/complaints';
import { useToast } from '../context/ToastContext';

const CATEGORY_ICONS = {
  'IT & Technical Support': Laptop,
  Academics: GraduationCap,
  Hostel: Building2,
  Library: BookOpen,
  Infrastructure: Wrench,
  Administration: FileText,
  Other: HelpCircle,
};

const MAX_DESC_LENGTH = 2000;

export function SubmitComplaintPage() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [createdComplaint, setCreatedComplaint] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const { showToast } = useToast();

  const hasErrors = Object.values(errors).some(Boolean);
  const hasUnsavedInput = Boolean(title.trim() || category || description.trim());

  const validateField = (field, value) => {
    if (field === 'title') {
      return !value.trim() || value.trim().length < 5
        ? 'Complaint title is required (at least 5 characters).'
        : '';
    }
    if (field === 'category') {
      return !value ? 'Please select a complaint category.' : '';
    }
    if (field === 'description') {
      return !value.trim() || value.trim().length < 15
        ? 'Description is required (at least 15 characters).'
        : '';
    }
    return '';
  };

  const validateAll = () => {
    const nextErrors = {};
    const titleErr = validateField('title', title);
    const catErr = validateField('category', category);
    const descErr = validateField('description', description);
    if (titleErr) nextErrors.title = titleErr;
    if (catErr) nextErrors.category = catErr;
    if (descErr) nextErrors.description = descErr;
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validateAll();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/complaints', {
        title: title.trim(),
        category,
        priority,
        description: description.trim(),
      });
      setCreatedComplaint(res.data.complaint);
      showToast('Your complaint has been logged in the ledger.', 'success');
    } catch (err) {
      const msg = getApiErrorMessage(err, 'Failed to submit complaint. Please try again.');
      setSubmitError(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (hasUnsavedInput && !window.confirm('Discard your unsaved complaint draft?')) {
      return;
    }
    navigate('/student/dashboard');
  };

  if (createdComplaint) {
    return (
      <DashboardLayout
        title="Complaint Logged"
        breadcrumb="STUDENT / SUBMIT / CONFIRMED"
        role="student"
      >
        <div className="mx-auto max-w-2xl rounded-[14px] border border-[var(--sage)]/40 bg-[var(--surface)] p-8 text-center shadow-[var(--shadow-2)]">
          <div className="mx-auto flex justify-center">
            <CareBot size={64} mood="success" trackCursor />
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--sage)]/30 bg-[var(--sage)]/10 px-3 py-1 text-xs font-semibold text-[var(--sage)]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span data-testid="submit-success">Ticket {createdComplaint.complaintId}</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold text-[var(--paper)]">
            Your voice has been <em className="italic text-[var(--ember)]">heard</em>!
          </h2>
          <p className="mt-2 text-sm text-[var(--paper-dim)]">
            Your complaint was submitted successfully. We&apos;ll keep you posted as it moves through review.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={`/student/complaints/${createdComplaint._id}`}
              className="inline-flex min-h-[44px] items-center rounded-[8px] bg-[var(--ember)] px-5 py-2.5 text-sm font-semibold text-[#0E1210] hover:bg-[var(--ember-hover)]"
            >
              View Ticket
            </Link>
            <Link
              to="/student/complaints"
              className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[var(--line)] bg-[var(--ink-2)] px-5 py-2.5 text-sm font-medium text-[var(--paper)] hover:bg-[var(--surface-raised)]"
            >
              Go to My Complaints
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      title="Submit Complaint"
      subtitle="Something needs fixing? We're listening."
      breadcrumb="STUDENT / SUBMIT"
      role="student"
    >
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
        {/* Paper-Toned Letter Form Card */}
        <div className="rounded-[14px] border border-[#0E1210]/12 bg-[#F4EFE4] p-6 text-[#0E1210] shadow-[var(--shadow-2)] sm:p-8 lg:col-span-2">
          {submitError && (
            <div
              role="alert"
              data-testid="submit-error"
              className="mb-6 flex items-start gap-2.5 rounded-[8px] border border-[#C82333]/40 bg-[#C82333]/10 px-4 py-3 text-sm text-[#C82333]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <label htmlFor="complaint-title" className="block text-sm font-semibold text-[#0E1210]">
                Complaint Title <span aria-hidden="true" className="text-[#C82333]">*</span>
              </label>
              <input
                id="complaint-title"
                name="title"
                type="text"
                data-testid="complaint-title"
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'err-title' : undefined}
                value={title}
                onBlur={() => setErrors((prev) => ({ ...prev, title: validateField('title', title) }))}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
                }}
                placeholder="e.g., Wi-Fi router down in Block B 3rd Floor"
                className="mt-1.5 w-full min-h-[44px] rounded-[8px] border border-[#0E1210]/20 bg-white px-3.5 py-2.5 text-sm text-[#0E1210] placeholder-[#65716B] focus:border-[#D9531E] focus:ring-3 focus:ring-[#D9531E]/20 focus:outline-none"
                required
              />
              {errors.title && (
                <p id="err-title" role="alert" data-testid="error-title" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#C82333]">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{errors.title}</span>
                </p>
              )}
            </div>

            {/* Category Radio Tiles + Synchronized Select */}
            <div>
              <label htmlFor="complaint-category" className="block text-sm font-semibold text-[#0E1210]">
                Category <span aria-hidden="true" className="text-[#C82333]">*</span>
              </label>
              <div
                role="radiogroup"
                aria-label="Complaint Category"
                className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3"
              >
                {COMPLAINT_CATEGORIES.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat] || HelpCircle;
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setCategory(cat);
                        if (errors.category) setErrors((prev) => ({ ...prev, category: '' }));
                      }}
                      className={`flex min-h-[44px] items-center gap-2 rounded-[8px] border px-3 py-2 text-left text-xs font-medium transition-all ${
                        active
                          ? 'border-[#D9531E] bg-[#0E1210] text-[#F4EFE4]'
                          : 'border-[#0E1210]/15 bg-white text-[#3D4641] hover:border-[#0E1210]/35'
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#FF7A3D]' : 'text-[#65716B]'}`} />
                      <span className="truncate">{cat}</span>
                    </button>
                  );
                })}
              </div>

              <select
                id="complaint-category"
                name="category"
                data-testid="complaint-category"
                aria-invalid={Boolean(errors.category)}
                aria-describedby={errors.category ? 'err-category' : undefined}
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  if (errors.category) setErrors((prev) => ({ ...prev, category: '' }));
                }}
                className="mt-2.5 w-full min-h-[44px] rounded-[8px] border border-[#0E1210]/20 bg-white px-3.5 py-2 text-xs text-[#0E1210] focus:border-[#D9531E] focus:outline-none"
                required
              >
                <option value="">Or choose category from dropdown...</option>
                {COMPLAINT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              {errors.category && (
                <p id="err-category" role="alert" data-testid="error-category" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#C82333]">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{errors.category}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="complaint-priority" className="block text-sm font-semibold text-[#0E1210]">
                Priority Level <span aria-hidden="true" className="text-[#C82333]">*</span>
              </label>
              <select
                id="complaint-priority"
                name="priority"
                data-testid="complaint-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="mt-1.5 w-full min-h-[44px] rounded-[8px] border border-[#0E1210]/20 bg-white px-3.5 py-2.5 text-sm text-[#0E1210] focus:border-[#D9531E] focus:outline-none"
              >
                {COMPLAINT_PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="complaint-description" className="block text-sm font-semibold text-[#0E1210]">
                  Detailed Description <span aria-hidden="true" className="text-[#C82333]">*</span>
                </label>
                <span className="font-mono-code text-xs text-[#65716B]">
                  {description.length} / {MAX_DESC_LENGTH}
                </span>
              </div>
              <textarea
                id="complaint-description"
                name="description"
                rows={5}
                maxLength={MAX_DESC_LENGTH}
                data-testid="complaint-description"
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? 'err-description' : undefined}
                value={description}
                onBlur={() =>
                  setErrors((prev) => ({ ...prev, description: validateField('description', description) }))
                }
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (errors.description) setErrors((prev) => ({ ...prev, description: '' }));
                }}
                placeholder="Describe the location, impact, and any helpful details..."
                className="mt-1.5 w-full rounded-[8px] border border-[#0E1210]/20 bg-white px-3.5 py-2.5 text-sm text-[#0E1210] placeholder-[#65716B] focus:border-[#D9531E] focus:ring-3 focus:ring-[#D9531E]/20 focus:outline-none"
                required
              />
              {errors.description && (
                <p id="err-description" role="alert" data-testid="error-description" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#C82333]">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{errors.description}</span>
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[#0E1210]/12 pt-5">
              <button
                type="button"
                onClick={handleCancel}
                className="min-h-[44px] rounded-[8px] border border-[#0E1210]/25 px-4 py-2 text-sm font-medium text-[#0E1210] hover:bg-[#0E1210]/5"
              >
                Cancel
              </button>
              <Button
                type="submit"
                loading={submitting}
                data-testid="complaint-submit"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? 'Submitting...' : 'Submit Complaint'}</span>
              </Button>
            </div>
          </form>
        </div>

        {/* Sticky Live Draft Summary + CareBot */}
        <div className="lg:sticky lg:top-24 lg:self-start space-y-4">
          <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-1)]">
            <div className="flex items-center gap-3">
              <CareBot size={48} mood={hasErrors ? 'worried' : 'happy'} trackCursor />
              <div>
                <h2 className="font-display text-base font-semibold text-[var(--paper)]">
                  Live Ticket Draft
                </h2>
                <p className="text-xs text-[var(--paper-dim)]">
                  {hasErrors ? 'Check the highlighted fields.' : 'Ready when you are.'}
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-3 border-t border-[var(--line)] pt-4 text-xs">
              <div>
                <dt className="text-[var(--muted)]">Title</dt>
                <dd className="mt-0.5 font-medium text-[var(--paper)]">
                  {title.trim() || 'Untitled complaint'}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Category</dt>
                <dd className="mt-0.5 font-medium text-[var(--paper)]">
                  {category || 'Not selected'}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Priority</dt>
                <dd className="mt-0.5 font-medium text-[var(--ember)]">{priority}</dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Description length</dt>
                <dd className="mt-0.5 font-mono-code text-[var(--paper)]">
                  {description.trim().length} characters
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
