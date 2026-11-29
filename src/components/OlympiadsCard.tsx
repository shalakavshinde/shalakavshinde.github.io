import { useState } from "react";
import { Medal } from "lucide-react";

type Rank = { mark: string; title: string; org: string; year: string; note?: string };

const ranks: Rank[] = [
  { mark: "AIR 2", title: "National Mathematics Talent Contest", org: "AMTI", year: "2009", note: "All India Rank (AIR) 2" },
  { mark: "AIR 21", title: "National Interactive Maths Olympiad", org: "EduHeal", year: "2007", note: "All India Rank (AIR) 21" },
  { mark: "AIR 97", title: "KVPY Fellowship", org: "DST, Govt. of India", year: "2010", note: "All India Rank (AIR) 97" },
  { mark: "Top 1%", title: "National Std. Exam in Astronomy (Jr)", org: "IAPT", year: "2008" },
  { mark: "Top 1%", title: "National Std. Exam in Junior Science", org: "IAPT", year: "2008" },
  { mark: "Gold", title: "Maharashtra Science Olympiad (NETS)", org: "MKCL", year: "2010" },
  { mark: "Gold", title: "Dr Homi Bhabha Bal-Vaidnyanik", org: "GBSTA", year: "2009" },
  { mark: "Silver", title: "Maharashtra Junior Science Olympiad", org: "MKCL", year: "2009" },
  { mark: "Rank 7B", title: "National Maths Talent Competition", org: "AMTI · Sub-junior", year: "2006" },
  { mark: "AIR 125", title: "National Interactive Science Olympiad", org: "EduHeal", year: "2007", note: "All India Rank (AIR) 125" },
  { mark: "Scholar", title: "All India Talent Search", org: "ICEF", year: "2007" },
  { mark: "High Dist.", title: "Intl. Assessment in Mathematics", org: "UNSW, Australia", year: "2006" },
  { mark: "Rank 1", title: "Vidarbha Talent Search", org: "Prize: family's first laptop", year: "2005" },
];

const VISIBLE = 6;

export default function OlympiadsCard() {
  const [open, setOpen] = useState(false);
  const shown = open ? ranks : ranks.slice(0, VISIBLE);

  return (
    <div className="flex gap-6 p-6 rounded-xl border border-border bg-background items-start">
      <div className="bg-navy-tint text-navy p-3 rounded-lg shrink-0">
        <Medal className="w-6 h-6" aria-hidden="true" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-3 mb-1">
          <h4 className="text-lg font-bold text-ink">Olympiads &amp; National Ranks</h4>
          <span className="px-2 py-1 rounded text-xs font-semibold bg-navy-tint text-body whitespace-nowrap shrink-0">2005–2010</span>
        </div>
        <p className="text-body">
          13 national and state distinctions in mathematics, science and astronomy, including
          All India Rank 2 and two national top-1% finishes.
        </p>
        <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {shown.map((r) => (
            <li key={r.title} className="flex items-center gap-3">
              <span className="w-[72px] shrink-0 rounded bg-navy-tint py-1.5 text-center text-[13px] font-bold text-navy">{r.mark}</span>
              <span className="min-w-0 leading-snug">
                <span className="block text-sm font-semibold text-ink">{r.title}</span>
                <span className="text-xs text-muted">
                  {r.org} {r.year}
                  {r.note && <> | {r.note}</>}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
          className="mt-4 text-sm font-semibold text-navy hover:underline">
          {open ? "Show fewer" : `Show all ${ranks.length} →`}
        </button>
      </div>
    </div>
  );
}
