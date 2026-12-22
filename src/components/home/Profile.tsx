'use client';

import Image from 'next/image';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { Github, GraduationCap, Linkedin, Mail, MapPin } from 'lucide-react';
import type { SiteConfig } from '@/lib/config';

interface ProfileProps {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
}

export default function Profile({ author, social }: ProfileProps) {
  const links = [
    { label: 'Google Scholar', url: social.google_scholar, Icon: GraduationCap },
    { label: 'GitHub', url: social.github, Icon: Github },
    { label: 'LinkedIn', url: social.linkedin, Icon: Linkedin },
    { label: 'Location', url: social.location_url, Icon: MapPin },
  ];

  return (
    <aside className="profile-sidebar" aria-label={author.name}>
      <div className="profile">
        <Image src={author.avatar} alt={author.name} width={256} height={256} className="portrait" priority />
        <h1>{author.name}</h1>
        <Image src="/signature.png" alt="" width={820} height={609} className="signature" />
        <div className="contact-links">
          {social.email && (
            <Popover className="relative">
              <PopoverButton className="contact-link" aria-label="Email" title="Email">
                <Mail aria-hidden="true" />
              </PopoverButton>
              <PopoverPanel anchor={{ to: 'bottom', gap: 6, padding: 12 }} className="email-panel">
                <a href={`mailto:${social.email}`}>
                  <Mail size={16} aria-hidden="true" /> {social.email}
                </a>
              </PopoverPanel>
            </Popover>
          )}
          {links.map(({ label, url, Icon }) => url && (
            <a key={label} className="contact-link" href={url} title={label}
              aria-label={label} target="_blank" rel="noopener noreferrer">
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      {social.github && (
        <a className="github-stats" href={social.github} target="_blank" rel="noopener noreferrer">
          <Image
            src="https://raw.githubusercontent.com/ImYangC7/Repo-recorder/main/generated/overview.svg"
            alt={`${author.name}’s GitHub statistics`}
            width={360}
            height={210}
            unoptimized
          />
        </a>
      )}
    </aside>
  );
}
