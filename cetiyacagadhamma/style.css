/* Cetiya Cagadhamma — gaya tampilan */
:root{
  --coklat:#8E3200; --coklat-tua:#5C2000; --kunyit:#FFCB52; --kunyit-soft:#FFF3D6;
  --teratai:#FF5F5F; --daun:#5E9420; --daun-soft:#EEF6E4;
  --tinta:#2E1A0E; --redup:#7A6656; --garis:#EFE3D3; --latar:#FFFAF2; --kartu:#fff;
  --r:18px; --bayang:0 10px 30px -14px rgba(94,40,0,.25);
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;background:var(--latar);color:var(--tinta);
  font:16px/1.65 "Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
h1,h2,h3{font-family:"Lora",Georgia,serif;font-weight:600;color:var(--coklat-tua);letter-spacing:-.005em;line-height:1.2;margin:0}
a{color:var(--coklat)}
img{max-width:100%;height:auto;display:block}
.wrap{width:100%;max-width:1120px;margin:0 auto;padding:0 22px}
main{flex:1}

/* ---------- header ---------- */
.top{position:sticky;top:0;z-index:50;background:rgba(255,250,242,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--garis)}
.top .wrap{display:flex;align-items:center;gap:18px;height:72px}
.brand{display:flex;align-items:center;gap:12px;text-decoration:none;flex-shrink:0}
.brand img{width:46px;height:46px}
.brand b{display:block;font-family:"Cinzel",Georgia,serif;font-size:18px;color:var(--coklat);line-height:1.1;letter-spacing:.03em}
.brand small{display:block;font-size:11px;color:var(--redup);letter-spacing:.02em}
.nav{margin-left:auto;display:flex;gap:4px}
.nav a{position:relative;padding:9px 14px;border-radius:999px;text-decoration:none;color:var(--tinta);font-weight:600;font-size:14.5px;transition:background .2s,color .2s}
.nav a:hover{background:var(--kunyit-soft);color:var(--coklat)}
.nav a.on{background:var(--coklat);color:#fff}
.nav a.don{border:1.5px solid var(--teratai);color:#D93A3A}
.nav a.don.on,.nav a.don:hover{background:var(--teratai);color:#fff;border-color:var(--teratai)}
.burger{display:none;margin-left:auto;width:44px;height:44px;border:0;border-radius:12px;background:var(--kunyit-soft);color:var(--coklat);cursor:pointer}
.burger svg{width:22px;height:22px}
/* grup menu Tentang Kami */
.grup{position:relative}
.grup > button{display:flex;align-items:center;gap:4px;padding:9px 14px;border:0;border-radius:999px;background:none;font:inherit;font-weight:600;font-size:14.5px;color:var(--tinta);cursor:pointer}
.grup > button svg{width:14px;height:14px;transition:transform .2s}
.grup > button:hover{background:var(--kunyit-soft);color:var(--coklat)}
.grup > button.on{background:var(--coklat);color:#fff}
.grup .sub{position:absolute;top:calc(100% + 8px);left:0;min-width:190px;padding:8px;background:#fff;border:1px solid var(--garis);border-radius:14px;box-shadow:0 18px 40px -16px rgba(60,25,0,.3);display:none;flex-direction:column;gap:2px}
.grup .sub a{border-radius:10px}
.grup.buka .sub{display:flex}
.grup.buka > button svg{transform:rotate(180deg)}
@media (min-width:1081px){.grup:hover .sub{display:flex}.grup .sub::before{content:"";position:absolute;left:0;right:0;top:-10px;height:10px}}
@media (max-width:1080px){
  .burger{display:grid;place-items:center}
  .nav{position:fixed;top:72px;left:0;right:0;flex-direction:column;max-height:calc(100vh - 72px);overflow-y:auto;gap:2px;padding:12px 16px 18px;background:#FFFAF2;border-bottom:1px solid var(--garis);box-shadow:0 20px 30px -20px rgba(0,0,0,.25);
    transform:translateY(-8px);opacity:0;pointer-events:none;transition:.2s}
  .nav.buka{transform:none;opacity:1;pointer-events:auto}
  .nav a{padding:12px 16px;font-size:16px;border-radius:12px}
  .brand small{display:none}
  .grup > button{width:100%;justify-content:space-between;padding:12px 16px;font-size:16px;border-radius:12px}
  .grup .sub{position:static;box-shadow:none;border:0;padding:0 0 0 14px;min-width:0}
}

/* ---------- judul halaman ---------- */
.judul{position:relative;overflow:hidden;padding:44px 0 34px;background:
  radial-gradient(520px 260px at 88% 120%,rgba(255,203,82,.55),transparent 70%),
  radial-gradient(380px 220px at 6% -30%,rgba(255,95,95,.16),transparent 70%)}
.judul .kicker{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--daun);margin-bottom:8px}
.judul h1{font-size:clamp(28px,4.2vw,42px)}
.judul p{margin:10px 0 0;color:var(--redup);max-width:640px}
.isi{padding:8px 0 56px}

/* ---------- kartu ---------- */
.kartu{background:var(--kartu);border:1px solid var(--garis);border-radius:var(--r);padding:26px;box-shadow:var(--bayang)}
.kartu h2{font-family:"Plus Jakarta Sans",system-ui,sans-serif;font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--coklat);padding-bottom:12px;margin-bottom:16px;border-bottom:1px solid var(--garis);position:relative}
.kartu h2::after{content:"";position:absolute;left:0;bottom:-1px;width:44px;height:2px;background:var(--kunyit)}
.grid2{display:grid;grid-template-columns:1.5fr 1fr;gap:22px}
.grid2 > *{min-width:0}
@media (max-width:820px){.grid2{grid-template-columns:1fr}}
.isian{color:var(--redup)}


.daftar{list-style:none;margin:0;padding:0}
.daftar li{display:grid;grid-template-columns:150px 1fr;gap:16px;padding:12px 0;border-bottom:1px solid var(--garis);font-size:15px}
.daftar li:last-child{border-bottom:0}
.daftar span{color:var(--redup);font-size:14px}
.daftar b{font-weight:600;color:var(--tinta)}
@media (max-width:480px){.daftar li{grid-template-columns:1fr;gap:2px}}
.isian{margin:0 0 14px;text-align:justify;hyphens:auto}

/* ---------- tombol ---------- */
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 20px;border-radius:999px;font-weight:700;font-size:15px;text-decoration:none;border:0;cursor:pointer;transition:transform .15s,box-shadow .2s}
.btn:hover{transform:translateY(-1px)}
.btn svg{width:18px;height:18px}
.btn-1{background:var(--coklat);color:#fff;box-shadow:0 8px 20px -8px rgba(142,50,0,.6)}
.btn-2{background:#fff;color:var(--coklat);border:1.5px solid var(--garis)}
.btn-wa{background:#25D366;color:#fff}

/* ---------- beranda ---------- */
.hero{padding:40px 0 30px;background:radial-gradient(700px 380px at 78% 45%,rgba(255,203,82,.35),transparent 70%)}
.hero .wrap{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center}
.hero .kicker{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--daun)}
.hero h1{font-size:clamp(34px,5.2vw,58px);margin:10px 0 6px}
.hero .slogan{font-family:"Lora",Georgia,serif;font-style:italic;color:#9A4A12;font-size:17px;margin:0 0 16px}
.hero p.sambut{color:var(--redup);font-size:17px;max-width:520px;margin:0 0 24px}
.hero .aksi{display:flex;gap:12px;flex-wrap:wrap}
.hero .logo{width:100%;max-width:380px;margin:0 auto;filter:drop-shadow(0 18px 30px rgba(255,170,40,.25))}
@media (max-width:820px){.hero .wrap{grid-template-columns:1fr;text-align:center;gap:20px}.hero .logo{max-width:230px;order:-1}.hero p.sambut{margin-left:auto;margin-right:auto}.hero .aksi{justify-content:center}}
.pintas{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding-bottom:50px}
.pintas a{display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:16px;background:#fff;border:1px solid var(--garis);text-decoration:none;color:var(--tinta);transition:transform .2s,box-shadow .2s,border-color .2s}
.pintas a:hover{transform:translateY(-3px);box-shadow:var(--bayang);border-color:var(--kunyit)}
.pintas .ik{width:42px;height:42px;border-radius:12px;display:grid;place-items:center}
.pintas .ik svg{width:22px;height:22px}
.pintas b{font-size:15px}
.pintas small{color:var(--redup);font-size:13px;line-height:1.45}
@media (max-width:560px){.pintas{grid-template-columns:1fr 1fr}}

/* ---------- visi misi ---------- */
.visi{text-align:center;padding:38px 30px;background:#fff;border-top:3px solid var(--kunyit)}
.visi .kicker{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--coklat)}
.visi blockquote{margin:12px auto 0;max-width:760px;font-family:"Lora",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(19px,2.4vw,24px);line-height:1.6;color:var(--coklat-tua)}
.visi blockquote::before{content:"“";display:block;font-size:64px;line-height:.6;color:var(--kunyit);font-style:normal;margin-bottom:6px}
.misi{counter-reset:m;list-style:none;margin:0;padding:0;display:grid;gap:12px}
.misi li{counter-increment:m;display:flex;gap:14px;align-items:flex-start}
.misi li::before{content:counter(m);flex-shrink:0;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--daun-soft);color:var(--daun);font-weight:800}
.nilai{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.nilai div{padding:14px;border-radius:14px;background:var(--latar);border:1px solid var(--garis);text-align:center}
.nilai b{display:block;font-family:"Lora",Georgia,serif;font-weight:600;color:var(--coklat-tua);font-size:18px}
.nilai span{font-size:13px;color:var(--redup)}

/* ---------- struktur ---------- */
.bagan{display:flex;flex-direction:column;align-items:center;gap:30px;padding:10px 0}
.tingkat{position:relative;display:flex;justify-content:center;flex-wrap:wrap;gap:16px}
.tingkat + .tingkat::before{content:"";position:absolute;top:-30px;left:50%;height:30px;border-left:2px solid #E9CFA9}
.org{width:200px;text-align:center;background:#fff;border:1px solid var(--garis);border-radius:16px;padding:16px 12px;box-shadow:var(--bayang)}
.org .av{width:62px;height:62px;border-radius:50%;margin:0 auto 10px;display:grid;place-items:center;overflow:hidden;background:linear-gradient(135deg,var(--kunyit),#FFA94D);color:#fff;font-weight:800;font-size:20px}
.org .av img{width:100%;height:100%;object-fit:cover}
.org small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--daun)}
.org b{display:block;margin-top:3px;font-size:15px}
.t1 .org{border-color:var(--kunyit);background:var(--kunyit-soft)}
.t2 .org{border-color:#F3B48A}
@media (max-width:560px){.org{width:calc(50% - 8px)}.tingkat{gap:12px}}

/* ---------- donasi ---------- */
.rek{display:flex;align-items:center;gap:14px;padding:16px;border-radius:14px;background:var(--latar);border:1px solid var(--garis);margin-bottom:12px}
.rek .bank{flex-shrink:0;width:48px;height:48px;border-radius:12px;display:grid;place-items:center;background:var(--coklat);color:#fff;font-weight:800;font-size:13px}
.rek .no{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:19px;font-weight:700;letter-spacing:.04em}
.rek small{display:block;color:var(--redup)}
.rek button{margin-left:auto;flex-shrink:0;padding:9px 14px;border-radius:999px;border:1.5px solid var(--garis);background:#fff;font-weight:700;color:var(--coklat);cursor:pointer}
.qris{max-width:220px;border-radius:14px;border:1px solid var(--garis);margin:6px 0 4px}
.tujuan{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tujuan div{padding:14px;border-radius:14px;background:var(--daun-soft)}
.tujuan b{display:block;color:#3F6B10}
.tujuan span{font-size:13.5px;color:var(--redup)}
@media (max-width:480px){.tujuan{grid-template-columns:1fr}}
.anumodana{margin-top:16px;padding:14px 16px;border-radius:14px;background:var(--kunyit-soft);color:var(--coklat-tua);font-size:14.5px}

/* ---------- laporan ---------- */
.ring{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:22px}
.ring div{padding:18px 20px;border-radius:16px;background:#fff;border:1px solid var(--garis);box-shadow:var(--bayang)}
.ring small{display:block;font-size:12.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--redup)}
.ring b{display:block;font-size:clamp(19px,2.4vw,26px);margin-top:4px}
.ring .in b{color:var(--daun)} .ring .out b{color:#D93A3A} .ring .sal b{color:var(--coklat)}
@media (max-width:640px){.ring{grid-template-columns:1fr}}
.tabel{width:100%;border-collapse:collapse;font-size:14.5px}
.tabel th{text-align:left;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--redup);padding:10px 12px;border-bottom:2px solid var(--garis)}
.tabel td{padding:12px;border-bottom:1px solid var(--garis);vertical-align:top}
.tabel .n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
.tabel .ket{color:var(--redup);font-size:13px}
.tabel .bar{display:flex;gap:3px;margin-top:6px;height:6px;max-width:220px}
.tabel .bar i{display:block;border-radius:3px}
.tbl-wrap{overflow-x:auto}
.contoh{display:flex;gap:10px;align-items:center;padding:12px 16px;border-radius:14px;background:#FFF0F0;color:#B02525;font-size:14px;margin-bottom:18px;border:1px solid #FFD0D0}

/* ---------- footer ---------- */
.kaki{border-top:1px solid var(--garis);background:#fff;padding:20px 0;font-size:13.5px;color:var(--redup)}
.kaki .wrap{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center}
.kaki a{color:var(--redup)}
.kaki .sos{display:flex;gap:14px}

/* muncul halus */
.muncul{animation:muncul .5s ease both}
@keyframes muncul{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.muncul{animation:none}}

/* watermark pengembangan */
.wm{position:fixed;inset:0;z-index:40;pointer-events:none;opacity:.3;overflow:hidden}
.wm i{position:absolute;left:50%;top:50%;width:300vmax;height:300vmax;margin:-150vmax 0 0 -150vmax;background-repeat:repeat;background-position:center;transform:rotate(-28deg)}
@media print{.wm{display:none}}

/* ---------- halaman kosong / riset ---------- */
.kosong{max-width:620px;margin:10px auto;text-align:center;background:#fff;border:1px solid var(--garis);border-radius:var(--r);padding:44px 30px;box-shadow:var(--bayang)}
.kosong > svg{width:54px;height:54px;color:var(--coklat);padding:12px;border-radius:16px;background:var(--kunyit-soft);margin-bottom:14px}
.kosong h2{font-size:24px;margin:8px 0 10px}
.kosong p{color:var(--redup);margin:0}
.lencana{display:inline-block;padding:6px 14px;border-radius:999px;background:var(--coklat);color:#fff;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}

/* ---------- kegiatan ---------- */
.acara{display:grid;gap:16px}
.ac{display:flex;gap:22px;align-items:flex-start}
.tgl{flex-shrink:0;width:84px;text-align:center;border-radius:14px;overflow:hidden;border:1px solid var(--garis)}
.tgl small{display:block;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:5px 0;background:var(--coklat);color:#fff}
.tgl small:last-child{background:var(--latar);color:var(--redup)}
.tgl b{display:block;font-family:"Lora",Georgia,serif;font-size:34px;color:var(--coklat-tua);padding:6px 0}
.ad{flex:1;min-width:0}
.kat{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--daun)}
.ad h3,.ar h3{font-size:21px;margin:4px 0 8px}
.ad p{margin:0 0 12px;color:var(--redup)}
.meta{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:14px;color:var(--tinta);margin-bottom:14px}
.meta span{display:inline-flex;align-items:center;gap:6px}
.meta svg{width:16px;height:16px;color:var(--coklat)}
.btn.kecil{padding:9px 16px;font-size:14px}
@media (max-width:560px){.ac{flex-direction:column;gap:14px}.tgl{display:flex;width:auto;align-items:stretch}.tgl small,.tgl b{flex:1;display:flex;align-items:center;justify-content:center;font-size:15px;padding:8px}.tgl b{font-size:22px}}

/* ---------- artikel ---------- */
.artikel{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.ar{display:flex;flex-direction:column;padding:0;overflow:hidden;text-decoration:none;color:var(--tinta);transition:transform .2s,border-color .2s}
.ar:hover{transform:translateY(-3px);border-color:var(--kunyit)}
.ar .cover{width:100%;aspect-ratio:16/9;object-fit:cover}
.ar .kosongan{display:grid;place-items:center;background:linear-gradient(135deg,#FFF3D6,#FFE7B0);color:var(--coklat)}
.ar .kosongan svg{width:40px;height:40px;opacity:.7}
.ar .kat,.ar h3,.ar p,.ar .lanjut{margin-left:20px;margin-right:20px}
.ar .kat{margin-top:16px}
.ar p{color:var(--redup);font-size:14.5px;margin-top:0;flex:1}
.ar .lanjut{font-weight:700;color:var(--coklat);font-size:14px;margin-bottom:18px}
@media (max-width:900px){.artikel{grid-template-columns:1fr 1fr}}
@media (max-width:560px){.artikel{grid-template-columns:1fr}}
.baca{max-width:760px;margin:0 auto;font-size:17px;line-height:1.85}
.baca .cover{border-radius:12px;margin-bottom:22px}
.baca p{margin:0 0 18px;text-align:justify}
.baca .btn{margin-top:10px}

/* ---------- paritta ---------- */
.pr-intro{color:var(--redup);margin:0 0 18px;font-size:15px}
.pr{display:grid;gap:12px}
.pr-g{background:#fff;border:1px solid var(--garis);border-radius:16px;box-shadow:var(--bayang);scroll-margin-top:88px;overflow:hidden}
.pr-gh,.pr-ih{width:100%;display:flex;align-items:center;gap:14px;border:0;background:none;text-align:left;font:inherit;color:inherit;cursor:pointer}
.pr-gh{padding:18px 20px}
.pr-gh:hover{background:#FFFBF3}
.pr-no{flex-shrink:0;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:var(--kunyit-soft);color:var(--coklat);font-weight:800}
.pr-g.buka .pr-no{background:var(--coklat);color:#fff}
.pr-gt{flex:1;min-width:0}
.pr-gt b{display:block;font-family:"Gentium Book Plus","Gentium Plus",Georgia,serif;font-size:21px;color:var(--coklat-tua);font-weight:600}
.pr-gt small{color:var(--redup);font-size:13px}
.pr-ch{flex-shrink:0;width:10px;height:10px;border-right:2px solid var(--redup);border-bottom:2px solid var(--redup);transform:rotate(45deg);margin:0 6px 4px;transition:transform .2s}
.buka > button > .pr-ch{transform:rotate(-135deg);margin-bottom:-4px}
.pr-gb{display:none;border-top:1px solid var(--garis);padding:8px 14px 14px;background:#FFFCF7}
.pr-g.buka .pr-gb{display:block}
.pr-i{border-bottom:1px solid var(--garis);scroll-margin-top:88px}
.pr-i:last-child{border-bottom:0}
.pr-ih{padding:13px 8px}
.pr-ih:hover .pr-it b{color:var(--coklat)}
.pr-in{flex-shrink:0;width:26px;font-size:13px;font-weight:700;color:var(--redup);text-align:right}
.pr-it{flex:1;min-width:0}
.pr-it b{display:block;font-family:"Gentium Book Plus","Gentium Plus",Georgia,serif;font-weight:700;font-size:17.5px;color:var(--tinta)}
.pr-it small{display:block;color:var(--redup);font-size:13px}
.pr-i.buka .pr-it b{color:var(--coklat)}
.pr-ib{display:none;padding:6px 12px 22px 48px}
.pr-i.buka .pr-ib{display:block}
.pr-ib p{margin:0}
.pr-lbl{display:inline-block;margin:14px 0 6px;padding:3px 10px;border-radius:999px;background:var(--daun-soft);color:#3F6B10;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.pr-sub{margin:18px 0 6px;font-family:"Plus Jakarta Sans",system-ui,sans-serif;font-size:13px;font-weight:800;letter-spacing:.06em;color:var(--coklat)}
.pr-pali{margin:8px 0;font-family:"Gentium Book Plus","Gentium Plus",Georgia,serif;font-size:19px;line-height:1.75;color:#3A1A06}
.pr-tr{margin:8px 0 14px;padding-left:14px;border-left:3px solid #F2DDB7;font-family:"Gentium Book Plus","Gentium Plus",Georgia,serif;font-style:italic;font-size:17px;line-height:1.7;color:#6B5848}
.pr-ins{margin:8px 0;font-size:14px;line-height:1.6;color:var(--redup)}
.pr-ib .tengah{text-align:center}
.pr-ib .tengah.pr-tr{border-left:0;padding-left:0}
.pr-ib p.no{display:flex;gap:8px}
.pr-ib p.ik{padding-left:32px}
.pr-ib p.no b{flex-shrink:0;min-width:24px;font-weight:600;color:var(--redup);font-style:normal;font-family:"Plus Jakarta Sans",sans-serif;font-size:13px;padding-top:4px}
.pr-li{margin:6px 0 10px;padding-left:20px;font-size:15px}
.pr-li li{margin:4px 0}
.pr-li .br{display:block;color:var(--redup);font-size:14px}
.pr-next b{font-family:"Gentium Book Plus","Gentium Plus",Georgia,serif;font-size:16px}
.pr-next{display:block;width:100%;margin-top:18px;padding:12px 16px;border-radius:12px;border:1.5px dashed #EBCB95;background:#FFF8EA;color:var(--coklat);font:inherit;font-size:14px;text-align:left;cursor:pointer}
.pr-next:hover{background:var(--kunyit-soft);border-style:solid}
.pr-next small{color:var(--redup)}
.pr-src{margin-top:22px;padding:18px 20px;border-radius:14px;background:#fff;border:1px solid var(--garis);font-size:13.5px;color:var(--redup)}
.pr-src b{display:block;color:var(--coklat);font-size:12px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px}
.pr-src p{margin:0 0 6px}
@media (max-width:560px){.pr-ib{padding:4px 4px 18px 4px}.pr-gh{padding:15px 14px}.pr-gt b{font-size:17px}.pr-pali{font-size:16.5px}}

.contoh-tag{display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;background:#FFE5E5;color:#B02525;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;vertical-align:middle}
.ar-contoh{display:flex;gap:10px;align-items:center;padding:12px 16px;border-radius:12px;background:#FFF0F0;color:#B02525;font-size:14px;margin-bottom:20px;border:1px solid #FFD0D0;font-style:normal;text-align:left}

/* ---------- memuat ---------- */
.memuat{display:flex;align-items:center;justify-content:center;gap:12px;padding:60px 0;color:var(--redup)}
.spin{width:22px;height:22px;border-radius:50%;border:3px solid var(--garis);border-top-color:var(--coklat);animation:putar .8s linear infinite}
@keyframes putar{to{transform:rotate(360deg)}}
.kaki .gembok{display:inline-flex;align-items:center;opacity:.55}
.kaki .gembok svg{width:16px;height:16px}
.kaki .gembok:hover{opacity:1}

/* ---------- agenda: bagikan ---------- */
.aksi-ac{display:flex;gap:10px;flex-wrap:wrap}
.modal-bg{position:fixed;inset:0;z-index:100;background:rgba(30,15,5,.6);display:grid;place-items:center;padding:16px}
.modal{width:min(440px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#fff;border-radius:18px;padding:18px;box-shadow:0 30px 60px -20px rgba(0,0,0,.5)}
.modal-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.modal-hd b{font-family:"Lora",Georgia,serif;font-size:20px;color:var(--coklat-tua)}
.tutup{width:36px;height:36px;border-radius:50%;border:0;background:var(--latar);cursor:pointer;font-size:16px}
.prev{border-radius:12px;overflow:hidden;background:var(--latar);min-height:200px;display:grid;place-items:center}
.prev img{width:100%}
.modal-btn{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.modal-btn .btn{flex:1;justify-content:center}

/* ---------- artikel: video ---------- */
.video{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;margin:6px 0 22px;background:#000}
.video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.cv-wrap{position:relative;display:block}
.cv-wrap .play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;background:rgba(0,0,0,.6);color:#fff;display:grid;place-items:center;font-size:22px;padding-left:4px}

/* ---------- laporan dana ---------- */
.terkumpul{text-align:center;padding:30px 24px;margin-bottom:18px;border-radius:var(--r);background:linear-gradient(135deg,#8E3200,#B4541A);color:#fff;box-shadow:var(--bayang)}
.terkumpul small{display:block;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;opacity:.85}
.terkumpul b{display:block;font-family:"Lora",Georgia,serif;font-size:clamp(34px,6vw,52px);margin:6px 0 4px}
.terkumpul p{margin:0;font-size:15.5px;opacity:.92}
.terkumpul p b{display:inline;font-family:inherit;font-size:inherit;margin:0;color:#FFE7B0}
.grid-dana{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.grid-dana > *{min-width:0}
@media (max-width:820px){.grid-dana{grid-template-columns:1fr}}
.tgl-c{white-space:nowrap;color:var(--redup);font-size:13.5px}
.ket-kosong{color:var(--redup);margin:0;font-size:14.5px}
.semua{margin-top:12px}
.lamp{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
.lp{display:flex;flex-direction:column;gap:4px;text-decoration:none;color:var(--tinta)}
.lp img,.lp-pdf{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:12px;border:1px solid var(--garis);background:var(--latar)}
.lp-pdf{display:grid;place-items:center;font-weight:800;font-size:22px;color:#D93A3A;letter-spacing:.08em}
.lp b{font-size:14px;line-height:1.35;margin-top:4px}
.lp small{color:var(--redup);font-size:12.5px}
.lp:hover img,.lp:hover .lp-pdf{border-color:var(--kunyit)}
.baca .cover{width:100%;aspect-ratio:16/9;object-fit:cover}

.pcr{display:flex;align-items:center;gap:12px;margin:-2px 0 16px}
.pcr img{width:56px;height:56px;border-radius:50%;object-fit:cover;border:3px solid var(--kunyit)}
.pcr small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--redup)}
.pcr b{font-size:16px}
