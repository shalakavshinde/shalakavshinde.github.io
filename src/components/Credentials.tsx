import { useState } from 'react';
import type { Publication, Award, Education, Service } from '../data/content';
import { FileText, Trophy, GraduationCap, Users } from 'lucide-react';
import { ExternalTextLink } from './ExternalTextLink';
import OlympiadsCard from './OlympiadsCard';
import CoatingFailureTallIllustration from './CoatingFailureTallIllustration';
import AwardsStackIllustration from './AwardsStackIllustration';
import EducationLogosIllustration from './EducationLogosIllustration';
import ServiceIllustration from './ServiceIllustration';

type Tab = 'publications' | 'awards' | 'education' | 'service';

// Illustration shown beside each tab's content (xl screens only)
// scrollsWithList: the drawing is taller than the screen, so it isn't sticky or height-capped
// fullWidth: the drawing fills the column width (w-full h-auto) but stays sticky
const tabIllustrations: { tab: Tab; Illustration: React.FC<{ className?: string }>; scrollsWithList?: boolean; fullWidth?: boolean }[] = [
  { tab: 'publications', Illustration: CoatingFailureTallIllustration, scrollsWithList: true },
  { tab: 'awards', Illustration: AwardsStackIllustration, fullWidth: true },
  { tab: 'education', Illustration: EducationLogosIllustration },
  { tab: 'service', Illustration: ServiceIllustration, fullWidth: true },
];

interface CredentialsProps {
  publications: Publication[];
  awards: Award[];
  education: Education[];
  serviceList: Service[];
}

