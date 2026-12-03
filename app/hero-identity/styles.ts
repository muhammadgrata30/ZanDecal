const styles=String.raw`
.identity-study{--identity-ink:#25202e;--identity-paper:#eee9f3;--identity-accent:#a18cd1}
.identity-study .perfect-apply{background:var(--identity-paper)!important}
.identity-study .hero-drafting,.identity-study .atmosphere{display:none}
.identity-scene{--pointer-x:65%;--pointer-y:45%;position:absolute;inset:0;z-index:1;color:var(--identity-ink);opacity:0;transition:opacity 1s;pointer-events:none;font-family:var(--font-chivo),sans-serif}
.identity-study .settled .identity-scene{opacity:1}
.identity-scene::after{content:"";position:absolute;inset:0 0 auto;height:var(--nav-offset,76px);background:var(--bg);z-index:6}
.identity-pictures{position:absolute;top:var(--nav-offset,76px);height:calc(100svh - var(--nav-offset,76px));left:0;right:0;overflow:hidden;background:#e3ddea}
.identity-picture{position:absolute;inset:0;background-size:cover;background-position:center;transform:scale(1.04);animation:identity-camera 18s ease-in-out infinite alternate;will-change:transform}
.identity-giant{position:absolute;bottom:-.15em;left:-.02em;font:900 24vw/.8 var(--font-archivo),sans-serif;letter-spacing:-.055em;white-space:nowrap;color:#a18cd126;pointer-events:none}
.identity-kicker{position:absolute;top:calc(var(--nav-offset,76px) + 28px);left:4%;font-size:9px;letter-spacing:.1em;z-index:3;display:flex;gap:16px;align-items:center}.identity-kicker span{color:#a18cd1}
.identity-study.apply-home .perfect-apply[data-typography="11"] .hero-type{top:calc(var(--nav-offset,76px) + 90px);left:4%;width:64%;max-width:none;z-index:4}
.identity-study.apply-home .perfect-apply[data-typography="11"] h1{font:900 clamp(76px,9.5vw,164px)/.83 var(--font-archivo),sans-serif;letter-spacing:-.04em;color:var(--identity-ink)}
.identity-study.apply-home .perfect-apply[data-typography="11"] .line-one{font-size:.34em;letter-spacing:.02em;margin-bottom:.35em}
.identity-study.apply-home .perfect-apply[data-typography="11"] .line-two{font-size:1em;padding-bottom:.08em;letter-spacing:-.03em}
.identity-study.apply-home .perfect-apply[data-typography="11"] .line-three{font-size:1em;letter-spacing:-.03em;margin:0}
.identity-study.apply-home .perfect-apply[data-typography="11"] .glyph::before,.identity-study.apply-home .perfect-apply[data-typography="11"] .glyph::after{color:var(--identity-ink)!important;background:none!important;-webkit-text-stroke:0!important;animation:none!important}
.identity-study .portal-ring{border-color:currentColor!important;box-shadow:none!important}
.identity-study .title-line::after{display:none!important}
.identity-study .hero-support{margin-top:20px}.identity-study .hero-cta span{font-size:11px!important}.identity-study .portal-glyph{color:var(--identity-ink)!important}
.identity-study .hero-cta{font-size:11px;color:var(--identity-ink)!important;border-color:currentColor!important;max-width:190px;background:transparent}
.identity-study #apply-canvas{z-index:3;transform:translate(-3%,14%) scale(.49);transform-origin:85% 48%;pointer-events:none}
.identity-caption{position:absolute;left:4%;top:calc(100svh - 145px);width:290px;z-index:4}.identity-caption>span{font-size:8px;letter-spacing:.13em}.identity-caption p{font-size:14px;line-height:1.5;max-width:250px;margin:12px 0}.identity-caption a{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #74648450;padding-top:12px;font-size:10px;pointer-events:auto}.identity-caption b{font-size:20px}
.identity-process{position:absolute;right:5%;top:calc(100svh - 165px);font-size:8px;letter-spacing:.1em;width:160px;z-index:4}.identity-process i{display:block;width:100%;height:1px;background:currentColor;opacity:.35;margin:10px 0}.identity-process p{font-size:11px;line-height:1.6;letter-spacing:0}.identity-edge{position:absolute;top:40%;right:18px;writing-mode:vertical-rl;font-size:8px;letter-spacing:.13em;opacity:.6}
/* 01 / giant livery photograph, a moving colour aperture */
.identity-1 .main-picture{left:30%;background-position:58% center}
.identity-1 .main-picture::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#eee9f3,transparent 40%)}
.identity-1 .reveal-picture{left:30%;background-position:58% center;filter:saturate(.05);clip-path:polygon(0 0,25% 0,46% 100%,0 100%);animation:identity-aperture 12s ease-in-out infinite alternate}
.identity-1 .identity-cut{position:absolute;inset:0;background:radial-gradient(ellipse at var(--pointer-x) var(--pointer-y),#ff9a9e30,transparent 45%);mix-blend-mode:multiply}
/* 02 / diagonal automotive editorial; headline at the foot of the photograph */
.identity-2{--identity-paper:#f1eaf1;--identity-accent:#ff9a9e}
.identity-2 .main-picture{left:13%;top:-8%;bottom:13%;clip-path:polygon(26% 0,100% 0,100% 100%,0 100%);background-position:60% 45%}
.identity-2 .reveal-picture{display:none}.identity-2 .identity-cut{position:absolute;left:17%;top:-10%;width:2px;height:130%;background:#a18cd1;transform:rotate(24deg);transform-origin:bottom;animation:identity-cut 9s ease-in-out infinite}
.identity-2.apply-home .perfect-apply[data-typography="11"] .hero-type{top:calc(100svh - 460px);width:75%}
.identity-2.apply-home .perfect-apply[data-typography="11"] h1{font-size:clamp(76px,10vw,160px)}
.identity-2.apply-home .perfect-apply[data-typography="11"] .line-one{font-size:.35em}.identity-2.apply-home .perfect-apply[data-typography="11"] .line-two{display:inline-block;font-size:.65em;margin-right:.12em}.identity-2.apply-home .perfect-apply[data-typography="11"] .line-three{display:inline-block;font-size:.65em}
.identity-2 .identity-caption{top:calc(100svh - 140px);left:39%}.identity-2 #apply-canvas{transform:translate(-4%,20%) scale(.42)}
/* 03 / two opposing image windows, pointer-responsive split */
.identity-3 .main-picture{left:34%;background-position:68% center}
.identity-3 .reveal-picture{left:34%;background-position:68% center;clip-path:inset(0 calc(100% - var(--pointer-x)) 0 0);animation:none;transform:scale(1.04)}
.identity-3 .identity-pictures::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#eee9f3 20%,#eee9f380 40%,transparent 65%)}
.identity-3 .identity-cut{position:absolute;top:0;bottom:0;left:calc(34% + var(--pointer-x)*.66);width:1px;background:#fff8}
.identity-3 .identity-giant{display:none}.identity-3 #apply-canvas{transform:translate(-4%,17%) scale(.44)}
/* 04 / the hands and installation become the main story */
.identity-4{--identity-ink:#fff9ff;--identity-paper:#26202e}
.identity-4 .main-picture{filter:brightness(.5) saturate(.6);background-position:center 40%}
.identity-4 .reveal-picture{inset:14% 5% 34% 58%;border:8px solid #eee9f3;box-shadow:0 20px 80px #0005;background-size:190%;background-position:65% 45%;transform:rotate(5deg);animation:identity-detail 12s ease-in-out infinite alternate}
.identity-4 .identity-cut{position:absolute;inset:0;background:radial-gradient(ellipse at var(--pointer-x) var(--pointer-y),#a18cd120,transparent 50%)}
.identity-4 .identity-giant{color:#ffffff08}
.identity-4.apply-home .perfect-apply[data-typography="11"] .hero-type{top:calc(var(--nav-offset,76px) + 135px);width:70%}
.identity-4.apply-home .perfect-apply[data-typography="11"] h1{font-size:clamp(80px,9vw,148px)}
.identity-4 #apply-canvas{transform:translate(-4%,23%) scale(.42)}
/* 05 / a magazine cover that moves, staggered opposing frames */
.identity-5 .main-picture{inset:12% 7% 24% 39%;transform:rotate(-5deg);border:10px solid #f5f0f6;box-shadow:0 16px 50px #392a4420;animation:identity-detail 16s ease-in-out infinite alternate}
.identity-5 .reveal-picture{inset:43% 50% 8% 5%;background-image:url('/images/gallery-yamaha-r1-blue.lossless.webp')!important;transform:rotate(5deg);border:8px solid #f5f0f6;animation:identity-detail 16s -8s ease-in-out infinite alternate;box-shadow:0 16px 50px #392a4420}
.identity-5 .identity-giant{font-size:36vw;left:1%;bottom:1%;color:#a18cd12b}
.identity-5.apply-home .perfect-apply[data-typography="11"] .hero-type{top:calc(var(--nav-offset,76px) + 75px);width:95%}
.identity-5.apply-home .perfect-apply[data-typography="11"] .line-two{font-size:.8em}.identity-5.apply-home .perfect-apply[data-typography="11"] .line-three{font-size:.75em}
.identity-5 #apply-canvas{transform:translate(-3%,22%) scale(.40)}
.identity-5 .identity-caption{left:45%;width:260px}
.identity-controls{position:fixed;z-index:100;bottom:12px;left:50%;transform:translateX(-50%);display:flex;gap:10px;background:#f5f0f6;color:#29232e;border:1px solid #a18cd160;padding:6px;box-shadow:0 6px 30px #29202e18;font:400 10px/1.5 var(--font-chivo),sans-serif}
.identity-controls>button{padding:8px 12px;text-align:left;min-width:195px;display:flex;justify-content:space-between;gap:15px}.identity-controls nav{display:flex;gap:3px}.identity-controls nav a{display:grid;place-items:center;width:32px;height:32px}.identity-controls a[aria-current=page]{background:#a18cd1;color:#221e29}.identity-controls a:hover{background:#ddd1ec}.identity-description{position:absolute;bottom:58px;left:0;width:100%;padding:20px;background:#f5f0f6;border:1px solid #a18cd160;box-shadow:0 10px 40px #29202e18}.identity-description p{margin:10px 0;line-height:1.7}.identity-description a{text-decoration:underline}
.identity-study .hero-portal[data-travelling=true] .identity-scene *,.identity-study .perfect-apply:not(.settled) .identity-scene *,.identity-study .perfect-apply.offscreen .identity-scene *{animation-play-state:paused!important}
.identity-study .hero-portal[data-travelling=true] .identity-caption,.identity-study .hero-portal[data-travelling=true] .identity-process{opacity:0}
@keyframes identity-camera{from{transform:scale(1.04) translate3d(0,0,0)}to{transform:scale(1.12) translate3d(-1.5%,1%,0)}}
@keyframes identity-aperture{from{clip-path:polygon(0 0,18% 0,35% 100%,0 100%)}to{clip-path:polygon(0 0,50% 0,70% 100%,0 100%)}}
@keyframes identity-cut{0%,100%{opacity:.3;transform:rotate(24deg) translateX(0)}50%{opacity:1;transform:rotate(24deg) translateX(90px)}}
@keyframes identity-detail{from{transform:rotate(-4deg) translate3d(0,0,0)}to{transform:rotate(2deg) translate3d(0,-14px,0)}}
@media(max-width:700px){
.identity-kicker{font-size:7px;left:6%;gap:8px;top:calc(var(--nav-offset,64px) + 22px)}
.identity-study.apply-home .perfect-apply[data-typography="11"] .hero-type{top:calc(var(--nav-offset,64px) + 70px);left:6%;width:90%}
.identity-study.apply-home .perfect-apply[data-typography="11"] h1{font-size:18vw}
.identity-study.apply-home .perfect-apply[data-typography="11"] .line-one{font-size:.4em}
.identity-study .hero-support{margin-top:12px}.identity-study .hero-cta{font-size:10px;max-width:165px}
.identity-pictures{height:calc(100svh - var(--nav-offset,64px))}.identity-1 .main-picture,.identity-1 .reveal-picture,.identity-3 .main-picture,.identity-3 .reveal-picture{left:0;top:22%;background-position:60% center}
.identity-1 .main-picture::after{background:linear-gradient(#eee9f3,transparent 45%)}
.identity-study #apply-canvas{transform:translate(-2%,-10%) scale(.43);transform-origin:70% 70%}
.identity-caption{left:6%;top:calc(100svh - 180px);width:195px}.identity-caption p{font-size:11px}.identity-caption>span{font-size:7px}.identity-caption a{font-size:8px}.identity-process{display:none}.identity-process p{font-size:9px}.identity-edge{display:none}
.identity-2 .main-picture{left:0;top:6%;bottom:15%;background-position:60% center;clip-path:polygon(20% 0,100% 0,100% 100%,0 100%)}
.identity-2.apply-home .perfect-apply[data-typography="11"] .hero-type{top:calc(100svh - 430px)}
.identity-2.apply-home .perfect-apply[data-typography="11"] .line-two,.identity-2.apply-home .perfect-apply[data-typography="11"] .line-three{display:block;font-size:.9em}
.identity-2 .identity-caption{left:6%}.identity-2 #apply-canvas{transform:translate(-2%,-8%) scale(.38)}
.identity-3 .identity-pictures::after{background:linear-gradient(#eee9f3 15%,#eee9f380 40%,transparent 60%)}.identity-3 .identity-cut{display:none}
.identity-4 .reveal-picture{inset:39% 5% 23% 38%;border-width:4px}.identity-4 #apply-canvas{transform:translate(-2%,-8%) scale(.38)}
.identity-5 .main-picture{inset:28% 4% 31% 27%;border-width:4px}.identity-5 .reveal-picture{inset:53% 48% 15% 4%;border-width:4px}.identity-5 .identity-caption{left:6%}.identity-5 .identity-giant{font-size:50vw}
.identity-controls{bottom:8px;gap:2px;padding:4px;max-width:96vw}.identity-controls>button{min-width:165px;padding:6px;font-size:9px}.identity-controls nav a{width:28px;height:30px}
}
@media(prefers-reduced-motion:reduce){.identity-scene *{animation:none!important;transition:none!important}.identity-picture{will-change:auto}}
`;
export default styles;



