export type RepositoryLanguage = 'Vim script' | 'Shell';

export interface RepositoryItem {
  name: string;
  description: string;
  language: RepositoryLanguage;
  url: string;
}

export interface RepositoryGroup {
  id: 'vim-plugins' | 'cli-tools';
  title: string;
  items: readonly RepositoryItem[];
}

export const repositoryGroups: readonly RepositoryGroup[] = [
  {
    id: 'vim-plugins',
    title: 'Vim Plugins',
    items: [
      {
        name: 'gitU.vim',
        description: 'A Vim plugin for Git operations, written in Vim9 script.',
        language: 'Vim script',
        url: 'https://github.com/yasuhiroki/gitU.vim',
      },
      {
        name: 'github-actions-yaml.vim',
        description: 'Vim plugin for GitHub Actions (yaml file)',
        language: 'Vim script',
        url: 'https://github.com/yasuhiroki/github-actions-yaml.vim',
      },
      {
        name: 'circleci.vim',
        description: 'Vim plugin for CircleCI config yaml',
        language: 'Vim script',
        url: 'https://github.com/yasuhiroki/circleci.vim',
      },
    ],
  },
  {
    id: 'cli-tools',
    title: 'CLI Tools',
    items: [
      {
        name: 'tb',
        description: '"tb" is CLI tool to convert table from csv',
        language: 'Shell',
        url: 'https://github.com/yasuhiroki/tb',
      },
      {
        name: 'mask',
        description: 'mask some strings',
        language: 'Shell',
        url: 'https://github.com/yasuhiroki/mask',
      },
      {
        name: 'ywait',
        description: 'wait process',
        language: 'Shell',
        url: 'https://github.com/yasuhiroki/ywait',
      },
    ],
  },
];