export const Credentials: React.FC<CredentialsProps> = ({ publications, awards, education, serviceList }) => {
  const [activeTab, setActiveTab] = useState<Tab>('publications');
  const activeScrolls = tabIllustrations.find((t) => t.tab === activeTab)?.scrollsWithList ?? false;
  // Newest first; within the same year, most-cited first
  const sortedPublications = [...publications].sort((a, b) => Number(b.year) - Number(a.year) || b.citations - a.citations);

  return (
    <section id="credentials" className="bp bp--grid py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-navy font-semibold tracking-wide uppercase">Evidence of Excellence</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-ink sm:text-4xl">
            Track Record & Credibility
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-border pb-px">
          <button
            onClick={() => setActiveTab('publications')}
            className={`px-4 py-3 font-medium text-sm rounded-t-lg transition-colors flex items-center gap-2 ${activeTab === 'publications' ? 'bg-navy-tint text-navy border-b-2 border-navy' : 'text-muted hover:text-body hover:bg-navy-tint'}`}
          >
            <FileText className="w-4 h-4" /> Publications
          </button>
          <button
            onClick={() => setActiveTab('awards')}
            className={`px-4 py-3 font-medium text-sm rounded-t-lg transition-colors flex items-center gap-2 ${activeTab === 'awards' ? 'bg-navy-tint text-navy border-b-2 border-navy' : 'text-muted hover:text-body hover:bg-navy-tint'}`}
          >
            <Trophy className="w-4 h-4" /> Awards
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`px-4 py-3 font-medium text-sm rounded-t-lg transition-colors flex items-center gap-2 ${activeTab === 'education' ? 'bg-navy-tint text-navy border-b-2 border-navy' : 'text-muted hover:text-body hover:bg-navy-tint'}`}
          >
            <GraduationCap className="w-4 h-4" /> Education
          </button>
          <button
            onClick={() => setActiveTab('service')}
            className={`px-4 py-3 font-medium text-sm rounded-t-lg transition-colors flex items-center gap-2 ${activeTab === 'service' ? 'bg-navy-tint text-navy border-b-2 border-navy' : 'text-muted hover:text-body hover:bg-navy-tint'}`}
          >
            <Users className="w-4 h-4" /> Service
          </button>
        </div>

        <div className="xl:grid xl:grid-cols-[1fr_23%] xl:items-stretch xl:gap-10">
          {/* Block wrapper so the content keeps its full max-w-4xl width inside the grid cell */}
          <div>
        <div className="max-w-4xl mx-auto">
          {activeTab === 'publications' && (
            <div className="space-y-6">
              {sortedPublications.map((pub) => (
                <div key={pub.id} className="p-6 rounded-xl border border-border hover:border-navy-tint transition-colors bg-background">
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <h4 className="text-lg font-bold text-ink">
                      {pub.link ? <ExternalTextLink href={pub.link}>{pub.title}</ExternalTextLink> : pub.title}
                    </h4>
                    <span className="px-2 py-1 rounded text-xs font-semibold bg-navy-tint text-body whitespace-nowrap shrink-0">{pub.year}</span>
                  </div>
                  <p className="text-body mb-2">{pub.authors}</p>
                  <p className="text-sm text-muted font-medium">
                    <span className="text-navy">{pub.journal}</span> • {pub.details}
                  </p>
                  {pub.awards && pub.awards.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {pub.awards.map((award, idx) => (
                        <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface text-gold-text">
                          {award}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'awards' && (
            <div className="space-y-6">
              {awards.map((award) => (
                <div key={award.id} className="flex gap-6 p-6 rounded-xl border border-border bg-background items-start">
                  <div className="bg-navy-tint text-navy p-3 rounded-lg shrink-0">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-3 mb-1">
                      <h4 className="text-lg font-bold text-ink">{award.title}</h4>
                      <span className="px-2 py-1 rounded text-xs font-semibold bg-navy-tint text-body whitespace-nowrap shrink-0">{award.year}</span>
                    </div>
                    <p className="text-body">{award.description}</p>
                  </div>
                </div>
              ))}
              <OlympiadsCard />
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div key={idx} className="p-6 rounded-xl border border-border bg-background">
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <h4 className="text-lg font-bold text-ink">
                      {edu.degreeLink ? <ExternalTextLink href={edu.degreeLink}>{edu.degree}</ExternalTextLink> : edu.degree}
                    </h4>
                    <span className="px-2 py-1 rounded text-xs font-semibold bg-navy-tint text-body whitespace-nowrap shrink-0">{edu.period}</span>
                  </div>
                  <p className={`text-navy font-medium ${edu.affiliation ? 'mb-1' : 'mb-3'}`}>{edu.institution}</p>
                  {edu.affiliation && (
                    <p className="mb-3 text-body font-medium">
                      <ExternalTextLink href={edu.affiliation.link}>{edu.affiliation.name}</ExternalTextLink>
                    </p>
                  )}
                  <p className="text-body">{edu.details}</p>
                  {edu.dissertation && (
                    <p className="text-body mt-1">
                      Dissertation:{' '}
                      <em>
                        {edu.dissertationLink ? (
                          <ExternalTextLink href={edu.dissertationLink}>{edu.dissertation}</ExternalTextLink>
                        ) : (
                          edu.dissertation
                        )}
                      </em>
                      {edu.dissertationNote && <span className="block">{edu.dissertationNote}</span>}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'service' && (
            <div className="space-y-6">
              {serviceList.map((service, idx) => (
                <div key={idx} className="p-6 rounded-xl border border-border bg-background">
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <h4 className="text-lg font-bold text-ink">{service.role}</h4>
                    <span className="px-2 py-1 rounded text-xs font-semibold bg-navy-tint text-body whitespace-nowrap shrink-0">{service.years}</span>
                  </div>
                  <p className="text-navy font-medium mb-2">{service.organization}</p>
                  <p className="text-body">{service.details}</p>
                </div>
              ))}
            </div>
          )}
        </div>
          </div>

          {/* Column stretches to the tab content's height; the sticky illustration stays in flow,
              so the row is never shorter than the drawing (short tabs can't overflow the section). */}
          <div className="hidden xl:block relative">
            {/* Blueprint rail along the column's left edge (between content and drawing), ending in a gold ring */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-px">
              <div className="blueprint-rail absolute inset-x-0 top-0 bottom-2" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border-[1.4px] border-gold bg-surface" />
            </div>
            {/* Sticky (top = nav 64px + 24px) unless the active drawing is taller than the screen
                and scrolls with its list. Only the active drawing is in flow, so the column's height
                follows it; inactive drawings sit on top of it (absolute) while they fade out. */}
            <div className={`relative pl-5 ${activeScrolls ? '' : 'sticky top-[88px]'}`}>
              {tabIllustrations.map(({ tab, Illustration, scrollsWithList, fullWidth }) => {
                const active = activeTab === tab;
                return (
                  <div
                    key={tab}
                    aria-hidden={active ? undefined : true}
                    className={`flex justify-center items-start motion-safe:transition-[opacity,transform] motion-safe:duration-[250ms] motion-safe:ease-out ${active ? 'relative opacity-100' : 'absolute left-5 right-0 top-0 opacity-0 pointer-events-none motion-safe:translate-y-1.5'}`}
                  >
                    <Illustration
                      className={
                        scrollsWithList || fullWidth
                          ? 'w-full h-auto'
                          : /* Height capped to the viewport below the nav (64px + 48px); aspect ratio preserved */
                            'w-auto h-auto max-w-full max-h-[calc(100vh-112px)]'
                      }
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
