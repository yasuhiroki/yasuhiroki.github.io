export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export const profile = {
  name: 'yasuhiroki',
  avatarUrl: 'https://avatars.githubusercontent.com/u/3108110?v=4&s=460',
  xUrl: 'https://x.com/duck_yasuhiroki',
} as const;

export const socialLinks: readonly SocialLink[] = [
  {
    label: 'GitHub',
    handle: 'github.com/yasuhiroki',
    url: 'https://github.com/yasuhiroki',
  },
  {
    label: 'X',
    handle: '@duck_yasuhiroki',
    url: 'https://x.com/duck_yasuhiroki',
  },
  {
    label: 'Blog',
    handle: 'yasuhiroki.hatenablog.com',
    url: 'https://yasuhiroki.hatenablog.com/',
  },
  {
    label: 'Zenn',
    handle: 'zenn.dev/yasuhiroki',
    url: 'https://zenn.dev/yasuhiroki',
  },
  {
    label: 'Qiita',
    handle: 'qiita.com/yasuhiroki',
    url: 'https://qiita.com/yasuhiroki',
  },
  {
    label: 'SpeakerDeck',
    handle: 'speakerdeck.com/yasuhiroki',
    url: 'https://speakerdeck.com/yasuhiroki/',
  },
];
