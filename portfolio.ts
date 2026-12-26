export type ThemeMode = 'dark' | 'light';

export type SocialPlatform = 'linkedin' | 'github' | 'facebook' | 'email';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  /** Leave empty ('') until you add your real URL or email address */
  url: string;
  /** Shown when the link has not been configured yet */
  placeholder: string;
}

export interface SummaryHighlight {
  label: string;
  value: string;
  detail: string;
  icon: 'graduation' | 'clock' | 'brain' | 'award';
}

export interface JourneyStep {
  title: string;
  subtitle: string;
  period: string;
  description: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  category: 'Degree' | 'Certification';
  /** Editable — do not invent institutions until confirmed */
  institution: string;
  /** Editable — replace with actual completion year */
  date: string;
  /** Editable — optional credential ID or verification note */
  credentialId: string;
  description: string;
  /** Set to e.g. '/images/certificates/ibm-data-science.jpg' once added */
  imagePath: string;
  /** Suggested filename shown inside placeholder UI */
  suggestedFile: string;
  /** Optional verification URL once ready */
  verifyUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  /** Editable — replace with verified tenure */
  dates: string;
  category: 'Data & AI' | 'Academic Leadership' | 'Education';
  summary: string;
  highlights: string[];
  isCurrentNote?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'bar-chart' | 'brain' | 'book';
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Data Analytics' | 'Artificial Intelligence' | 'Education & EdTech';
  statusLabel: string;
  description: string;
  techStack: string[];
  /** Set to e.g. '/images/projects/project-1.jpg' once added */
  imagePath: string;
  suggestedFile: string;
  /** Leave empty ('') until you add your real repository URL */
  githubUrl: string;
  /** Leave empty ('') until you add your real demo URL */
  liveUrl: string;
  isPlaceholder: boolean;
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  icon: 'brain' | 'database' | 'laptop' | 'microscope' | 'presentation' | 'compass';
}

export interface ContactConfig {
  heading: string;
  subheading: string;
  /** Replace with your real email address, e.g. 'name@domain.com' */
  email: string;
  emailPlaceholder: string;
  phone?: string;
  officeAddress?: string;
  residenceAddress?: string;
  locationLabel: string;
  /**
   * Optional Formspree endpoint (e.g. 'https://formspree.io/f/yourFormId').
   * Leave empty ('') to run in demo/validated preview mode with setup instructions.
   */
  formEndpoint: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    firstName: string;
    initials: string;
    title: string;
    positioning: string;
    tagline: string;
    greeting: string;
    heroIntro: string;
    /** Set to '/images/profile.jpg' once you add your portrait to public/images/ */
    profileImage: string;
    profileImageAlt: string;
  };
  cv: {
    label: string;
    filePath: string;
    downloadName: string;
    /** Switch to true after placing your PDF at public/cv/muhammad-haroon-cv.pdf */
    isAvailable: boolean;
  };
  navItems: NavItem[];
  socialLinks: SocialLink[];
  about: {
    paragraphs: string[];
    highlights: SummaryHighlight[];
    journey: JourneyStep[];
  };
  credentials: CredentialItem[];
  experience: ExperienceItem[];
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  interests: InterestItem[];
  contact: ContactConfig;
  footer: {
    note: string;
  };
}
