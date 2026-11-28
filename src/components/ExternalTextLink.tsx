import type { ReactNode } from 'react';

// Inline text link to an external site: opens in a new tab and always shows a gold ↗.
// Styles live in index.css (.ext-link). The ↗ starts with a non-breaking space so it
// never wraps onto a line of its own after a long title.
export function ExternalTextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="ext-link">
      <span className="ext-link-text">{children}</span>
      <span className="ext-link-icon" aria-hidden="true">{' ↗'}</span>
    </a>
  );
}
