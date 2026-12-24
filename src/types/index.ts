// ============================================================
// TYPES - Single source of truth for all data shapes
// ============================================================

export type ProjectStatus = 'Completado' | 'En Progreso';

// Kinds of work a client can hire; 'Todos' is the unfiltered view
export type WorkType = 'Todos' | 'Sitios y landings' | 'Apps web' | 'Apps móviles' | 'Tiendas y pagos' | 'Backend y datos';

export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    status: ProjectStatus;
    tags: string[];
    githubUrl?: string; // omitted when the repository is private
    demoUrl?: string;
    demoLabel?: string; // button text when the link is not a website (a store page, a download); 'Ver sitio' by default
    caseStudy?: { note: string; role: string; did: string[] }; // short write-up for work without a public link, or made for someone else's business
    previews?: { desktop: string; mobile: string }; // WebP captures in /public/previews (960x600 and 390x844)
}

export interface TechProof {
    project: string;
    built: string; // what was built with this technology in that project
    url?: string;
    note?: string; // e.g. 'En desarrollo', 'Proyecto universitario'
}

export interface Technology {
    id: string;
    name: string;
    logo?: string; // file name in /public/logos; capabilities (SEO, tests...) use `icon` instead
    icon?: 'search' | 'shield' | 'bell';
    work: Exclude<WorkType, 'Todos'>[]; // the first one is the group it is listed under
    benefit: string; // what the client gets out of it
    proofs: TechProof[];
}

export interface NavItem {
    id: string;
    label: string;
    href: string;
}

export interface SocialLink {
    id: string;
    label: string;
    url: string;
    icon: 'github' | 'linkedin' | 'mail';
}

export interface PersonalInfo {
    name: string;
    firstName: string;
    lastName: string;
    roles: string[];
    bio: string[];
    tagline: string;
    location: string;
    email: string;
    phone?: string;
    githubUrl: string;
    linkedinUrl?: string;
    values: { icon: string; title: string; description: string }[];
}

export interface FilterOption<T extends string> {
    id: T;
    label: string;
    count: number;
}
