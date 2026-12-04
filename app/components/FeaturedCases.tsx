'use client';

import { BookMarked, Shuffle } from 'lucide-react';
import { useMemo, useState } from 'react';

import { caseFolder, caseTitle, daySeed, FEATURED_COUNT, pickFeatured } from '@/lib/featured';
import type { Document } from '../types';

interface FeaturedCasesProps {
  documents: Document[];
  /** Ask the copilot for a refresher on one document. */
  onAsk: (doc: Document) => void;
  /** True while an answer is on its way, or before the document list has loaded. */
  disabled: boolean;
}

/**
 * A few of the student's documents, picked afresh each day, as a reminder of past
 * topics. Clicking one asks for a refresher drawn only from that document.
 */
export default function FeaturedCases({ documents, onAsk, disabled }: FeaturedCasesProps) {
  const [seed, setSeed] = useState(() => daySeed(new Date()));
  const featured = useMemo(() => pickFeatured(documents, seed), [documents, seed]);

  return (
    <section className="p-4 border-b border-slate-200 bg-columbia-50/60">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-columbia-800">
          Featured Cases
        </h2>
        {documents.length > FEATURED_COUNT && (
          <button
            onClick={() => setSeed((s) => s + 1)}
            className="flex items-center gap-1 text-xs text-slate-500 hover:text-columbia-700 transition-colors"
            title="Show other cases"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle
          </button>
        )}
      </div>

      {featured.length === 0 ? (
        <p className="text-xs text-slate-500">
          Upload your cases and readings: a few will be featured here each day as a reminder.
        </p>
      ) : (
        <ul className="space-y-2">
          {featured.map((doc) => {
            const title = caseTitle(doc.filename);
            const folder = caseFolder(doc.filename);
            return (
              <li key={doc.id}>
                <button
                  onClick={() => onAsk(doc)}
                  disabled={disabled}
                  title={`Ask for a refresher on ${title}`}
                  className="w-full text-left flex gap-3 p-2.5 rounded-lg bg-white border border-slate-200 border-l-4 border-l-columbia-600 hover:border-columbia-300 hover:shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <BookMarked className="w-4 h-4 mt-0.5 flex-shrink-0 text-columbia-600" />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-slate-800 truncate">{title}</span>
                    <span className="block text-xs text-slate-500 truncate">
                      {folder ?? 'Ask for a refresher'}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
