import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SocialAuthButtons from '../components/SocialAuthButtons';
import { signupUser, loginUser, AuthMethod, UserRole } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../hooks';

const passwordRules = [
  { id: 'length', label: 'At least 8 characters', test: (value: string) => value.length >= 8 },
  { id: 'uppercase', label: 'Contains uppercase letter', test: (value: string) => /[A-Z]/.test(value) },
  { id: 'number', label: 'Contains a number', test: (value: string) => /\d/.test(value) },
];

const roleOptions: Array<{
  id: UserRole;
  title: string;
  description: string;
  highlights: string[];
}> = [
  {
    id: 'student',
    title: 'Student',
    description: 'Join study circles, track prep journeys, and earn badges.',
    highlights: ['Focus years', 'Scholarship alerts', 'Mentor matching'],
  },
  {
    id: 'professor',
    title: 'Professor',
    description: 'Host research cohorts, review questions, and mentor talent.',
    highlights: ['Publish insights', 'Access analytics', 'Private faculty lounges'],
  },
  {
    id: 'alumni',
    title: 'Alumni',
    description: 'Stay connected with your campus and support learners.',
    highlights: ['Career stories', 'Alumni hubs', 'Give back'],
  },
  {
    id: 'industry',
    title: 'Industry Mentor',
    description: 'Share experience, run AMAs, and guide emerging builders.',
    highlights: ['Mentor board', 'Event hosting', 'Invite-only channels'],
  },
  {
    id: 'recruiter',
    title: 'Recruiter',
    description: 'Source top talent, launch hiring quests, and manage pipelines.',
    highlights: ['Talent pool', 'Shortlists', 'Job campaigns'],
  },
];

const interestOptions = [
  'AI & ML',
  'Product & UX',
  'Entrepreneurship',
  'Open Source',
  'Higher Studies',
  'Interview Prep',
  'Community Building',
  'Career Growth',
  'Wellness',
];

const skillSuggestions = [
  'Leadership',
  'Data Analysis',
  'Machine Learning',
  'Full-Stack Dev',
  'Public Speaking',
  'Research',
  'Design Thinking',
];

const steps = ['Role', 'Details', 'Preferences', 'Review'];

