type IconProps = { className?: string };

const base = "h-full w-full";

export function Icon({ name, className }: { name: string; className?: string }) {
  const map: Record<string, (p: IconProps) => React.ReactElement> = {
    boot: BootIcon,
    tent: TentIcon,
    bike: BikeIcon,
    paw: PawIcon,
    users: UsersIcon,
    van: VanIcon,
    utensils: UtensilsIcon,
    heart: HeartIcon,
  };
  const Cmp = map[name] ?? BootIcon;
  return <Cmp className={className} />;
}

export const BootIcon = ({ className = base }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}
       strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M4 3h4v7l6 3 5 2v6H4z" />
    <path d="M8 10h4M4 17h16" />
  </svg>
);

export const TentIcon = ({ className = base }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}
       strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M12 3 3 19h18z" />
    <path d="m12 3 5 16M12 3 7 19M12 12l4 7M12 12l-4 7" />
  </svg>
);

export const BikeIcon = ({ className = base }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}
       strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <circle cx="5.5" cy="17" r="3.5" /><circle cx="18.5" cy="17" r="3.5" />
    <path d="M6 17 10 7h4l4 10M9 7h6" />
  </svg>
);

export const PawIcon = ({ className = base }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <ellipse cx="7" cy="8" rx="2" ry="2.7" /><ellipse cx="12" cy="6.4" rx="2" ry="2.9" />
    <ellipse cx="17" cy="8" rx="2" ry="2.7" />
    <path d="M12 11c3 0 5.5 2.4 5.5 5 0 2-1.7 3-3.4 3-1 0-1.5-.5-2.1-.5s-1.1.5-2.1.5C8.2 19 6.5 18 6.5 16c0-2.6 2.5-5 5.5-5Z" />
  </svg>
);

export const UsersIcon = ({ className = base }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}
       strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <circle cx="9" cy="8" r="3.2" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14.5A6.5 6.5 0 0 1 21.5 20" />
  </svg>
);

export const VanIcon = ({ className = base }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}
       strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M2 16V9a2 2 0 0 1 2-2h9l5 4h2a2 2 0 0 1 2 2v3" />
    <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
    <path d="M9 17h6M2 16h2M21 16h1" />
  </svg>
);

export const UtensilsIcon = ({ className = base }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}
       strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M6 2v7a2.5 2.5 0 0 0 5 0V2M8.5 9v13" />
    <path d="M17.5 2c-1.4 1.6-2 3.6-2 5.6V13h4V7.6c0-2-.6-4-2-5.6ZM17.5 13v9" />
  </svg>
);

export const HeartIcon = ({ className = base }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}
       strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M12 20.5S3.5 15.3 3.5 9.4A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8.5 2.1c0 5.9-8.5 11.1-8.5 11.1Z" />
  </svg>
);

export const WhatsAppIcon = ({ className = base }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.53 3.75 1.44 5.3L2 22.4l5.4-1.6a9.8 9.8 0 0 0 4.64 1.18h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.47 2 12.04 2Zm5.72 13.9c-.24.68-1.4 1.3-1.94 1.35-.5.05-1.13.07-1.82-.12a15.6 15.6 0 0 1-1.65-.62c-2.9-1.26-4.8-4.2-4.94-4.4-.15-.2-1.19-1.58-1.19-3.02s.75-2.14 1.02-2.44c.27-.3.58-.37.78-.37l.56.01c.18 0 .42-.07.66.5.24.6.83 2.03.9 2.18.08.15.12.32.02.52-.1.2-.15.32-.3.5-.14.17-.3.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.3 2.36 1.45.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.66-.15.27.1 1.7.8 1.98.95.3.15.48.22.55.34.07.13.07.72-.17 1.4Z" />
  </svg>
);

export const socialIcons: Record<string, (p: IconProps) => React.ReactElement> = {
  facebook: ({ className = base }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5h1.65V4.6c-.29-.04-1.27-.12-2.4-.12-2.38 0-4 1.45-4 4.11v2.3H7.6V14h2.7v8h3.2Z" />
    </svg>
  ),
  instagram: ({ className = base }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  ),
  tiktok: ({ className = base }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.5 2h-3v13.1a2.6 2.6 0 1 1-2.2-2.57v-3.05a5.65 5.65 0 1 0 5.2 5.62V9.16A6.7 6.7 0 0 0 20.5 10.4V7.3a3.9 3.9 0 0 1-4-3.9V2Z" />
    </svg>
  ),
  youtube: ({ className = base }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.75-1.77C18.28 5 12 5 12 5s-6.28 0-7.85.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.75 1.77C5.72 19 12 19 12 19s6.28 0 7.85-.43a2.5 2.5 0 0 0 1.75-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
    </svg>
  ),
};
