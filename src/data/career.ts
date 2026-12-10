// トップの「Career」に載せる経歴．節目になる出来事だけを載せ，日々の開発はWorksとLogに任せる．
export type CareerItem = {
  year: string; // 大きく表示する年
  month?: string; // 年の横に小さく表示する月や期間
  kind: 'cert' | 'work' | 'research';
  title: string;
  note?: string;
};

export const kindLabel = { cert: 'License', work: 'Work', research: 'Research' } as const;

export const career: CareerItem[] = [
  { year: '2022', month: '.10', kind: 'cert', title: '基本情報技術者を取得' },
  {
    year: '2023', month: '–2024', kind: 'work',
    title: '全国新聞紙の営業バイト',
    // note: '全国紙・アルバイト．断られても次の1軒へ．話す力と粘る力を鍛えた．',
  },
  { year: '2026', month: '.03', kind: 'research', title: '情報処理学会 全国大会で発表', note: '第88回全国大会' },
  { year: '2026', month: '.06', kind: 'research', title: '人工知能学会 全国大会で発表', note: '第40回全国大会' },
  {
    year: '2026', month: '.10', kind: 'research', title: '論文誌に採録',
    note: 'IEICE Trans. Inf. & Syst.（Letter）',
  },
];
