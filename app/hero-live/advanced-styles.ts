const advancedStyles=String.raw`
.advanced-study .perfect-apply{--direction-paper:var(--bg);--direction-ink:var(--ink)}
.direction-study-11{--direction-accent:#8f72b5}.direction-study-12{--direction-accent:#7e68a0}.direction-study-13{--direction-accent:#9a7fbb}.direction-study-14{--direction-accent:#5d9db6}.direction-study-15{--direction-accent:#9679b4}
.advanced-material-stage{position:absolute;inset:0;overflow:hidden;background:var(--bg)}
.advanced-material-stage>canvas{display:block;width:100%!important;height:100%!important;pointer-events:none}
.advanced-study .perfect-apply #apply-canvas{transform:scale(.84);transform-origin:83% 48%}
.advanced-study .direction-art{background:var(--bg)}
.advanced-study .direction-footnote,.advanced-study .direction-scroll{display:none}
.advanced-pointer-copy{position:absolute;left:4.2%;bottom:max(12%,calc(100% - 100svh + 95px));font-size:10px;line-height:1.8;color:var(--ink);max-width:250px}
.advanced-pointer-copy>span{display:block;font-size:8px;color:var(--muted);margin-top:5px;letter-spacing:.08em}
.advanced-study .direction-kicker{font-size:8px;letter-spacing:.12em;color:var(--ink)}
.advanced-study.material-directions.zan-signature-preview.direction-study .perfect-apply[data-typography="11"] .line-two .glyph::before,.advanced-study.material-directions.zan-signature-preview.direction-study .perfect-apply[data-typography="11"] .line-two .glyph::after{animation:none!important;background:none!important;color:var(--ink)!important}
.advanced-study.zan-signature-preview .perfect-apply[data-typography="11"] .hero-type{left:4%;top:21%;width:45%;max-width:700px}
.advanced-study.zan-signature-preview .perfect-apply[data-typography="11"] h1{font-size:clamp(92px,10.5vw,180px);letter-spacing:-.045em;line-height:.86}
.direction-study-11.zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:.87em;margin-left:0}
.direction-study-12.zan-signature-preview .perfect-apply[data-typography="11"] .line-one{font-size:.27em;letter-spacing:.06em}
.direction-study-12.zan-signature-preview .perfect-apply[data-typography="11"] .line-two{font-size:.72em;letter-spacing:-.03em}
.direction-study-12.zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:1.12em;margin-left:.08em}
.direction-study-13.zan-signature-preview .perfect-apply[data-typography="11"] .line-one{font-size:.53em;letter-spacing:-.02em;margin-bottom:.15em}
.direction-study-13.zan-signature-preview .perfect-apply[data-typography="11"] .line-two{font-size:.6em;letter-spacing:.01em;padding-bottom:.2em}
.direction-study-13.zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:1.04em;margin-left:.05em}
.direction-study-15.zan-signature-preview .perfect-apply[data-typography="11"] .line-one{font-size:.4em;letter-spacing:.02em}
.direction-study-15.zan-signature-preview .perfect-apply[data-typography="11"] .line-three .glyph::before,.direction-study-15.zan-signature-preview .perfect-apply[data-typography="11"] .line-three .glyph::after{color:transparent;-webkit-text-stroke:1.5px var(--ink)}
.advanced-motion-toggle{font:400 9px var(--font-chivo),sans-serif;padding:9px 11px;border:1px solid #26252430;background:transparent;color:#262524;cursor:pointer}
.advanced-motion-toggle:hover,.advanced-motion-toggle[aria-pressed=true]{background:#e8e0ee;border-color:#9a7fbb}
@media(max-width:999px){.advanced-study .perfect-apply #apply-canvas{transform:scale(.94);transform-origin:50% 64%}.advanced-study.zan-signature-preview .perfect-apply[data-typography="11"] .hero-type{top:17%;left:6%;width:88%}.advanced-study.zan-signature-preview .perfect-apply[data-typography="11"] h1{font-size:clamp(78px,20.5vw,140px)}.advanced-pointer-copy{left:6%;font-size:8px;bottom:max(12%,calc(100% - 100svh + 75px));max-width:175px}.advanced-pointer-copy>span{font-size:6px}.advanced-study .direction-kicker{font-size:6px}.advanced-motion-toggle{font-size:7px;padding:8px 6px}.advanced-study .direction-switcher{gap:3px}.advanced-study .direction-switcher nav a{min-width:29px}.advanced-study .direction-all{padding:7px 5px}}
`;
export default advancedStyles;
