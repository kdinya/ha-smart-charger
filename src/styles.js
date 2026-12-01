// === Module: src/styles.js ===
const STYLE = `ha-card{display:block;position:relative;overflow:hidden;border:0;border-radius:32px;width:100%;
  background:#d4e0f0;
  box-shadow:0 16px 40px rgba(40,60,100,.22);
  font-family:system-ui,-apple-system,"SF Pro Display","Segoe UI",Roboto,sans-serif;
  color:#1e293b;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
*,*:before,*:after{box-sizing:border-box}
button{font:inherit;border:0;background:none;padding:0;cursor:pointer}
svg{display:inline-block;vertical-align:middle}

.wrap{display:flex;min-height:100%;width:100%}
.shell{display:flex;flex-direction:row;align-items:stretch;width:100%;min-height:100%}

/* ---- Sidebar ---- */
.side{width:72px;background:linear-gradient(180deg,#101726 0%,#0d131f 100%);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:22px 0;flex-shrink:0}
.nav{display:flex;flex-direction:column;gap:14px;width:100%;align-items:center}
.nav button{width:46px;height:46px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#64748b;background:transparent;border:0;cursor:pointer;transition:.2s;font-size:10px;font-weight:600;padding:2px}
.nav button .ni{display:flex;align-items:center;justify-content:center}
.nav button .ni svg{width:22px;height:22px}
.nav button:hover{color:#cbd5e1;background:rgba(255,255,255,.05)}
.nav button.active{background:linear-gradient(135deg,#0084ff,#0050c8);color:#fff;box-shadow:0 0 16px rgba(0,132,255,.55),inset 0 1px 0 rgba(255,255,255,.4)}
.nav button span:not(.ni){display:none}

.sfoot{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:10px;color:#64748b;text-align:center}
.sfoot .bolt{width:36px;height:36px;border-radius:12px;background:rgba(0,132,255,.15);display:flex;align-items:center;justify-content:center;color:#0084ff;box-shadow:0 0 14px rgba(0,132,255,.35)}
.sfoot .bolt svg{width:20px;height:20px}
.sfoot b{color:#94a3b8;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}

.mnav{display:none}

/* ---- Main Shell ---- */
.main{flex:1;padding:18px 22px;display:flex;flex-direction:column;gap:14px;min-width:0;
  background:radial-gradient(circle at 50% 10%,rgba(255,255,255,.35) 0%,transparent 70%)}

/* ---- Glassmorphism card base ---- */
.glass{background:rgba(255,255,255,.52);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  border:1px solid rgba(255,255,255,.85);border-radius:24px;
  box-shadow:0 6px 20px rgba(50,70,110,.08),inset 0 1px 1px rgba(255,255,255,.95)}

/* ---- Header ---- */
.head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.head .title h1{font-size:24px;font-weight:800;color:#0f172a;margin:0;letter-spacing:-.02em}
.head .title p{font-size:13px;font-weight:500;color:#64748b;margin:1px 0 0}
.chips{display:flex;align-items:center;gap:8px}
.chip{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:18px;
  background:rgba(255,255,255,.55);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.85);
  box-shadow:0 2px 8px rgba(50,70,110,.06);font-size:12.5px;font-weight:600;color:#334155}
.chip svg{width:16px;height:16px;color:#64748b}
.chip.online .dot{width:8px;height:8px;border-radius:50%;background:#00c853;box-shadow:0 0 8px #00c853}
.chip.online.off .dot{background:#ef4444;box-shadow:0 0 8px #ef4444}
.chip.online .row{display:inline-flex;align-items:center;gap:6px}
.chip.online small{display:none}
.chip.wifi .bars{display:inline-flex;align-items:flex-end;gap:1.5px;height:12px}
.chip.wifi .bars i{width:2.5px;background:#334155;border-radius:.8px}

/* Alerts & Banner */
.alert{display:none;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px;border-radius:18px;background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.35);color:#b91c1c;font-size:13.5px;font-weight:600}
.alert.show{display:flex}
.alert.warn{background:rgba(245,158,11,.12);border-color:rgba(245,158,11,.35);color:#b45309}
.banner{display:none;padding:10px 16px;border-radius:18px;background:rgba(0,132,255,.1);border:1px solid rgba(0,132,255,.3);color:#0369a1;font-size:13.5px;font-weight:600}
.banner.show{display:block}

/* ---- Row 1: PSU + Gauges + Stats ---- */
.row1{display:grid;grid-template-columns:360px minmax(0,1.45fr) minmax(0,0.85fr);gap:14px;align-items:stretch}
.psu-cell{display:flex;align-items:center;justify-content:center;padding:4px 6px;background:transparent;border:0;box-shadow:none}
.psusvg{width:100%;max-height:220px;height:auto;display:block}

.rightcol{display:flex;flex-direction:column;gap:12px}

/* Gauges card */
.gauges{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:14px 18px 10px}
.gauge{display:flex;flex-direction:column;align-items:center;text-align:center;position:relative}
.gbox{width:100%;max-width:190px;position:relative;margin:0 auto}
.gbox svg{width:100%;height:auto;display:block}
.gtxt{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-top:14px}
.gico{width:20px;height:20px;margin-bottom:2px}
.gico svg{width:20px;height:20px}
.g-v .gico{color:#0084ff;filter:drop-shadow(0 0 6px rgba(0,132,255,.5))}
.g-a .gico{color:#00c853;filter:drop-shadow(0 0 6px rgba(0,200,83,.5))}
.gnum{font-size:30px;font-weight:800;color:#0f172a;line-height:1;letter-spacing:-.02em}
.gunit{font-size:15px;font-weight:700;color:#64748b;margin-left:2px}
.gset{font-size:11.5px;font-weight:600;color:#64748b;margin-top:4px;padding:3px 8px;border-radius:10px;background:rgba(0,0,0,.04)}

/* Col3: Top mini metrics (Power & Energy) */
.col3{display:flex;flex-direction:column;gap:12px;justify-content:space-between}
.stat{position:relative;overflow:hidden;padding:12px 16px;border-radius:20px;display:flex;flex-direction:column;justify-content:space-between;flex:1}
.sh{display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:.05em}
.sh svg{width:14px;height:14px}
.sv{display:flex;align-items:baseline;gap:4px;z-index:2;position:relative}
.sv span{font-size:26px;font-weight:800;color:#0f172a;line-height:1}
.sv small{font-size:13px;font-weight:600;color:#64748b}

.spark{position:absolute;right:0;bottom:0;width:55%;height:46px;z-index:1;pointer-events:none}
.ebars{position:absolute;right:14px;bottom:12px;display:flex;align-items:flex-end;gap:3px;height:24px;z-index:2}
.ebars i{width:5px;border-radius:2px;background:rgba(0,200,83,.2);transition:.2s}
.ebars i:nth-child(1){height:7px}
.ebars i:nth-child(2){height:12px}
.ebars i:nth-child(3){height:18px}
.ebars i:nth-child(4){height:24px}
.ebars i.on{background:#00c853;box-shadow:0 0 10px rgba(0,200,83,.6)}

/* ---- Row 2: Sliders and Output buttons ---- */
.row2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 200px;gap:12px;align-items:stretch}
.ctl{padding:12px 16px;border-radius:20px;display:flex;flex-direction:column;justify-content:space-between;gap:8px}
.ctl.locked{opacity:.65;pointer-events:none}
.ctl .ch{display:flex;align-items:center;justify-content:space-between;font-size:13.5px;font-weight:700;color:#334155}
.ctl .ch .val{font-size:16px;font-weight:800;color:#0f172a;background:rgba(255,255,255,.75);padding:3px 10px;border-radius:12px;border:1px solid rgba(255,255,255,.9);box-shadow:0 2px 6px rgba(50,70,110,.06)}
.ctl .ch .i{display:inline-flex;align-items:center;gap:4px}
.ctl .ch .i svg{width:16px;height:16px}
.ctl .ch .ib svg{color:#0084ff}
.ctl .ch .ig svg{color:#00c853}
.sl{display:flex;align-items:center;gap:8px}
.rb{width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.9);box-shadow:0 2px 6px rgba(50,70,110,.1);display:flex;align-items:center;justify-content:center;cursor:pointer;color:#334155;font-size:15px;font-weight:700;transition:.15s}
.rb:hover{background:#fff;box-shadow:0 3px 8px rgba(50,70,110,.15)}
.rb:active{transform:scale(.94)}

input[type="range"]{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:4px;outline:none;background:rgba(200,215,235,.6);box-shadow:inset 0 1px 3px rgba(0,0,0,.15);cursor:pointer}
.ctlV input[type="range"]{background:linear-gradient(to right,#0084ff 0%,#0084ff var(--p,0%),rgba(200,215,235,.6) var(--p,0%),rgba(200,215,235,.6) 100%)}
.ctlA input[type="range"]{background:linear-gradient(to right,#00c853 0%,#00c853 var(--p,0%),rgba(200,215,235,.6) var(--p,0%),rgba(200,215,235,.6) 100%)}
input[type="range"]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffffff 0%,#d8e2f0 100%);box-shadow:0 2px 8px rgba(40,60,100,.3),0 0 0 1px rgba(255,255,255,.9);cursor:pointer;transition:transform .1s}
input[type="range"]::-webkit-slider-thumb:hover{transform:scale(1.12)}
input[type="range"]::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffffff 0%,#d8e2f0 100%);box-shadow:0 2px 8px rgba(40,60,100,.3),0 0 0 1px rgba(255,255,255,.9);border:0;cursor:pointer}

.outp{padding:8px;border-radius:20px;display:flex;flex-direction:column;justify-content:center}
.obtns{display:flex;gap:8px;height:100%}
.ob{flex:1;border-radius:16px;border:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:14px;font-weight:700;transition:.15s}
.ob svg{width:22px;height:22px}
.ob.on{background:radial-gradient(ellipse at 50% 20%,#38bdf8 0%,#0077ff 55%,#0047b3 100%);color:#fff;box-shadow:0 0 32px rgba(0,132,255,.75),0 4px 16px rgba(0,70,200,.4),inset 0 1px 0 rgba(255,255,255,.55)}
.ob.on:active{transform:scale(.97)}
.ob.on:disabled{opacity:.6;box-shadow:none;cursor:not-allowed}
.ob.offb{background:linear-gradient(180deg,#334155,#1e293b);color:#cbd5e1;border:1px solid rgba(255,255,255,.12);box-shadow:0 3px 10px rgba(15,23,42,.3)}
.ob.offb:active{transform:scale(.97)}
.ob.offb:disabled{opacity:.6;cursor:not-allowed}

/* ---- Quick Presets Row ---- */
.quick{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 12px;border-radius:20px;flex-wrap:nowrap;overflow:hidden;width:100%;box-sizing:border-box}
.qt{display:flex;align-items:center;gap:4px;font-size:13px;font-weight:700;color:#1e293b;white-space:nowrap;flex-shrink:0}
.qt svg{width:16px;height:16px;color:#ffb703}
.pre{flex:1 1 auto;min-width:0;padding:5px 6px;border-radius:11px;background:linear-gradient(180deg,#f8faff,#e5ebf5);box-shadow:0 2px 5px rgba(50,70,110,.08),inset 0 1px 0 #fff;text-align:center;font-size:11.5px;font-weight:600;line-height:1.2;color:#2f3b5c;border:1px solid rgba(255,255,255,.9);white-space:nowrap;flex-shrink:0;cursor:pointer;transition:.15s}
.pre.act{background:linear-gradient(180deg,#2b84ff,#0056d6);color:#fff;border-color:transparent;box-shadow:0 0 14px rgba(0,110,255,.55),inset 0 1px 0 rgba(255,255,255,.4)}
.pre:disabled{opacity:.6}
.qsep{width:1px;height:24px;margin:0 2px;background:rgba(80,100,150,.2);flex-shrink:0}
.cb{flex:1.2 1 auto;min-width:0;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:5px 6px;border-radius:11px;background:linear-gradient(180deg,#f8faff,#e5ebf5);box-shadow:0 2px 5px rgba(50,70,110,.08),inset 0 1px 0 #fff;font-size:11.5px;font-weight:600;color:#26324f;white-space:nowrap;border:1px solid rgba(255,255,255,.9);flex-shrink:0;cursor:pointer;transition:.15s}
.cb svg{width:16px;height:16px;flex:none}
.cb.life svg{color:#00c853}.cb.lead svg{color:#26324f}
.cb:disabled{opacity:.6}

/* ---- Row 4: Bottom row (Chart + Protections + Fan) ---- */
.row4{display:grid;grid-template-columns:minmax(0,2.5fr) minmax(0,1.15fr) 130px;gap:12px;align-items:stretch}

.chartc{padding:12px 16px;border-radius:22px;min-width:0;display:flex;flex-direction:column;gap:6px}
.tabs{display:flex;align-items:center;justify-content:space-between;margin-bottom:2px}
.tab{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:12px;background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.8);font-size:12px;font-weight:700;color:#475569;cursor:pointer;transition:.15s}
.tab svg{width:16px;height:16px}
.tab.act{background:linear-gradient(180deg,#2b84ff,#0056d6);color:#fff;border-color:transparent;box-shadow:0 0 12px rgba(0,110,255,.55),inset 0 1px 0 rgba(255,255,255,.4)}
.legend{display:flex;gap:10px;font-size:11.5px;font-weight:600;color:#64748b}
.legend span{display:inline-flex;align-items:center;gap:4px}
.legend i{width:7px;height:7px;border-radius:50%}
.legend i.lv{background:#0084ff}
.legend i.li{background:#00c853}
.legend i.lp{background:#ff9800}
.pane{display:none;width:100%}.pane.act{display:block}
.chart{width:100%;height:175px;display:block}

.prot{padding:12px 16px;border-radius:22px;display:flex;flex-direction:column;gap:8px}
.prot h3{display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:700;color:#1e293b;margin:0}
.prot h3 svg{width:17px;height:17px;color:#0084ff}
.pl{display:flex;flex-direction:column;gap:6px;margin-top:2px}
.pl .it{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#334155}
.pl .it svg{width:15px;height:15px;color:#00c853;flex:none}
.pl .it.bad svg{color:#ef4444}
.pl .it.na svg{color:#94a3b8}

.fanc{padding:12px 14px;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center}
.fanc h3{font-size:12px;font-weight:700;color:#64748b;margin:0;text-transform:uppercase;letter-spacing:.05em}
.fanc .fansvg{width:86px;height:86px;display:block;margin:2px auto}
.fanc .fmode{font-size:15px;font-weight:800;color:#0084ff}

@media (prefers-reduced-motion:reduce){.fanrot{animation:none}}

/* 3D PSU Element Styling */
.psu-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.psu-svg-element {
  width: 100%;
  height: auto;
  max-height: 220px;
  display: block;
  filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.18));
}
`;
