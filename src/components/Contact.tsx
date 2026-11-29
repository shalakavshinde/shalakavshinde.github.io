import { useState } from 'react';
import type { ContactInfo } from '../data/content';
import { Mail, Globe, MapPin, Copy, Check, ExternalLink, GraduationCap, FileText } from 'lucide-react';

interface ContactProps {
  contact: ContactInfo;
}

export const Contact: React.FC<ContactProps> = ({ contact }) => {
  const [emailCopied, setEmailCopied] = useState(false);

  const scholarUrl =
    contact.scholar ||
    'https://scholar.google.com/citations?user=NbHWfiMAAAAJ';

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(contact.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2500);
  };

  return (
    <section id="contact" className="bp bp--contact py-24 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-navy font-semibold tracking-wide uppercase">Get In Touch</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight sm:text-4xl text-ink">
            Let's Collaborate
          </p>
          <p className="mt-4 text-lg text-body leading-relaxed">
            Open to OEM partnerships, research collaborations, technical consulting, and speaking engagements across thermal spray technology and materials science.
          </p>
        </div>

        {/* 4 Interactive Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Email Card with Copy Option */}
          <div className="flex flex-col items-center p-6 bg-surface backdrop-blur-sm rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-navy-tint transition-all text-center group">
            <div className="p-3 bg-navy-tint rounded-xl text-navy mb-4 group-hover:scale-110 transition-transform">
              <Mail className="w-7 h-7" />
            </div>
            <h3 className="font-semibold text-ink text-lg mb-1">Email</h3>
            <p className="text-xs text-muted mb-3">Direct Correspondence</p>
            <p className="text-sm font-medium text-body break-all mb-4">{contact.email}</p>
            <div className="mt-auto w-full flex flex-col gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-navy text-surface hover:bg-ink transition-colors shadow-sm"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open Mail App</span>
              </a>
              <button
                type="button"
                onClick={copyEmailToClipboard}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-border bg-surface text-body hover:bg-navy-tint transition-colors"
                aria-label="Copy email address to clipboard"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-navy" />
                    <span className="text-navy font-semibold">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-muted" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn Card */}
          <a
            href={`https://linkedin.com/in/${contact.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-6 bg-surface backdrop-blur-sm rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-navy-tint transition-all text-center group"
          >
            <div className="p-3 bg-navy-tint rounded-xl text-navy mb-4 group-hover:scale-110 transition-transform">
              <Globe className="w-7 h-7" />
            </div>
            <h3 className="font-semibold text-ink text-lg mb-1">LinkedIn</h3>
            <p className="text-xs text-muted mb-3">Professional Network</p>
            <p className="text-sm font-semibold text-navy mb-4 group-hover:underline">
              Shalaka Shinde
            </p>
            <div className="mt-auto w-full">
              <span className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-navy-tint bg-navy-tint text-navy group-hover:bg-navy group-hover:text-surface transition-all">
                <span>Connect on LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>

          {/* Google Scholar Card */}
          <a
            href={scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-6 bg-surface backdrop-blur-sm rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-navy-tint transition-all text-center group"
          >
            <div className="p-3 bg-navy-tint rounded-xl text-navy mb-4 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-7 h-7" />
            </div>
            <h3 className="font-semibold text-ink text-lg mb-1">Google Scholar</h3>
            <p className="text-xs text-muted mb-3">Peer-Reviewed Papers</p>
            <p className="text-sm font-semibold text-navy mb-4 group-hover:underline">
              Citations & Indices
            </p>
            <div className="mt-auto w-full">
              <span className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-navy-tint bg-navy-tint text-navy group-hover:bg-navy group-hover:text-surface transition-all">
                <span>View Publications</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>

          {/* Download Resume Card */}
          <a
            href="/Shalaka_Shinde_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-6 bg-surface backdrop-blur-sm rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-navy-tint transition-all text-center group"
          >
            <div className="p-3 bg-navy-tint rounded-xl text-navy mb-4 group-hover:scale-110 transition-transform">
              <FileText className="w-7 h-7" />
            </div>
            <h3 className="font-semibold text-ink text-lg mb-1">Resume / CV</h3>
            <p className="text-xs text-muted mb-3">Complete Track Record</p>
            <p className="text-sm font-semibold text-navy mb-4 group-hover:underline">
              PDF Document
            </p>
            <div className="mt-auto w-full">
              <span className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-navy-tint bg-navy-tint text-navy group-hover:bg-navy group-hover:text-surface transition-all">
                <span>Download Resume</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        </div>

        {/* Location Indicator: Informative & clean */}
        <div className="flex items-center justify-center gap-2 text-sm text-body py-3 px-6 bg-navy-tint rounded-full max-w-fit mx-auto border border-border">
          <MapPin className="w-4 h-4 text-navy flex-shrink-0" />
          <span>
            Based in <strong className="text-ink">{contact.location}</strong> · Available for on-site & remote engagements worldwide
          </span>
        </div>
      </div>
    </section>
  );
};
