export interface CareerTimelineItem {
  type: 'career';
  sortKey: string;
  period: string;
  title: string;
  employmentType: string;
}

export interface TalkTimelineItem {
  type: 'talk';
  sortKey: string;
  date: string;
  title: string;
  url: string;
  place: string;
  placeUrl: string;
}

export type TimelineItem = CareerTimelineItem | TalkTimelineItem;

export interface ExperienceArea {
  category: string;
  items: readonly string[];
}

export const timelineItems: readonly TimelineItem[] = [
  {
    type: 'talk',
    sortKey: '2022-03-03',
    date: '2022/03/03',
    title: '自分に勉強させるには',
    url: 'https://speakerdeck.com/yasuhiroki/zi-fen-nimian-qiang-saseruniha',
    place: 'エンジニアの勉強法ハックLT- vol.7',
    placeUrl: 'https://connpass.com/dashboard/',
  },
  {
    type: 'talk',
    sortKey: '2022-02-02',
    date: '2022/02/02',
    title: 'シェルスクリプトをサーバーレスで cron したい',
    url: 'https://speakerdeck.com/yasuhiroki/sierusukuriputowosabaresude-cron-sitai',
    place: '自動化大好きエンジニアLT会 - vol.6',
    placeUrl: 'https://rakus.connpass.com/event/234230/',
  },
  {
    type: 'talk',
    sortKey: '2022-01-25',
    date: '2022/01/25',
    title: 'rails new コマンド',
    url: 'https://speakerdeck.com/yasuhiroki/rails-new-komando',
    place: '銀座Rails#41 LT',
    placeUrl: 'https://ginza-rails.connpass.com/event/234304/',
  },
  {
    type: 'talk',
    sortKey: '2021-05-27',
    date: '2021/05/27',
    title: '自動化を習慣化する',
    url: 'https://speakerdeck.com/yasuhiroki/zi-dong-hua-woxi-guan-hua-suru',
    place: '自動化大好きエンジニアLT会 - vol.3',
    placeUrl: 'https://rakus.connpass.com/event/211175/',
  },
  {
    type: 'talk',
    sortKey: '2019-10-16',
    date: '2019/10/16',
    title: 'GitHub Actions Parallel Testing',
    url: 'https://speakerdeck.com/yasuhiroki/github-actions-parallel-testing',
    place: 'GitHub Actions Meetup Tokyo β',
    placeUrl: 'https://gaugt.connpass.com/event/147220/',
  },
  {
    type: 'talk',
    sortKey: '2019-08-23',
    date: '2019/08/23',
    title: 'circleci.vim',
    url: 'https://speakerdeck.com/yasuhiroki/circleci-dot-vim',
    place: 'CircleCI User Community Meetup Tokyo #6',
    placeUrl: 'https://circleci.connpass.com/event/140666/',
  },
  {
    type: 'talk',
    sortKey: '2019-03-05',
    date: '2019/03/05',
    title: 'ベンチャー企業がCircleCIを選んだ理由と活用方法',
    url: 'https://speakerdeck.com/yasuhiroki/bentiyaqi-ye-gacircleciwoxuan-ndali-you-tohuo-yong-fang-fa',
    place: 'CircleCI User Community Meetup Tokyo #2',
    placeUrl: 'https://circleci.connpass.com/event/120371/',
  },
  {
    type: 'talk',
    sortKey: '2018-09-26',
    date: '2018/09/26',
    title: 'Rubyの正規表現を調べてみた',
    url: 'https://speakerdeck.com/yasuhiroki/rubyfalsezheng-gui-biao-xian-wodiao-betemita',
    place: 'Ebisu.rb #18',
    placeUrl: 'https://ebisurb.connpass.com/event/100874/',
  },
  {
    type: 'talk',
    sortKey: '2017-11-08',
    date: '2017/11/08',
    title: '開発者(個人)のためのJenkins 運用編',
    url: 'https://speakerdeck.com/yasuhiroki/kai-fa-zhe-ge-ren-falsetamefalsejenkins-yun-yong-bian',
    place: '第11回 Jenkins勉強会 LT',
    placeUrl: 'https://www.meetup.com/ja-JP/Tokyo-Jenkins-Area-Meetup/events/243902903/?eventId=243902903',
  },
  {
    type: 'talk',
    sortKey: '2017-10-07',
    date: '2017/10/07',
    title: 'シェル芸クワインの作り方',
    url: 'https://qiita.com/yasuhiroki/items/6623a82ba27391eaeacf',
    place: '第31回シェル芸勉強会',
    placeUrl: 'https://usptomo.doorkeeper.jp/events/65176',
  },
  {
    type: 'talk',
    sortKey: '2017-09-20',
    date: '2017/09/20',
    title: 'CircleCI 2.0 奮闘記',
    url: 'https://speakerdeck.com/yasuhiroki/circleci-meetup3-lt',
    place: 'CircleCI Meetup Tokyo #3',
    placeUrl: 'https://connpass.com/event/64629/',
  },
  {
    type: 'career',
    sortKey: '2017-09-01',
    period: '2017.09 – 現在',
    title: 'エーテンラボ株式会社',
    employmentType: '正社員',
  },
  {
    type: 'talk',
    sortKey: '2017-07-02',
    date: '2017/07/02',
    title: 'シェル芸術 <クワイン編>',
    url: 'https://qiita.com/yasuhiroki/items/7e66ffdca67e834f55a1',
    place: '第29回シェル芸勉強会',
    placeUrl: 'https://usptomo.doorkeeper.jp/events/61406',
  },
  {
    type: 'talk',
    sortKey: '2017-06-29',
    date: '2017/06/29',
    title: 'コードレビューの文化を少しずつ改善していった話',
    url: 'https://www.slideshare.net/yasuhirokiyota/ss-77375704',
    place: 'コード改善 meetup #3',
    placeUrl: 'https://kaizen.connpass.com/event/58894/',
  },
  {
    type: 'talk',
    sortKey: '2017-06-02',
    date: '2017/06/02',
    title: 'Elixir LT',
    url: 'https://yasuhiroki.github.io/elixir-lt/',
    place: 'Elixir入門者LT大会',
    placeUrl: 'https://beam-lang.connpass.com/event/51637/',
  },
  {
    type: 'talk',
    sortKey: '2017-03-18',
    date: '2017/03/18',
    title: '分身の術',
    url: 'https://www.slideshare.net/yasuhirokiyota/ss-73260442',
    place: 'Productivity Engineering - Forkwell Meetup #4',
    placeUrl: 'https://forkwell.connpass.com/event/51332/',
  },
  {
    type: 'talk',
    sortKey: '2016-11-10',
    date: '2016/11/10',
    title: 'コードレビューの文化を手探りで作っていった話',
    url: 'https://www.slideshare.net/yasuhirokiyota/ss-68577272',
    place: 'コード改善 meetup #2',
    placeUrl: 'https://kaizen.connpass.com/event/42118/',
  },
  {
    type: 'career',
    sortKey: '2012-03-01',
    period: '2012.03 – 2017.08',
    title: 'ソーバル株式会社',
    employmentType: '正社員',
  },
];

