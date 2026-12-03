// Keep this local study's stylesheet together, independent of development CSS chunk caching.
const signatureStyles = String.raw`
/* Signature motion is isolated to the live study; the original renderer stays untouched. */
.zan-signature-preview .perfect-apply{--signature-blue:#378dab;--signature-pink:#c58494;--signature-lilac:#9780ba}
.zan-signature-preview .perfect-apply[data-theme=dark]{--signature-blue:#85c5db;--signature-pink:#dca4b5;--signature-lilac:#bba0db}
.zan-signature-background{position:absolute;inset:0;z-index:1;overflow:hidden;pointer-events:none;color:var(--ink);opacity:0;transition:opacity 1.4s .2s}
.zan-signature-preview .perfect-apply.settled .zan-signature-background{opacity:1}
.zan-signature-field{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.signature-z-mark{opacity:.055;transform-origin:70% 50%;animation:signature-mark-drift 22s ease-in-out infinite}
.signature-ribbon-field{transform-origin:74% 50%;animation:signature-field-drift 16s ease-in-out infinite}
.signature-wide-ribbon{opacity:.11}
.signature-contour{opacity:.3;stroke-dasharray:58 3 12 2 25;animation:signature-contour-flow 40s calc(var(--strand)*-1.3s) linear infinite}
.signature-moving-cut{opacity:.8;stroke-dasharray:4 96;animation:signature-cut-flow 13s calc(var(--strand)*-2.1s) linear infinite}
.signature-left-gesture{opacity:.35}
.signature-left-highlight{opacity:.85;stroke-dasharray:9 91;animation:signature-cut-flow 15s linear infinite}
.signature-orbit{opacity:.24}
.signature-orbit-rotation{animation:signature-orbit 38s linear infinite;transform-origin:0 0}
.signature-datum{opacity:.2}
.signature-edge-tape{position:absolute;left:0;right:0;bottom:max(0px,calc(100% - 100svh));height:24px;display:flex;align-items:center;width:max-content;background:color-mix(in srgb,var(--signature-lilac) 9%,var(--bg));color:var(--signature-lilac);border-top:1px solid color-mix(in srgb,var(--signature-lilac) 16%,transparent);font:600 8px/1 var(--font-chivo),sans-serif;letter-spacing:.22em;animation:signature-tape 38s linear infinite}
.signature-edge-tape span{padding:0 25px;white-space:nowrap}
.signature-annotations{position:absolute;inset:0;z-index:4;pointer-events:none;opacity:0;transition:opacity 1s .4s;font-family:var(--font-chivo),sans-serif}
.zan-signature-preview .perfect-apply.settled .signature-annotations{opacity:1}
.signature-kicker{position:absolute;left:4.2%;top:16%;display:flex;align-items:center;gap:11px;font-size:9px;font-weight:600;letter-spacing:.17em;color:var(--muted);margin:0}
.signature-kicker>i{height:6px;width:6px;border-radius:50%;background:var(--signature-blue);box-shadow:0 0 0 5px color-mix(in srgb,var(--signature-blue) 12%,transparent);animation:signature-dot 4s ease-in-out infinite}
.signature-material-note{position:absolute;right:5%;top:14%;display:flex;align-items:center;gap:13px;color:var(--muted)}
.signature-note-mark{font:900 38px/.85 var(--font-archivo),sans-serif;letter-spacing:-.065em;color:var(--signature-lilac)}
.signature-material-note p{font-size:8px;line-height:1.8;letter-spacing:.08em;margin:0}
.signature-material-note strong{font-weight:400;font-size:11px;letter-spacing:0;color:var(--ink)}
.signature-coordinate{position:absolute;right:3%;top:42%;writing-mode:vertical-rl;display:flex;align-items:center;gap:15px;font-size:7px;letter-spacing:.17em;color:var(--muted)}
.signature-coordinate>i{height:45px;width:1px;background:currentColor;opacity:.4}
.signature-bottom{position:absolute;left:4.2%;right:4%;bottom:max(7%,calc(100% - 100svh + 70px));display:flex;align-items:flex-end;justify-content:space-between}
.signature-bottom>p{font-size:12px;line-height:1.9;margin:0;color:var(--ink)}
.signature-bottom>p>span{color:var(--muted);font-size:10px}
.signature-scroll{display:flex;align-items:center;gap:19px;pointer-events:auto;font-size:8px;letter-spacing:.15em;color:var(--ink)}
.signature-scroll svg{width:42px;height:42px;transition:transform .3s}
.signature-scroll:hover svg{transform:translateY(4px)}
.signature-scroll svg path{animation:signature-arrow 3s ease-in-out infinite}
/* Keep the O and the entire headline position stable for the measured portal. */
.zan-signature-preview .perfect-apply[data-typography="11"] .hero-type{top:20%;left:4%;width:45%;max-width:700px;z-index:5}
.zan-signature-preview .perfect-apply[data-typography="11"] h1{font-size:clamp(98px,10.4vw,178px);line-height:.86}
.zan-signature-preview .perfect-apply[data-typography="11"] .line-one{font-size:.36em;letter-spacing:.1em;margin-bottom:.3em}
.zan-signature-preview .perfect-apply[data-typography="11"] .line-two{font-size:1em;margin-left:0;padding-bottom:.09em}
.zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:1.2em;margin-left:.25em}
.zan-signature-preview .perfect-apply[data-typography="11"] .line-two .glyph::before,.zan-signature-preview .perfect-apply[data-typography="11"] .line-two .glyph::after{color:transparent;background:linear-gradient(112deg,var(--ink) 0%,var(--ink) 32%,var(--signature-blue) 42%,var(--signature-lilac) 47%,var(--ink) 58%,var(--ink) 100%);background-size:300% 100%;background-clip:text;-webkit-background-clip:text;animation:signature-headline-ink 10s calc(var(--i)*65ms) ease-in-out infinite!important}
.zan-signature-preview .perfect-apply[data-typography="11"] .line-three .glyph::before,.zan-signature-preview .perfect-apply[data-typography="11"] .line-three .glyph::after{-webkit-text-stroke:1.5px var(--ink)}
.zan-signature-preview .portal-ring{border-color:var(--signature-blue);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--signature-blue) 60%,transparent);transition:border-color .4s}
.zan-signature-preview .perfect-apply[data-typography="11"] .hero-support{margin-top:5px;max-width:235px}
.zan-signature-preview .perfect-apply .hero-cta{font-family:var(--font-chivo),sans-serif;font-size:13px;font-weight:600;justify-content:space-between;gap:30px;border-color:color-mix(in srgb,var(--ink) 40%,transparent);padding:15px 0;min-height:48px}
.zan-signature-preview .hero-drafting{opacity:.35}
.zan-signature-preview .hero-portal[data-travelling=true] .signature-annotations{opacity:0;transition:opacity .15s}
.zan-signature-preview .hero-portal[data-travelling=true] .zan-signature-background *{animation-play-state:paused!important}
.zan-signature-preview .perfect-apply:not(.settled) .zan-signature-background *,.zan-signature-preview .perfect-apply.offscreen .zan-signature-background *,.zan-signature-preview .perfect-apply[data-signature-hidden=true] .zan-signature-background *{animation-play-state:paused!important}
.zan-signature-preview[data-signature-paused=true] .zan-signature-background *,.zan-signature-preview[data-signature-paused=true] .signature-annotations *,.zan-signature-preview[data-signature-paused=true] .line-two .glyph::before,.zan-signature-preview[data-signature-paused=true] .line-two .glyph::after{animation-play-state:paused!important}
.zan-signature-preview[data-signature-enabled=false] .zan-signature-background,.zan-signature-preview[data-signature-enabled=false] .signature-annotations{visibility:hidden}
.zan-signature-preview[data-signature-enabled=false] .line-two .glyph::before,.zan-signature-preview[data-signature-enabled=false] .line-two .glyph::after{animation:none!important;background:none!important;color:var(--ink)!important}
.signature-preview-controls{position:fixed;bottom:14px;left:16px;z-index:90;font-family:var(--font-chivo),sans-serif;color:var(--text-main);max-width:min(330px,calc(100vw - 32px))}
.signature-preview-toggle{display:flex;align-items:center;gap:10px;border:1px solid var(--border-strong);padding:11px 14px;background:var(--bg-primary);color:var(--text-main);box-shadow:0 4px 16px #17141d0c;font-size:8px;font-weight:600;letter-spacing:.1em;cursor:pointer}
.signature-preview-toggle>i{height:5px;width:5px;border-radius:50%;background:#689583}.signature-preview-toggle>span{margin-left:20px;font-size:15px;line-height:1}
.signature-preview-details{background:var(--bg-primary);border:1px solid var(--border-strong);padding:20px;margin-bottom:8px;box-shadow:0 10px 40px #17141d1a}
.signature-preview-details>strong{font-size:10px;letter-spacing:.1em}.signature-preview-details>p{font-size:11px;line-height:1.8;color:var(--text-muted);margin:12px 0}.signature-preview-details>div{display:flex;gap:8px;flex-wrap:wrap}.signature-preview-details button{font:600 10px var(--font-chivo),sans-serif;border:1px solid var(--border-strong);background:var(--bg-primary);color:var(--text-main);padding:10px;cursor:pointer}.signature-preview-details>small{display:block;font-size:9px;line-height:1.6;margin:12px 0;color:var(--text-muted)}.signature-preview-details>a{font-size:10px;text-decoration:underline;text-underline-offset:4px}
@keyframes signature-mark-drift{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(12px,-14px,0)}}
@keyframes signature-field-drift{0%,100%{transform:translate3d(0,0,0) rotate(-1deg)}50%{transform:translate3d(-18px,12px,0) rotate(1deg)}}
@keyframes signature-contour-flow{to{stroke-dashoffset:-100}}
@keyframes signature-cut-flow{to{stroke-dashoffset:-100}}
@keyframes signature-orbit{from{transform:rotate(-24deg)}to{transform:rotate(336deg)}}
@keyframes signature-tape{to{transform:translateX(-50%)}}
@keyframes signature-dot{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes signature-arrow{0%,75%,100%{transform:translateY(0)}85%{transform:translateY(3px)}}
@keyframes signature-headline-ink{0%,25%{background-position:100% 50%}60%,100%{background-position:0% 50%}}
@media(min-width:1800px){.zan-signature-preview .perfect-apply[data-typography="11"] .hero-type{left:6%}.signature-kicker,.signature-bottom{left:6%}}
@media(max-width:999px){
 .zan-signature-preview .perfect-apply[data-typography="11"] .hero-type{top:17%;left:6%;width:88%;max-width:600px}
 .zan-signature-preview .perfect-apply[data-typography="11"] h1{font-size:clamp(78px,20.5vw,140px);margin:22px 0 20px}
 .zan-signature-preview .perfect-apply[data-typography="11"] .line-one{font-size:.29em;margin-bottom:.25em}
 .zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:1.05em;margin-left:.3em}
 .signature-kicker{left:6%;top:13%;font-size:7px;gap:9px;letter-spacing:.13em}
 .signature-material-note{display:none}.signature-coordinate{display:none}
 .signature-bottom{left:6%;right:6%;bottom:max(7%,calc(100% - 100svh + 55px))}.signature-bottom>p{display:none}
 .signature-scroll{margin-left:auto;font-size:7px;gap:12px}.signature-scroll svg{height:34px;width:34px}
 .signature-orbit{opacity:.16}.signature-contour{opacity:.22}.signature-wide-ribbon{opacity:.075}
 .zan-signature-field{width:170%;left:-48%;height:100%;top:8%}.signature-z-mark{opacity:.055}
 .zan-signature-preview .perfect-apply[data-typography="11"] .hero-support{max-width:200px}
 .zan-signature-preview .perfect-apply .hero-cta{font-size:11px;padding:9px 0;min-height:42px}
 .signature-edge-tape{font-size:6px;height:20px;letter-spacing:.15em}
 .signature-preview-controls{bottom:10px;left:10px}.signature-preview-toggle{font-size:7px;padding:10px;gap:7px}.signature-preview-toggle>span{margin-left:7px}
}
@media(max-height:650px) and (min-width:1000px){.zan-signature-preview .perfect-apply[data-typography="11"] h1{font-size:13.5vh}.zan-signature-preview .perfect-apply[data-typography="11"] .hero-type{top:22%}.signature-kicker{top:19%}.signature-bottom{bottom:7%}}
@media(prefers-reduced-motion:reduce){.zan-signature-background *,.signature-annotations *{animation:none!important}.zan-signature-preview .line-two .glyph::before,.zan-signature-preview .line-two .glyph::after{animation:none!important;background:none!important;color:var(--ink)!important}.zan-signature-background,.signature-annotations{transition:none!important}}
`;
export default signatureStyles;
