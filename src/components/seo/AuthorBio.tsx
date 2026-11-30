/**
 * AuthorBio — structured author biography section for SEO.
 * Renders an itemscope/itemtype Person microdata block + visible card
 * so Google can confirm authorship of this portfolio site.
 */
import { Github, Linkedin, Mail, MapPin, GraduationCap, Award } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';

export default function AuthorBio() {
  return (
    <section
      id="author"
      aria-label="About the author"
      itemScope
      itemType="https://schema.org/Person"
      style={{ background: 'var(--bg-primary)', padding: 'var(--section-padding) 0' }}
    >
      <div className="section-container">
        <div
          className="max-w-3xl mx-auto rounded-2xl p-8 md:p-10"
          style={{
            background: 'rgba(15,23,42,0.72)',
            border: '1px solid rgba(148,163,184,0.15)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <img
                src="/images/mohit-profile.webp"
                alt="Mohit Mundke — author photo"
                itemProp="image"
                className="w-20 h-20 rounded-2xl object-cover object-top"
                style={{ border: '2px solid rgba(99,102,241,0.4)' }}
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (target.src.indexOf('mohit-profile.jpg') === -1 && target.src.indexOf('mohit-avatar-fallback.svg') === -1) {
                    target.src = '/images/mohit-profile.jpg';
                  } else if (target.src.indexOf('mohit-avatar-fallback.svg') === -1) {
                    target.src = '/images/mohit-avatar-fallback.svg';
                  }
                }}
                loading="lazy"
                decoding="async"
                width={80}
                height={80}
              />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3 flex-1">
              {/* Name + role */}
              <div>
                <h2
                  className="text-xl font-bold"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
                  itemProp="name"
                >
                  {personalInfo.name}
                </h2>
                <p
                  className="text-sm mt-0.5"
                  style={{ color: 'var(--accent-blue-light)', fontFamily: 'var(--font-mono)' }}
                  itemProp="jobTitle"
                >
                  {personalInfo.title}
                </p>
              </div>

              {/* Bio */}
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
                itemProp="description"
              >
                {personalInfo.bio}
              </p>

              {/* Meta chips */}
              <div className="flex flex-wrap gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <span className="flex items-center gap-1">
                  <GraduationCap size={12} aria-hidden="true" />
                  <span itemProp="alumniOf">DYPCOEI Pune — B.Tech CSE (AI & Data Science), 2025–2029</span>
                </span>
                <span className="flex items-center gap-1">
                  <Award size={12} aria-hidden="true" />
                  <span>Google Student Ambassador — GID: 5314</span>
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} aria-hidden="true" />
                  <span itemProp="addressLocality">Pune, India</span>
                </span>
              </div>

              {/* Social links */}
              <div className="flex gap-3 mt-1">
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="Mohit Mundke on LinkedIn"
                  itemProp="sameAs"
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
                  style={{
                    background: 'rgba(10,102,194,0.12)',
                    border: '1px solid rgba(10,102,194,0.3)',
                    color: '#60a5fa',
                  }}
                >
                  <Linkedin size={12} /> LinkedIn
                </a>
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="Mohit Mundke on GitHub"
                  itemProp="sameAs"
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Github size={12} /> GitHub
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email Mohit Mundke"
                  itemProp="email"
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
                  style={{
                    background: 'rgba(99,102,241,0.1)',
                    border: '1px solid rgba(99,102,241,0.25)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Mail size={12} /> Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
