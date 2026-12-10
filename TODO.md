# 本人が記入する項目

サイトの公開前後に，本人にしか書けない内容を埋める．書いたら行頭を [x] にする．

## About（src/pages/about.astro）
- [ ] 所属名の正式表記を確認する．学年と卒業予定年月を追記する．
- [ ] 研究の概要を2〜3文で書く（何が問題で，何を明らかにしようとしているか）．
- [ ] 「今後の展望」を書き，コメントを外して公開する（SEとして携わりたい業務，伸ばしたい技術）．

## Skills（src/pages/skills.astro）
- [ ] 資格があれば「資格」の節を追加する．

## Works（src/content/works/）
各成果物に「詰まった点と解決」の節を足す．技術を選んだ理由，詰まった点，解決までの手順を書くと，伸び方を想像してもらいやすい（portfolio-plan.mdの参考文献[3]）．
- [ ] kakeibo-app.md：詰まった点と解決を2〜3件
- [ ] mazda-nsga2.md：取り組んだきっかけ，得られた結果，工夫した点

## 非公開にしているもの
- Works：management-devices.md，job-hunter.md（`draft: true`）．載せるときは`draft: true`の行を消す．
- Contactページ：連絡先を載せない方針のため，`src/pages/_contact.astro`に名前を変えて公開対象から外している．
