import { socialConfig } from '../../config/social';
import { Instagram } from 'lucide-react';
export default function SocialLinks() {
  return <>{Object.entries(socialConfig).map(([platform, url]) => (
    <a key={platform} href={url} target="_blank" rel="noopener noreferrer" aria-label={platform === 'x' ? 'X' : platform} title={platform} className="w-11 h-11 rounded-xl border border-brand-teal-deep/50 flex items-center justify-center hover:bg-brand-teal-deep/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
      {platform === 'instagram' ? <Instagram size={22} aria-hidden="true" /> : <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d={platform === 'x' ? 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' : platform === 'tiktok' ? 'M16 0h3c.3 3 2 5 5 5v4c-2 0-4-.7-5-2v10a7 7 0 1 1-8-7v4a3 3 0 1 0 4 3V0z' : 'M12 0C4.5 0 1 4.8 1 12s3.5 12 11 12c6 0 10-3.1 10-8 0-3.3-1.8-5.5-5-6.5-.5-3-2.3-4.5-5-4.5-2.5 0-4.3 1.2-5.3 3l2 1.2C9.5 8 10.5 7.5 12 7.5c1.5 0 2.5.8 2.8 2.3-5-.3-8 1.7-8 5 0 2.7 2 4.2 4.8 4.2 3.3 0 5.5-2.4 5.7-6.7 1.5.7 2.3 2 2.3 3.7 0 3.5-3 5.5-7.6 5.5-6 0-8.5-3.8-8.5-9.5S6 2.5 12 2.5c4.5 0 7.2 2.1 8.3 6l2.4-.7C21.4 2.7 17.8 0 12 0zm2.9 12.2c-.1 3-1.3 4.3-3.3 4.3-1.5 0-2.4-.7-2.4-1.8 0-1.8 2-2.8 5.7-2.5z'}/></svg>}
    </a>
  ))}</>;
}
