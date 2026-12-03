const materialDirectionStyles=String.raw`
.material-directions .perfect-apply{--direction-paper:var(--bg);--direction-ink:var(--ink)}
.direction-study-6{--direction-accent:#529db8}.direction-study-7{--direction-accent:#8d79b0}.direction-study-8{--direction-accent:#a18cd1}.direction-study-9{--direction-accent:#5499b5}.direction-study-10{--direction-accent:#ab85a5}
.material-directions .direction-art{background:var(--bg)}
.material-directions .direction-kicker{color:var(--muted);font-size:8px;letter-spacing:.16em}
.material-directions .direction-footnote{color:var(--ink)}
.material-directions .direction-footnote>p{max-width:210px}
.material-directions .direction-scroll{color:var(--ink);background:color-mix(in srgb,var(--bg) 85%,transparent);padding:8px 10px;gap:14px}
.material-directions .direction-scroll>i{border-color:color-mix(in srgb,var(--direction-accent) 50%,transparent);color:var(--direction-accent)}
.material-directions.zan-signature-preview.direction-study .perfect-apply[data-typography="11"] .line-two .glyph::before,.material-directions.zan-signature-preview.direction-study .perfect-apply[data-typography="11"] .line-two .glyph::after{color:transparent!important;background:linear-gradient(110deg,var(--ink) 20%,var(--ink) 38%,var(--direction-accent) 46%,var(--ink) 55%,var(--ink) 80%)!important;background-size:280% 100%!important;background-clip:text!important;-webkit-background-clip:text!important;animation:material-ink-light 12s ease-in-out infinite!important}
.direction-study-8.zan-signature-preview .perfect-apply[data-typography="11"] .line-three,.direction-study-10.zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:.86em;margin-left:.12em}
/* 06: Broad pastel film, visibly layered rather than a generic animated gradient. */
.vinyl-flow-art{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.vf-layer{transform-origin:70% 50%}.vf-layer-one{opacity:.49;animation:vf-film-one 18s ease-in-out infinite}.vf-layer-two{opacity:.5;animation:vf-film-two 15s ease-in-out infinite}.vf-layer-three{opacity:.52;animation:vf-film-three 20s ease-in-out infinite}
.vf-edge-light{stroke-dasharray:10 90;opacity:.8;animation:vf-edge-glide 17s linear infinite}
.material-process-label{position:absolute;top:12%;right:5%;display:flex;gap:12px;align-items:center;font:600 7px/1.5 var(--font-chivo),sans-serif;letter-spacing:.1em;color:var(--muted)}
.material-process-label>i{height:1px;width:20px;background:#a18cd1}
.direction-study-6 .direction-footnote{bottom:max(7%,calc(100% - 100svh + 80px))}
.direction-study-6 .direction-footnote>p{background:color-mix(in srgb,var(--bg) 65%,transparent);padding:4px 0}
/* 07: Registration paper and a plotter path, grounded in cutting stickers. */
.cutting-paper-grid{position:absolute;inset:76px 0 0;background:linear-gradient(#a18cd10c 1px,transparent 1px),linear-gradient(90deg,#a18cd10c 1px,transparent 1px);background-size:42px 42px;mask-image:linear-gradient(90deg,transparent 10%,#000 47%)}
.cutting-bed{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.cutting-line-progress{stroke-dasharray:7 93;animation:plotter-cut-line 24s linear infinite}
.cutting-registration{opacity:.7}
.cutting-caption{position:absolute;right:5%;top:13%;display:flex;align-items:center;gap:16px;writing-mode:vertical-rl;font-size:7px;letter-spacing:.13em;color:var(--muted)}
.cutting-caption>i{height:32px;width:1px;background:#a18cd16b}
.cutting-edge-sample{position:absolute;left:23%;bottom:20%;width:170px;height:95px;border:1px solid #a18cd14d;border-radius:4px;background:color-mix(in srgb,var(--bg) 88%,#a18cd1);box-shadow:6px 8px 18px #2921340a;transform:rotate(-9deg);color:var(--muted);padding:12px;animation:cutting-sample-breathe 12s ease-in-out infinite}
.cutting-edge-sample>span{font:900 35px/.9 var(--font-archivo),sans-serif;letter-spacing:-.035em;color:var(--direction-accent)}
.cutting-edge-sample>i{position:absolute;inset:6px;border:1px dashed #a18cd150;border-radius:3px}.cutting-edge-sample>small{font-size:6px;letter-spacing:.13em;display:block;margin-top:11px}
/* 08: One color palette, three deliberately different finish responses. */
.finish-panel-field{position:absolute;inset:-5% -8% -10% 43%;display:flex;gap:18px;transform:rotate(15deg);transform-origin:center}
.finish-panel{position:relative;flex:1;overflow:hidden;border:1px solid #fff8;box-shadow:-12px 15px 25px #3026370a;animation:finish-panel-breathe 17s calc(var(--panel)*-3s) ease-in-out infinite}
.finish-panel-0{background:#c3b0dc}.finish-panel-1{background:#bedfeb}.finish-panel-2{background:#efd0d3}
.finish-panel>span{position:absolute;left:15px;top:15%;writing-mode:vertical-rl;font-size:9px;letter-spacing:.17em;color:#53495d}
.finish-reflection{position:absolute;top:-20%;bottom:-20%;width:48%;left:-65%;background:linear-gradient(90deg,transparent,#ffffffb3 48%,#ffffffeb 51%,transparent);transform:skewX(-10deg);animation:finish-reflection-glide 12s ease-in-out infinite}
.finish-panel-1 .finish-reflection{width:110%;background:linear-gradient(90deg,transparent,#ffffff48 50%,transparent);animation-delay:-4s}
.finish-panel-2 .finish-reflection{display:none}
.finish-sample-row{position:absolute;left:5%;top:66%;display:flex;gap:14px}
.finish-sample{width:76px;font-size:8px;color:var(--muted)}.finish-sample>i{display:block;position:relative;height:65px;overflow:hidden;background:#b9a0d6;border:1px solid #ffffff90;box-shadow:3px 5px 8px #30263712;border-radius:1px}
.finish-sample>span{display:block;margin-top:10px}
.finish-sample-0>i::after,.finish-sample-1>i::after{content:"";position:absolute;inset:-20%;background:linear-gradient(110deg,transparent 20%,#ffffffb8 49%,transparent 60%);animation:finish-sample-light 10s ease-in-out infinite}
.finish-sample-1>i{background:#b9a0d6}.finish-sample-1>i::after{opacity:.45;background:linear-gradient(110deg,transparent 10%,#fff9 49%,transparent 85%);animation-delay:-3s}.finish-sample-2>i{background:#b9a0d6}
.finish-caption{position:absolute;right:4%;top:12%;font-size:8px;line-height:1.9;letter-spacing:.08em;color:var(--muted)}.finish-caption>strong{font-weight:600;color:var(--ink)}
.direction-study-8 .direction-footnote>p{display:none}
.direction-study-8 .direction-footnote{bottom:max(7%,calc(100% - 100svh + 67px))}
/* 09: A livery sketch with the pastel stripe family already used by ZAN. */
.livery-plan{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.livery-body{opacity:.36}.livery-stripe-group{transform-origin:72% 50%;animation:livery-panel-flex 19s ease-in-out infinite}.livery-stripe-cyan{opacity:.6}.livery-stripe-lilac{opacity:.52}.livery-stripe-pink{opacity:.55}
.livery-trace{stroke-dasharray:9 91;animation:livery-trace-glide 15s linear infinite}
.livery-registration{position:absolute;right:5%;top:13%;font:600 8px/1.7 var(--font-chivo),sans-serif;letter-spacing:.08em;color:var(--direction-accent)}.livery-registration>span{font-size:7px;font-weight:400;color:var(--muted)}
.livery-palette{position:absolute;left:25%;bottom:19%;display:flex;gap:5px;align-items:center;transform:rotate(-12deg)}
.livery-palette>i{display:block;height:80px;width:24px;transform:skewX(-25deg);background:#8fd3f4}.livery-palette>i:nth-child(2){background:#a18cd1}.livery-palette>i:nth-child(3){background:#ffb2b7}.livery-palette>span{font-size:6px;color:var(--muted);letter-spacing:.12em;writing-mode:vertical-rl;margin-left:9px}
/* 10: The liner and peel are part of the story the squeegee already tells. */
.release-paper{position:absolute;top:10%;left:38%;width:63%;height:82%;background:color-mix(in srgb,var(--bg) 93%,#a18cd1);border:1px solid #a18cd129;transform:rotate(-8deg);background-image:radial-gradient(#a18cd12a .7px,transparent .7px);background-size:11px 11px;box-shadow:0 10px 30px #30263706}
.release-paper>span{position:absolute;left:18px;bottom:18px;writing-mode:vertical-rl;font-size:7px;letter-spacing:.17em;color:var(--muted)}
.peel-vinyl-sheet{position:absolute;top:9%;right:-6%;width:58%;height:80%;border:1px solid #ffffff80;transform:perspective(1100px) rotateY(-12deg) rotateZ(10deg);box-shadow:8px 18px 20px #30263714;animation:peel-sheet-flex 17s ease-in-out infinite}
.peel-vinyl-print{position:absolute;inset:0;background:linear-gradient(120deg,#e3d4ed,#f1d8df 56%,#d6e7ef);clip-path:polygon(0 0,100% 0,100% 68%,68% 100%,0 100%);padding:50px 30px;color:#b89ec6}
.peel-vinyl-print>span{display:block;font:900 4.8vw/.88 var(--font-archivo),sans-serif;letter-spacing:-.025em;margin:8px 0;opacity:.58}
.peel-return{position:absolute;right:0;bottom:0;width:32%;height:32%;clip-path:polygon(0 0,100% 0,0 100%);background:linear-gradient(135deg,#b7a7c6,#faf6f9 25%,#d8c8e1 48%,#f9f6f6 51%,#e2d9e6);transform-origin:0 0;animation:peel-corner-flex 12s ease-in-out infinite}
.peel-return>i{position:absolute;inset:0;background:linear-gradient(110deg,transparent 28%,#fff 48%,transparent 64%);animation:finish-sample-light 13s ease-in-out infinite}
.peel-contact-shadow{position:absolute;right:4%;bottom:5%;width:30%;height:2%;background:#3e2a4920;filter:blur(8px);transform:rotate(-44deg);animation:peel-shadow 12s ease-in-out infinite}
.peel-process{position:absolute;right:6%;top:13%;display:flex;gap:10px;align-items:center;font-size:7px;letter-spacing:.1em;color:var(--muted)}.peel-process>i{height:3px;width:3px;background:#a18cd1;border-radius:50%}
.peel-material-tag{position:absolute;left:23%;bottom:19%;width:155px;height:95px;transform:rotate(-10deg);background:#dbc8e3;border:1px solid #f4ebf9;box-shadow:4px 7px 12px #3026370a;color:#766182;display:flex;align-items:center;gap:12px;padding:16px;animation:cutting-sample-breathe 13s ease-in-out infinite}
.peel-material-tag>b{font:900 45px/.9 var(--font-archivo),sans-serif;letter-spacing:-.07em}.peel-material-tag>small{font-size:6px;line-height:1.7;letter-spacing:.06em}
@keyframes material-ink-light{0%,25%{background-position:100% 50%}65%,100%{background-position:0% 50%}}
@keyframes vf-film-one{50%{transform:translate3d(-22px,16px,0) rotate(-1deg)}}@keyframes vf-film-two{50%{transform:translate3d(16px,-20px,0) rotate(1deg)}}@keyframes vf-film-three{50%{transform:translate3d(-12px,24px,0)}}@keyframes vf-edge-glide{to{stroke-dashoffset:-100}}
@keyframes plotter-cut-line{to{stroke-dashoffset:-100}}@keyframes cutting-sample-breathe{50%{translate:0 -9px;rotate:2deg}}
@keyframes finish-panel-breathe{50%{translate:0 -25px}}@keyframes finish-reflection-glide{0%,20%{left:-65%}70%,100%{left:145%}}@keyframes finish-sample-light{0%,20%{translate:-100% 0}70%,100%{translate:100% 0}}
@keyframes livery-panel-flex{50%{transform:translate3d(-18px,16px,0) rotate(-1deg)}}@keyframes livery-trace-glide{to{stroke-dashoffset:-100}}
@keyframes peel-sheet-flex{50%{transform:perspective(1100px) rotateY(-7deg) rotateZ(8deg) translateY(-12px)}}@keyframes peel-corner-flex{50%{rotate:-3deg}}@keyframes peel-shadow{50%{opacity:.45;scale:.9 1}}
@media(max-width:999px){
 .material-directions .direction-kicker{font-size:6px;letter-spacing:.12em}
 .material-directions .direction-scroll{bottom:max(7%,calc(100% - 100svh + 70px));padding:5px 7px;font-size:6px}
 .vinyl-flow-art{width:170%;left:-40%;height:100%;top:12%}.material-process-label{top:auto;bottom:21%;right:7%;font-size:6px;gap:6px}.material-process-label>i{width:10px}
 .cutting-paper-grid{background-size:30px 30px;mask-image:linear-gradient(180deg,transparent 25%,#000 65%)}.cutting-bed{width:170%;left:-39%;height:100%;top:18%}.cutting-caption{top:47%;font-size:6px;right:5%}.cutting-edge-sample{width:105px;height:66px;left:9%;bottom:34%;padding:8px}.cutting-edge-sample>span{font-size:23px}.cutting-edge-sample>small{font-size:4px;margin-top:9px}
 .finish-panel-field{inset:46% -22% -3% 19%;gap:8px;transform:rotate(14deg)}.finish-panel>span{font-size:6px;left:8px;top:6%}.finish-caption{display:none}.finish-sample-row{left:7%;top:48%;gap:9px}.finish-sample{width:44px;font-size:6px}.finish-sample>i{height:36px}.finish-sample>span{margin-top:6px}
 .livery-plan{width:180%;left:-45%;height:100%;top:15%}.livery-registration{top:auto;bottom:20%;right:6%;font-size:6px}.livery-registration>span{font-size:5px}.livery-palette{left:9%;bottom:33%;gap:4px}.livery-palette>i{height:46px;width:14px}.livery-palette>span{font-size:4px}
 .release-paper{top:46%;left:25%;width:82%;height:51%}.peel-vinyl-sheet{top:46%;right:-13%;width:79%;height:49%}.peel-vinyl-print{padding:20px 15px}.peel-vinyl-print>span{font-size:9vw}.peel-process{display:none}.peel-material-tag{left:9%;bottom:34%;width:110px;height:66px;padding:10px;gap:8px}.peel-material-tag>b{font-size:33px}.peel-material-tag>small{font-size:4px}
 .direction-study-8.zan-signature-preview .perfect-apply[data-typography="11"] .line-three,.direction-study-10.zan-signature-preview .perfect-apply[data-typography="11"] .line-three{font-size:.84em;margin-left:.13em}
}
@media(prefers-reduced-motion:reduce){.material-directions .direction-art *{animation:none!important}.material-directions .cutting-blade{display:none}.material-directions.zan-signature-preview.direction-study .perfect-apply[data-typography="11"] .line-two .glyph::before,.material-directions.zan-signature-preview.direction-study .perfect-apply[data-typography="11"] .line-two .glyph::after{animation:none!important;background:none!important;color:var(--ink)!important}}
`;
export default materialDirectionStyles;
