# 本人が記入する項目

サイトの公開後に，本人にしか書けない内容を埋める．書いたら行頭を [x] にする．
（最終更新：2026年12月10日）

## 未対応

### About（src/pages/about.astro）
- [ ] 「今後の展望」を書き，コメントを外して公開する（SEとして携わりたい業務，伸ばしたい技術）．
- [ ] 研究内容を2〜3文に広げるか決める（何が問題で，何を明らかにしようとしているか）．今は1文．

### 表記
- [ ] 名前の表記をそろえる．トップの見出しは「Keito Maeno」，タブ名・ヘッダー・フッターは「Keito Udon」になっている（src/pages/index.astro，src/layouts/Base.astro）．

### Works（src/content/works/）
各成果物に「詰まった点と解決」の節を足す．技術を選んだ理由，詰まった点，解決までの手順を書くと，伸び方を想像してもらいやすい（portfolio-plan.mdの参考文献[3]）．
- [ ] mazda-nsga2.md：取り組んだきっかけ，得られた結果（パレート解の傾向など）

## 完了
- [x] 所属を確認した（記入用のコメントは本人が削除）．
- [x] 研究のテーマを「画像認識AIの頑健性向上（AIセキュリティ）」に更新した．
- [x] プロフィールREADMEにサイトへのリンクを追加した．
- [x] kakeibo-appとMazda_NSGA2にDescriptionを設定した．
- [x] Skillsに資格（基本情報技術者，2022年10月）を追加した．
- [x] トップに経歴（Career）のタイムラインを追加し，Aboutに研究業績を追加した．
- [x] kakeibo-appとMazda_NSGA2に「詰まった点と解決」を3件ずつ書いた（リポジトリの記録をもとに作成．内容は本人が確認する）．

## 経歴の更新方法
- 経歴は`src/data/career.ts`の配列に，古い順で足す．末尾の項目が最新として扱われ，矢印と塗りつぶしの点が自動で付く．
- 研究業績は`src/pages/about.astro`の`publications`に，新しい順で足す．

## 非公開にしているもの
- Works：management-devices.md，job-hunter.md（`draft: true`）．載せるときは`draft: true`の行を消す．
- Contactページ：連絡先を載せない方針のため，`src/pages/_contact.astro`に名前を変えて公開対象から外している．
