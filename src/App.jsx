import { useState, useRef, useEffect } from "react";

const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600&family=Jost:wght@300;400;500;600;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --blush:#D4B5A8;
      --blush-lt:#E8D5CC;
      --blush-bg:#F5EDE8;
      --sage:#8FAF96;
      --sage-lt:#B8CFC0;
      --sage-bg:#EEF4F0;
      --cloud:#D8DFE4;
      --cloud-lt:#ECF0F3;
      --cloud-bg:#F4F6F8;
      --sand:#F5EDE4;
      --sand-lt:#FAF6F2;
      --almond:#A8907C;
      --almond-lt:#C4AE9A;
      --almond-bg:#F0E8E0;
      --bg:#FAF6F2;
      --ink:#2C2420;
      --ink-soft:#3E3028;
      --muted:#7A6E66;
      --muted-lt:#B0A49C;
      --card-shadow:0 2px 20px rgba(44,36,32,.07);
      --card-shadow-lg:0 8px 40px rgba(44,36,32,.11);
    }
    html,body,#root{height:100%}
    body{font-family:'Jost',sans-serif;background:var(--bg);color:var(--ink);min-height:100vh;font-weight:400}

    .bg-wrap{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;background:var(--bg)}
    .bg-blob{position:absolute;border-radius:50%;filter:blur(110px);opacity:.5}
    .bb1{width:600px;height:600px;background:var(--blush);top:-200px;left:-200px}
    .bb2{width:500px;height:500px;background:var(--sage-lt);top:15%;right:-180px;opacity:.3}
    .bb3{width:460px;height:460px;background:var(--cloud);bottom:-150px;left:5%;opacity:.35}
    .bb4{width:340px;height:340px;background:var(--sand);top:50%;left:-80px;opacity:.6}

    .wrap{position:relative;z-index:1;min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:0 20px 100px}

    /* NAV */
    .nav{width:100%;max-width:980px;display:flex;align-items:center;justify-content:space-between;padding:28px 0 22px;margin-bottom:48px;border-bottom:1px solid var(--blush-lt)}
    .logo{cursor:pointer;display:flex;align-items:center;gap:12px}
    .logo-icon{width:44px;height:44px;background:var(--ink);border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
    .logo-icon svg{width:22px;height:22px}
    .logo-text{display:flex;flex-direction:column;line-height:1.1}
    .logo-main{font-family:'Cormorant Garamond',serif;font-size:1.6rem;font-weight:600;color:var(--ink);letter-spacing:.02em}
    .logo-main span{color:var(--almond);font-style:italic}
    .logo-tag{font-size:.58rem;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:var(--muted-lt);margin-top:1px}
    .nav-r{display:flex;gap:10px}

    /* BUTTONS */
    .btn{font-family:'Jost',sans-serif;font-weight:600;font-size:.85rem;padding:11px 26px;border-radius:4px;cursor:pointer;transition:all .2s;border:none;letter-spacing:.06em;text-transform:uppercase}
    .bp{background:var(--ink);color:#fff;box-shadow:0 4px 14px rgba(44,36,32,.22)}
    .bp:hover{background:var(--ink-soft);transform:translateY(-1px)}
    .bb-btn{background:var(--blush);color:var(--ink);box-shadow:0 4px 12px rgba(212,181,168,.4)}
    .bb-btn:hover{background:var(--almond);color:#fff;transform:translateY(-1px)}
    .bo{background:transparent;color:var(--ink);border:1.5px solid var(--ink)}
    .bo:hover{background:var(--ink);color:#fff}
    .bg-btn{background:transparent;color:var(--muted);border:1.5px solid var(--cloud)}
    .bg-btn:hover{border-color:var(--blush);color:var(--ink)}
    .bsage{background:var(--sage);color:#fff;box-shadow:0 4px 12px rgba(143,175,150,.35)}
    .bsage:hover{background:#7a9c82;transform:translateY(-1px)}
    .balmond{background:var(--almond);color:#fff;box-shadow:0 4px 12px rgba(168,144,124,.4)}
    .balmond:hover{background:#8f7464;transform:translateY(-1px)}
    .bvault{background:var(--ink);color:var(--sand);border:1px solid rgba(245,237,228,.2);box-shadow:0 4px 16px rgba(44,36,32,.3)}
    .bvault:hover{background:var(--ink-soft);transform:translateY(-1px)}
    .blg{padding:15px 42px;font-size:.9rem}
    .btn:disabled{opacity:.4;cursor:default;transform:none!important}

    /* CARD */
    .card{background:rgba(250,246,242,.94);backdrop-filter:blur(12px);border-radius:4px;box-shadow:var(--card-shadow);padding:40px;width:100%;max-width:560px;border:1px solid var(--blush-lt)}

    /* FORM */
    .field{margin-bottom:22px}
    .field label{display:block;font-size:.68rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-bottom:8px}
    .field input,.field select,.field textarea{width:100%;padding:13px 16px;border:1px solid var(--blush-lt);border-radius:4px;font-family:'Jost',sans-serif;font-size:.95rem;font-weight:400;color:var(--ink);background:var(--sand-lt);outline:none;transition:border .2s,background .2s}
    .field input:focus,.field select:focus,.field textarea:focus{border-color:var(--almond);background:#fff}

    /* HERO */
    .hero{text-align:center;max-width:700px;margin:0 auto 80px}
    .eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:.7rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--almond);margin-bottom:28px}
    .eyebrow-line{width:28px;height:1px;background:var(--almond-lt)}
    .hero h1{font-family:'Cormorant Garamond',serif;font-size:clamp(3rem,7.5vw,5.2rem);font-weight:400;line-height:1.08;margin-bottom:22px;letter-spacing:.01em;color:var(--ink)}
    .hero h1 em{font-style:italic;color:var(--almond)}
    .hero p{font-size:1rem;color:var(--muted);line-height:1.9;margin-bottom:40px;max-width:480px;margin-left:auto;margin-right:auto;font-weight:400}
    .cta{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}

    /* FEATURES */
    .feats{width:100%;max-width:980px;margin-bottom:90px;border-top:1px solid var(--blush-lt)}
    .feat{display:flex;align-items:baseline;gap:28px;padding:26px 0;border-bottom:1px solid var(--blush-lt)}
    .feat-num{font-family:'Cormorant Garamond',serif;font-size:.85rem;color:var(--muted-lt);letter-spacing:.1em;flex-shrink:0;width:28px}
    .feat-body{flex:1;display:flex;align-items:baseline;gap:40px;flex-wrap:wrap}
    .feat h3{font-family:'Cormorant Garamond',serif;font-size:1.15rem;font-weight:600;color:var(--ink);letter-spacing:.02em;flex-shrink:0;min-width:160px;margin:0}
    .feat p{font-size:.86rem;color:var(--muted);line-height:1.7;flex:1;min-width:200px;margin:0}

    /* RULE DIVIDER */
    .rule{display:flex;align-items:center;gap:18px;width:100%;max-width:980px;margin:0 auto 48px}
    .rule-line{flex:1;height:1px;background:var(--blush-lt)}
    .rule-txt{font-size:.65rem;letter-spacing:.22em;text-transform:uppercase;color:var(--muted-lt);font-weight:500;white-space:nowrap}

    /* PRICING */
    .pric{width:100%;max-width:980px;text-align:center;margin-bottom:90px}
    .sec-title{font-family:'Cormorant Garamond',serif;font-size:3rem;font-weight:400;margin-bottom:10px;letter-spacing:.02em;color:var(--ink)}
    .sec-sub{color:var(--muted);margin-bottom:44px;font-size:.92rem;font-weight:400}
    .pgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1px;background:var(--blush-lt);border:1px solid var(--blush-lt);margin-bottom:0}
    .pc{background:var(--bg);padding:40px 32px;text-align:left;position:relative;transition:background .2s}
    .pc:hover{background:var(--sand)}
    .pc.popular{background:var(--ink);color:#fff}
    .pc.popular:hover{background:var(--ink-soft)}
    .pc.popular .pl,.pc.popular .pp,.pc.popular>p,.pc.popular li{color:rgba(245,237,228,.55)}
    .pc.popular h3{color:#fff}
    .badge{position:absolute;top:-13px;left:32px;background:var(--blush);color:var(--ink);font-size:.62rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;padding:5px 16px;white-space:nowrap}
    .pl{font-size:.65rem;text-transform:uppercase;letter-spacing:.18em;color:var(--muted);font-weight:600;margin-bottom:8px}
    .pa{font-family:'Cormorant Garamond',serif;font-size:4rem;font-weight:400;line-height:1;margin-bottom:2px;letter-spacing:.01em}
    .pp{font-size:.8rem;color:var(--muted);margin-bottom:22px;font-weight:400}
    .pc h3{font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:600;margin-bottom:8px;letter-spacing:.02em}
    .pc>p{font-size:.84rem;color:var(--muted);margin-bottom:22px;font-weight:400;line-height:1.65}
    .pc ul{list-style:none;margin-bottom:30px}
    .pc li{font-size:.86rem;padding:9px 0;display:flex;align-items:flex-start;gap:10px;border-bottom:1px solid rgba(0,0,0,.05);font-weight:400;line-height:1.5}
    .pc.popular li{border-color:rgba(245,237,228,.08)}
    .pc li::before{content:'—';color:var(--almond-lt);font-weight:400;font-size:.8rem;flex-shrink:0;margin-top:1px}
    .pc.popular li::before{color:var(--blush)}
    .qr-incl{background:rgba(143,175,150,.12);border:1px solid rgba(143,175,150,.3);border-radius:3px;padding:10px 14px;margin-bottom:22px;font-size:.8rem;color:rgba(245,237,228,.8);display:flex;align-items:center;gap:8px;font-weight:500}

    /* VAULT */
    .vault-section{width:100%;max-width:980px;margin-bottom:90px}
    .vault-card{background:var(--ink);padding:54px 52px;display:flex;align-items:center;gap:52px;flex-wrap:wrap;position:relative;overflow:hidden}
    .vault-card::after{content:'';position:absolute;top:0;right:0;width:340px;height:100%;background:linear-gradient(135deg,transparent 0%,rgba(212,181,168,.04) 100%)}
    .vault-left{flex:1;min-width:260px;position:relative;z-index:1}
    .vault-tag{font-size:.65rem;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:var(--blush);margin-bottom:18px;display:flex;align-items:center;gap:10px}
    .vault-tag::before{content:'';display:inline-block;width:24px;height:1px;background:var(--blush)}
    .vault-card h2{font-family:'Cormorant Garamond',serif;font-size:2.8rem;font-weight:400;color:#fff;line-height:1.15;margin-bottom:16px;letter-spacing:.02em}
    .vault-card h2 em{font-style:italic;color:var(--blush)}
    .vault-desc{font-size:.92rem;color:rgba(245,237,228,.55);line-height:1.82;margin-bottom:28px;font-weight:400}
    .vault-perks{display:flex;flex-direction:column;gap:12px;margin-bottom:0}
    .vault-perk{display:flex;align-items:center;gap:12px;font-size:.87rem;color:rgba(245,237,228,.75);font-weight:400}
    .vpico{width:28px;height:28px;border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:.85rem;flex-shrink:0;background:rgba(212,181,168,.1);border:1px solid rgba(212,181,168,.15)}
    .vault-right{flex-shrink:0;text-align:center;position:relative;z-index:1}
    .vault-price-box{border:1px solid rgba(245,237,228,.12);padding:36px 40px}
    .vault-price-box .pl{color:rgba(245,237,228,.4)}
    .v-amount{font-family:'Cormorant Garamond',serif;font-size:5rem;font-weight:400;color:#fff;line-height:1;letter-spacing:.01em}
    .v-amount sup{font-size:2rem;vertical-align:top;margin-top:14px;display:inline-block;font-weight:400}
    .v-per{font-size:.8rem;color:rgba(245,237,228,.4);margin-bottom:8px;font-weight:400}
    .v-annual{font-size:.76rem;color:var(--blush);font-weight:500;letter-spacing:.05em;margin-bottom:24px}
    .vault-btns{display:flex;flex-direction:column;gap:8px}

    /* KEEPSAKES */
    .keepsakes-section{width:100%;max-width:980px;margin-bottom:90px;text-align:center}
    .keeps-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1px;background:var(--blush-lt);border:1px solid var(--blush-lt);margin-top:36px;margin-bottom:1px}
    .keep-card{background:var(--bg);padding:36px 28px;text-align:center;position:relative;transition:background .2s}
    .keep-card:hover{background:var(--sand)}
    .keep-card.best{background:var(--sand)}
    .keep-ico{font-size:2.4rem;margin-bottom:16px;display:block}
    .keep-card h3{font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:600;margin-bottom:10px;color:var(--ink);letter-spacing:.02em}
    .keep-card p{font-size:.84rem;color:var(--muted);line-height:1.7;margin-bottom:20px;font-weight:400}
    .keep-price{font-family:'Cormorant Garamond',serif;font-size:2.6rem;font-weight:400;color:var(--ink);margin-bottom:20px}
    .keep-badge{position:absolute;top:-11px;left:50%;transform:translateX(-50%);background:var(--almond);color:#fff;font-size:.62rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;padding:4px 16px;white-space:nowrap}
    .addon-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1px;background:var(--blush-lt);border:1px solid var(--blush-lt);border-top:none}
    .addon-card{background:var(--bg);padding:22px 24px;display:flex;align-items:center;gap:14px;transition:background .2s}
    .addon-card:hover{background:var(--sand)}
    .addon-ico{font-size:1.6rem;flex-shrink:0}
    .addon-info h4{font-size:.9rem;font-weight:600;margin-bottom:3px;color:var(--ink);letter-spacing:.02em}
    .addon-info p{font-size:.78rem;color:var(--muted);font-weight:400}
    .addon-price{font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:400;margin-left:auto;flex-shrink:0;color:var(--almond)}

    /* UPSELL */
    .upsell-page{width:100%;max-width:580px;margin:0 auto}
    .upsell-header{text-align:center;margin-bottom:30px}
    .upsell-header h2{font-family:'Cormorant Garamond',serif;font-size:2.2rem;font-weight:400;margin-bottom:10px;letter-spacing:.02em;color:var(--ink)}
    .upsell-header p{color:var(--muted);font-size:.9rem;font-weight:400;line-height:1.75}
    .upsell-grid{display:flex;flex-direction:column;gap:1px;background:var(--blush-lt);border:1px solid var(--blush-lt);margin-bottom:20px}
    .upsell-card{background:#fff;padding:18px 20px;display:flex;align-items:center;gap:14px;cursor:pointer;transition:background .18s}
    .upsell-card:hover{background:var(--sand)}
    .upsell-card.sel{background:var(--almond-bg)}
    .upsell-ico{font-size:1.8rem;width:44px;text-align:center;flex-shrink:0}
    .upsell-info{flex:1}
    .upsell-name{font-weight:600;font-size:.92rem;margin-bottom:2px;color:var(--ink);display:flex;align-items:center;gap:8px;letter-spacing:.02em}
    .upsell-desc{font-size:.78rem;color:var(--muted);font-weight:400}
    .upsell-price{font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:400;flex-shrink:0;color:var(--almond)}
    .upsell-chk{width:20px;height:20px;border:1.5px solid var(--blush-lt);display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .18s;font-size:.7rem}
    .upsell-card.sel .upsell-chk{background:var(--almond);border-color:var(--almond);color:#fff}
    .order-summary{background:var(--almond-bg);border:1px solid var(--almond-lt);padding:16px 20px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center}
    .upsell-skip{text-align:center;margin-top:10px}
    .upsell-skip button{background:none;border:none;cursor:pointer;color:var(--muted);font-size:.82rem;font-family:'Jost',sans-serif;font-weight:500;text-decoration:underline;letter-spacing:.04em}

    /* VAULT UPSELL */
    .vault-upsell{width:100%;max-width:520px;margin:0 auto;text-align:center}
    .vu-card{background:var(--ink);padding:46px 38px;color:#fff;box-shadow:0 16px 56px rgba(44,36,32,.3);position:relative;overflow:hidden;margin-bottom:16px}
    .vu-card::after{content:'';position:absolute;bottom:0;right:0;width:200px;height:200px;background:radial-gradient(circle,rgba(212,181,168,.06) 0%,transparent 70%)}
    .vu-tag{font-size:.65rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--blush);margin-bottom:18px;display:flex;align-items:center;justify-content:center;gap:10px}
    .vu-tag::before,.vu-tag::after{content:'';display:inline-block;width:20px;height:1px;background:var(--blush)}
    .vu-card h2{font-family:'Cormorant Garamond',serif;font-size:2.2rem;font-weight:400;margin-bottom:12px;letter-spacing:.02em;color:#fff}
    .vu-card h2 em{font-style:italic;color:var(--blush)}
    .vu-card>p{font-size:.88rem;color:rgba(245,237,228,.55);line-height:1.82;margin-bottom:24px;font-weight:400}
    .vu-bullets{display:flex;flex-direction:column;gap:10px;margin-bottom:26px;text-align:left}
    .vu-bullet{display:flex;align-items:center;gap:10px;font-size:.86rem;color:rgba(245,237,228,.78);font-weight:400}
    .vu-bullet::before{content:'—';color:var(--blush);font-size:.75rem;flex-shrink:0}
    .vu-price-row{display:flex;align-items:baseline;justify-content:center;gap:4px;margin-bottom:4px}
    .vu-big{font-family:'Cormorant Garamond',serif;font-size:3.8rem;font-weight:400;color:#fff;letter-spacing:.01em}
    .vu-mo{font-size:.9rem;color:rgba(245,237,228,.45);font-weight:400}
    .vu-annual{font-size:.76rem;color:var(--blush);font-weight:500;letter-spacing:.06em;margin-bottom:24px}
    .vault-skip{background:none;border:none;cursor:pointer;color:rgba(245,237,228,.35);font-size:.8rem;font-family:'Jost',sans-serif;font-weight:400;text-decoration:underline;display:block;width:100%;text-align:center;margin-top:14px;letter-spacing:.04em}

    /* GUEST */
    .guest{width:100%;max-width:480px;margin:0 auto}
    .banner{padding:42px 32px;margin-bottom:24px;text-align:center;position:relative;overflow:hidden;background:linear-gradient(140deg,var(--blush) 0%,var(--blush-lt) 40%,var(--cloud) 100%)}
    .banner::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 70% 20%,rgba(255,255,255,.35) 0%,transparent 55%)}
    .banner-logo-sm{font-family:'Cormorant Garamond',serif;font-size:.72rem;font-weight:400;letter-spacing:.22em;text-transform:uppercase;color:rgba(44,36,32,.45);position:relative;margin-bottom:14px}
    .banner-logo-sm span{color:var(--almond);font-style:italic}
    .banner h2{font-family:'Cormorant Garamond',serif;font-size:2.2rem;font-weight:400;color:var(--ink);margin-bottom:8px;position:relative;letter-spacing:.02em}
    .banner p{font-size:.84rem;color:rgba(44,36,32,.55);position:relative;font-weight:400;letter-spacing:.04em}
    .pbub{background:rgba(255,255,255,.55);backdrop-filter:blur(12px);padding:14px 20px;margin-top:18px;font-size:.9rem;color:var(--ink);position:relative;border:1px solid rgba(255,255,255,.7);font-style:italic;font-family:'Cormorant Garamond',serif;font-weight:400;font-size:1.05rem}

    /* RECORD */
    .rec-area{display:flex;flex-direction:column;align-items:center;padding:26px 0 28px;text-align:center}
    .rings{position:relative;display:flex;align-items:center;justify-content:center;width:230px;height:230px;margin:0 auto 14px}
    .ring{position:absolute;border-radius:50%;border:1.5px solid #E03A2F;animation:rp 2.4s ease-out infinite;opacity:0}
    .ring:nth-child(1){width:158px;height:158px;animation-delay:0s}
    .ring:nth-child(2){width:188px;height:188px;animation-delay:.7s}
    .ring:nth-child(3){width:218px;height:218px;animation-delay:1.4s}
    @keyframes rp{0%{opacity:.65;transform:scale(.9)}100%{opacity:0;transform:scale(1.02)}}
    .ring.off{animation-play-state:paused;opacity:0!important}
    .rbtn{width:140px;height:140px;border-radius:50%;background:#E03A2F;border:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;position:relative;z-index:2;box-shadow:0 12px 40px rgba(224,58,47,.4),0 3px 12px rgba(0,0,0,.08);transition:transform .15s,box-shadow .15s,background .2s}
    .rbtn:hover{transform:scale(1.07);box-shadow:0 16px 52px rgba(224,58,47,.5)}
    .rbtn:active{transform:scale(.96)}
    .rbtn.rec{background:#C03127;box-shadow:0 12px 40px rgba(192,49,39,.5)}
    .rbtn.done{background:var(--sage);box-shadow:0 12px 40px rgba(143,175,150,.45)}
    .rico{font-size:3rem;line-height:1}
    .rlbl{font-size:.65rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#fff}
    .rbtn.rec .rlbl,.rbtn.done .rlbl{color:#fff}
    .timer{font-family:'Cormorant Garamond',serif;font-size:2.6rem;font-weight:400;color:#E03A2F;min-height:50px;display:flex;align-items:center}
    .hint{font-size:.82rem;color:var(--muted);margin-top:6px;min-height:22px;font-weight:400;letter-spacing:.04em}
    .wv{display:flex;align-items:center;gap:4px;height:36px;margin:8px 0}
    .wb{width:4px;border-radius:2px;background:#E03A2F;animation:wav 1s ease-in-out infinite}
    @keyframes wav{0%,100%{height:6px}50%{height:30px}}
    .divider{height:1px;background:var(--blush-lt);margin:22px 0}
    .errmsg{color:var(--almond);font-size:.84rem;text-align:center;margin-bottom:12px;font-weight:500}

    /* SUBMITTED */
    .sub-wrap{text-align:center;padding:56px 20px}
    .big-e{font-size:3.8rem;margin-bottom:16px;display:block;animation:bnc .7s ease}
    @keyframes bnc{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}
    .sub-wrap h2{font-family:'Cormorant Garamond',serif;font-size:2.2rem;font-weight:400;margin-bottom:12px;letter-spacing:.02em;color:var(--ink)}

    /* DASHBOARD */
    .dash{width:100%;max-width:980px}
    .dh{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:30px;flex-wrap:wrap;gap:16px}
    .dh h2{font-family:'Cormorant Garamond',serif;font-size:2.6rem;font-weight:400;letter-spacing:.02em;color:var(--ink)}
    .dmeta{font-size:.8rem;color:var(--muted);margin-top:5px;font-weight:400;letter-spacing:.06em}
    .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:1px;background:var(--blush-lt);border:1px solid var(--blush-lt);margin-bottom:28px}
    .sbox{padding:24px;text-align:center;background:var(--bg)}
    .sbox:nth-child(1){background:linear-gradient(160deg,var(--bg),var(--blush-bg))}
    .sbox:nth-child(2){background:linear-gradient(160deg,var(--bg),var(--sage-bg))}
    .sbox:nth-child(3){background:linear-gradient(160deg,var(--bg),var(--cloud-bg))}
    .sbox:nth-child(4){background:linear-gradient(160deg,var(--bg),var(--almond-bg))}
    .snum{font-family:'Cormorant Garamond',serif;font-size:2.8rem;font-weight:400;color:var(--ink)}
    .slbl{font-size:.65rem;color:var(--muted);letter-spacing:.14em;text-transform:uppercase;margin-top:3px;font-weight:500}
    .qrp{background:var(--bg);padding:28px;border:1px solid var(--blush-lt);margin-bottom:28px;display:flex;align-items:center;gap:26px;flex-wrap:wrap;box-shadow:var(--card-shadow)}
    .qrbox{width:112px;height:112px;background:var(--ink);display:flex;align-items:center;justify-content:center;font-size:2.8rem;flex-shrink:0}
    .qi h4{font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-weight:600;margin-bottom:6px;color:var(--ink);letter-spacing:.02em}
    .qi p{font-size:.83rem;color:var(--muted);margin-bottom:12px;font-weight:400}
    .qlink{font-size:.78rem;background:var(--cloud-bg);padding:8px 13px;color:var(--muted);word-break:break-all;font-family:monospace;margin-bottom:13px;display:block;border:1px solid var(--cloud)}
    .tabs{display:flex;gap:0;background:var(--sand);border:1px solid var(--blush-lt);margin-bottom:28px}
    .tab{flex:1;text-align:center;padding:12px 8px;cursor:pointer;font-size:.75rem;font-weight:600;transition:all .2s;color:var(--muted);letter-spacing:.1em;text-transform:uppercase;border-right:1px solid var(--blush-lt)}
    .tab:last-child{border-right:none}
    .tab.on{background:#fff;color:var(--ink)}
    .rlist{display:flex;flex-direction:column;gap:1px;background:var(--blush-lt);border:1px solid var(--blush-lt)}
    .rc{background:#fff;padding:18px 22px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;transition:background .15s}
    .rc:hover{background:var(--sand)}
    .rav{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0}
    .ri{flex:1;min-width:100px}
    .rn{font-weight:600;font-size:.92rem;color:var(--ink);letter-spacing:.02em}
    .rr{font-size:.78rem;color:var(--muted);font-weight:400}
    .rt{font-size:.73rem;color:var(--muted-lt);font-weight:400}
    .rctl{display:flex;gap:8px;align-items:center}
    .vault-banner{background:var(--ink);padding:22px 28px;margin-bottom:28px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
    .vault-banner p{color:rgba(245,237,228,.7);font-size:.87rem;font-weight:400}
    .vault-banner p strong{color:var(--sand);letter-spacing:.02em}

    /* CREATE */
    .cf{width:100%;max-width:560px}
    .stitle{font-family:'Cormorant Garamond',serif;font-size:2.6rem;font-weight:400;margin-bottom:8px;letter-spacing:.02em;color:var(--ink)}
    .ssub{font-size:.9rem;color:var(--muted);margin-bottom:28px;font-weight:400}
    .ptags{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}
    .ptag{display:flex;align-items:center;gap:8px;background:var(--sage-bg);border:1px solid var(--sage-lt);padding:10px 14px;font-size:.86rem;font-weight:500;color:var(--ink)}
    .ptag button{margin-left:auto;background:none;border:none;cursor:pointer;color:var(--muted);font-size:1rem}
    .ptag button:hover{color:var(--almond)}

    .toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--sand);padding:12px 28px;font-size:.82rem;font-weight:500;z-index:100;animation:fu .3s ease;white-space:nowrap;box-shadow:0 8px 30px rgba(0,0,0,.2);letter-spacing:.08em;text-transform:uppercase}
    @keyframes fu{from{opacity:0;transform:translateX(-50%) translateY(12px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}

    @media(max-width:640px){.card{padding:26px 20px}.qrp{flex-direction:column}.hero h1{font-size:3rem}.vault-card{padding:34px 26px}.vault-right{width:100%}.pgrid{grid-template-columns:1fr}}
  `}</style>
);

const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
const rid=()=>Math.random().toString(36).slice(2,8).toUpperCase();

const SEED=[
  {id:1,name:"Aunt Margaret",rel:"Aunt of the bride",dur:"0:42",time:"Mar 8, 2:14 PM",emoji:"🌸",bg:"#E8D5CC"},
  {id:2,name:"James & Claire",rel:"College friends",dur:"1:08",time:"Mar 8, 3:01 PM",emoji:"🥂",bg:"#B8CFC0"},
  {id:3,name:"Coach Williams",rel:"High school coach",dur:"0:55",time:"Mar 8, 4:30 PM",emoji:"🏅",bg:"#D8DFE4"},
];

const KEEPSAKES_UP=[
  {id:"vinyl",icon:"🎵",name:"Vinyl Record",tag:"Best Seller",desc:"All messages pressed onto a real 7\" vinyl in a custom sleeve",price:80},
  {id:"usb",icon:"💾",name:"Keepsake USB Box",desc:"Custom engraved USB in a beautiful gift box with ribbon",price:70},
  {id:"reel",icon:"🎧",name:"Audio Highlight Reel",desc:"AI edits the best moments into a 3–5 min shareable montage",price:29},
  {id:"transcript",icon:"📝",name:"Full Transcription",desc:"Every voice message converted to readable, searchable text",price:19},
];

function Logo({onClick}){
  return(
    <div className="logo" onClick={onClick}>
      <div className="logo-icon">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="9" y="2" width="6" height="12" rx="3" fill="white"/>
          <path d="M5 11C5 15.4183 8.13401 19 12 19C15.866 19 19 15.4183 19 11" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          <line x1="12" y1="19" x2="12" y2="22" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          <line x1="9" y1="22" x2="15" y2="22" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="logo-text">
        <div className="logo-main">My <span>Take</span></div>
        <div className="logo-tag">Audio Guest Book</div>
      </div>
    </div>
  );
}

function GuestScreen({event,onBack}){
  const [st,setSt]=useState("idle");
  const [secs,setSecs]=useState(0);
  const [name,setName]=useState("");
  const [rel,setRel]=useState("");
  const [err,setErr]=useState("");
  const [url,setUrl]=useState(null);
  const mrRef=useRef(null),chRef=useRef([]),tmRef=useRef(null);
  const evName=event?.name||"Sarah & Daniel";
  const prompt=event?.prompts?.[0]||"Share a favourite memory or give your best advice";

  async function startRec(){
    setErr("");
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      chRef.current=[];
      const mr=new MediaRecorder(stream);
      mr.ondataavailable=e=>{if(e.data.size>0)chRef.current.push(e.data);};
      mr.onstop=()=>{setUrl(URL.createObjectURL(new Blob(chRef.current,{type:"audio/webm"})));stream.getTracks().forEach(t=>t.stop());};
      mr.start();mrRef.current=mr;
      setSt("recording");setSecs(0);
      tmRef.current=setInterval(()=>setSecs(s=>{if(s>=119){stopRec();return s;}return s+1;}),1000);
    }catch{setErr("Microphone access denied. Please allow microphone access in your browser settings.");}
  }
  function stopRec(){
    clearInterval(tmRef.current);
    if(mrRef.current&&mrRef.current.state!=="inactive")mrRef.current.stop();
    setSt("done");
  }
  useEffect(()=>()=>clearInterval(tmRef.current),[]);

  if(st==="submitted") return(
    <div className="guest">
      <div className="card sub-wrap">
        <span className="big-e">🌸</span>
        <h2>Your take is saved.</h2>
        <p style={{color:"var(--muted)",lineHeight:1.85,marginBottom:28,fontWeight:400}}>
          Thank you, <strong>{name}</strong>. Your voice has been delivered to <strong>{evName}</strong> — they will treasure it always.
        </p>
        <button className="btn bb-btn blg" onClick={()=>{setSt("idle");setSecs(0);setName("");setRel("");setUrl(null);}}>Leave another message</button>
      </div>
    </div>
  );

  const isRec=st==="recording",isDone=st==="done";
  return(
    <div className="guest">
      <button className="btn bg-btn" style={{marginBottom:18}} onClick={onBack}>← Back</button>
      <div className="banner">
        <div className="banner-logo-sm">My <span>Take</span> · Audio Guest Book</div>
        <h2>Leave your take for {evName}</h2>
        <p>mytakeapp.com · No app download needed</p>
        <div className="pbub">"{prompt}"</div>
      </div>
      <div className="card">
        <div className="rec-area">
          <div className="rings">
            <div className={`ring ${!isRec?"off":""}`}/><div className={`ring ${!isRec?"off":""}`}/><div className={`ring ${!isRec?"off":""}`}/>
            <button className={`rbtn ${isRec?"rec":isDone?"done":""}`} onClick={()=>{if(st==="idle")startRec();else if(st==="recording")stopRec();}}>
              <span className="rico">{isDone?"✓":isRec?"⏹":"🎙"}</span>
              <span className="rlbl">{isDone?"Recorded":isRec?"Stop":"Record"}</span>
            </button>
          </div>
          <div className="timer">{st!=="idle"?fmt(secs):""}</div>
          {isRec&&<div className="wv">{[...Array(9)].map((_,i)=><div key={i} className="wb" style={{animationDelay:`${i*.1}s`,animationDuration:`${.7+(i%3)*.2}s`}}/>)}</div>}
          <div className="hint">
            {st==="idle"&&"Tap the button to begin recording"}
            {st==="recording"&&"Recording — tap to stop when done"}
            {st==="done"&&"Beautiful. Add your name below to send."}
          </div>
          {isDone&&url&&<div style={{width:"100%",marginTop:14}}><audio src={url} controls style={{width:"100%"}}/></div>}
          {isDone&&<button className="btn bg-btn" style={{marginTop:10}} onClick={()=>{setSt("idle");setSecs(0);setUrl(null);}}>↺ Record again</button>}
        </div>
        {err&&<p className="errmsg">{err}</p>}
        {isDone&&(
          <>
            <div className="divider"/>
            <div className="field"><label>Your Name *</label><input placeholder="e.g. Aunt Margaret" value={name} onChange={e=>{setName(e.target.value);setErr("");}}/></div>
            <div className="field"><label>Relationship <span style={{fontStyle:"italic",textTransform:"none",letterSpacing:0,fontWeight:400,fontSize:".85rem"}}>(optional)</span></label><input placeholder="e.g. College friend, Cousin…" value={rel} onChange={e=>setRel(e.target.value)}/></div>
            <button className="btn balmond blg" style={{width:"100%"}} onClick={()=>{if(!name.trim()){setErr("Please enter your name.");return;}setSt("submitted");}}>Send My Take</button>
          </>
        )}
        {st==="idle"&&<p style={{textAlign:"center",fontSize:".75rem",color:"var(--muted-lt)",marginTop:12,fontWeight:400,letterSpacing:".06em"}}>No app needed · Works on any phone · Up to 2 min</p>}
      </div>
    </div>
  );
}

function UpsellScreen({onDone}){
  const [sel,setSel]=useState([]);
  const toggle=id=>setSel(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
  const total=sel.reduce((sum,id)=>sum+(KEEPSAKES_UP.find(k=>k.id===id)?.price||0),0);
  return(
    <div className="upsell-page">
      <div className="upsell-header">
        <span style={{fontSize:"2.8rem",display:"block",marginBottom:14,animation:"bnc .6s ease"}}>🌸</span>
        <h2>Make it a keepsake.</h2>
        <p>Your event is live. Would you like to turn those voice memories into something physical and permanent?</p>
      </div>
      <div className="upsell-grid">
        {KEEPSAKES_UP.map(k=>(
          <div key={k.id} className={`upsell-card ${sel.includes(k.id)?"sel":""}`} onClick={()=>toggle(k.id)}>
            <div className="upsell-ico">{k.icon}</div>
            <div className="upsell-info">
              <div className="upsell-name">{k.name}{k.tag&&<span style={{fontSize:".62rem",fontWeight:600,background:"var(--almond-bg)",color:"var(--almond)",padding:"2px 8px",border:"1px solid var(--almond-lt)",letterSpacing:".08em"}}>{k.tag}</span>}</div>
              <div className="upsell-desc">{k.desc}</div>
            </div>
            <div className="upsell-price">+${k.price}</div>
            <div className="upsell-chk">{sel.includes(k.id)?"✓":""}</div>
          </div>
        ))}
      </div>
      {sel.length>0&&(
        <div className="order-summary">
          <div><div style={{fontWeight:600,fontSize:".88rem",color:"var(--ink)",letterSpacing:".02em"}}>Added to your order</div><div style={{fontSize:".78rem",color:"var(--muted)",fontWeight:400}}>{sel.length} item{sel.length>1?"s":""}</div></div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.8rem",fontWeight:400,color:"var(--almond)"}}>+${total}</div>
        </div>
      )}
      <button className="btn bp blg" style={{width:"100%",marginBottom:10}} onClick={()=>{alert(sel.length>0?`Keepsakes added! Total: $${49+total}`:"Order complete!");onDone();}}>
        {sel.length>0?`Add Keepsakes — $${49+total} total`:"Complete My Order — $49"}
      </button>
      <div className="upsell-skip"><button onClick={onDone}>No thanks, digital only →</button></div>
    </div>
  );
}

function VaultUpsellScreen({onDone}){
  return(
    <div className="vault-upsell">
      <div className="vu-card">
        <div className="vu-tag">My Take Vault</div>
        <h2>Don't let these voices <em>disappear.</em></h2>
        <p>Your guests just left something irreplaceable. With Vault, those recordings are protected forever — and every celebration ahead is covered.</p>
        <div className="vu-bullets">
          <div className="vu-bullet">Recordings protected forever — cancel and lose access</div>
          <div className="vu-bullet">Unlimited events — every occasion covered</div>
          <div className="vu-bullet">Anniversary reminders — relive the memories yearly</div>
          <div className="vu-bullet">Monthly memory replay — a random guest message in your inbox</div>
          <div className="vu-bullet">20% off all keepsake orders</div>
        </div>
        <div className="vu-price-row">
          <div className="vu-big">$29</div>
          <div className="vu-mo">/month</div>
        </div>
        <div className="vu-annual">or $249 / year — save $99</div>
        <button className="btn bvault blg" style={{width:"100%"}} onClick={()=>{alert("Stripe subscription — coming soon!");onDone();}}>Protect My Memories — $29 / mo</button>
        <button className="btn bg-btn" style={{width:"100%",marginTop:8}} onClick={()=>{alert("Annual plan — coming soon!");onDone();}}>Go Annual — $249 / year</button>
        <button className="vault-skip" onClick={onDone}>I'll risk it — no thanks</button>
      </div>
    </div>
  );
}

function LandingScreen({onCreate,onDash,onGuest}){
  return(
    <>
      <div className="hero">
        <div className="eyebrow"><span className="eyebrow-line"/>Audio Guest Book<span className="eyebrow-line"/></div>
        <h1>Every guest has<br/>a take to <em>share.</em></h1>
        <p>Replace the paper guest book. Guests leave heartfelt voice messages in seconds by scanning a QR code — no app download required.</p>
        <div className="cta">
          <button className="btn bp blg" onClick={onCreate}>Create an Event</button>
          <button className="btn bg-btn blg" onClick={onGuest}>Try Guest View</button>
        </div>
      </div>

      <div className="feats">
        {[
          {num:"01",title:"Scan & Record",desc:"Guests scan a QR code and tap the record button. No downloads, no sign-ups, no friction whatsoever."},
          {num:"02",title:"Real Voices",desc:"Capture emotional audio memories that photos and text simply cannot convey."},
          {num:"03",title:"Physical Keepsakes",desc:"Turn voice messages into pressed vinyl records, engraved USB boxes, and audio highlight reels."},
          {num:"04",title:"Any Occasion",desc:"Weddings, quinceañeras, birthdays, baby showers, graduations, anniversaries — and more."},
        ].map(f=>(
          <div className="feat" key={f.title}>
            <div className="feat-num">{f.num}</div>
            <div className="feat-body">
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rule"><div className="rule-line"/><div className="rule-txt">Pricing</div><div className="rule-line"/></div>

      <div className="pric">
        <h2 className="sec-title">Simple, honest pricing.</h2>
        <p className="sec-sub">Start with one event — or protect every memory forever.</p>
        <div className="pgrid">
          <div className="pc">
            <div className="pl">Per Event</div>
            <div className="pa">$49</div>
            <div className="pp">one-time · per event</div>
            <h3>Digital</h3>
            <p>Everything you need to collect voice memories at your event.</p>
            <ul>
              <li>Unlimited guest recordings</li>
              <li>Custom QR code + event page</li>
              <li>Host dashboard</li>
              <li>MP3 downloads</li>
              <li>90-day cloud storage</li>
            </ul>
            <button className="btn bo" style={{width:"100%"}} onClick={()=>alert("Stripe checkout — coming soon!")}>Get Started</button>
          </div>

          <div className="pc popular">
            <div className="badge">Most Popular</div>
            <div className="pl">Per Event</div>
            <div className="pa" style={{color:"var(--blush)"}}>$119</div>
            <div className="pp">one-time · per event</div>
            <h3>Keepsake Bundle</h3>
            <p>Digital + beautiful physical memories — plus we handle your QR code design.</p>
            <div className="qr-incl">
              <span>🖨</span>
              <span>Includes a professionally designed, print-ready QR code — just send it to a printer.</span>
            </div>
            <ul>
              <li>Everything in Digital</li>
              <li>Print-ready QR code design</li>
              <li>Custom USB in keepsake box</li>
              <li>Audio highlight reel</li>
              <li>Lifetime cloud storage</li>
              <li>Full AI transcription</li>
            </ul>
            <button className="btn bb-btn" style={{width:"100%"}} onClick={()=>alert("Stripe checkout — coming soon!")}>Get Started</button>
          </div>

          <div className="pc">
            <div className="pl">Per Event</div>
            <div className="pa">$199</div>
            <div className="pp">one-time · per event</div>
            <h3>Legacy</h3>
            <p>The ultimate keepsake — a real vinyl record of every voice at your event.</p>
            <ul>
              <li>Everything in Keepsake</li>
              <li>Print-ready QR code design</li>
              <li>Real pressed vinyl record</li>
              <li>Custom album sleeve design</li>
              <li>Anniversary reminders</li>
              <li>Priority support</li>
            </ul>
            <button className="btn bo" style={{width:"100%"}} onClick={()=>alert("Stripe checkout — coming soon!")}>Get Started</button>
          </div>
        </div>
      </div>

      <div className="rule"><div className="rule-line"/><div className="rule-txt">Vault</div><div className="rule-line"/></div>

      <div className="vault-section">
        <div className="vault-card">
          <div className="vault-left">
            <div className="vault-tag">My Take Vault</div>
            <h2>Protect every memory.<br/><em>Forever.</em></h2>
            <p className="vault-desc">One subscription covers every celebration — weddings, birthdays, quinceañeras, baby showers. Cancel anytime, but your recordings remain accessible only while you're subscribed.</p>
            <div className="vault-perks">
              {[
                {ico:"♾️",txt:"Unlimited events — every occasion covered"},
                {ico:"☁️",txt:"Forever storage — your voices, always safe"},
                {ico:"🔔",txt:"Anniversary reminders — relive the memories yearly"},
                {ico:"📬",txt:"Monthly memory replay — a random message in your inbox"},
                {ico:"🎁",txt:"20% off all keepsake orders"},
              ].map(p=>(
                <div className="vault-perk" key={p.txt}><div className="vpico">{p.ico}</div>{p.txt}</div>
              ))}
            </div>
          </div>
          <div className="vault-right">
            <div className="vault-price-box">
              <div className="pl">Monthly</div>
              <div className="v-amount"><sup>$</sup>29</div>
              <div className="v-per">/month</div>
              <div className="v-annual">or $249 / year — save $99</div>
              <div className="vault-btns">
                <button className="btn bb-btn blg" onClick={()=>alert("Stripe — coming soon!")}>Start Vault — $29/mo</button>
                <button className="btn bg-btn" style={{color:"var(--sand)"}} onClick={()=>alert("Annual — coming soon!")}>Go Annual — $249/yr</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rule"><div className="rule-line"/><div className="rule-txt">Keepsakes</div><div className="rule-line"/></div>

      <div className="keepsakes-section">
        <h2 className="sec-title">Physical Keepsakes</h2>
        <p className="sec-sub">Add on after any event — shipped straight to your door.</p>
        <div className="keeps-grid">
          <div className="keep-card best">
            <div className="keep-badge">Best Seller</div>
            <span className="keep-ico">🎵</span>
            <h3>Vinyl Record</h3>
            <p>All guest messages pressed onto a real 7" vinyl record in a custom-designed sleeve. Play it every anniversary.</p>
            <div className="keep-price">$80</div>
            <button className="btn balmond" style={{width:"100%"}} onClick={()=>alert("Coming soon!")}>Add to Order</button>
          </div>
          <div className="keep-card">
            <span className="keep-ico">💾</span>
            <h3>Keepsake USB Box</h3>
            <p>Custom engraved USB drive in a beautiful gift box with ribbon. All recordings loaded and ready to play.</p>
            <div className="keep-price">$70</div>
            <button className="btn bo" style={{width:"100%"}} onClick={()=>alert("Coming soon!")}>Add to Order</button>
          </div>
        </div>
        <div className="addon-row">
          <div className="addon-card">
            <div className="addon-ico">🎧</div>
            <div className="addon-info"><h4>Audio Highlight Reel</h4><p>AI edits the best moments into a 3–5 min shareable montage</p></div>
            <div className="addon-price">$29</div>
          </div>
          <div className="addon-card">
            <div className="addon-ico">📝</div>
            <div className="addon-info"><h4>Full Transcription</h4><p>Every voice message converted to readable, searchable text</p></div>
            <div className="addon-price">$19</div>
          </div>
        </div>
      </div>
    </>
  );
}

function CreateScreen({onCreate,onBack}){
  const [form,setForm]=useState({name:"",date:"",type:"Wedding"});
  const [prompts,setPrompts]=useState(["Share your favourite memory!"]);
  const [newP,setNewP]=useState("");
  const [step,setStep]=useState("form");
  const [id]=useState(rid);
  const set=k=>e=>setForm({...form,[k]:e.target.value});
  const addP=()=>{if(!newP.trim())return;setPrompts([...prompts,newP.trim()]);setNewP("");};
  const go=()=>{if(!form.name||!form.date){alert("Please fill in event name and date.");return;}setStep("upsell");};
  if(step==="upsell") return <UpsellScreen onDone={()=>setStep("vault")}/>;
  if(step==="vault")  return <VaultUpsellScreen onDone={()=>onCreate({...form,prompts,id})}/>;
  return(
    <div className="cf">
      <button className="btn bg-btn" style={{marginBottom:22}} onClick={onBack}>← Back</button>
      <h2 className="stitle">Create your event.</h2>
      <p className="ssub">Takes 60 seconds. Your QR code is ready instantly.</p>
      <div className="card">
        <div className="field"><label>Event Name</label><input placeholder="e.g. Sofia's Quinceañera" value={form.name} onChange={set("name")}/></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <div className="field"><label>Event Date</label><input type="date" value={form.date} onChange={set("date")}/></div>
          <div className="field"><label>Event Type</label>
            <select value={form.type} onChange={set("type")}>
              {["Wedding","Quinceañera","Birthday","Baby Shower","Graduation","Anniversary","Other"].map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="field">
          <label>Guest Prompts <span style={{fontStyle:"italic",textTransform:"none",letterSpacing:0,fontWeight:400,fontSize:".85rem"}}>(optional)</span></label>
          <div className="ptags">{prompts.map((p,i)=><div className="ptag" key={i}>🎙 {p}<button onClick={()=>setPrompts(prompts.filter((_,j)=>j!==i))}>✕</button></div>)}</div>
          <div style={{display:"flex",gap:8}}>
            <input placeholder="Add a prompt…" value={newP} onChange={e=>setNewP(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addP()} style={{flex:1}}/>
            <button className="btn bg-btn" onClick={addP}>+ Add</button>
          </div>
        </div>
        <button className="btn bp blg" style={{width:"100%"}} onClick={go}>Continue →</button>
      </div>
    </div>
  );
}

function DashboardScreen({event,onBack}){
  const [playing,setPlaying]=useState(null);
  const [tab,setTab]=useState("rec");
  const ev=event||{name:"Sarah & Daniel's Wedding",type:"Wedding",date:"March 8, 2025",id:"A3K9F2"};
  return(
    <div className="dash">
      <button className="btn bg-btn" style={{marginBottom:26}} onClick={onBack}>← Back to home</button>
      <div className="dh">
        <div><h2>{ev.name}</h2><div className="dmeta">📅 {ev.date} · {ev.type}</div></div>
        <button className="btn bp" onClick={()=>alert("Stripe billing")}>Manage Plan</button>
      </div>
      <div className="vault-banner">
        <p><strong>Protect these memories forever.</strong><br/>Upgrade to Vault — unlimited events, forever storage &amp; anniversary reminders.</p>
        <button className="btn bb-btn" onClick={()=>alert("Vault — coming soon!")}>Start Vault — $29/mo</button>
      </div>
      <div className="stats">
        <div className="sbox"><div className="snum">3</div><div className="slbl">Messages</div></div>
        <div className="sbox"><div className="snum">3:45</div><div className="slbl">Total Audio</div></div>
        <div className="sbox"><div className="snum">89%</div><div className="slbl">Completed</div></div>
        <div className="sbox"><div className="snum">12</div><div className="slbl">Scans</div></div>
      </div>
      <div className="qrp">
        <div className="qrbox">⬛</div>
        <div className="qi">
          <h4>Share your My Take link</h4>
          <p>Print the QR code and place it at your venue. Guests scan and tap record — that's it.</p>
          <span className="qlink">mytakeapp.com/e/{ev.id}</span>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <button className="btn bp" onClick={()=>alert("QR downloaded!")}>Download QR</button>
            <button className="btn bg-btn" onClick={()=>{navigator.clipboard?.writeText(`mytakeapp.com/e/${ev.id}`);alert("Copied!");}}>Copy Link</button>
          </div>
        </div>
      </div>
      <div className="tabs">
        <div className={`tab ${tab==="rec"?"on":""}`} onClick={()=>setTab("rec")}>Recordings</div>
        <div className={`tab ${tab==="keep"?"on":""}`} onClick={()=>setTab("keep")}>Keepsakes</div>
        <div className={`tab ${tab==="set"?"on":""}`} onClick={()=>setTab("set")}>Settings</div>
      </div>
      {tab==="rec"&&<div className="rlist">{SEED.map(r=>(
        <div className="rc" key={r.id}>
          <div className="rav" style={{background:r.bg}}>{r.emoji}</div>
          <div className="ri"><div className="rn">{r.name}</div><div className="rr">{r.rel}</div><div className="rt">{r.time} · {r.dur}</div></div>
          <div className="rctl">
            <button className="btn bg-btn" style={{padding:"8px 14px"}} onClick={()=>setPlaying(playing===r.id?null:r.id)}>{playing===r.id?"Pause":"Play"}</button>
            <button className="btn bg-btn" style={{padding:"8px 12px"}} onClick={()=>alert("Downloading…")}>↓</button>
          </div>
        </div>
      ))}</div>}
      {tab==="keep"&&(
        <div style={{display:"flex",flexDirection:"column",gap:1,background:"var(--blush-lt)",border:"1px solid var(--blush-lt)"}}>
          {KEEPSAKES_UP.map(k=>(
            <div key={k.id} className="rc" style={{justifyContent:"space-between"}}>
              <div style={{display:"flex",alignItems:"center",gap:14}}>
                <div style={{fontSize:"1.7rem"}}>{k.icon}</div>
                <div><div className="rn">{k.name}</div><div className="rr">{k.desc}</div></div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:12,flexShrink:0}}>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.3rem",fontWeight:400,color:"var(--almond)"}}>${k.price}</div>
                <button className="btn bp" style={{padding:"8px 16px"}} onClick={()=>alert(`Adding ${k.name}!`)}>Add</button>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab==="set"&&<div className="card">
        <div className="field"><label>Event Name</label><input defaultValue={ev.name}/></div>
        <div className="field"><label>Event Date</label><input type="date" defaultValue="2025-03-08"/></div>
        <div style={{display:"flex",gap:10}}>
          <button className="btn bsage" onClick={()=>alert("Saved!")}>Save Changes</button>
          <button className="btn bg-btn" style={{color:"var(--almond)"}} onClick={()=>alert("Delete?")}>Delete Event</button>
        </div>
      </div>}
    </div>
  );
}

export default function App(){
  const [screen,setScreen]=useState("landing");
  const [event,setEvent]=useState(null);
  const [toast,setToast]=useState(null);
  const DEF={name:"Sarah & Daniel's Wedding",type:"Wedding",date:"March 8, 2025",id:"A3K9F2",prompts:["Share your favourite memory with the couple."]};
  const showToast=msg=>{setToast(msg);setTimeout(()=>setToast(null),2800);};
  const goDash=()=>{setEvent(e=>e||DEF);setScreen("dashboard");};
  const goGuest=()=>{setEvent(e=>e||DEF);setScreen("guest");};
  return(
    <>
      <G/>
      <div className="bg-wrap"><div className="bg-blob bb1"/><div className="bg-blob bb2"/><div className="bg-blob bb3"/><div className="bg-blob bb4"/></div>
      <div className="wrap">
        <nav className="nav">
          <Logo onClick={()=>setScreen("landing")}/>
          <div className="nav-r">
            <button className="btn bg-btn" onClick={goDash}>Dashboard</button>
            <button className="btn bp" onClick={()=>setScreen("create")}>+ New Event</button>
          </div>
        </nav>
        {screen==="landing"   &&<LandingScreen onCreate={()=>setScreen("create")} onDash={goDash} onGuest={goGuest}/>}
        {screen==="create"    &&<CreateScreen  onCreate={ev=>{setEvent(ev);setScreen("dashboard");showToast("Event created");}} onBack={()=>setScreen("landing")}/>}
        {screen==="dashboard" &&<DashboardScreen event={event} onBack={()=>setScreen("landing")}/>}
        {screen==="guest"     &&<GuestScreen event={event} onBack={()=>setScreen("landing")}/>}
        {toast&&<div className="toast">{toast}</div>}
      </div>
    </>
  );
}
