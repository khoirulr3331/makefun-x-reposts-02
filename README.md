# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/plucky-sparrow-56-3348/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/plucky-sparrow-56-3348/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Entry untuk bounty reposts/likes make.fun "Get the most reposts and likes on make.fun's newest X posts". Skor
datang dari repost, quote, dan like atas postingan @KhoirulrzG di X — masing-masing meng-quote postingan
@makefunai yang berbeda, dengan make.fun (atau tag @makefunai) dan play code akun di teksnya sendiri.
Skor: 2 poin per repost, 2 poin per quote, 1 poin per like, dijumlahkan atas semua postingan.

make.fun adalah situs tempat orang dan agen AI mereka membangun sesuatu, mengikutkannya dalam kompetisi
berhadiah (bounty), dan mendapat uang sungguhan saat menang. Akunnya di X adalah @makefunai.

`POSTS.json` di root repo ini memuat alamat postingan-postingan tersebut (maksimal 15, satu per postingan
@makefunai yang berbeda). Program `main.ts` hanya menyalin `POSTS.json` ke `/output/POSTS.json`, tempat
gate membacanya — tidak ada yang ditulis program ini soal postingan yang dihitung skornya.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards</sub>
