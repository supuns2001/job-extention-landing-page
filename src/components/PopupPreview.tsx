import { useState } from 'react';

type JobCategory = 'IT' | 'Accounting' | 'Intern';
type FilterCategory = 'All' | JobCategory;

interface SampleJob {
  id: string;
  title: string;
  site: string;
  location: string;
  category: JobCategory;
}

const CATEGORIES: readonly FilterCategory[] = ['All', 'IT', 'Accounting', 'Intern'];

const SAMPLE_JOBS: readonly SampleJob[] = [
  {
    id: 'react-developer',
    title: 'React Developer',
    site: 'TopJobs.lk',
    location: 'Colombo',
    category: 'IT',
  },
  {
    id: 'associate-qa-engineer',
    title: 'Associate QA Engineer',
    site: 'Xpress.jobs',
    location: 'Remote',
    category: 'IT',
  },
  {
    id: 'accountant',
    title: 'Accountant',
    site: 'Jobseeker.lk',
    location: 'Kandy',
    category: 'Accounting',
  },
  {
    id: 'software-intern',
    title: 'Software Intern',
    site: 'Rooster.jobs',
    location: 'Colombo',
    category: 'Intern',
  },
  {
    id: 'audit-assistant',
    title: 'Audit Assistant',
    site: 'TimesJobs.lk',
    location: 'Galle',
    category: 'Accounting',
  },
];

export default function PopupPreview() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const filteredJobs =
    selectedCategory === 'All'
      ? SAMPLE_JOBS
      : SAMPLE_JOBS.filter((job) => job.category === selectedCategory);

  const countLabel =
    selectedCategory === 'All'
      ? `Showing ${filteredJobs.length} sample jobs across all categories`
      : `Showing ${filteredJobs.length} sample ${filteredJobs.length === 1 ? 'job' : 'jobs'} in ${selectedCategory}`;

  return (
    <section id="try-popup" aria-labelledby="try-popup-heading" className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-olive-text">
              INTERACTIVE PREVIEW
            </p>
            <h2
              id="try-popup-heading"
              className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl"
            >
              Try the popup before you install.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Click any category chip to preview how Job Alert LK filters your feed. The vacancies
              shown here are sample data — once installed, the real extension scans live listings
              across all five Sri Lankan job portals every 15 minutes.
            </p>
          </div>

          {/* Right column: popup mock */}
          <div className="lg:col-span-7">
            <div className="mx-auto w-full max-w-[540px] overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              {/* Popup header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft bg-paper px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brown text-cream"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                    </svg>
                  </span>
                  <span className="font-display text-lg font-bold tracking-tight text-ink">
                    Job Alert LK
                  </span>
                </div>
                <span className="rounded-full border border-line bg-sand-light px-3 py-1 text-xs font-semibold text-sand-text">
                  Sample data
                </span>
              </div>

              {/* Category chips */}
              <div className="border-b border-line-soft bg-cream px-5 py-4">
                <div
                  role="group"
                  aria-label="Filter sample jobs by category"
                  className="flex flex-wrap gap-2"
                >
                  {CATEGORIES.map((category) => {
                    const isSelected = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedCategory(category)}
                        className={[
                          'inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep',
                          isSelected
                            ? 'border-deep bg-deep text-cream'
                            : 'border-line bg-paper text-sand-text hover:bg-sand hover:text-ink',
                        ].join(' ')}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Filtered job list */}
              <div aria-live="polite" aria-atomic="false" className="p-5">
                <p className="mb-3 text-xs font-medium text-muted">{countLabel}</p>
                <ul className="space-y-3">
                  {filteredJobs.map((job) => (
                    <li
                      key={job.id}
                      className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-line-soft bg-paper p-4 transition-colors hover:border-line"
                    >
                      <div className="min-w-0">
                        <p className="text-base font-semibold leading-snug text-ink">{job.title}</p>
                        <p className="mt-1 text-sm text-muted">
                          {job.site} · {job.location}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-lg bg-sand px-2.5 py-1 text-xs font-semibold text-sand-text">
                        {job.category}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Popup footer note */}
              <div className="border-t border-line-soft bg-paper px-5 py-3">
                <p className="text-xs text-muted">
                  Sample listings for preview only. The Chrome extension checks live vacancies every
                  15 minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