const SignUp: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  const [currentStep, setCurrentStep] = useState(0);
  const [role, setRole] = useState<UserRole | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [institution, setInstitution] = useState('');
  const [department, setDepartment] = useState('');
  const [program, setProgram] = useState('');
  const [currentYear, setCurrentYear] = useState('');
  const [graduationYear, setGraduationYear] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [institutionalEmail, setInstitutionalEmail] = useState('');
  const [verificationLink, setVerificationLink] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState('');
  const [mentorAvailability, setMentorAvailability] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const isLastStep = currentStep === steps.length - 1;

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const fail = (message: string) => {
    setLocalError(message);
    return false;
  };

  const validateStep = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        if (!role) return fail('Select how you would like to join the community');
        break;
      case 1:
        if (!fullName.trim()) return fail('Please enter your full name');
        if (!email.trim()) return fail('Please enter a valid email');
        if (!passwordRules.every((rule) => rule.test(password))) {
          return fail('Password does not meet requirements');
        }
        if (password !== confirmPassword) {
          return fail('Passwords do not match');
        }
        if (role === 'student') {
          if (!institution.trim()) return fail('Share your college or university');
          if (!department.trim()) return fail('What department are you part of?');
          if (!program.trim()) return fail('Add your branch/program');
          if (!currentYear.trim()) return fail('Tell us your current year/semester');
        }
        if (role === 'professor') {
          if (!institution.trim()) return fail('Enter your institution');
          if (!department.trim()) return fail('Share your department');
          if (!jobTitle.trim()) return fail('Share your designation/title');
          if (!experienceYears.trim()) return fail('How many years have you taught?');
        }
        if (role === 'alumni') {
          if (!institution.trim()) return fail('Share the institution you graduated from');
          if (!graduationYear.trim()) return fail('Add your graduation year');
          if (!company.trim()) return fail('Where are you working currently?');
        }
        if (role === 'industry') {
          if (!company.trim()) return fail('Tell us your company');
          if (!jobTitle.trim()) return fail('What role do you play?');
        }
        if (role === 'recruiter') {
          if (!company.trim()) return fail('Which organization do you represent?');
          if (!jobTitle.trim()) return fail('Add your title or focus area');
        }
        break;
      case 2:
        if (!interests.length) return fail('Select at least one interest or focus area');
        break;
      case 3:
        if (!acceptTerms) return fail('Please accept the terms & privacy policy');
        break;
      default:
        break;
    }
    setLocalError(null);
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handleBack = () => {
    setLocalError(null);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const toggleListItem = (
    value: string,
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setList((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleAddCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed]);
    }
    setCustomSkill('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateStep(currentStep)) return;
    if (!role) {
      setCurrentStep(0);
      return fail('Select how you would like to join the community');
    }

    dispatch(
      signupUser({
        fullName,
        email,
        password,
        role,
        profile: {
          institution,
          department,
          program,
          currentYear,
          graduationYear,
          company,
          jobTitle,
          experienceYears,
          interests,
          skills,
          mentorAvailability,
          verificationLink,
          institutionalEmail,
          linkedin,
        },
      })
    );
  };

  const handleSocialSignup = (provider: AuthMethod) => {
    if (!role) {
      setCurrentStep(0);
      return fail('Select a role before using instant access');
    }
    dispatch(
      loginUser({
        method: provider,
        email: `${provider}@questify.dev`,
        name: `${fullName || provider} Member`,
        role,
      })
    );
  };

  const renderRule = (ruleId: string, label: string, passed: boolean) => (
    <div key={ruleId} className="flex items-center gap-2 text-xs text-white/70">
      <span
        className={`h-2 w-2 rounded-full ${passed ? 'bg-emerald-400' : 'bg-white/30'}`}
      />
      {label}
    </div>
  );

  const renderRoleSpecificFields = () => {
    if (!role) return null;
    const baseClasses =
      'mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none';

    switch (role) {
      case 'student':
        return (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-white/70" htmlFor="institution">
                  College / University
                </label>
                <input
                  id="institution"
                  value={institution}
                  onChange={(event) => setInstitution(event.target.value)}
                  placeholder="National Institute of Technology"
                  className={baseClasses}
                />
              </div>
              <div>
                <label className="text-sm text-white/70" htmlFor="department">
                  Department
                </label>
                <input
                  id="department"
                  value={department}
                  onChange={(event) => setDepartment(event.target.value)}
                  placeholder="Computer Science"
                  className={baseClasses}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-white/70" htmlFor="program">
                  Branch / Program
                </label>
                <input
                  id="program"
                  value={program}
                  onChange={(event) => setProgram(event.target.value)}
                  placeholder="B.Tech - AI"
                  className={baseClasses}
                />
              </div>
              <div>
                <label className="text-sm text-white/70" htmlFor="currentYear">
                  Current year / semester
                </label>
                <input
                  id="currentYear"
                  value={currentYear}
                  onChange={(event) => setCurrentYear(event.target.value)}
                  placeholder="Year 3"
                  className={baseClasses}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-white/70" htmlFor="graduationYear">
                  Expected graduation
                </label>
                <input
                  id="graduationYear"
                  value={graduationYear}
                  onChange={(event) => setGraduationYear(event.target.value)}
                  placeholder="2026"
                  className={baseClasses}
                />
              </div>
              <div>
                <label className="text-sm text-white/70" htmlFor="institutionalEmail">
                  Institutional email (optional)
                </label>
                <input
                  id="institutionalEmail"
                  value={institutionalEmail}
                  onChange={(event) => setInstitutionalEmail(event.target.value)}
                  placeholder="you@college.edu"
                  className={baseClasses}
                />
              </div>
            </div>
          </div>
        );
      case 'professor':
        return (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-white/70" htmlFor="institution">
                  Institution
                </label>
                <input
                  id="institution"
                  value={institution}
                  onChange={(event) => setInstitution(event.target.value)}
                  placeholder="IIT Bombay"
                  className={baseClasses}
                />
              </div>
              <div>
                <label className="text-sm text-white/70" htmlFor="department">
                  Department
                </label>
                <input
                  id="department"
                  value={department}
                  onChange={(event) => setDepartment(event.target.value)}
                  placeholder="Mechanical Engineering"
                  className={baseClasses}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-white/70" htmlFor="jobTitle">
                  Designation
                </label>
                <input
                  id="jobTitle"
                  value={jobTitle}
                  onChange={(event) => setJobTitle(event.target.value)}
                  placeholder="Associate Professor"
                  className={baseClasses}
                />
              </div>
              <div>
                <label className="text-sm text-white/70" htmlFor="experienceYears">
                  Years of experience
                </label>
                <input
                  id="experienceYears"
                  value={experienceYears}
                  onChange={(event) => setExperienceYears(event.target.value)}
                  placeholder="10+"
                  className={baseClasses}
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-white/70" htmlFor="verificationLink">
                Verification link (faculty page / Google Scholar)
              </label>
              <input
                id="verificationLink"
                value={verificationLink}
                onChange={(event) => setVerificationLink(event.target.value)}
                placeholder="https://university.edu/faculty/you"
                className={baseClasses}
              />
            </div>
          </div>
        );
      case 'alumni':
        return (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-white/70" htmlFor="institution">
                  Alma mater
                </label>
                <input
                  id="institution"
                  value={institution}
                  onChange={(event) => setInstitution(event.target.value)}
                  placeholder="BITS Pilani"
                  className={baseClasses}
                />
              </div>
              <div>
                <label className="text-sm text-white/70" htmlFor="graduationYear">
                  Graduation year
                </label>
                <input
                  id="graduationYear"
                  value={graduationYear}
                  onChange={(event) => setGraduationYear(event.target.value)}
                  placeholder="2019"
                  className={baseClasses}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-white/70" htmlFor="company">
                  Current company
                </label>
                <input
                  id="company"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  placeholder="Stripe"
                  className={baseClasses}
                />
              </div>
              <div>
                <label className="text-sm text-white/70" htmlFor="jobTitle">
                  Role / Title
                </label>
                <input
                  id="jobTitle"
                  value={jobTitle}
                  onChange={(event) => setJobTitle(event.target.value)}
                  placeholder="Product Engineer"
                  className={baseClasses}
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-white/70" htmlFor="linkedin">
                LinkedIn / Portfolio
              </label>
              <input
                id="linkedin"
                value={linkedin}
                onChange={(event) => setLinkedin(event.target.value)}
                placeholder="https://linkedin.com/in/you"
                className={baseClasses}
              />
            </div>
          </div>
        );
      case 'industry':
        return (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-white/70" htmlFor="company">
                  Company
                </label>
                <input
                  id="company"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  placeholder="Google"
                  className={baseClasses}
                />
              </div>
              <div>
                <label className="text-sm text-white/70" htmlFor="jobTitle">
                  Role
                </label>
                <input
                  id="jobTitle"
                  value={jobTitle}
                  onChange={(event) => setJobTitle(event.target.value)}
                  placeholder="Senior Developer Advocate"
                  className={baseClasses}
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-white/70" htmlFor="experienceYears">
                Years of experience
              </label>
              <input
                id="experienceYears"
                value={experienceYears}
                onChange={(event) => setExperienceYears(event.target.value)}
                placeholder="8"
                className={baseClasses}
              />
            </div>
            <div>
              <label className="text-sm text-white/70" htmlFor="verificationLink">
                Public profile / website (optional)
              </label>
              <input
                id="verificationLink"
                value={verificationLink}
                onChange={(event) => setVerificationLink(event.target.value)}
                placeholder="https://you.dev"
                className={baseClasses}
              />
            </div>
          </div>
        );
      case 'recruiter':
        return (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-white/70" htmlFor="company">
                  Organization
                </label>
                <input
                  id="company"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  placeholder="Atlassian"
                  className={baseClasses}
                />
              </div>
              <div>
                <label className="text-sm text-white/70" htmlFor="jobTitle">
                  Title
                </label>
                <input
                  id="jobTitle"
                  value={jobTitle}
                  onChange={(event) => setJobTitle(event.target.value)}
                  placeholder="University Recruiting Lead"
                  className={baseClasses}
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-white/70" htmlFor="experienceYears">
                Years hiring students
              </label>
              <input
                id="experienceYears"
                value={experienceYears}
                onChange={(event) => setExperienceYears(event.target.value)}
                placeholder="5"
                className={baseClasses}
              />
            </div>
            <div>
              <label className="text-sm text-white/70" htmlFor="verificationLink">
                Company verification link
              </label>
              <input
                id="verificationLink"
                value={verificationLink}
                onChange={(event) => setVerificationLink(event.target.value)}
                placeholder="https://company.com/team/you"
                className={baseClasses}
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderPreferencesStep = () => (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-white/50">Interests</p>
        <p className="mt-1 text-sm text-white/60">
          We’ll personalize community recommendations based on these picks.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {interestOptions.map((option) => {
            const isActive = interests.includes(option);
            return (
              <button
                key={option}
                type="button"
                onClick={() => toggleListItem(option, setInterests)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  isActive
                    ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/50'
                    : 'bg-white/5 text-white/70 border border-white/10'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-white/50">Skills & superpowers</p>
        <p className="mt-1 text-sm text-white/60">Pick a few or add your own.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {skillSuggestions.map((skill) => {
            const isActive = skills.includes(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleListItem(skill, setSkills)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  isActive
                    ? 'bg-indigo-500/20 text-indigo-100 border border-indigo-400/50'
                    : 'bg-white/5 text-white/70 border border-white/10'
                }`}
              >
                {skill}
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex gap-3">
          <input
            type="text"
            value={customSkill}
            onChange={(event) => setCustomSkill(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                handleAddCustomSkill();
              }
            }}
            placeholder="Add custom skill"
            className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-purple-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAddCustomSkill}
            className="rounded-2xl border border-white/20 px-4 py-3 text-sm font-semibold text-white hover:border-white/40"
          >
            Add
          </button>
        </div>
        {!!skills.length && (
          <p className="mt-2 text-xs text-white/50">
            {skills.length} skill{skills.length > 1 ? 's' : ''} selected
          </p>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-white/30 bg-transparent accent-purple-500"
            checked={mentorAvailability}
            onChange={(event) => setMentorAvailability(event.target.checked)}
          />
          <span className="text-sm text-white">
            I’m open to mentoring, AMAs, or portfolio reviews.
          </span>
        </label>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
          <p className="font-semibold text-white">Speed up verification</p>
          <p className="mt-2 text-white/60">
            Link your professional profile or proof documents below to unlock invitation-only hubs
            faster.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-white/70" htmlFor="verificationLink">
            Verification link / proof
          </label>
          <input
            id="verificationLink"
            value={verificationLink}
            onChange={(event) => setVerificationLink(event.target.value)}
            placeholder="Institution page, portfolio, or proof doc"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm text-white/70" htmlFor="linkedinProfile">
            Professional profile
          </label>
          <input
            id="linkedinProfile"
            value={linkedin}
            onChange={(event) => setLinkedin(event.target.value)}
            placeholder="https://linkedin.com/in/you"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );

  const renderReviewStep = () => {
    const roleLabel = roleOptions.find((option) => option.id === role)?.title || '—';
    const summary = [
      { label: 'Role', value: roleLabel },
      { label: 'Name', value: fullName || '—' },
      { label: 'Email', value: email || '—' },
      { label: 'Institution', value: institution || '—' },
      { label: 'Department', value: department || '—' },
      { label: 'Program / Role', value: program || jobTitle || '—' },
      { label: 'Company', value: company || '—' },
      { label: 'Experience', value: experienceYears || '—' },
      { label: 'Mentor availability', value: mentorAvailability ? 'Yes' : 'Not yet' },
    ];

    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Profile summary</p>
          <dl className="mt-4 grid gap-3 text-sm text-white/80 md:grid-cols-2">
            {summary.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-white/40">{label}</dt>
                <dd className="text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Focus areas</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {interests.length ? (
              interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-100"
                >
                  {interest}
                </span>
              ))
            ) : (
              <span className="text-sm text-white/50">No interests selected</span>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.length ? (
              skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-indigo-400/40 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-100"
                >
                  {skill}
                </span>
              ))
            ) : (
              <span className="text-sm text-white/50">No skills added</span>
            )}
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-white/70">
          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={(event) => setAcceptTerms(event.target.checked)}
            className="h-4 w-4 rounded border-white/30 bg-transparent accent-purple-500"
          />
          I agree to the <span className="text-white">terms & privacy policy</span>
        </label>
      </div>
    );
  };

  const renderStepContent = () => {
    if (currentStep === 0) {
      return (
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-white/50">Role selection</p>
          <p className="text-sm text-white/60">
            Choose the path that best represents you. This helps us tailor onboarding, feeds, and
            permissions.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {roleOptions.map((option) => {
              const isActive = role === option.id;
              return (
                <button
                  type="button"
                  key={option.id}
                  onClick={() => setRole(option.id)}
                  className={`rounded-3xl border p-4 text-left transition ${
                    isActive
                      ? 'border-emerald-400/60 bg-emerald-500/10 shadow-lg'
                      : 'border-white/10 bg-white/5 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-white">{option.title}</p>
                    {isActive && <span className="text-xs text-emerald-300">Selected</span>}
                  </div>
                  <p className="mt-2 text-sm text-white/60">{option.description}</p>
                  <ul className="mt-3 space-y-1 text-xs text-white/50">
                    {option.highlights.map((highlight) => (
                      <li key={highlight}>• {highlight}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (currentStep === 1) {
      return (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-white/70" htmlFor="fullName">
                Full name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
                placeholder="Ada Lovelace"
              />
            </div>
            <div>
              <label className="text-sm text-white/70" htmlFor="signupEmail">
                Email address
              </label>
              <input
                id="signupEmail"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-white/70" htmlFor="signupPassword">
                Password
              </label>
              <input
                id="signupPassword"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
                placeholder="Create a strong password"
              />
            </div>
            <div>
              <label className="text-sm text-white/70" htmlFor="confirmPassword">
                Confirm password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
                placeholder="Repeat your password"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Password rules</p>
            <div className="mt-3 space-y-1">
              {passwordRules.map((rule) =>
                renderRule(rule.id, rule.label, rule.test(password))
              )}
            </div>
          </div>

          {renderRoleSpecificFields()}
        </div>
      );
    }

    if (currentStep === 2) {
      return renderPreferencesStep();
    }

    return renderReviewStep();
  };

  const renderProgress = () => (
    <div className="mt-6 flex flex-col gap-4">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/40">
        <span>Step {currentStep + 1} of {steps.length}</span>
        <span>{steps[currentStep]}</span>
      </div>
      <div className="flex gap-2">
        {steps.map((_, index) => (
          <span
            key={index}
            className={`h-2 flex-1 rounded-full ${
              index <= currentStep ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500' : 'bg-white/10'
            }`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 md:flex-row">
      <motion.section
        className="glass-panel flex-1 rounded-3xl border border-white/10 p-6 text-white shadow-2xl md:p-10"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-sm uppercase tracking-[0.3em] text-white/50">Create account</p>
        <h1 className="mt-2 text-3xl font-semibold md:text-4xl">Join Questify</h1>
        <p className="mt-4 text-sm text-white/60">
          Unlock multi-community access, live chat, and personalized learning journeys.
        </p>

        {renderProgress()}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {renderStepContent()}

          {(localError || error) && (
            <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {localError || error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
            {currentStep > 0 ? (
              <button
                type="button"
                onClick={handleBack}
                className="rounded-2xl border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-white/40"
              >
                Back
              </button>
            ) : (
              <span />
            )}
            {!isLastStep ? (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-2xl bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-glow transition hover:bg-white/20"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-glow transition hover:translate-y-[-2px] disabled:opacity-60"
              >
                {loading ? 'Creating account…' : 'Create account'}
              </button>
            )}
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-white/50">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-white">
            Sign in
          </Link>
        </p>
      </motion.section>

      <motion.section
        className="glass-panel flex-1 rounded-3xl border border-white/10 p-6 text-white shadow-2xl md:p-10"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/50">Instant access</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Bring your professional identity</h2>
            <p className="mt-2 text-sm text-white/60">
              Pick your role first, then continue with your favourite auth provider.
            </p>
          </div>
          <SocialAuthButtons onProvider={handleSocialSignup} disabled={loading || !role} />

          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-5 text-sm text-white/70">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">What you get</p>
            <ul className="mt-3 space-y-2">
              <li>• Role-aware dashboards & analytics</li>
              <li>• Gated lounges for mentors, professors, alumni, and recruiters</li>
              <li>• Smart routing of mentorship requests and community invites</li>
            </ul>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default SignUp;

