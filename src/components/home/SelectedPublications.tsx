'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Publication } from '@/types/publication';

interface SelectedPublicationsProps {
  id: string;
  publications: Publication[];
  title?: string;
}

const TOPICS = [
  'Agentic Systems and Environments',
  'Tool-Using Agents',
  'Code and Repository Intelligence',
  'Multimodal and Visual Reasoning',
  'Healthcare and Biomedical AI',
  'Foundations and Representation Learning',
];

function topicOrder(topic: string) {
  const index = TOPICS.indexOf(topic);
  return index < 0 ? TOPICS.length : index;
}

type Grouping = 'topic' | 'year';

function groupPublications(publications: Publication[], by: Grouping) {
  const groups = new Map<string, Publication[]>();
  for (const pub of publications) {
    const key = by === 'year' ? String(pub.year) : pub.tags[0] || 'Other';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(pub);
  }
  if (by === 'year') {
    for (const papers of groups.values()) {
      papers.sort((a, b) => Number(b.month || 0) - Number(a.month || 0));
    }
  }
  return Array.from(groups).sort(([a], [b]) =>
    by === 'year' ? Number(b) - Number(a) : topicOrder(a) - topicOrder(b)
  );
}

function formatVenue(pub: Publication) {
  const venue = pub.venue || pub.journal || pub.conference;
  if (venue?.endsWith(` ${pub.year}`)) return venue;
  return [venue, pub.year].filter(Boolean).join(' · ');
}

function Authors({ pub }: { pub: Publication }) {
  const [expanded, setExpanded] = useState(false);
  const limit = Math.max(6, pub.authors.findIndex(a => a.isHighlighted) + 1);
  const visible = expanded ? pub.authors : pub.authors.slice(0, limit);
  return (
    <p className="authors">
      {visible.map((author, index) => (
        <span key={index}>
          {index > 0 && ', '}
          <span className={author.isHighlighted ? 'author-name' : undefined}>
            <span className={author.isCoAuthor ? 'underline underline-offset-4' : undefined}>{author.name}</span>
            {author.isCorresponding && <sup>†</sup>}
          </span>
        </span>
      ))}
      {pub.authors.length > limit && (
        <>
          {expanded ? ' ' : ', '}
          <button type="button" aria-expanded={expanded}
            aria-label={expanded ? 'Show fewer authors' : `Show all ${pub.authors.length} authors`}
            onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show fewer' : 'et al.'}
          </button>
        </>
      )}
    </p>
  );
}

export default function SelectedPublications({ id, publications, title = 'Selected work' }: SelectedPublicationsProps) {
  const [by, setBy] = useState<Grouping>('topic');
  return (
    <section id={id} className="publications">
      <div className="work-head">
        <h2 className="section-heading">{title}</h2>
        <div className="grouping" role="group" aria-label="Group publications">
          {(['topic', 'year'] as const).map(mode => (
            <button key={mode} type="button" aria-pressed={by === mode} onClick={() => setBy(mode)}>
              By {mode}
            </button>
          ))}
        </div>
      </div>
      {groupPublications(publications, by).map(([name, papers]) => (
        <div key={name} className="work-group">
          <h3>{name}</h3>
          <ul>
            {papers.map(pub => {
              const href = pub.doi ? `https://doi.org/${pub.doi}` : pub.url;
              return (
                <li key={pub.id} className="paper">
                  <h4>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {pub.title}<ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : pub.title}
                  </h4>
                  <Authors pub={pub} />
                  <p className="venue">{formatVenue(pub)}</p>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
