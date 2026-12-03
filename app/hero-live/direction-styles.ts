const directionStyles=String.raw`
.direction-study{--direction-accent:#254bea;--direction-paper:#e9edeb;--direction-ink:#171819}
.direction-study-2{--direction-accent:#e85535;--direction-paper:#eeebe3;--direction-ink:#292722}
.direction-study-3{--direction-accent:#5236b1;--direction-paper:#ded4ef;--direction-ink:#262032}
.direction-study-4{--direction-accent:#bda6e5;--direction-paper:#171a1d;--direction-ink:#f2f0e8}
.direction-study-5{--direction-accent:#d34b36;--direction-paper:#eee8dc;--direction-ink:#29251e}
.direction-study .hero-drafting{display:none}
.direction-art{position:absolute;inset:0;z-index:1;overflow:hidden;background:var(--direction-paper);color:var(--direction-ink);opacity:0;transition:opacity 1s .15s;pointer-events:none}
.direction-art::after{content:"";position:absolute;inset:0 0 auto;height:calc(var(--nav-offset,92px) - 16px);background:var(--bg);z-index:3}
.direction-study .perfect-apply.settled .direction-art{opacity:1}
.direction-editorial{position:absolute;inset:0;z-index:4;pointer-events:none;color:var(--direction-ink);font-family:var(--font-chivo),sans-serif;opacity:0;transition:opacity 1s .4s}
.direction-study .perfect-apply.settled .direction-editorial{opacity:1}
.direction-kicker{position:absolute;top:16%;left:4.2%;display:flex;align-items:center;gap:10px;font-size:9px;font-weight:600;letter-spacing:.14em;margin:0}
.direction-kicker>i{height:7px;width:7px;background:var(--direction-accent);border-radius:50%}
.direction-footnote{position:absolute;left:4.2%;bottom:max(7%,calc(100% - 100svh + 82px))}
.direction-footnote>span{font-size:8px;font-weight:600;letter-spacing:.13em}
.direction-footnote>p{font-size:11px;line-height:1.7;margin:12px 0 0;opacity:.7}.direction-footnote strong{font-weight:400}
.direction-scroll{pointer-events:auto;position:absolute;right:4%;bottom:max(7%,calc(100% - 100svh + 78px));display:flex;align-items:center;gap:20px;font-size:8px;letter-spacing:.1em}
.direction-scroll>i{font-style:normal;font-size:22px;display:grid;place-items:center;height:45px;width:45px;border:1px solid currentColor;border-radius:50%;animation:dir-arrow 3s ease-in-out infinite}
.direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .hero-type{top:21%;left:4%;width:45%;max-width:700px}
.direction-study.zan-signature-preview .perfect-apply[data-typography="11"] h1{font-size:clamp(90px,10.3vw,174px);line-height:.86;color:var(--direction-ink)}
.direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .line-one{font-size:.31em;letter-spacing:.08em;margin-bottom:.4em}
.direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .line-two{font-size:1em;letter-spacing:-.045em;padding-bottom:.1em}
.direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:1.03em;margin-left:.15em;letter-spacing:-.035em}
.direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .glyph::before,.direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .glyph::after{color:var(--direction-ink);-webkit-text-stroke:0}
.direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .line-two .glyph::before,.direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .line-two .glyph::after{background:none!important;color:var(--direction-ink)!important;animation:none!important}
.direction-study .portal-ring{border-color:var(--direction-accent)!important;box-shadow:none}
.direction-study.zan-signature-preview .perfect-apply .hero-cta{color:var(--direction-ink);border-color:currentColor;max-width:220px;font-size:13px;font-weight:600}
.direction-study .perfect-apply.settled .title-word{animation:dir-headline-enter .8s cubic-bezier(.16,1,.3,1) both!important}
.direction-study .perfect-apply.settled .line-two .title-word{animation-delay:.1s!important}.direction-study .perfect-apply.settled .line-three .title-word{animation-delay:.2s!important}
.direction-study .hero-portal[data-travelling=true] .title-word{animation:none!important;transform:none!important}
.direction-study .hero-portal[data-travelling=true] .direction-art *{animation-play-state:paused!important}
.direction-study .hero-portal[data-travelling=true] .direction-editorial{opacity:0;transition:opacity .15s}
.direction-study .perfect-apply:not(.settled) .direction-art *,.direction-study .perfect-apply.offscreen .direction-art *,.direction-study .perfect-apply.paused .direction-art *{animation-play-state:paused!important}
.direction-switcher{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:91;background:#f5f3ed;color:#262524;border:1px solid #26252430;box-shadow:0 5px 25px #17191b18;padding:7px 10px;display:flex;align-items:center;gap:20px;font:400 10px/1.4 var(--font-chivo),sans-serif;white-space:nowrap}
.direction-switcher>span{font-weight:600;min-width:120px}.direction-switcher nav{display:flex;gap:3px}.direction-switcher nav a{height:34px;min-width:34px;display:grid;place-items:center;border:1px solid transparent;transition:background .2s,color .2s}.direction-switcher nav a[aria-current=page]{background:#292824;color:#fff}.direction-switcher a:hover{border-color:#292824}.direction-all{padding:8px}
/* 01: Bold directional planes, not fine line decoration. */
.race-cobalt-plane{position:absolute;inset:0;background:#254bea;clip-path:polygon(74% 0,100% 0,100% 100%,49% 100%)}
.race-disc{position:absolute;left:39%;top:10%;width:45vw;height:45vw;max-width:680px;max-height:680px;border-radius:50%;background:#d9ef54;overflow:hidden;animation:race-disc-spin 50s linear infinite}
.race-disc>div{position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 10px,#254bea 10px 12px);clip-path:polygon(50% 0,100% 0,100% 100%,50% 100%)}
.race-slashes{position:absolute;left:-9%;top:60%;width:54%;height:21%;transform:rotate(-20deg);display:flex;gap:25px}
.race-slashes>i{display:block;width:23%;height:100%;background:#254bea;transform:skewX(-27deg);animation:race-slash-slide 7s calc(var(--n)*-.3s) ease-in-out infinite}
.race-track-type{position:absolute;right:-2%;top:15%;writing-mode:vertical-rl;height:max-content;font:600 11px/1 var(--font-chivo),sans-serif;letter-spacing:.13em;color:#e9edeb;display:flex;animation:race-track-type 25s linear infinite;transform:rotate(0deg)}
.race-track-type>span{padding:20px 0;white-space:nowrap}.race-side-label{position:absolute;right:6%;bottom:29%;font:900 37px/1 var(--font-archivo),sans-serif;color:#edf0dc;letter-spacing:-.01em;writing-mode:vertical-rl}
.direction-study-1 .direction-scroll{color:#fff}.direction-study-1 .direction-footnote{bottom:max(7%,calc(100% - 100svh + 66px))}
.direction-study-1 .direction-footnote>p{display:none}
/* 02: An oversized strip of printed black vinyl. */
.cut-disc{position:absolute;width:48%;aspect-ratio:1;right:-14%;top:-4%;border:1px solid #29272233;border-radius:50%;box-shadow:0 0 0 45px #29272205,0 0 0 90px #29272205}
.culture-band{position:absolute;left:28%;top:-14%;width:23%;height:160%;background:#252622;transform:rotate(37deg);overflow:hidden;animation:culture-band-rock 14s ease-in-out infinite;color:#eeebe3;display:flex;align-items:center;justify-content:center}
.culture-band>div{display:flex;gap:30px;writing-mode:vertical-rl;white-space:nowrap;animation:culture-type 28s linear infinite}
.culture-band span{font:900 9vw/.9 var(--font-archivo),sans-serif;letter-spacing:-.03em}.culture-band i{font-style:normal;color:#e85535}
.culture-cut{position:absolute;inset:0;width:100%;height:100%;opacity:.9}.culture-cut-highlight{stroke-dasharray:8 92;animation:culture-cut-draw 13s linear infinite}
.culture-sample{position:absolute;top:16%;right:7%;background:#e85535;color:#252622;transform:rotate(10deg);width:118px;height:155px;padding:14px;box-shadow:8px 8px 0 #25262218;animation:culture-sample-float 9s ease-in-out infinite}
.culture-sample>b{font:900 64px/.9 var(--font-archivo),sans-serif;letter-spacing:-.08em}.culture-sample>span{position:absolute;left:14px;bottom:14px;font-size:8px;line-height:1.3;font-weight:600}
.direction-study-2 .direction-scroll{background:#eeebe3;padding:8px 12px}.direction-study-2 .direction-scroll>i{background:#eeebe3}
/* 03: Chrome complements the original WebGL, using inexpensive CSS/SVG surfaces. */
.chrome-floor{position:absolute;inset:55% -15% -15%;background:repeating-linear-gradient(0deg,transparent 0 70px,#5236b115 70px 71px),repeating-linear-gradient(90deg,transparent 0 70px,#5236b115 70px 71px);transform:perspective(700px) rotateX(57deg);transform-origin:center top}
.chrome-sculpture{position:absolute;top:-12%;right:4%;width:49%;height:107%;overflow:visible;animation:chrome-sculpture-float 14s ease-in-out infinite;filter:drop-shadow(12px 20px 10px #362e4b25)}
.chrome-tile{position:absolute;left:20%;top:66%;width:240px;height:160px;background:linear-gradient(125deg,#34343d,#a6a4b5 25%,#faf7ff 39%,#8d839e 49%,#e8e6f5 64%,#7e728d 82%,#d9d5e0);background-size:220% 100%;box-shadow:8px 18px 25px #38314930;border:1px solid #fff9;transform:perspective(800px) rotateY(-24deg) rotateZ(-13deg);display:flex;flex-direction:column;align-items:center;justify-content:center;animation:chrome-tile-float 10s ease-in-out infinite;color:#443556}
.chrome-tile>b{font:900 105px/.9 var(--font-archivo),sans-serif;letter-spacing:-.07em}.chrome-tile>span{font-size:7px;letter-spacing:.15em;margin-top:9px}
.chrome-orb{position:absolute;left:38%;top:12%;width:92px;height:92px;border-radius:50%;background:radial-gradient(circle at 29% 25%,#fff 0,#dddde8 13%,#696578 32%,#fafaff 46%,#8c829e 58%,#3b3544 75%,#cbc2db);box-shadow:12px 17px 15px #30283820;animation:chrome-orb 8s ease-in-out infinite}
.chrome-small-foil{position:absolute;right:6%;top:13%;height:145px;width:108px;transform:rotate(12deg);border:1px solid #ffff;background:linear-gradient(135deg,#f7f3fe,#b5a7c7 45%,#fff 48%,#b2a3c5 70%,#efecf5);padding:14px;color:#503787;animation:chrome-small-float 11s ease-in-out infinite}
.chrome-small-foil span{font:900 23px/.9 var(--font-archivo),sans-serif}
.direction-study-3.zan-signature-preview .perfect-apply[data-typography="11"] .line-two .glyph::before,.direction-study-3.zan-signature-preview .perfect-apply[data-typography="11"] .line-two .glyph::after{color:transparent!important;background:linear-gradient(110deg,#30263d 20%,#775b99 37%,#eee4ff 44%,#443252 50%,#30263d 70%)!important;background-size:250% 100%!important;background-clip:text!important;-webkit-background-clip:text!important;animation:chrome-type 9s ease-in-out infinite!important}
/* 04: A gallery of light, with two sculptural frames. */
.light-floor{position:absolute;inset:60% -20% -10%;background:linear-gradient(180deg,transparent,#bda6e50c);border-top:1px solid #f1e7ff12;transform:perspective(500px) rotateX(45deg)}
.light-structure{position:absolute;width:58vw;height:58vw;max-width:900px;max-height:900px;border:10px solid #e5e1ed;border-radius:43%;box-shadow:0 0 0 1px #fff,0 0 35px #bda6e52b,inset 0 0 24px #bda6e529;top:3%;right:3%;transform:perspective(1000px) rotateY(-42deg) rotateZ(34deg);animation:light-structure-rotate 35s linear infinite}
.light-structure-two{width:50vw;height:50vw;right:9%;top:8%;border-width:3px;border-color:#aa95cb;box-shadow:none;animation-duration:48s;animation-direction:reverse;opacity:.6}
.light-bars{position:absolute;inset:10% 0 12% 56%;display:flex;align-items:center;gap:30px;transform:rotate(35deg)}
.light-bars>i{height:60%;width:5px;background:#bda6e5;box-shadow:0 0 20px #a88ed166;animation:light-bar 9s calc(var(--n)*-.6s) ease-in-out infinite}
.light-caption{position:absolute;right:5%;top:17%;display:flex;align-items:center;gap:18px;font-size:8px;color:#d8d0e0;letter-spacing:.13em;writing-mode:vertical-rl}
.light-caption i{height:35px;width:1px;background:#d8d0e080}
.direction-study-4 .direction-kicker{color:#c4b3dd}.direction-study-4 .direction-scroll{color:#f2f0e8}
.direction-study-4.zan-signature-preview .perfect-apply[data-typography="11"] .line-three .glyph::before,.direction-study-4.zan-signature-preview .perfect-apply[data-typography="11"] .line-three .glyph::after{color:transparent;-webkit-text-stroke:1.5px #f2f0e8}
.direction-study-4.zan-signature-preview .perfect-apply[data-typography="11"] .line-two .glyph::before,.direction-study-4.zan-signature-preview .perfect-apply[data-typography="11"] .line-two .glyph::after{color:transparent!important;background:linear-gradient(110deg,#f2f0e8 20%,#f2f0e8 38%,#a88cca 45%,#f2f0e8 52%,#f2f0e8 80%)!important;background-size:260% 100%!important;background-clip:text!important;-webkit-background-clip:text!important;animation:chrome-type 11s ease-in-out infinite!important}
/* 05: Print-shop attitude, oversized registration and racing checks. */
.print-block{position:absolute;inset:0 0 0 55%;background:#e7684e;clip-path:polygon(18% 0,100% 0,100% 100%,0 100%)}
.print-checkers{position:absolute;right:-4%;top:8%;width:49%;height:100%;background:conic-gradient(#28251e 25%,#eee8dc 0 50%,#28251e 0 75%,#eee8dc 0) 0 0/130px 130px;transform:rotate(16deg);opacity:.9;animation:print-checkers 16s linear infinite}
.print-sheet{position:absolute;display:flex;flex-direction:column;overflow:hidden;background:#e7684e;color:#26251e;border:1px solid #2a251e22;box-shadow:10px 12px 0 #2a251e12}
.sheet-first{height:32%;width:54%;top:66%;left:18%;transform:rotate(-12deg);animation:print-sheet-one 14s ease-in-out infinite}
.print-sheet>span{font:900 5.7vw/.88 var(--font-archivo),sans-serif;white-space:nowrap;letter-spacing:-.035em}
.sheet-second{width:35%;height:24%;top:2%;left:49%;transform:rotate(13deg);background:#eee8dc;color:#d34b36;animation:print-sheet-two 17s ease-in-out infinite}
.print-badge{position:absolute;top:13%;left:34%;height:150px;width:150px;background:#eee8dc;border-radius:50%;box-shadow:3px 7px 0 #d34b3630;color:#d34b36}
.print-badge svg{width:100%;height:100%;animation:race-disc-spin 32s linear infinite}.print-badge text{font:600 13.5px var(--font-chivo),sans-serif;letter-spacing:2px;fill:currentColor}.print-badge>b{position:absolute;inset:0;display:grid;place-items:center;font:900 57px var(--font-archivo),sans-serif;letter-spacing:-.08em}
.direction-study-5.zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:.86em;margin-left:0}
.direction-study-5 .direction-scroll{color:#eee8dc;background:#26251e;padding:8px 12px}.direction-study-5 .direction-footnote{bottom:max(7%,calc(100% - 100svh + 62px))}.direction-study-5 .direction-footnote>p{display:none}
@keyframes dir-headline-enter{from{opacity:0;translate:0 25px;clip-path:inset(100% 0 0)}to{opacity:1;translate:0 0;clip-path:inset(0)}}
@keyframes dir-arrow{80%{transform:translateY(0)}90%{transform:translateY(4px)}}
@keyframes race-disc-spin{to{rotate:360deg}}@keyframes race-slash-slide{0%,65%,100%{translate:0 0}80%{translate:30px -15px}}@keyframes race-track-type{to{translate:0 -50%}}
@keyframes culture-band-rock{50%{translate:20px -12px}}@keyframes culture-type{to{translate:0 -25%}}@keyframes culture-cut-draw{to{stroke-dashoffset:-100}}@keyframes culture-sample-float{50%{translate:0 -13px;rotate:-3deg}}
@keyframes chrome-sculpture-float{0%,100%{transform:perspective(1000px) rotateY(-9deg) rotateZ(-8deg) translateY(0)}50%{transform:perspective(1000px) rotateY(8deg) rotateZ(5deg) translateY(20px)}}@keyframes chrome-tile-float{50%{translate:-15px -15px;rotate:3deg;background-position:100% 50%}}@keyframes chrome-orb{50%{translate:13px -22px}}@keyframes chrome-small-float{50%{translate:0 14px;rotate:-4deg}}@keyframes chrome-type{0%,20%{background-position:100% 50%}70%,100%{background-position:0% 50%}}
@keyframes light-structure-rotate{from{transform:perspective(1000px) rotateY(-42deg) rotateZ(34deg)}to{transform:perspective(1000px) rotateY(-42deg) rotateZ(394deg)}}@keyframes light-bar{0%,100%{scale:1 .65;opacity:.4}50%{scale:1 1;opacity:1}}
@keyframes print-checkers{to{translate:0 130px}}@keyframes print-sheet-one{50%{translate:-17px 12px;rotate:2deg}}@keyframes print-sheet-two{50%{translate:18px -12px;rotate:-2deg}}
@media(max-width:999px){
 .direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .hero-type{top:17%;left:6%;width:88%}
 .direction-study.zan-signature-preview .perfect-apply[data-typography="11"] h1{font-size:clamp(78px,20.5vw,140px)}
 .direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .line-one{font-size:.27em;letter-spacing:.06em}
 .direction-study.zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:1em;margin-left:.13em}
 .direction-kicker{top:13%;left:6%;font-size:7px;letter-spacing:.1em}
 .direction-footnote{display:none}.direction-scroll{right:6%;bottom:max(7%,calc(100% - 100svh + 70px));gap:12px;font-size:7px}.direction-scroll>i{width:34px;height:34px;font-size:18px}
 .direction-study.zan-signature-preview .perfect-apply .hero-cta{font-size:11px;max-width:180px}
 .direction-switcher{gap:6px;padding:5px 6px;font-size:9px;max-width:calc(100% - 20px);bottom:10px}.direction-switcher>span{display:none}.direction-switcher nav a{min-width:33px;height:33px}.direction-all{padding:8px}
 .race-cobalt-plane{clip-path:polygon(100% 32%,100% 100%,10% 100%)}.race-disc{width:85vw;height:85vw;top:41%;left:27%}.race-slashes{top:39%;left:57%;width:70%;height:16%;gap:12px}.race-side-label{display:none}.race-track-type{font-size:8px;top:30%;right:1%}
 .culture-band{left:72%;top:23%;width:27%;height:100%;transform:rotate(27deg)}.culture-band span{font-size:15vw}.culture-sample{top:44%;right:14%;height:108px;width:85px;padding:10px}.culture-sample>b{font-size:44px}.culture-sample>span{font-size:6px;left:10px;bottom:10px}.culture-cut{width:180%;left:-52%}.cut-disc{width:90%;top:31%;right:-55%}
 .chrome-sculpture{height:70%;width:105%;top:30%;right:-22%}.chrome-orb{height:54px;width:54px;left:76%;top:20%}.chrome-tile{left:3%;top:47%;width:128px;height:90px}.chrome-tile>b{font-size:55px}.chrome-tile>span{font-size:5px;margin-top:5px}.chrome-small-foil{right:8%;top:45%;width:70px;height:92px;padding:9px}.chrome-small-foil>span{font-size:16px}
 .light-structure{width:105vw;height:105vw;right:-18%;top:45%;border-width:7px}.light-structure-two{width:92vw;height:92vw;right:-10%;top:47%;border-width:3px}.light-bars{inset:20% 3% 7% 70%;gap:18px}.light-bars>i{width:3px}.light-caption{display:none}
 .print-block{inset:42% 0 0 40%}.print-checkers{width:65%;right:-17%;top:50%;height:70%;background-size:68px 68px}.sheet-first{left:33%;width:76%;top:43%;height:17%}.print-sheet>span{font-size:11vw}.sheet-second{left:62%;top:14%;width:45%;height:18%}.print-badge{left:69%;top:37%;width:83px;height:83px}.print-badge>b{font-size:32px}.direction-study-5.zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:.82em}
}
@media(prefers-reduced-motion:reduce){.direction-art *,.direction-editorial *{animation:none!important}.direction-study .perfect-apply .title-word,.direction-study .perfect-apply .glyph::before,.direction-study .perfect-apply .glyph::after{animation:none!important}.direction-art,.direction-editorial{transition:none!important}}
`;
export default directionStyles;
