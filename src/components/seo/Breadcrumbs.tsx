/**
 * Breadcrumbs — visible + schema.org breadcrumb trail.
 * Renders a minimal breadcrumb bar beneath the navbar for every page section,
 * driven by the active section detected via IntersectionObserver.
 */
import { useEffect, useState } from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface Crumb {
  label: string;
  id: string;
}

const SECTION_CRUMBS: Crumb[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'community', label: 'Community' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Breadcrumbs() {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = SECTION_CRUMBS.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-10% 0px -80% 0px' }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const activeCrumb = SECTION_CRUMBS.find((c) => c.id === activeId);

  if (!activeCrumb) return null;

  /* Structured data for the crumb trail */
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mohitmundkeco.vercel.app/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: activeCrumb.label,
        item: `https://mohitmundkeco.vercel.app/#${activeCrumb.id}`,
      },
    ],
  };

  return (
    <>
      {/* Machine-readable breadcrumb JSON-LD (dynamic, updates as user scrolls) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Visible breadcrumb bar */}
      <nav
        aria-label="Breadcrumb"
        className="fixed top-16 left-0 right-0 z-30 pointer-events-none"
        style={{ height: '28px' }}
      >
        <div className="section-container h-full flex items-center">
          <ol
            className="flex items-center gap-1 text-xs pointer-events-auto"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
            itemScope
            itemType="https://schema.org/BreadcrumbList"
          >
            <li itemScope itemType="https://schema.org/ListItem" itemProp="itemListElement">
              <a
                href="#home"
                className="flex items-center gap-1 hover:opacity-80 transition-opacity"
                itemProp="item"
                aria-label="Home"
              >
                <Home size={10} />
                <span itemProp="name" style={{ display: 'none' }}>Home</span>
                <meta itemProp="position" content="1" />
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={10} />
            </li>
            <li itemScope itemType="https://schema.org/ListItem" itemProp="itemListElement">
              <a
                href={`#${activeCrumb.id}`}
                className="hover:opacity-80 transition-opacity capitalize"
                itemProp="item"
              >
                <span itemProp="name">{activeCrumb.label}</span>
              </a>
              <meta itemProp="position" content="2" />
            </li>
          </ol>
        </div>
      </nav>
    </>
  );
}