export const experienceAreas: readonly ExperienceArea[] = [
  {
    category: 'システム設計',
    items: [
      '機能追加・変更を実現するためのシステム構成設計',
      'クライアント・サーバーの I/F設計',
      'データ設計・テーブル設計',
      'バックエンドのアーキテクチャ設計',
      '仕様整理・システム・アーキテクチャ変更によるパフォーマンス改善',
      'API で実行していた処理の非同期化',
      'データ生成時の初期値設定タイミングをズラした処理の効率化',
    ],
  },
  {
    category: 'Ruby on Rails',
    items: [
      '200行を超えるテストコードがないメソッドのリファクタおよび機能追加',
      'RSpecのテストコードを追加とカバレッジ計測のCI化',
      'クラス設計の見直し ( なるべく Rails 標準の構成を維持して独自の設計思想の導入は避ける )',
      'CI/CD を導入しリリース作業を自動化',
      'Slack bot を自作し CLIやGUIでのリリース作業はゼロに',
    ],
  },
  {
    category: 'AWS',
    items: [
      'IAM の管理',
      'Route53 の管理',
      'VPC の再設計と移行',
      'CloudFormation もしくは AWS CDK による IaC の導入',
      'WAFやInspectorの導入と定常チェックの自動化',
      'Serverless もしくは AWS SAM を活用したサブシステムの構築とメインシステムへの結合',
    ],
  },
  {
    category: 'Android',
    items: [
      'Kotlin移行',
      'ViewModel の導入',
      'Activity/Fragment に集約されていた実装を ViewModel と Repository 層に分解',
      'AOSP の実装を参照しながらの不具合の根本原因特定と解消',
      'CI/CD を導入しリリース作業を自動化',
    ],
  },
  {
    category: 'MISC',
    items: [
      'ISO 27001 の取得と運用',
      '採用活動のためのイベント企画 (YouTubeライブによるmeetup開催)',
    ],
  },
];
