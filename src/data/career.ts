// トップの「Career」に載せる経歴．節目になる出来事だけを載せ，日々の開発はWorksとLogに任せる．
export type CareerItem = {
  year: string; // 大きく表示する年
  month?: string; // 年の横に小さく表示する月や期間
  start: string; // 間隔の計算に使う開始年月（YYYY-MM）．月が不明なら01
  end?: string; // 期間がある場合の終了年月（YYYY-MM）
  kind: 'cert' | 'work' | 'research';
  title: string;
  note?: string;
};

export const kindLabel = { cert: 'License', work: 'Work', research: 'Research' } as const;

export const career: CareerItem[] = [
  { year: '2022', month: '.10', start: '2022-10', kind: 'cert', title: '基本情報技術者を取得' },
  {
    year: '2023', month: '–2024', start: '2023-01', end: '2024-12', kind: 'work',
    title: '全国新聞紙の営業バイト',
    // note: '全国紙・アルバイト．断られても次の1軒へ．話す力と粘る力を鍛えた．',
  },
  {
    year: '2025', month: '.04', start: '2025-04', kind: 'research',
    title: 'AIセキュリティの研究を開始', note: '画像認識AIの頑健性向上を目指す',
  },
  { year: '2026', month: '.03', start: '2026-03', kind: 'research', title: '情報処理学会 全国大会で発表', note: '第88回全国大会' },
  { year: '2026', month: '.06', start: '2026-06', kind: 'research', title: '人工知能学会 全国大会で発表', note: '第40回全国大会' },
  {
    year: '2026', month: '.10', start: '2026-10', kind: 'research', title: '論文誌に採録',
    note: 'IEICE Trans. Inf. & Syst.（Letter）',
  },
];

const toMonths = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

/** 前の経歴（期間なら終了時点）から何か月空いたか．先頭は0． */
export const monthsSincePrev = (i: number) =>
  i === 0 ? 0 : Math.max(0, toMonths(career[i].start) - toMonths(career[i - 1].end ?? career[i - 1].start));
