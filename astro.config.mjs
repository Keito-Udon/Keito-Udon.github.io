// @ts-check
import { defineConfig } from 'astro/config';

// ユーザーサイト（<username>.github.io）なので base は設定しない．
// 参考：https://docs.astro.build/en/guides/deploy/github/
export default defineConfig({
  site: 'https://keito-udon.github.io',
});
