import {useState, type FormEvent} from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  ExternalLink,
  Eye,
  Github,
  Mail,
  Send,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  HERO_MEDIA,
  PROJECTS,
  SKILL_GROUPS,
  STUDENT_PROFILE,
  type CertificateItem,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

interface PortfolioSectionsProps {
  onSelectProject: (project: ProjectItem) => void;
  onSelectCertificate: (certificate: CertificateItem) => void;
}

const FILTER_OPTIONS: {value: ProjectCategory; label: string}[] = [
  {value: 'all', label: 'All Work'},
  {value: 'python', label: 'Python & Flask'},
  {value: 'web', label: 'Web Apps'},
  {value: 'ai', label: 'AI & Security'},
  {value: 'academic', label: 'Academic'},
  {value: 'tools', label: 'Tools'},
];

function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className,
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e7f1f8] via-[#f2f6f3] to-[#f8ebf0] p-6 text-center">
        <span
          className="italic text-[#354957]"
          style={{fontFamily: 'var(--font-display)', fontSize: '1.35rem'}}
        >
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function ProjectCard({
  project,
  onSelect,
  compact = false,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  compact?: boolean;
}) {
  return (
    <article
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2e7e4] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#c8d2ce] hover:shadow-[0_14px_36px_rgba(20,25,24,0.06)]"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        aria-label={`Preview ${project.title}`}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#eef3f1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
      >
        <ResilientImage
          src={project.image}
          alt={project.imageAlt}
          fallbackTitle={project.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className={`flex flex-1 flex-col ${compact ? 'p-6' : 'p-6 sm:p-7'}`}>
        <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#5c6a66]">
          <span className="font-mono tabular-nums">{project.number}</span>
          <span aria-hidden="true">·</span>
          <span>{project.categoryLabel}</span>
          {project.year && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </>
          )}
        </div>

        <h3
          onClick={() => onSelect(project)}
          className="mt-2.5 cursor-pointer font-medium italic tracking-[-0.01em] text-[#141918] transition-colors duration-150 group-hover:text-[#1f5675]"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: compact ? 'clamp(1.28rem, 1.8vw, 1.52rem)' : 'clamp(1.35rem, 2.2vw, 1.75rem)',
            lineHeight: 1.18,
          }}
        >
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.65] text-[#4a5753]">
          {project.summary}
        </p>

        {/* Clean unboxed technology line */}
        <p className="mt-5 text-[12.5px] leading-[1.6] text-[#5c6a66]">
          {project.stack.join(' · ')}
        </p>

        {/* Working action row: Preview modal + conditional GitHub / Live Demo links */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#edf0ee] pt-4 text-[13px]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="whitespace-nowrap inline-flex cursor-pointer items-center gap-1 font-semibold text-[#141918] transition-transform duration-150 hover:text-[#1f5675] group-hover:translate-x-0.5"
          >
            <span>Preview Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap inline-flex items-center gap-1 font-medium text-[#4a5753] transition-colors hover:text-[#141918]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap inline-flex items-center gap-1 font-medium text-[#4a5753] transition-colors hover:text-[#141918]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function PortfolioSections({
  onSelectProject,
  onSelectCertificate,
}: PortfolioSectionsProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const earlierProjects = PROJECTS.filter((p) => !p.featured);
  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDENT_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setSubmittedName(cleanName);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <div className="bg-[#f8faf9] text-[#141918]">
      {/* About & Academic Profile */}
      <section
        id="about"
        className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10 lg:py-28"
      >
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Column */}
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-2xl bg-[#e9efec] aspect-[3/4] lg:aspect-auto">
              <ResilientImage
                src={HERO_MEDIA.aboutDesk}
                alt="Sunlit developer desk overlooking green hills and cherry blossom branches"
                fallbackTitle={STUDENT_PROFILE.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Editorial Bio Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-[13px] font-medium text-[#566661]">
              About · Academic Profile
            </p>
            <h2
              className="mt-3 text-balance font-medium italic tracking-[-0.015em] text-[#141918]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.8vw, 3.15rem)',
                lineHeight: 1.08,
              }}
            >
              Learning deeply, building calmly, shipping work that works.
            </h2>

            <div className="mt-6 max-w-[62ch] space-y-4 text-[16px] leading-[1.72] text-[#3d4a46]">
              <p>
                I&apos;m <strong className="font-semibold text-[#141918]">{STUDENT_PROFILE.name}</strong>, a
                final-year <strong className="font-semibold text-[#141918]">{STUDENT_PROFILE.semester}</strong>{' '}
                student pursuing a <strong className="font-semibold text-[#141918]">{STUDENT_PROFILE.fullProgram}</strong>{' '}
                at <strong className="font-semibold text-[#141918]">{STUDENT_PROFILE.college}</strong>.
              </p>
              <p>
                My coursework and personal practice bridge clean interface engineering with
                core computer science foundations — data structures, relational databases,
                and structured problem solving. I care about writing readable code and
                designing calm, dependable web experiences that feel effortless on both
                desktop and mobile screens.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-[#141918] px-6 py-3 text-[14px] font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#26302d]"
              >
                <span>See Selected Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="whitespace-nowrap inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#cfd7d3] bg-white px-5 py-3 text-[14px] font-medium text-[#141918] transition-colors duration-150 hover:bg-[#f1f5f3]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-[#256b4d]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#566661]" aria-hidden="true" />
                    <span>{STUDENT_PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Clean full-width profile summary strip below the 2-column split */}
        <dl className="mt-16 grid grid-cols-1 gap-8 border-y border-[#dfe5e2] py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-[12.5px] text-[#5c6a66]">Full Name</dt>
            <dd className="mt-1.5 text-[16px] font-semibold text-[#141918]">
              {STUDENT_PROFILE.name}
            </dd>
          </div>
          <div>
            <dt className="text-[12.5px] text-[#5c6a66]">College</dt>
            <dd className="mt-1.5 text-[16px] font-semibold text-[#141918]">
              {STUDENT_PROFILE.college}
            </dd>
          </div>
          <div>
            <dt className="text-[12.5px] text-[#5c6a66]">Program</dt>
            <dd className="mt-1.5 text-[16px] font-semibold text-[#141918]">
              {STUDENT_PROFILE.program}
            </dd>
          </div>
          <div>
            <dt className="text-[12.5px] text-[#5c6a66]">Current Term</dt>
            <dd className="mt-1.5 text-[16px] font-semibold tabular-nums text-[#141918]">
              {STUDENT_PROFILE.semester} · Final Year
            </dd>
          </div>
        </dl>
      </section>

      {/* Selected Projects Showcase */}
      <section
        id="projects"
        className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 lg:py-24"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[13px] font-medium text-[#566661]">
              Projects · Python, Web &amp; Cybersecurity Builds
            </p>
            <h2
              className="mt-2.5 text-balance font-medium italic tracking-[-0.015em] text-[#141918]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
                lineHeight: 1.08,
              }}
            >
              Practical software crafted across semesters.
            </h2>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl bg-[#ebf0ee] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.value)}
                  className={`whitespace-nowrap cursor-pointer rounded-lg px-3 py-2 text-[12.5px] font-medium transition-all duration-150 sm:px-3.5 sm:text-[13px] ${
                    active
                      ? 'bg-white text-[#141918] shadow-sm'
                      : 'text-[#52605c] hover:text-[#141918]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {filter === 'all' ? (
          <>
            {/* Featured 3-Column Row: Lost & Found, BookNest, CyberGuard AI */}
            <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                  compact
                />
              ))}
            </div>

            {/* Existing Academic & Personal Builds preserved below */}
            <div className="mt-16 border-t border-[#e2e7e4] pt-12">
              <p className="mb-8 text-[13px] font-medium text-[#566661]">
                More Academic &amp; Personal Builds
              </p>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {earlierProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={onSelectProject}
                  />
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        )}
      </section>

      {/* Certifications Section */}
      <section
        id="certifications"
        className="border-t border-[#e2e7e4] bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#566661]">
              Certifications · Technical Training
            </p>
            <h2
              className="mt-2.5 text-balance font-medium italic tracking-[-0.015em] text-[#141918]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
                lineHeight: 1.08,
              }}
            >
              Foundational training &amp; verified coursework.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#e2e7e4] bg-[#f8faf9] transition-all duration-200 hover:border-[#c8d2ce] hover:shadow-[0_14px_36px_rgba(20,25,24,0.05)] md:grid-cols-12"
              >
                {/* Left panel: Actual certificate image when provided, otherwise clean minimal emblem */}
                <div className="flex items-center justify-center border-b border-[#e2e7e4] bg-gradient-to-br from-[#eef4f8] via-[#f6f9f7] to-[#f9f1f4] p-10 md:col-span-5 md:border-r md:border-b-0">
                  {cert.imageUrl ? (
                    <button
                      type="button"
                      onClick={() => onSelectCertificate(cert)}
                      aria-label={`Preview ${cert.course} certificate`}
                      className="group relative w-full cursor-pointer overflow-hidden rounded-xl border border-[#dfe5e2] bg-white shadow-sm"
                    >
                      <img
                        src={cert.imageUrl}
                        alt={cert.imageAlt || `${cert.course} certificate`}
                        referrerPolicy="no-referrer"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>
                  ) : (
                    <div className="flex flex-col items-center text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d6e1e8] bg-white text-[#24536e] shadow-sm">
                        <Award className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <p
                        className="mt-5 font-medium italic text-[#1e2d36]"
                        style={{fontFamily: 'var(--font-display)', fontSize: '1.35rem'}}
                      >
                        {cert.course}
                      </p>
                      <p className="mt-1.5 text-[12.5px] text-[#5c6a66]">
                        {cert.duration} · {cert.category}
                      </p>
                    </div>
                  )}
                </div>

                {/* Right panel: Strictly verified facts */}
                <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#5c6a66]">
                      <span>{cert.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{cert.duration}</span>
                    </div>

                    <h3
                      className="mt-2.5 font-medium italic tracking-[-0.015em] text-[#141918]"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)',
                        lineHeight: 1.12,
                      }}
                    >
                      {cert.course} Course
                    </h3>

                    <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.7] text-[#45534f]">
                      {cert.description}
                    </p>

                    <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#e2e7e4] pt-5 sm:grid-cols-3">
                      <div>
                        <dt className="text-[12px] text-[#5c6a66]">Course</dt>
                        <dd className="mt-1 text-[14.5px] font-semibold text-[#141918]">
                          {cert.course}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[12px] text-[#5c6a66]">Duration</dt>
                        <dd className="mt-1 text-[14.5px] font-semibold tabular-nums text-[#141918]">
                          {cert.duration}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[12px] text-[#5c6a66]">Category</dt>
                        <dd className="mt-1 text-[14.5px] font-medium text-[#141918]">
                          {cert.category}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {cert.imageUrl && (
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(cert)}
                        className="whitespace-nowrap inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#141918] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#26302d]"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Preview Certificate</span>
                      </button>
                    )}

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full border border-[#cfd7d3] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#141918] transition-colors hover:bg-[#f1f5f3]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Verify</span>
                      </a>
                    )}

                    {!cert.imageUrl && !cert.verificationUrl && (
                      <a
                        href="#contact"
                        className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full border border-[#cfd7d3] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#141918] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#f1f5f3]"
                      >
                        <span>Request Certificate Copy</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Core CSE Coursework */}
      <section
        id="skills"
        className="border-t border-[#e2e7e4] bg-[#f8faf9] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#566661]">
              Capabilities &amp; Coursework
            </p>
            <h2
              className="mt-2.5 text-balance font-medium italic tracking-[-0.015em] text-[#141918]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
                lineHeight: 1.08,
              }}
            >
              Technical foundation built across six semesters.
            </h2>
          </div>

          <div className="mt-14 divide-y divide-[#dfe5e2] border-t border-[#dfe5e2]">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.index}
                className="grid grid-cols-1 gap-6 py-9 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[13px] tabular-nums text-[#677671]">
                      {group.index}.
                    </span>
                    <h3
                      className="font-medium italic text-[#141918]"
                      style={{fontFamily: 'var(--font-display)', fontSize: '1.55rem', lineHeight: 1.2}}
                    >
                      {group.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-md pl-7 text-[14.5px] leading-[1.6] text-[#52605c]">
                    {group.description}
                  </p>
                </div>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 pl-7 sm:grid-cols-2 md:col-span-7 md:pl-0">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-[#e8ecea] pb-2 text-[15px] font-medium text-[#242f2c] sm:border-b-0 sm:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section
        id="education"
        className="border-t border-[#e2e7e4] bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#566661]">
              Education · {STUDENT_PROFILE.college}
            </p>
            <h2
              className="mt-2.5 text-balance font-medium italic tracking-[-0.015em] text-[#141918]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
                lineHeight: 1.08,
              }}
            >
              Diploma in Computer Science &amp; Engineering.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {EDUCATION_TIMELINE.map((entry) => (
              <div
                key={entry.period}
                className="flex flex-col justify-between rounded-2xl border border-[#e2e7e4] bg-[#f8faf9] p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#5c6a66]">
                    <span className="font-mono tabular-nums">{entry.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.stage}</span>
                  </div>

                  <h3
                    className="mt-3 font-medium italic text-[#141918]"
                    style={{fontFamily: 'var(--font-display)', fontSize: '1.45rem', lineHeight: 1.2}}
                  >
                    {entry.title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#475450]">
                    {entry.detail}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#e2e7e4] pt-4 text-[13px] font-medium text-[#2c3a36]">
                  {entry.institution}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="border-t border-[#e2e7e4] bg-[#f8faf9] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#566661]">Get in Touch</p>
              <h2
                className="mt-2.5 text-balance font-medium italic tracking-[-0.015em] text-[#141918]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.2rem)',
                  lineHeight: 1.06,
                }}
              >
                Let&apos;s build something thoughtful together.
              </h2>

              <p className="mt-5 max-w-md text-[15.5px] leading-[1.7] text-[#475450]">
                Whether you have an internship opportunity in Python development or
                cybersecurity, a collaborative project idea, or simply want to connect
                with a fellow developer from {STUDENT_PROFILE.college}, feel free to
                reach out.
              </p>

              <div className="mt-8 space-y-3 border-t border-[#dfe5e2] pt-6">
                <div className="text-[12.5px] text-[#5c6a66]">Direct Email</div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${STUDENT_PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#141918] underline decoration-[#cfd7d3] underline-offset-4 transition-colors hover:decoration-[#141918]"
                  >
                    <Mail className="h-4 w-4 text-[#52605c]" aria-hidden="true" />
                    <span>{STUDENT_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d6ddd9] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#141918] transition-colors hover:bg-[#f1f5f3]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#256b4d]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#e2e7e4] bg-white p-7 sm:p-9">
                {submittedName ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e5f3ec] text-[#226447]">
                      <Check className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3
                      className="mt-4 font-medium italic text-[#141918]"
                      style={{fontFamily: 'var(--font-display)', fontSize: '1.75rem'}}
                    >
                      Thank you, {submittedName}.
                    </h3>
                    <p className="mx-auto mt-2 max-w-sm text-[15px] leading-[1.6] text-[#4a5753]">
                      Your message has been captured locally for review. You can also
                      email me directly at {STUDENT_PROFILE.email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedName(null)}
                      className="mt-6 cursor-pointer rounded-full border border-[#cfd7d3] bg-[#f8faf9] px-5 py-2.5 text-[13.5px] font-medium text-[#141918] transition-colors hover:bg-[#eef2f0]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-medium text-[#2c3a36]"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="e.g. Aarav Sharma"
                          className="mt-1.5 w-full rounded-xl border border-[#d6ddd9] bg-[#f8faf9] px-4 py-3 text-[15px] text-[#141918] placeholder:text-[#86948f] transition-colors focus:border-[#2c6e91] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-medium text-[#2c3a36]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-[#d6ddd9] bg-[#f8faf9] px-4 py-3 text-[15px] text-[#141918] placeholder:text-[#86948f] transition-colors focus:border-[#2c6e91] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[13px] font-medium text-[#2c3a36]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your project, role, or question..."
                        className="mt-1.5 w-full resize-none rounded-xl border border-[#d6ddd9] bg-[#f8faf9] px-4 py-3 text-[15px] text-[#141918] placeholder:text-[#86948f] transition-colors focus:border-[#2c6e91] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-[13.5px] font-medium text-[#b42318]">
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-[12.5px] text-[#5c6a66]">
                        Responds via {STUDENT_PROFILE.email}
                      </span>
                      <button
                        type="submit"
                        className="whitespace-nowrap inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#141918] px-7 py-3 text-[14px] font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#26302d]"
                      >
                        <span>Send Message</span>
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#e2e7e4] bg-white py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-6 text-[13px] text-[#5c6a66] sm:flex-row sm:px-10">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="font-medium text-[#141918]">{STUDENT_PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{STUDENT_PROFILE.college}</span>
            <span aria-hidden="true">·</span>
            <span>{STUDENT_PROFILE.program} ({STUDENT_PROFILE.semester})</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href="#home" className="transition-colors hover:text-[#141918]">
              Top
            </a>
            <a href="#about" className="transition-colors hover:text-[#141918]">
              About
            </a>
            <a href="#projects" className="transition-colors hover:text-[#141918]">
              Projects
            </a>
            <a href="#certifications" className="transition-colors hover:text-[#141918]">
              Certifications
            </a>
            <a href="#contact" className="transition-colors hover:text-[#141918]">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
