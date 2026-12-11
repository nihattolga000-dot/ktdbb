import { socialConfig } from '../data/config';

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const XIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.713 5.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3v6Z" fill="currentColor" stroke="none" />
  </svg>
);

const socials = [
  {
    name: 'Instagram',
    handle: '@tdb.kayserii',
    Icon: InstagramIcon,
    href: socialConfig.instagram,
  },
  {
    name: 'X (Twitter)',
    handle: '@tdbkayserii',
    Icon: XIcon,
    href: socialConfig.twitter,
  },
  {
    name: 'YouTube',
    handle: '@TDBKayseri',
    Icon: YouTubeIcon,
    href: socialConfig.youtube,
  },
];

export default function SocialMedia() {
  return (
    <section
      id="sosyal-medya"
      style={{
        background: 'var(--color-bg-card)',
        borderBottom: '1px solid var(--color-border)',
        padding: '5rem 0',
      }}
    >
      <div className="container-custom">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div
            className="editorial-eyebrow"
            style={{ justifyContent: 'center', marginBottom: '0.75rem' }}
          >
            Sosyal Medya
          </div>
          <h2 className="editorial-title">BİZİ TAKİP EDİN</h2>
          <p
            style={{
              marginTop: '0.75rem',
              color: 'var(--color-text-muted)',
              fontSize: '0.9rem',
            }}
          >
            Güncel haberler ve etkinlikler için sosyal medya hesaplarımızı takip edin.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 max-w-3xl mx-auto gap-4 sm:gap-5">
          {socials.map(({ name, handle, Icon, href }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3.5 px-6 py-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-primary)]/40 hover:bg-[#cc1616]/[0.06] hover:border-[#cc1616]/40 hover:-translate-y-1 transition-all duration-300 no-underline"
            >
              {/* Icon circle */}
              <div className="w-13 h-13 rounded-full bg-[#cc1616]/12 border border-[#cc1616]/25 flex items-center justify-center text-[#cc1616] group-hover:scale-105 transition-transform duration-300">
                <Icon />
              </div>

              <div className="text-center">
                <div className="font-['Oswald'] font-semibold text-[15px] text-[var(--color-text-primary)] tracking-[0.06em] uppercase">
                  {name}
                </div>
                <div className="text-xs text-[var(--color-text-muted)] mt-0.5">
                  {handle}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
