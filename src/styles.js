// AI NOTICE: Read AGENTS.md before making any changes.
// === Module: src/styles.js ===
const STYLE = `ha-card{display:block;position:relative;overflow:hidden;overflow:clip;border:0;border-radius:32px;width:100%;container-type:inline-size;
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
.side{width:76px;background:linear-gradient(180deg,#101726 0%,#0d131f 100%);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:18px 0;flex-shrink:0}
.nav{display:flex;flex-direction:column;gap:10px;width:100%;align-items:center;padding:0 8px;box-sizing:border-box}
.nav button{width:100%;height:54px;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#8da2c0;background:transparent;border:0;cursor:pointer;transition:all .2s cubic-bezier(0.16,1,0.3,1);padding:4px 2px;box-sizing:border-box}
.nav button .ni{display:flex;align-items:center;justify-content:center}
.nav button .ni svg{width:20px;height:20px}
.nav button .nl{font-size:9.5px;font-weight:700;line-height:1.1;text-align:center;white-space:nowrap;letter-spacing:-.01em;display:block}
.nav button:hover{color:#ffffff;background:rgba(255,255,255,.08)}
.nav button.active{background:linear-gradient(135deg,#0084ff 0%,#0050c8 100%);color:#fff;box-shadow:0 4px 14px rgba(0,132,255,.4),inset 0 1px 0 rgba(255,255,255,.4)}

.sfoot{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:10px;color:#64748b;text-align:center}
.sfoot .bolt{width:36px;height:36px;border-radius:12px;background:rgba(0,132,255,.15);display:flex;align-items:center;justify-content:center;color:#0084ff;box-shadow:0 0 14px rgba(0,132,255,.35)}
.sfoot .bolt svg{width:20px;height:20px}
.sfoot b{color:#94a3b8;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}

.mnav{display:none}

/* ---- Main Shell ---- */
.main{flex:1;position:relative;padding:18px 22px;display:flex;flex-direction:column;gap:14px;min-width:0;
  background:radial-gradient(circle at 50% 10%,rgba(255,255,255,.35) 0%,transparent 70%)}

/* ---- Glassmorphism card base ---- */
.glass{background:rgba(255,255,255,.52);
  border:1px solid rgba(255,255,255,.85);border-radius:24px;
  box-shadow:0 6px 20px rgba(50,70,110,.08),inset 0 1px 1px rgba(255,255,255,.95)}

/* ---- Header ---- */
.head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.head .title h1{font-size:24px;font-weight:800;color:#0f172a;margin:0;letter-spacing:-.02em}
.head .title p{font-size:13px;font-weight:500;color:#64748b;margin:1px 0 0}
.chips{display:flex;align-items:center;gap:8px}
.chip{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:18px;
  background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.85);
  box-shadow:0 2px 8px rgba(50,70,110,.06);font-size:12.5px;font-weight:600;color:#334155}
.chip svg{width:16px;height:16px;color:#64748b}
.chip.online .dot{width:8px;height:8px;border-radius:50%;background:#00c853;box-shadow:0 0 8px #00c853}
.chip.online.off .dot{background:#ef4444;box-shadow:0 0 8px #ef4444}
.chip.online .row{display:inline-flex;align-items:center;gap:6px}
.chip.online small{display:none}
.chip.wifi .bars{display:inline-flex;align-items:flex-end;gap:1.5px;height:12px}
.chip.wifi .bars i{width:2.5px;background:#334155;border-radius:.8px}

/* Alerts & Banner */
.alert{display:none;align-items:center;justify-content:space-between;gap:10px;padding:12px 18px;border-radius:18px;background:#ffffff;border:1px solid #ef4444;color:#b91c1c;font-size:13.5px;font-weight:600;width:100%;margin-top:14px;box-sizing:border-box}
.alert.show{display:flex}
.alert.warn{background:#ffffff;border-color:#f59e0b;color:#b45309}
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
.ctl.locked .sl{opacity:.5;pointer-events:none}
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

/* Two-Column Responsive Dashboard Grid */
.dash-grid {
  display: grid;
  grid-template-columns: minmax(360px, 1.05fr) minmax(380px, 1.3fr);
  gap: 16px;
  align-items: stretch;
  margin-bottom: 14px;
}
.dash-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.dash-col-left {
  justify-content: flex-start;
}
.dash-col-right {
  justify-content: flex-start;
  gap: 10px;
}

/* 3D PSU Cell - 1.2x larger */
.psu-cell-large {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  background: transparent;
  border: 0;
  box-shadow: none;
  position: relative;
}
.psu-prof-caption {
  position: absolute;
  bottom: 6px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 700;
  color: #475569;
  background: rgba(255, 255, 255, 0.7);
  padding: 2px 10px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);
  cursor: pointer;
  white-space: nowrap;
  max-width: 85%;
  overflow: hidden;
  text-overflow: ellipsis;
  z-index: 5;
  transition: all 0.2s ease;
  line-height: 1.2;
}
.psu-prof-caption:hover {
  background: rgba(255, 255, 255, 0.95);
  color: #0284c7;
  transform: translateX(-50%) translateY(-1px);
}
.psu-prof-caption .psu-prof-ico svg {
  width: 12px;
  height: 12px;
  display: inline-block;
  vertical-align: middle;
}
.psu-cell-large .psusvg {
  width: 100%;
  max-height: 240px;
  height: auto;
  display: block;
  filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.2));
  transition: transform 0.2s ease;
}

.temp-mini-cell {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 14px;
  font-size: 13px;
  font-weight: 700;
  color: #334155;
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 2px 6px rgba(30, 50, 90, 0.05);
}
.temp-mini-cell .temp-icon {
  color: #0284c7;
  display: flex;
  align-items: center;
  justify-content: center;
}
.temp-mini-cell .temp-icon svg {
  width: 17px;
  height: 17px;
}
.temp-mini-cell .temp-label {
  color: #64748b;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.temp-mini-cell .temp-val {
  margin-left: auto;
  font-family: 'Roboto Mono', monospace;
  font-size: 14px;
  font-weight: 800;
  color: #0f172a;
}
.temp-mini-cell .temp-unit {
  font-size: 11px;
  font-weight: 700;
  color: #64748b;
}
.temp-mini-cell.warn .temp-val {
  color: #ea580c;
}
.temp-mini-cell.hot .temp-val {
  color: #dc2626;
}

/* Gauges Expanded across the entire right edge */
.gauges-expanded {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 8px 12px 10px;
  align-items: center;
  flex: 0 0 auto;
}
.gauges-expanded .gauge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
  width: 100%;
}
.gauges-expanded .gauge .gbox {
  width: 100%;
  max-width: 250px;
  height: auto;
  margin: 0 auto;
  position: relative;
}
.gauges-expanded .gauge .gsvg {
  width: 100%;
  height: auto;
  display: block;
}
.gauges-expanded .gtxt {
  padding-top: 6%;
}
.gauges-expanded .gico, .gauges-expanded .gico svg {
  width: 26px;
  height: 26px;
}
.gauges-expanded .gauge .gnum {
  font-size: clamp(34px, 4vw, 54px);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
.gauges-expanded .gunit {
  font-size: clamp(16px, 1.8vw, 22px);
  font-weight: 800;
  color: #64748b;
  margin-top: 2px;
}
.gauges-expanded .gauge .gset {
  margin-top: 2px;
  font-size: 14px;
  font-weight: 700;
  color: #475569;
  padding: 2px 8px;
}

/* Wide screen: head spans full width of left column, right column starts flush at top */
@media (min-width: 821px) {
  .head {
    width: 100%;
    margin-bottom: 2px;
  }
}
@container (min-width: 821px) {
  .head {
    width: 100%;
    margin-bottom: 2px;
  }
}

/* PSU LCD Offline: dim all dashes, labels, units to grey */
.lcd-live-layer.offline text {
  fill: #64748b !important;
  fill-opacity: 0.65 !important;
  filter: none !important;
}
.lcd-live-layer.offline text[fill-opacity="0.04"] {
  fill: #334155 !important;
  fill-opacity: 0.02 !important;
}
.lcd-live-layer.offline rect {
  stroke: #475569 !important;
  stroke-opacity: 0.3 !important;
}
.lcd-live-layer.offline line {
  stroke: #334155 !important;
  opacity: 0.35 !important;
}

/* Sub-row under Gauges: Power & Energy on Left, Round Power Button in Square Block on Right */
.dash-sub-row {
  display: grid;
  grid-template-columns: 1fr 140px;
  gap: 10px;
  align-items: stretch;
}
.dash-stats-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.dash-stats-col .stat {
  padding: 8px 14px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* Square Glass Container with Round Pushbutton Inside */
.pwr-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 10px;
  border-radius: 20px;
  width: 140px;
  height: 140px;
  align-self: center;
  justify-self: center;
  box-sizing: border-box;
  gap: 6px;
}
.pwr-status-text {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: #64748b;
  line-height: 1;
  transition: all 0.25s ease;
}
.pwr-status-text.is-on {
  color: #0284c7;
  text-shadow: 0 0 10px rgba(56, 189, 248, 0.55);
}
.pwr-status-text.is-off {
  color: #64748b;
}
.pwr-status-text.offline {
  color: #94a3b8;
}
.real-pwr-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
.real-pwr-btn:disabled { opacity: .55; cursor: not-allowed; }
.real-pwr-btn .btn-bezel {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  padding: 6px;
  background: linear-gradient(145deg, #d8e5f5, #b4cae4);
  box-shadow:
    0 6px 14px rgba(30, 50, 90, 0.22),
    inset 0 2px 3px rgba(255, 255, 255, 0.95),
    inset 0 -2px 3px rgba(30, 50, 90, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
}
.real-pwr-btn .btn-face {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ffffff 0%, #dce8f7 60%, #b8cde6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.95), 0 3px 6px rgba(0, 0, 0, 0.15);
  color: #64748b;
  transition: all 0.25s ease;
}
.real-pwr-btn .btn-icon, .real-pwr-btn .btn-icon svg {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
}

/* STATE: ON (Illuminated Backlight & Glow) */
.real-pwr-btn.is-on .btn-bezel {
  background: linear-gradient(145deg, #0084ff, #0050c7);
  box-shadow:
    0 0 22px rgba(0, 132, 255, 0.75),
    0 4px 12px rgba(0, 70, 180, 0.45),
    inset 0 2px 4px rgba(255, 255, 255, 0.7);
}
.real-pwr-btn.is-on .btn-face {
  background: radial-gradient(circle at 35% 35%, #38bdf8 0%, #0284c7 60%, #0369a1 100%);
  color: #ffffff;
  box-shadow:
    inset 0 0 12px rgba(255, 255, 255, 0.6),
    0 0 16px rgba(56, 189, 248, 0.85);
}
.real-pwr-btn.is-on .btn-icon {
  color: #ffffff;
  filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 10px #38bdf8);
}
.real-pwr-btn:active .btn-face {
  transform: scale(0.93);
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.45);
}

/* Modal Styling - Centered in viewport screen, never overflow outside */
.shell.modal-open {
  pointer-events: none !important;
  user-select: none !important;
}
.modal {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.72);
  display: none;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 16px;
  box-sizing: border-box;
  touch-action: none;
  overscroll-behavior: contain;
  pointer-events: auto !important;
}
.modal.show {
  display: flex;
}
.mcard {
  width: 100%;
  max-width: 520px;
  max-height: calc(100vh - 40px);
  max-height: calc(100dvh - 40px);
  overflow-y: auto !important;
  -webkit-overflow-scrolling: touch;
  scroll-padding-top: 65px;
  scroll-padding-bottom: 75px;
  overscroll-behavior: contain;
  touch-action: pan-y;
  background: linear-gradient(135deg, #ffffff 0%, #f0f6fc 60%, #e5effa 100%);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 28px;
  box-shadow: 0 24px 60px rgba(15, 28, 52, 0.35), 0 4px 16px rgba(0, 0, 0, 0.08);
  padding: 20px;
  color: #1e293b;
  position: relative;
  box-sizing: border-box;
  margin: auto;
  pointer-events: auto !important;
}

/* Universal glossy dropdown selects matching card glassmorphism style */
select, .fields select, .sctl select, .quick select {
  appearance: none;
  -webkit-appearance: none;
  background: #ffffff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23007aff' stroke-width='2.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 10px center;
  background-size: 12px 12px;
  border: 1.5px solid #cbdcef;
  border-radius: 12px;
  padding: 6px 30px 6px 12px;
  color: #1e293b;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  outline: none;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(50, 70, 110, 0.04);
  transition: border-color 0.2s, box-shadow 0.2s;
}
select:focus, .fields select:focus, .sctl select:focus {
  border-color: #007aff;
  box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.15);
}
select:disabled, .fields select:disabled, .sctl select:disabled {
  opacity: 0.6;
  cursor: default;
}
.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  background: rgba(15, 23, 42, 0.92);
  color: #ffffff;
  padding: 10px 18px;
  border-radius: 16px;
  font-size: 13.5px;
  font-weight: 600;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 10001;
  max-width: calc(100vw - 32px);
  text-align: center;
}
.toast.show {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
}
.pwr-status-text{display:none !important;}
.mhead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(180, 205, 235, 0.5);
}
.mhead h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  color: #1e3a8a;
}
.mhead .x {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #e2eaf5;
  border: 1px solid rgba(255, 255, 255, 0.8);
  font-size: 16px;
  font-weight: 700;
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
}
.mhead .x:hover {
  background: #cbdcf2;
  color: #0f172a;
}
.seg {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  background: #dbe7f5;
  padding: 5px;
  border-radius: 16px;
  margin-bottom: 18px;
}
.seg button {
  padding: 10px 14px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  color: #475569;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}
.seg button.act {
  background: #ffffff;
  color: #007aff;
  box-shadow: 0 4px 12px rgba(0, 122, 255, 0.2);
}
.fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 18px;
}
.fields label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  color: #475569;
}
.fields select, .fields input {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1.5px solid #cbdcef;
  background: #ffffff;
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  outline: none;
  box-shadow: inset 0 1px 3px rgba(0,0,0,0.06);
  transition: border-color 0.2s;
}
.fields select:focus, .fields input:focus {
  border-color: #007aff;
}
.mcard h4 {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
  margin: 16px 0 8px 0;
}
.ptable {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #d4e2f2;
  border-radius: 16px;
  padding: 10px 16px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 14px;
  font-size: 13px;
}
.ptable > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px dashed rgba(200, 220, 245, 0.6);
  padding: 4px 0;
}
.ptable > div b {
  color: #0066cc;
  font-weight: 700;
}
.ptable > div .skip {
  font-size: 11px;
  color: #94a3b8;
  margin-left: 4px;
}
.checks {
  list-style: none;
  padding: 0;
  margin: 0 0 14px 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.checks li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  font-weight: 600;
  color: #334155;
}
.checks li svg {
  width: 18px !important;
  height: 18px !important;
  min-width: 18px !important;
  display: inline-block;
  vertical-align: middle;
}
.checks li.ok svg { color: #16a34a; }
.checks li.bad svg { color: #dc2626; }
.hw {
  font-size: 11px;
  color: #64748b;
  background: #f1f6fc;
  border-left: 3px solid #007aff;
  padding: 8px 12px;
  border-radius: 8px;
  margin-bottom: 14px;
  line-height: 1.4;
}
.confirm {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: #334155;
  margin-bottom: 16px;
  cursor: pointer;
}
.mfoot {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid rgba(180, 205, 235, 0.5);
}
.mfoot button {
  padding: 10px 16px;
  border-radius: 12px;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid #cbdcef;
  background: #e6eef8;
  color: #334155;
}
.mfoot button.primary {
  background: linear-gradient(135deg, #0084ff, #005cd2);
  color: #ffffff;
  border: none;
  box-shadow: 0 4px 14px rgba(0, 120, 255, 0.35);
}
.mfoot button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Responsive Breakpoints & Mobile Layout (Top Navigation Panel) */
@media (max-width: 820px), (max-width: 600px) {
  .shell {
    flex-direction: column;
  }
  .side {
    width: 100%;
    flex-direction: row;
    padding: 8px 10px;
    background: linear-gradient(90deg, #101726 0%, #0d131f 100%);
    border-radius: 28px 28px 0 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
    justify-content: stretch;
    align-items: center;
    box-sizing: border-box;
  }
  .nav {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    width: 100%;
    gap: 6px;
    align-items: center;
    padding: 0;
    overflow: visible;
  }
  .nav::-webkit-scrollbar {
    display: none;
  }
  .nav button {
    width: 100%;
    height: 42px;
    border-radius: 14px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 0 8px;
    box-sizing: border-box;
  }
  .nav button .ni svg {
    width: 17px;
    height: 17px;
    flex-shrink: 0;
  }
  .nav button .nl {
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: block;
  }
  .sfoot {
    flex-direction: row;
    gap: 6px;
    align-items: center;
  }
  .sfoot .bolt {
    width: 28px;
    height: 28px;
    border-radius: 8px;
  }
  .sfoot .bolt svg {
    width: 16px;
    height: 16px;
  }
  .sfoot b {
    font-size: 11px;
    color: #94a3b8;
  }
  .sfoot span:not(.bolt):not(b) {
    display: none;
  }
  .main {
    position: relative;
    padding: 12px 14px;
    gap: 12px;
  }
  .head {
    position: relative;
    min-height: 44px;
  }
  .head .title {
    max-width: calc(100% - 125px);
  }
  .temp-mini-cell {
    padding: 2.5px 7px;
    border-radius: 8px;
    font-size: 11px;
    gap: 4px;
    background: rgba(255, 255, 255, 0.78);
    box-shadow: 0 1px 4px rgba(30, 50, 90, 0.08);
  }
  .temp-mini-cell .temp-icon svg {
    width: 13px;
    height: 13px;
  }
  .temp-mini-cell .temp-label {
    font-size: 9.5px;
  }
  .temp-mini-cell .temp-val {
    font-size: 12px;
  }
  .temp-mini-cell .temp-unit {
    font-size: 9.5px;
  }
  .dash-grid {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .dash-col-left, .dash-col-right, .ctl-stack {
    display: contents;
  }
  .head {
    order: 1;
    width: 100%;
  }
  .psu-cell {
    order: 2;
  }
  .dash-col-left > .alert {
    order: 2;
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    width: 100%;
    margin: 4px 0;
  }
  .info-row {
    order: 3;
    display: flex;
    gap: 10px;
    width: 100%;
  }
  .gauges {
    order: 4;
  }
  .ctlV {
    order: 5;
  }
  .ctlA {
    order: 6;
  }
  .dash-sub-row {
    order: 7;
    display: grid;
    grid-template-columns: 1fr 130px;
    gap: 10px;
    width: 100%;
  }
  .quick {
    order: 8;
  }
  .dash-prot-card {
    order: 9;
  }
  .pwr-cell {
    width: 130px;
    height: 130px;
    padding: 8px;
  }
  .real-pwr-btn, .real-pwr-btn .btn-bezel {
    width: 104px;
    height: 104px;
  }
  .psu-cell-large .psusvg {
    max-height: 205px;
  }
  .lockb {
    padding: 2.5px 6px;
    gap: 3px;
    border-radius: 7px;
    font-size: 11px;
    margin-right: 6px;
  }
  .lockb svg {
    width: 12px;
    height: 12px;
  }
  .lockb .lockb-txt {
    display: none;
  }
  .quick {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    flex-wrap: nowrap;
  }
  .quick::-webkit-scrollbar {
    display: none;
  }
}

@container (max-width: 760px) {
  .shell {
    flex-direction: column;
  }
  .side {
    width: 100%;
    flex-direction: row;
    padding: 8px 10px;
    background: linear-gradient(90deg, #101726 0%, #0d131f 100%);
    border-radius: 28px 28px 0 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
    justify-content: stretch;
    align-items: center;
    box-sizing: border-box;
  }
  .nav {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    width: 100%;
    gap: 6px;
    align-items: center;
    padding: 0;
    overflow: visible;
  }
  .nav::-webkit-scrollbar {
    display: none;
  }
  .nav button {
    width: 100%;
    height: 42px;
    border-radius: 14px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 0 8px;
    box-sizing: border-box;
  }
  .nav button .ni svg {
    width: 17px;
    height: 17px;
    flex-shrink: 0;
  }
  .nav button .nl {
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: block;
  }
  .sfoot {
    flex-direction: row;
    gap: 6px;
    align-items: center;
  }
  .sfoot .bolt {
    width: 28px;
    height: 28px;
    border-radius: 8px;
  }
  .sfoot .bolt svg {
    width: 16px;
    height: 16px;
  }
  .sfoot b {
    font-size: 11px;
    color: #94a3b8;
  }
  .sfoot span:not(.bolt):not(b) {
    display: none;
  }
  .main {
    position: relative;
    padding: 12px 14px;
    gap: 12px;
  }
  .head {
    position: relative;
    min-height: 44px;
  }
  .head .title {
    max-width: calc(100% - 125px);
  }
  .temp-mini-cell {
    padding: 2.5px 7px;
    border-radius: 8px;
    font-size: 11px;
    gap: 4px;
    background: rgba(255, 255, 255, 0.78);
    box-shadow: 0 1px 4px rgba(30, 50, 90, 0.08);
  }
  .temp-mini-cell .temp-icon svg {
    width: 13px;
    height: 13px;
  }
  .temp-mini-cell .temp-label {
    font-size: 9.5px;
  }
  .temp-mini-cell .temp-val {
    font-size: 12px;
  }
  .temp-mini-cell .temp-unit {
    font-size: 9.5px;
  }
  .dash-grid {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .dash-col-left, .dash-col-right, .ctl-stack {
    display: contents;
  }
  .head {
    order: 1;
    width: 100%;
  }
  .psu-cell {
    order: 2;
  }
  .dash-col-left > .alert {
    order: 2;
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    width: 100%;
    margin: 4px 0;
  }
  .info-row {
    order: 3;
    display: flex;
    gap: 10px;
    width: 100%;
  }
  .gauges {
    order: 4;
  }
  .ctlV {
    order: 5;
  }
  .ctlA {
    order: 6;
  }
  .dash-sub-row {
    order: 7;
    display: grid;
    grid-template-columns: 1fr 130px;
    gap: 10px;
    width: 100%;
  }
  .quick {
    order: 8;
  }
  .dash-prot-card {
    order: 9;
  }
  .pwr-cell {
    width: 130px;
    height: 130px;
    padding: 8px;
  }
  .real-pwr-btn, .real-pwr-btn .btn-bezel {
    width: 104px;
    height: 104px;
  }
  .psu-cell-large .psusvg {
    max-height: 205px;
  }
  .lockb {
    padding: 2.5px 6px;
    gap: 3px;
    border-radius: 7px;
    font-size: 11px;
    margin-right: 6px;
  }
  .lockb svg {
    width: 12px;
    height: 12px;
  }
  .lockb .lockb-txt {
    display: none;
  }
  .quick {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    flex-wrap: nowrap;
  }
  .quick::-webkit-scrollbar {
    display: none;
  }
}

@media (max-width: 480px) {
  .side {
    padding: 6px 8px;
  }
  .sfoot {
    display: none;
  }
  .nav {
    gap: 4px;
  }
  .nav button {
    height: 38px;
    padding: 0 4px;
    gap: 4px;
  }
  .nav button .ni svg {
    width: 15px;
    height: 15px;
  }
  .nav button .nl {
    font-size: 11px;
  }
  .head .title {
    max-width: calc(100% - 110px);
  }
  .head .title h1 {
    font-size: 18px;
  }

  .temp-mini-cell {
    padding: 2px 5px;
    border-radius: 7px;
    font-size: 10px;
    gap: 3px;
  }
  .temp-mini-cell .temp-label {
    font-size: 9px;
  }
  .temp-mini-cell .temp-val {
    font-size: 11px;
  }
  .temp-mini-cell .temp-unit {
    font-size: 9px;
  }
  .chips {
    gap: 6px;
  }
  .chip {
    padding: 4px 8px;
    font-size: 11.5px;
  }
  .dash-sub-row {
    grid-template-columns: 1fr 116px;
    gap: 8px;
  }
  .pwr-cell {
    width: 116px;
    height: 116px;
    padding: 6px;
  }
  .real-pwr-btn, .real-pwr-btn .btn-bezel {
    width: 92px;
    height: 92px;
  }
  .dash-stats-col .stat {
    padding: 6px 10px;
  }
  .dash-stats-col .stat .sv span {
    font-size: 20px;
  }
  .gauges-expanded {
    gap: 6px;
    padding: 8px 10px;
  }
  .gauges-expanded .gauge .gval {
    font-size: 18px;
  }
}

/* Header: ESP32 badge */
.head .title h1{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.espb{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:800;letter-spacing:.04em;color:#0369a1;
  background:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.9);border-radius:12px;padding:4px 10px;box-shadow:0 2px 6px rgba(50,70,110,.08)}
.espb .net{display:inline-flex;color:#0a7cff;filter:drop-shadow(0 0 5px rgba(10,124,255,.55))}
.espb .net svg{width:18px;height:18px}
.espb.off{color:#64748b}
.espb.off .net{color:#a3b1c6;filter:none;opacity:.6}

.srcb{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:800;letter-spacing:.03em;color:#0369a1;
  background:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.9);border-radius:12px;padding:4px 10px;box-shadow:0 2px 6px rgba(50,70,110,.08);vertical-align:middle;transition:all .2s ease}
.srcb .src-ico{display:inline-flex;align-items:center;color:#0a7cff}
.srcb .src-ico svg{width:16px;height:16px}
.srcb.mains{color:#0369a1;background:rgba(240,249,255,.8);border-color:rgba(56,189,248,.5)}
.srcb.mains .src-ico{color:#0284c7}
.srcb.off{color:#64748b;background:rgba(241,245,249,.6);border-color:rgba(203,213,225,.6)}
.srcb.off .src-ico{color:#94a3b8;opacity:.6}

/* V/A lock */
.lockb{display:inline-flex;align-items:center;gap:4px;margin-left:auto;margin-right:8px;padding:3px 9px;border-radius:10px;font-size:11.5px;font-weight:700;
  color:#dc2626;background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.3);cursor:pointer;transition:all .15s ease}
.lockb svg{width:13px;height:13px}
.lockb .lockb-lbl{display:inline-flex;align-items:center}
.lockb .lockb-unit{font-weight:800}
.lockb.unlocked{color:#15803d;background:rgba(34,197,94,.14);border-color:rgba(34,197,94,.35)}

/* Optional read-only mode */
.shell.ro .ctl,.shell.ro .pwr-cell,.shell.ro .alert button{display:none!important}
.shell.ro .sctl input,.shell.ro .sctl select,.shell.ro .sctl button{pointer-events:none;opacity:.5}
.shell.ro .dash-sub-row{grid-template-columns:1fr 1fr}

/* Control headers, fan title */
.ctl .ch{justify-content:flex-start;gap:6px}
.ctl .ch .val{margin-left:auto}
.ctl .ch:has(.lockb) .val{margin-left:0}
.fanc h3{display:flex;align-items:center;gap:5px}
.fanc h3 svg{width:14px;height:14px}

/* CV / CC regulation indicator under the gauges */
.gauges-expanded .gmode{grid-column:1 / -1;justify-self:center;display:inline-flex;align-items:center;gap:8px;min-height:20px;padding:6px 16px;border-radius:14px;
  font-size:15px;font-weight:800;color:#64748b;background:rgba(148,163,184,.14);border:1px solid rgba(148,163,184,.3)}
.gauges-expanded .gmode:empty{visibility:hidden}
.gmode .dot{width:9px;height:9px;border-radius:50%;background:currentColor}
.gmode.cv{color:#1b6dff;background:rgba(27,109,255,.1);border-color:rgba(27,109,255,.3)}
.gmode.cc{color:#0f9d48;background:rgba(18,180,85,.1);border-color:rgba(18,180,85,.3)}
.gmode.cv .dot,.gmode.cc .dot{box-shadow:0 0 0 0 currentColor;animation:gmpulse 1.6s ease-out infinite}
@keyframes gmpulse{0%{box-shadow:0 0 0 0 currentColor}70%{box-shadow:0 0 0 7px transparent}100%{box-shadow:0 0 0 0 transparent}}
.gauges-expanded .gset.reg{color:#0f172a;background:#fff;box-shadow:0 0 0 2px currentColor}
.g-v .gset.reg{color:#1b6dff}
.g-a .gset.reg{color:#0f9d48}
@media (prefers-reduced-motion:reduce){.gmode .dot{animation:none!important}}

/* Pages */
.page{display:none;flex-direction:column;gap:14px}
.page.act{display:flex}

/* Charts page */
.cpage{padding:14px 18px;border-radius:22px;display:flex;flex-direction:column;gap:10px}
.chead{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.chead h3{display:flex;align-items:center;gap:6px;margin:0;font-size:16px;font-weight:800;color:#1e293b}
.chead h3 svg{width:18px;height:18px;color:#0084ff}
.cwins{display:flex;gap:6px;flex-wrap:wrap}
.csel{display:flex;flex-wrap:wrap;gap:6px 10px}
.cs{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:12px;background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.85);
  font-size:12.5px;font-weight:600;color:#334155;cursor:pointer;user-select:none}
.cs input{margin:0;accent-color:#0a7cff}
.cs i{width:10px;height:10px;border-radius:3px}
.cs b{font-weight:800;color:#0f172a;font-variant-numeric:tabular-nums}
.ctools{display:flex;align-items:center;justify-content:space-between;gap:8px 12px;flex-wrap:wrap}
.czoom{display:flex;gap:6px;flex-wrap:wrap}
.zb{min-width:34px;height:32px;padding:0 10px;border-radius:10px;border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.7);color:#1e293b;
  font:inherit;font-size:16px;font-weight:800;cursor:pointer;box-shadow:0 2px 6px rgba(50,70,110,.08)}
.zb.wide{font-size:12.5px}
.zb:hover{background:#fff}
.zb.act{background:#0a7cff;color:#fff;border-color:#0a7cff}
.crange{font-size:12.5px;font-weight:700;color:#475569;font-variant-numeric:tabular-nums}
.crange .live{color:#10b350}
.cbox{position:relative}
.ctip{position:absolute;top:10px;min-width:170px;max-width:260px;padding:8px 10px;border-radius:12px;background:rgba(15,23,42,.92);color:#e2e8f0;
  font-size:12px;pointer-events:none;opacity:0;transition:opacity .12s;box-shadow:0 8px 24px rgba(15,23,42,.3);z-index:2}
.ctip.show{opacity:1}
.ctip .th{font-weight:800;color:#fff;margin-bottom:4px;font-variant-numeric:tabular-nums}
.ctip .tr{display:flex;align-items:center;gap:6px;line-height:1.55}
.ctip .tr i{width:8px;height:8px;border-radius:2px;flex:none}
.ctip .tr span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ctip .tr b{font-variant-numeric:tabular-nums;color:#fff}
.cstats{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:6px 10px}
.cst{display:flex;align-items:center;flex-wrap:wrap;gap:2px 6px;padding:6px 10px;border-radius:12px;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.85);font-size:12px;color:#334155}
.cst i{width:10px;height:10px;border-radius:3px;flex:none}
.cst span{flex:1 1 auto;font-weight:700}
.cst b{font-weight:700;color:#0f172a;font-variant-numeric:tabular-nums;white-space:nowrap}
.bigchart{width:100%;height:340px;display:block;touch-action:none}
.cnote{font-size:12px;color:#64748b}

/* Settings page scroll container */
.page[data-page="settings"] {
  max-height: var(--page-max, calc(100dvh - 120px));
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding-right: 6px;
}
.page[data-page="settings"]::-webkit-scrollbar {
  width: 6px;
}
.page[data-page="settings"]::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.04);
  border-radius: 6px;
}
.page[data-page="settings"]::-webkit-scrollbar-thumb {
  background: rgba(100, 116, 139, 0.4);
  border-radius: 6px;
}
.page[data-page="settings"]::-webkit-scrollbar-thumb:hover {
  background: rgba(100, 116, 139, 0.65);
}

.spage { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 12px; align-items: start; }
.sgrp { padding: 12px 16px; border-radius: 20px; display: flex; flex-direction: column; }
.sgrp h3 { margin: 0 0 8px; font-size: 14px; font-weight: 800; color: #1e3a8a; }
.srow { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 7px 0; border-top: 1px solid rgba(180, 205, 235, 0.45); font-size: 13px; }
.srow:first-of-type { border-top: 0; }
.sname { color: #334155; font-weight: 600; min-width: 0; flex: 1; }
.srow-right { display: inline-flex; align-items: center; gap: 8px; flex-shrink: 0; }
.sctl { display: inline-flex; align-items: center; gap: 6px; width: 140px; justify-content: flex-end; }
.sctl input[type=number], .sctl select {
  width: 110px;
  height: 32px;
  box-sizing: border-box;
  padding: 5px 8px;
  border-radius: 10px;
  border: 1px solid #cbdcef;
  background: #f5f9ff;
  font: inherit;
  font-size: 13px;
  color: #0f172a;
  text-align: right;
}
.sctl select { text-align: left; }
.sctl small, .sctl .sunit { color: #64748b; font-weight: 700; font-size: 12px; min-width: 20px; }
.sctl .sbtn {
  width: 110px;
  height: 32px;
  box-sizing: border-box;
  padding: 5px 8px;
  border-radius: 10px;
  background: linear-gradient(135deg, #0084ff, #005cd2);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  text-align: center;
}
.sctl .sbtn:disabled, .tgl:disabled { opacity: .45; cursor: not-allowed; }
.sctl .tgl {
  width: 44px;
  height: 24px;
  border-radius: 12px;
  background: #cbd5e1;
  position: relative;
  transition: .2s;
  margin-right: 66px;
}
.sctl .tgl i {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, .25);
  transition: .2s;
}
.sctl .tgl.on { background: #0a7cff; }
.sctl .tgl.on i { left: 23px; }
.sval { font-weight: 800; color: #0f172a; text-align: right; width: 110px; overflow-wrap: anywhere; }

.sinfo-btn {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1.5px solid #94a3b8;
  background: rgba(255, 255, 255, 0.8);
  color: #2563eb;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, serif;
  font-style: italic;
  font-weight: 800;
  font-size: 12.5px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
  padding: 0;
}
.sinfo-btn:hover {
  background: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
  box-shadow: 0 0 8px rgba(37, 99, 235, 0.45);
  transform: scale(1.08);
}
.sempty { margin: 0; color: #64748b; font-size: 13px; }

/* Modals: Param Info & Unlock Confirm */
.param-info-body { padding: 4px 0 12px; }
.param-info-code { margin-bottom: 10px; }
.badge-code {
  display: inline-block;
  padding: 3px 8px;
  border-radius: 6px;
  background: #e0e7ff;
  color: #3730a3;
  font-size: 11.5px;
  font-weight: 800;
  font-family: monospace;
}
.param-info-desc {
  font-size: 14.5px;
  line-height: 1.55;
  color: #1e293b;
  margin: 0 0 16px;
}
.param-info-meta {
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(180, 205, 235, 0.5);
  border-radius: 14px;
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
}
.param-info-meta .prow {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.param-info-meta .plbl { color: #64748b; font-weight: 600; }
.param-info-meta .pval { color: #0f172a; font-weight: 700; }
.param-info-meta .code-font { font-family: monospace; font-size: 12px; }

.confirm-card { max-width: 440px; }
.confirm-body { padding: 6px 0 14px; }
.confirm-msg { font-size: 15px; line-height: 1.55; color: #1e293b; margin: 0; }
.danger-btn {
  background: linear-gradient(135deg, #ef4444, #dc2626) !important;
  color: #fff !important;
  box-shadow: 0 4px 14px rgba(220, 38, 38, 0.4) !important;
}

@media (max-width: 600px){
  .bigchart{height:260px}
  .spage{grid-template-columns:1fr}
}


/* Protections Summary Card under Power/Energy and On/Off Button */
.dash-prot-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 10px 14px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 4px 12px rgba(30, 50, 90, 0.05);
  margin-top: auto;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  overflow: hidden;
}
.prot-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.prot-card-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.prot-card-icon {
  color: #0284c7;
  display: flex;
  align-items: center;
}
.prot-card-icon svg {
  width: 16px;
  height: 16px;
}
.prot-card-title {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #475569;
}
.prot-card-status {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 8px;
  background: rgba(18, 180, 85, 0.12);
  color: #15803d;
  border: 1px solid rgba(18, 180, 85, 0.25);
}
.prot-card-status.bad {
  background: rgba(239, 68, 68, 0.15);
  color: #b91c1c;
  border-color: rgba(239, 68, 68, 0.35);
}
.prot-card-status.off {
  background: rgba(148, 163, 184, 0.15);
  color: #64748b;
  border-color: rgba(148, 163, 184, 0.25);
}
.prot-card-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.prot-reset-btn {
  flex: none;
  padding: 2px 9px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.4;
  color: #fff;
  background: #dc2626;
  border: 1px solid #dc2626;
  box-shadow: 0 2px 6px rgba(220, 38, 38, 0.3);
  cursor: pointer;
}
.prot-reset-btn:hover { background: #b91c1c; border-color: #b91c1c; }
.prot-reset-btn[hidden] { display: none; }
.prot-badges-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}
.prot-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 6px 2px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(226, 232, 240, 0.9);
  transition: all 0.2s ease;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  overflow: hidden;
}
.prot-badge .pb-lbl {
  font-size: clamp(8px, 2vw, 10px);
  font-weight: 800;
  color: #64748b;
  letter-spacing: 0.04em;
  margin-bottom: 2px;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.prot-badge .pb-val {
  font-family: 'Roboto Mono', monospace;
  font-size: clamp(9.5px, 2.4vw, 12px);
  font-weight: 800;
  color: #0f172a;
  white-space: nowrap;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
@media (max-width: 480px) {
  .dash-prot-card {
    padding: 8px 10px;
  }
  .prot-badges-grid {
    grid-template-columns: repeat(auto-fit, minmax(54px, 1fr));
    gap: 5px;
  }
}
@container (max-width: 440px) {
  .dash-prot-card {
    padding: 8px 10px;
  }
  .prot-badges-grid {
    grid-template-columns: repeat(auto-fit, minmax(54px, 1fr));
    gap: 5px;
  }
}
.prot-badge.trip {
  background: rgba(239, 68, 68, 0.15);
  border-color: #ef4444;
}
.prot-badge.trip .pb-lbl, .prot-badge.trip .pb-val {
  color: #dc2626;
}


/* V/A header: lock button right after the title, same position in both blocks */
.ctl .ch .ct{min-width:64px}
.ctl .ch .lockb{margin-left:4px;margin-right:0}
.ctl .ch:has(.lockb) .val{margin-left:auto}
.lockb .lockb-lbl{gap:5px}

/* Status block under the PSU: short line, tap to expand details, any tap collapses */
.alert{flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;padding:0;margin-top:0;border-radius:20px;width:100%}
.al-head{display:flex;align-items:center;gap:10px;padding:10px 14px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;outline:none}
.al-head:focus-visible{box-shadow:inset 0 0 0 2px currentColor;border-radius:20px}
.al-head .ai{display:inline-flex;flex:none}
.al-head .ai svg{width:16px;height:16px}
.al-head{white-space:nowrap;overflow:hidden}
.al-txt{flex:1;min-width:0;font-size:13px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.al-btn{flex:none;padding:4px 10px;border-radius:10px;font-size:12px;font-weight:700;color:#fff;background:#dc2626;box-shadow:0 2px 6px rgba(220,38,38,.3)}
.al-info{flex:none;width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,.65);border:1px solid currentColor;transition:transform .2s,background .2s}
.al-info svg{width:16px;height:16px}
.alert.open .al-info{background:currentColor}
.alert.open .al-info svg{color:#fff}
.al-more{display:none;padding:0 14px 12px 40px;font-size:12.5px;font-weight:500;line-height:1.5;color:inherit;opacity:.9}
.alert.open .al-more{display:block}
@media (max-width: 820px){.dash-col-left > .alert{order:2}}
@container (max-width: 760px){.dash-col-left > .alert{order:2}}

/* Profiles page */
.ppage{display:flex;flex-direction:column;gap:12px}
.phead{padding:14px 18px;border-radius:22px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.phead h3{display:flex;align-items:center;gap:6px;margin:0;font-size:16px;font-weight:800;color:#1e293b}
.phead h3 svg{width:18px;height:18px;color:#0084ff}
.phead p{margin:3px 0 0;font-size:12.5px;font-weight:600;color:#64748b}
.pslots{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.pslots i{font-style:normal;font-size:11px;font-weight:800;padding:2px 7px;border-radius:7px;background:rgba(148,163,184,.15);color:#94a3b8}
.pslots i.used{background:rgba(0,132,255,.14);color:#0369a1}
.pbtn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:12px;font-size:13px;font-weight:700;color:#334155;background:rgba(255,255,255,.8);border:1px solid #cbdcef;cursor:pointer;transition:.15s}
.pbtn svg{width:16px;height:16px}
.pbtn.primary{background:linear-gradient(180deg,#2b84ff,#0056d6);color:#fff;border-color:transparent;box-shadow:0 0 12px rgba(0,110,255,.35)}
.pbtn.danger{color:#b91c1c;border-color:rgba(239,68,68,.35)}
.pbtn:disabled{opacity:.5;cursor:not-allowed;box-shadow:none}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.pcard{padding:14px 16px;border-radius:20px;display:flex;flex-direction:column;gap:10px}
.pcard-top{display:flex;align-items:center;gap:10px;min-width:0}
.pslot{flex:none;min-width:38px;height:28px;padding:0 8px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#fff;background:linear-gradient(135deg,#0084ff,#0050c8)}
.pname{flex:1;min-width:0;font-size:15px;font-weight:800;color:#0f172a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pmeta{display:flex;flex-wrap:wrap;gap:6px}
.pmeta span{font-size:12px;font-weight:700;color:#475569;background:rgba(255,255,255,.7);border:1px solid rgba(226,232,240,.9);padding:3px 8px;border-radius:8px}
.pact{display:flex;gap:6px;flex-wrap:wrap}
.pempty,.pnote{padding:14px 18px;border-radius:20px;font-size:13px;font-weight:600;color:#64748b}
.mcard .pnote{padding:8px 12px;border-radius:12px;background:rgba(245,158,11,.1);color:#b45309;margin:8px 0}
.shell.ro .pact,.shell.ro [data-action="pf-new"]{display:none!important}

/* modal always fits inside the card and scrolls */
.modal .mcard{max-height:min(88vh,100%)}
.page[data-page="profiles"].act{min-height:560px}

/* Protections: current value in brackets */
.prot-badge .pb-cur{font-family:'Roboto Mono',monospace;font-size:10px;font-weight:700;color:#64748b;white-space:nowrap;margin-top:1px;min-height:12px}
.prot-badge.trip .pb-cur{color:#dc2626}

/* Profile editor: editable parameters */
.ph4{display:flex;align-items:center;justify-content:space-between;gap:8px}
.preset-all{font-size:11px;font-weight:700;text-transform:none;letter-spacing:0;color:#0066cc;background:none;border:0;cursor:pointer;padding:2px 4px}
.preset-all[hidden]{display:none}
.phint{margin:-4px 0 8px;font-size:12px;color:#64748b;line-height:1.4}
.srow.sprog-row{flex-wrap:wrap;row-gap:6px}
.srow.sprog-row .sname{flex:1 1 auto;min-width:0}
.srow.sprog-row .sctl{min-width:0;width:auto}
.sprog{flex:1 1 100%;min-width:0;display:flex;flex-wrap:wrap;gap:4px}
.sprog .spc{display:inline-flex;align-items:baseline;gap:4px;padding:2px 7px;border-radius:7px;background:rgba(0,132,255,.08);color:#0f172a;font-size:11.5px;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
.sprog .spc em{font-style:normal;font-size:10px;font-weight:800;color:#64748b}
.sprog .spc.empty{background:rgba(148,163,184,.15);color:#64748b}
.sprog.bad .spc{background:rgba(220,38,38,.09);color:#dc2626}
@media (max-width:480px){.srow.sprog-row .sname{flex-basis:auto;flex:1 1 0}}
.sl-fields{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}
.sl-in{display:flex;align-items:center;gap:6px}.sl-in input{flex:1;min-width:0}.sl-in small{color:#64748b;font-size:11px;min-width:22px}
.phint.sl-bad{color:#dc2626;font-weight:700;margin-top:8px}
.ptable.pedit > div.prow{display:grid;grid-template-columns:1fr auto 22px;grid-template-rows:auto auto;align-items:center;gap:0 6px}
.prow .plbl{font-size:12.5px;color:#334155}
.prow .pin{display:inline-flex;align-items:center;gap:4px}
.prow .pin input{width:74px;padding:4px 6px;border-radius:8px;border:1px solid #cbdcef;background:#fff;font:700 13px 'Roboto Mono',monospace;color:#0066cc;text-align:right}
.prow .pin em{font-style:normal;font-size:11px;color:#64748b;min-width:22px}
.prow .preset{visibility:hidden;width:22px;height:22px;border-radius:50%;border:0;background:rgba(0,102,204,.1);color:#0066cc;cursor:pointer;font-size:13px;padding:0}
.prow.man .preset{visibility:visible}
.prow.man .pin input{border-color:#f59e0b;background:#fffbeb;color:#b45309}
.prow .skip{grid-column:1/-1;font-size:10.5px;color:#94a3b8;margin:0!important}
.prow.man .skip{color:#b45309}
@media (max-width:560px){.ptable.pedit{grid-template-columns:1fr}}
.pask{margin:10px 0;padding:10px 12px;border-radius:12px;background:#fff7ed;border:1px solid #fdba74;color:#9a3412;font-size:13px;font-weight:600}
.pask[hidden]{display:none}
.pask p{margin:0 0 8px}
.pask div{display:flex;justify-content:flex-end;gap:8px}
.pstate{margin-left:auto;font-size:11px;font-weight:700;color:#94a3b8;white-space:nowrap}
.pstate.ok{color:#16a34a}


/* Gauges: value and unit on one line, placed lower, where the unit used to be */
.gline{display:flex;align-items:baseline;justify-content:center;gap:6px;white-space:nowrap}
.gauges-expanded .gtxt{padding-top:24%}
.gauges-expanded .gline .gunit{margin-top:0;font-size:clamp(20px,2.2vw,28px);color:#475569}

/* Energy: Wh and Ah side by side */
.sv .sv-sep{display:inline-block;width:1px;height:18px;background:rgba(100,116,139,.35);margin:0 8px;align-self:center}
.dash-stats-col .stat.e .sv{flex-wrap:wrap;row-gap:2px;padding-right:44px}

/* Input voltage and output on-time above the voltage block */
.info-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.info-cell{display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:14px;min-width:0;font-size:13px;color:#334155;background:rgba(255,255,255,.65);border:1px solid rgba(255,255,255,.85);box-shadow:0 2px 6px rgba(30,50,90,.05)}
.info-cell .info-icon{display:flex;flex:none;color:#0284c7}
.info-cell .info-icon svg{width:16px;height:16px}
.ontime-cell .info-icon{color:#7c3aed}
.info-cell .info-label{flex:1;min-width:0;color:#64748b;font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.info-cell .info-main{display:inline-flex;align-items:baseline;gap:3px;flex:none}
.info-cell .info-val{font-family:'Roboto Mono',monospace;font-size:14px;font-weight:800;color:#0f172a;font-variant-numeric:tabular-nums}
.info-cell .info-unit{font-size:11px;font-weight:700;color:#64748b}
.info-cell .info-sub{flex:none;font-size:10.5px;font-weight:700;color:#64748b;white-space:nowrap}
.info-cell .info-sub:empty{display:none}
.vin-cell.warn .info-val,.vin-cell.warn .info-sub{color:#ea580c}
.vin-cell.hot .info-val{color:#dc2626}

/* Settings: +/- around numeric fields */
.sctl{width:auto;min-width:140px}
.sstep{display:inline-flex;align-items:center;gap:4px}
.sctl .sstep input[type=number]{width:74px}
.sstep-b{flex:none;width:26px;height:26px;padding:0;border-radius:9px;border:1px solid #cbdcef;background:#fff;color:#0369a1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:background .15s,transform .1s}
.sstep-b svg{width:16px;height:16px}
.sstep-b:hover{background:#e8f2ff}
.sstep-b:active{transform:scale(.92)}
.sstep:has(input:disabled) .sstep-b{opacity:.4;pointer-events:none}
@media (max-width:480px){
  .srow{flex-wrap:wrap;row-gap:6px}
  .srow .sname{flex-basis:100%}
  .srow .srow-right{margin-left:auto}
}

/* Parameter info: structured, easier to read */
.pi-sec{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:#f5f9ff;border-left:3px solid #0084ff}
.pi-sec h5{margin:0 0 4px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:#64748b}
.pi-sec p{margin:0;font-size:13.5px;line-height:1.55;color:#1e293b}
.pi-sec.h{border-left-color:#7c3aed;background:#f7f5ff}
.pi-sec.t{border-left-color:#16a34a;background:#f0fdf4}
.pi-sec.x{border-left-color:#f59e0b;background:#fffbeb}
.pi-sec.x p{color:#92400e}

/* The input metrics and V/A controls move as one group so the control bottom
   aligns with the protection panel without separating the metrics from voltage. */
@media (min-width: 821px){
  .ctl-stack{display:flex;flex-direction:column;gap:12px;min-width:0;margin-top:auto}
}
@container (min-width: 761px){
  .ctl-stack{display:flex;flex-direction:column;gap:12px;min-width:0;margin-top:auto}
}
@media (max-width: 820px){
  .ctl-stack{display:contents !important}
}
@container (max-width: 760px){
  .ctl-stack{display:contents !important}
}

@media (max-width: 600px){
  .info-cell{flex-wrap:wrap;row-gap:2px;padding:6px 10px}
  .info-cell .info-label{flex-basis:calc(100% - 22px)}
  .info-cell .info-main{margin-left:22px}
  .dash-stats-col .stat.e .sv{flex-wrap:nowrap;padding-right:0}
  .dash-stats-col .stat.e .ebars{display:none}
  .dash-stats-col .stat.e .sv span{font-size:19px}
  .dash-stats-col .stat.e .sv .sv-sep{margin:0 5px;height:14px}
}

/* Header layout & temperature chips: right-aligned with network badge above temperatures */
.head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  margin-bottom: 2px;
}
.head .title {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 2px;
}
.head .title-top {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.head .title h1 {
  font-size: 22px;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
  letter-spacing: -0.02em;
}
.head .title p {
  font-size: 12px;
  font-weight: 500;
  color: #64748b;
  margin: 0;
}
.head-right {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-end;
  margin-left: auto;
  flex-shrink: 0;
}
.head-net-badges {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}
.head-temp-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
}
.keylock-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 38px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.85);
  color: #64748b;
  cursor: pointer;
  position: relative;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
  padding: 0;
  outline: none;
  flex-shrink: 0;
}
.keylock-btn:hover {
  background: rgba(255, 255, 255, 0.95);
  color: #0284c7;
  transform: translateY(-1px);
  box-shadow: 0 4px 10px rgba(15, 23, 42, 0.1);
}
.keylock-btn:active {
  transform: translateY(0);
}
.keylock-btn svg {
  width: 18px;
  height: 18px;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.25s ease;
}
.keylock-btn.locked {
  background: rgba(245, 158, 11, 0.16);
  border-color: rgba(245, 158, 11, 0.55);
  color: #d97706;
  box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.2), 0 3px 8px rgba(245, 158, 11, 0.25);
}
.keylock-btn.locked svg {
  color: #d97706;
}
.head-temp-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
  align-items: flex-end;
  justify-content: flex-start;
}
.head-temp-row .temp-mini-cell {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2.5px 8px;
  border-radius: 9px;
  font-size: 11px;
  white-space: nowrap;
  line-height: 1.15;
  min-width: 104px;
  box-sizing: border-box;
  justify-content: flex-start;
}
.head-temp-row .temp-mini-cell .temp-val {
  margin-left: auto;
  font-family: 'Roboto Mono', monospace;
  font-size: 12px;
  font-weight: 800;
  color: #1e293b;
}
.head-temp-row .temp-icon svg {
  width: 13px;
  height: 13px;
}
.head-temp-row .temp-label {
  font-size: 10px;
  font-weight: 600;
  color: #64748b;
}
.head-temp-row .temp-unit {
  font-size: 10px;
  color: #64748b;
}
@media (min-width: 601px) {
  .head-right {
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
  }
}
@media (max-width: 600px) {
  .head {
    align-items: flex-start;
  }
  .head-right {
    flex-direction: column;
    align-items: flex-end;
    gap: 3px;
  }
  .head-net-badges {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 5px;
  }
  .head-temp-wrap {
    gap: 4px;
  }
  .keylock-btn {
    width: 32px;
    height: 34px;
    border-radius: 9px;
  }
  .keylock-btn svg {
    width: 16px;
    height: 16px;
  }
  .head-temp-row {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-end;
    gap: 3px;
  }
  .head .title-top h1 {
    font-size: clamp(17px, 5vw, 22px);
  }
  .head-temp-row .temp-mini-cell {
    padding: 2px 6px;
    gap: 4px;
    min-width: 95px;
  }
  .head-temp-row .temp-label {
    font-size: 9px;
  }
  .head-temp-row .temp-val {
    font-size: 11px;
  }
  .head-temp-row .temp-unit {
    font-size: 9px;
  }
}

/* The alert is completely opaque, single line header, expands on click over lower blocks */
.dash-grid{position:relative}
.dash-col-left{position:relative}
.dash-col-left > .alert{
  position:absolute;
  top:43%;
  left:0;
  right:0;
  width:auto;
  z-index:40;
  max-height:60%;
  overflow:hidden;
  margin:0;
  background:#ffffff !important;
  border:1px solid #ef4444;
  box-shadow:0 10px 25px -3px rgba(0,0,0,0.18),0 4px 6px -2px rgba(0,0,0,0.08);
}
.dash-col-left > .alert.warn{
  border-color:#f59e0b;
}
.dash-col-left > .alert.open{
  overflow-y:auto;
}
.dash-col-left > .alert .al-more{
  background:#ffffff;
  border-top:1px solid #fecaca;
  padding:10px 14px 12px;
  font-size:12px;
  line-height:1.45;
  color:#475569;
}
.dash-col-left > .alert.warn .al-more{
  border-top-color:#fde68a;
  color:#78350f;
}
@media (max-width:820px){
  .dash-col-left > .alert{top:100px;left:8px;right:8px;max-height:55%}
}

/* Gauge icons stay raised and prominent, while numbers and units are lowered */
.gauges-expanded .gico,.gauges-expanded .gico svg{width:32px;height:32px}
.gauges-expanded .gico{position:relative;top:-10px;margin-bottom:0}
.gauges-expanded .gtxt{padding-top:14px}
.gauges-expanded .gline{position:relative;top:8px}

/* Presets follow the energy and output controls. */
.quick[data-r="quickPresets"]{margin-top:-2px;min-height:44px}
.quick[data-r="quickPresets"] .qt{font-size:11px}
@media (max-width:600px){.quick[data-r="quickPresets"]{gap:4px;padding:5px 7px}.quick[data-r="quickPresets"] .qt{font-size:10px}.quick[data-r="quickPresets"] .pre{font-size:10px;padding:5px 3px}}

/* Wide layout: metrics and V/A controls sit right under the PSU image; presets close the
   left column so their bottom lines up with the bottom of the protections panel. */
@media (min-width: 821px){
  .dash-col-left > .ctl-stack{margin-top:0}
  .dash-col-left > .quick[data-r="quickPresets"]{margin-top:auto}
  .dash-col-right > .dash-prot-card{flex:1 1 auto;display:flex;flex-direction:column}
  .dash-col-right > .dash-prot-card .prot-badges-grid{flex:1 1 auto;align-items:stretch}
  .dash-col-right > .dash-prot-card .prot-badge{justify-content:center;gap:6px}
  .dash-col-right > .dash-prot-card .pb-lbl{font-size:13px}
  .dash-col-right > .dash-prot-card .pb-val{font-size:clamp(15px,1.5vw,20px)}
  .dash-col-right > .dash-prot-card .pb-cur{font-size:12.5px}
}
@container (min-width: 761px){
  .dash-col-left > .ctl-stack{margin-top:0}
  .dash-col-left > .quick[data-r="quickPresets"]{margin-top:auto}
  .dash-col-right > .dash-prot-card{flex:1 1 auto;display:flex;flex-direction:column}
  .dash-col-right > .dash-prot-card .prot-badges-grid{flex:1 1 auto;align-items:stretch}
  .dash-col-right > .dash-prot-card .prot-badge{justify-content:center;gap:6px}
  .dash-col-right > .dash-prot-card .pb-lbl{font-size:13px}
  .dash-col-right > .dash-prot-card .pb-val{font-size:clamp(15px,1.5vw,20px)}
  .dash-col-right > .dash-prot-card .pb-cur{font-size:12.5px}
}
/* ESP link lost: the last values stay visible but dimmed for a short grace period */
.shell.stale .psu-cell,.shell.stale .gauges,.shell.stale .dash-stats-col,.shell.stale .info-row,.shell.stale .ctl .val{opacity:.5;transition:opacity .3s}
.shell.stale .ctl,.shell.stale .pwr-cell,.shell.stale .quick,.shell.stale .sctl{pointer-events:none}
/* Narrow screens: gauges scaled to the arc so values and icons stay inside it */
@media (max-width:600px){
  .gauges-expanded{gap:8px;padding:10px 10px 10px}
  .gauges-expanded .gauge .gbox{max-width:170px}
  .gauges-expanded .gtxt{padding-top:16%;justify-content:center;gap:2px}
  .gauges-expanded .gico,.gauges-expanded .gico svg{width:18px;height:18px}
  .gauges-expanded .gico{position:static;top:auto;margin:0 0 2px}
  .gauges-expanded .gline{position:static;top:auto;gap:3px}
  .gauges-expanded .gauge .gnum{font-size:clamp(21px,6.6vw,28px);letter-spacing:-.01em}
  .gauges-expanded .gline .gunit,.gauges-expanded .gunit{font-size:clamp(12px,3.4vw,15px);margin:0}
  .gauges-expanded .gauge .gset{margin-top:4px;font-size:clamp(10px,2.9vw,12px);padding:3px 8px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;box-sizing:border-box}
  .gauges-expanded .gmode{font-size:12.5px;padding:5px 12px;margin-top:2px}
}
@container (max-width:560px){
  .gauges-expanded{gap:8px;padding:10px 10px 10px}
  .gauges-expanded .gauge .gbox{max-width:170px}
  .gauges-expanded .gtxt{padding-top:16%;justify-content:center;gap:2px}
  .gauges-expanded .gico,.gauges-expanded .gico svg{width:18px;height:18px}
  .gauges-expanded .gico{position:static;top:auto;margin:0 0 2px}
  .gauges-expanded .gline{position:static;top:auto;gap:3px}
  .gauges-expanded .gauge .gnum{font-size:clamp(21px,6.6cqi,28px);letter-spacing:-.01em}
  .gauges-expanded .gline .gunit,.gauges-expanded .gunit{font-size:clamp(12px,3.4cqi,15px);margin:0}
  .gauges-expanded .gauge .gset{margin-top:4px;font-size:clamp(10px,2.9cqi,12px);padding:3px 8px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;box-sizing:border-box}
  .gauges-expanded .gmode{font-size:12.5px;padding:5px 12px;margin-top:2px}
}

/* Quick settings: profile picker on the first row, presets below */
.quick[data-r="quickPresets"]{flex-wrap:wrap;row-gap:6px;padding:8px 12px}
.quick[data-r="quickPresets"] .qhead{display:flex;align-items:center;gap:8px;flex:1 1 100%;min-width:0}
.quick[data-r="quickPresets"] .qpres{display:flex;gap:6px;flex:1 1 100%;min-width:0}
.quick[data-r="quickPresets"] .qpres .pre{flex:1 1 0}
.qprof-wrap{flex:1 1 auto;min-width:0;max-width:100%}
.qprof-btn{height:30px;padding:0 10px;border-radius:11px;border:1px solid #cbdcef;background:#fff;font:600 12.5px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 2px 5px rgba(50,70,110,.06)}
.qprof-btn.act{border-color:#2b84ff;color:#0056d6;box-shadow:0 0 0 2px rgba(43,132,255,.18)}
.qprof-btn:disabled{opacity:.6;cursor:default}
@media (max-width:820px){.quick[data-r="quickPresets"]{overflow:visible;flex-wrap:wrap}}
@container (max-width:760px){.quick[data-r="quickPresets"]{overflow:visible;flex-wrap:wrap}}
@media (max-width:600px){.quick[data-r="quickPresets"]{padding:7px 9px}.quick[data-r="quickPresets"] .qt{font-size:11px}.qprof-btn{font-size:13px;height:32px}.quick[data-r="quickPresets"] .pre{font-size:11px;padding:5px 3px}}

/* Profile editor and dialogs on phones: floating centered window with visible margins */
.mcard{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.modal{overscroll-behavior:contain}
@media (max-width:600px){
  .modal{padding:14px 12px;align-items:center;justify-content:center}
  .modal .mcard,.mcard{max-width:calc(100vw - 24px);width:100%;margin:auto;max-height:calc(100dvh - 36px);border-radius:24px;padding:0 14px;
    box-shadow:0 20px 50px rgba(15,28,52,.45),0 0 0 1px rgba(255,255,255,.8);
    background:linear-gradient(180deg,#ffffff 0%,#f3f8fd 100%)}
  .mcard > .mhead{position:sticky;top:0;z-index:3;margin:0 -16px 12px;padding:14px 16px 10px;background:rgba(255,255,255,.97);gap:10px}
  .mhead h3{font-size:17px;line-height:1.25;min-width:0}
  .mhead .x{flex:none;width:32px;height:32px}
  .fields{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin-bottom:14px}
  .mhead + .fields{grid-template-columns:minmax(0,1fr) 108px}
  .fields label{min-width:0;font-size:11.5px;justify-content:flex-end;gap:5px}
  .fields select,.fields input{width:100%;min-width:0;box-sizing:border-box;font-size:16px;padding:9px 10px;text-overflow:ellipsis}
  .seg{margin-bottom:14px}
  .seg button{padding:9px 6px;font-size:13.5px}
  .mcard h4{margin:14px 0 6px}
  .ptable{grid-template-columns:1fr;padding:4px 12px;gap:0}
  .ptable.pedit > div.prow{grid-template-columns:minmax(0,1fr) auto 26px;padding:6px 0}
  .prow .pin input{width:84px;font-size:16px;padding:5px 7px}
  .prow .preset{width:26px;height:26px}
  .checks li{align-items:flex-start;font-size:12.5px;line-height:1.35}
  .confirm{font-size:12.5px;line-height:1.4}
  .confirm input{flex:none;width:18px;height:18px;margin:1px 0 0}
  .mcard > .mfoot{position:sticky;bottom:0;z-index:3;margin:14px -16px 0;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));
    background:rgba(255,255,255,.97);display:flex;flex-wrap:wrap;gap:8px;justify-content:stretch!important}
  .mcard > .mfoot button{flex:1 1 0;min-width:0;padding:11px 6px;font-size:13.5px;line-height:1.2;white-space:normal}
  .mcard > .mfoot button.primary:nth-child(n+4){flex:1 1 100%}
  .confirm-card .confirm-body,.param-info-body{padding-bottom:4px}
}



/* Custom Dropdown Popover matching Panel Glassmorphic Design */
.c-dropdown-popover {
  position: fixed;
  inset: 0;
  display: none;
  z-index: 100005;
  pointer-events: auto;
}
.c-dropdown-popover.show {
  display: block;
}
.c-popover-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
}
.c-popover-menu {
  position: fixed;
  z-index: 100006;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(243, 248, 254, 0.98) 100%);
  border: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0 16px 36px rgba(15, 30, 60, 0.22), 0 0 0 1px rgba(200, 220, 245, 0.6);
  border-radius: 18px;
  overflow: hidden;
  max-height: 320px;
  display: flex;
  flex-direction: column;
  animation: popoverScale 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  box-sizing: border-box;
}
@keyframes popoverScale {
  0% { opacity: 0; transform: scale(0.95) translateY(-4px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
.c-popover-menu.centered {
  position: fixed !important;
  top: 50% !important;
  left: 50% !important;
  bottom: auto !important;
  right: auto !important;
  transform: translate(-50%, -50%) !important;
  width: min(440px, calc(100vw - 32px)) !important;
  max-height: min(480px, calc(100dvh - 48px)) !important;
  border-radius: 24px !important;
  box-shadow: 0 24px 60px rgba(15, 28, 52, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.95) !important;
  animation: popoverCenterZoom 0.2s cubic-bezier(0.16, 1, 0.3, 1) !important;
}
@keyframes popoverCenterZoom {
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.92); }
  100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}
.psu-mode-badge {
  transition: opacity 0.2s ease;
}
.c-popover-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
  background: rgba(255, 255, 255, 0.7);
}
.c-popover-title {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.c-popover-close {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  border: none;
  background: rgba(148, 163, 184, 0.15);
  color: #475569;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  transition: all 0.15s ease;
}
.c-popover-close:hover {
  background: #ef4444;
  color: #ffffff;
}
.c-popover-list {
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
.c-popover-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 10px;
  border-radius: 11px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  color: #1e293b;
  text-align: left;
  transition: all 0.15s ease;
  gap: 8px;
}
.c-popover-item:hover, .c-popover-item:focus {
  background: rgba(2, 132, 199, 0.08);
  color: #0284c7;
}
.c-popover-item.act {
  background: linear-gradient(135deg, rgba(2, 132, 199, 0.14), rgba(14, 165, 233, 0.1));
  color: #0369a1;
  font-weight: 700;
}
.c-pop-label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.c-pop-sub {
  font-size: 10.5px;
  color: #64748b;
  background: rgba(255, 255, 255, 0.7);
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid rgba(226, 232, 240, 0.8);
}
.c-pop-check {
  color: #0284c7;
  display: flex;
  align-items: center;
  flex: none;
}
.c-pop-check svg {
  width: 15px;
  height: 15px;
}

/* Custom Select Buttons across the Card */
.c-select-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  padding: 7px 11px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #cbdcef;
  color: #1e293b;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 5px rgba(50, 70, 110, 0.06);
}
.c-select-btn:hover {
  border-color: #38bdf8;
  background: #ffffff;
}
.c-select-val {
  flex: 1;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.c-select-arrow {
  flex: none;
  color: #0066cc;
  display: flex;
  align-items: center;
  transition: transform 0.2s ease;
}
.c-select-arrow svg {
  width: 13px;
  height: 13px;
}



/* Info row under the PSU: input voltage, charge counter (Ah), on-time */
.info-row{grid-template-columns:repeat(3,minmax(0,1fr))}
.info-row > .info-cell{flex:1 1 0;min-width:0}
.ah-cell .info-icon{color:#d97706}
.info-row > .info-cell{padding:7px 9px;gap:5px}
.info-row > .info-cell .info-label{font-size:10px;letter-spacing:.02em}
.info-row > .info-cell .info-val{font-size:13.5px}

/* Profile caption sits between the front feet of the PSU picture
   (feet centre is ~59% of the image width; the picture is at most 480px wide) */
.psu-prof-caption{left:calc(50% + min(9%, 43px));max-width:min(48%, 240px)}
.psu-prof-caption:hover{transform:translateX(-50%) translateY(-1px)}
.psu-prof-caption.hidden{display:none}

/* Status line (ESP offline, no PSU reply, fault, heat) takes the caption's place;
   its head stays in that spot and the details open downwards over the blocks below */
.psu-cell-large > .alert{
  position:absolute;top:calc(100% - 34px);bottom:auto;left:calc(50% + min(9%, 43px));right:auto;
  transform:translateX(-50%);width:max-content;max-width:min(92%, 380px);min-width:0;
  margin:0;z-index:40;order:initial;border-radius:14px;overflow:hidden;
  background:#ffffff !important;border:1px solid #ef4444;
  box-shadow:0 10px 25px -3px rgba(0,0,0,.18),0 4px 6px -2px rgba(0,0,0,.08)
}
.psu-cell-large > .alert.warn{border-color:#f59e0b}
.psu-cell-large > .alert .al-head{padding:5px 8px 5px 10px;gap:7px}
.psu-cell-large > .alert .al-txt{font-size:12px}
.psu-cell-large > .alert .al-info{width:20px;height:20px}
.psu-cell-large > .alert .al-info svg{width:13px;height:13px}
.psu-cell-large > .alert.open{width:min(92%, 380px);max-height:260px;overflow-y:auto}
.psu-cell-large > .alert .al-more{background:#ffffff;border-top:1px solid #fecaca;padding:8px 12px 10px;font-size:12px;line-height:1.45;color:#475569;white-space:normal}
.psu-cell-large > .alert.warn .al-more{border-top-color:#fde68a;color:#78350f}

/* Quick settings replace the power/energy tiles and match the ON/OFF block height */
.dash-sub-row > .quick[data-r="quickPresets"]{
  height:140px;margin:0;align-self:center;display:flex;flex-direction:column;flex-wrap:nowrap;
  align-items:stretch;justify-content:space-between;gap:8px;padding:10px 12px;overflow:visible;min-width:0
}
.dash-sub-row > .quick[data-r="quickPresets"]{order:0}
.dash-sub-row > .pwr-cell{order:1}
.dash-sub-row > .quick[data-r="quickPresets"] .qhead{flex:none;width:100%;justify-content:flex-start}
.dash-sub-row > .quick[data-r="quickPresets"] .qprof-wrap{flex:1 1 auto}
.dash-sub-row > .quick[data-r="quickPresets"] .qprof-btn{width:100%}
.dash-sub-row > .quick[data-r="quickPresets"] .qpres{flex:1 1 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(52px,1fr));gap:6px;align-content:stretch}
.dash-sub-row > .quick[data-r="quickPresets"] .qpres .pre{height:100%;min-height:30px;display:flex;flex-direction:column;align-items:center;justify-content:center}
/* left column ends with the V/A controls, their bottom aligned with the protections panel */
@media (min-width: 821px){.dash-col-left > .ctl-stack{margin-top:auto}}
@container (min-width: 761px){.dash-col-left > .ctl-stack{margin-top:auto}}
@media (max-width: 820px){.dash-sub-row > .quick[data-r="quickPresets"]{height:130px}}
@container (max-width: 760px){.dash-sub-row > .quick[data-r="quickPresets"]{height:130px}}
@media (max-width: 600px){.dash-sub-row > .quick[data-r="quickPresets"] .qt{font-size:0;gap:0}.dash-sub-row > .quick[data-r="quickPresets"] .qt svg{width:14px;height:14px}.dash-sub-row > .quick[data-r="quickPresets"] .qprof-btn{height:28px;font-size:12px}.dash-sub-row > .quick[data-r="quickPresets"]{height:116px;padding:7px 8px;gap:5px}.dash-sub-row > .quick[data-r="quickPresets"] .qpres{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.dash-sub-row > .quick[data-r="quickPresets"] .qpres .pre{min-height:0;font-size:10.5px;padding:2px}}
@container (max-width: 560px){.dash-sub-row > .quick[data-r="quickPresets"] .qt{font-size:0;gap:0}.dash-sub-row > .quick[data-r="quickPresets"] .qt svg{width:14px;height:14px}.dash-sub-row > .quick[data-r="quickPresets"] .qprof-btn{height:28px;font-size:12px}.dash-sub-row > .quick[data-r="quickPresets"]{height:116px;padding:7px 8px;gap:5px}.dash-sub-row > .quick[data-r="quickPresets"] .qpres{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.dash-sub-row > .quick[data-r="quickPresets"] .qpres .pre{min-height:0;font-size:10.5px;padding:2px}}

/* Module key lock: icon plus a "Keys" label so it is clear what is locked */
.keylock-btn{width:auto;padding:0 10px;gap:5px}
.keylock-btn .keylock-ico{display:inline-flex}
.keylock-lbl{font-size:11px;font-weight:800;letter-spacing:.02em;white-space:nowrap}
@media (max-width: 600px){.keylock-btn{width:auto;padding:0 7px;gap:3px}.keylock-lbl{font-size:10px}}


/* ON/OFF button and V/I knob on the PSU picture lock or unlock the module keys */
.psu-hit{cursor:pointer;outline:none}
.psu-hit:hover{fill:#ffffff;fill-opacity:.06}

/* Narrow layouts: PSU picture and everything under it sit closer to the header */
@container (max-width: 760px){.dash-col-left > .psu-cell-large{margin-top:-14px}}

/* "Auto" cell under the temperatures: same size as a temperature cell, switch-like state */
.head-temp-row .auto-cell{cursor:pointer;font:inherit;text-align:left;color:#334155;transition:background .2s,border-color .2s}
.head-temp-row .auto-cell .temp-icon{color:#64748b}
.auto-cell .auto-sw{margin-left:auto;position:relative;flex:none;width:22px;height:12px;border-radius:7px;background:rgba(100,116,139,.35);transition:background .2s}
.auto-cell .auto-knob{position:absolute;top:2px;left:2px;width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(15,23,42,.3);transition:transform .2s}
.head-temp-row .auto-cell.on{background:rgba(34,197,94,.14);border-color:rgba(34,197,94,.45)}
.head-temp-row .auto-cell.on .temp-icon,.head-temp-row .auto-cell.on .temp-label{color:#15803d}
.auto-cell.on .auto-sw{background:#22c55e}
.auto-cell.on .auto-knob{transform:translateX(10px)}
.head-temp-row .auto-cell.wait{background:rgba(245,158,11,.14);border-color:rgba(245,158,11,.5)}
.head-temp-row .auto-cell.wait .temp-icon,.head-temp-row .auto-cell.wait .temp-label{color:#b45309}
.auto-cell.wait .auto-sw{background:#f59e0b;animation:autoWait 1.6s ease-in-out infinite}
@keyframes autoWait{50%{opacity:.45}}
@media (prefers-reduced-motion: reduce){.auto-cell.wait .auto-sw{animation:none}}
.head-temp-row .auto-cell.na{opacity:.55}
.shell.ro .auto-cell{pointer-events:none}

/* Narrow layouts: values in the cells under the PSU picture are centred and stay inside the cell */
@media (max-width: 600px){
  .info-row > .info-cell{justify-content:center;padding:6px 6px}
  .info-row > .info-cell .info-label{flex:0 1 auto}
  .info-row > .info-cell .info-main{margin-left:0;flex:1 1 100%;justify-content:center;min-width:0}
  .info-row > .info-cell .info-val{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
}
@container (max-width: 560px){
  .info-row > .info-cell{flex-wrap:wrap;row-gap:2px;justify-content:center;padding:6px 6px}
  .info-row > .info-cell .info-label{flex:0 1 auto}
  .info-row > .info-cell .info-main{margin-left:0;flex:1 1 100%;justify-content:center;min-width:0}
  .info-row > .info-cell .info-val{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
}
/* Battery over the PSU illustration */
.psu-bat{cursor:pointer}
.psusvg.with-bat{margin-left:-4px;width:calc(100% + 4px)}
.psu-bat-seg{fill:#9fb4d6;fill-opacity:.12;transition:fill .4s,fill-opacity .4s}
.psu-bat.lvl-ok .psu-bat-seg.on{fill:#6ef53b;fill-opacity:1}
.psu-bat.lvl-mid .psu-bat-seg.on{fill:#fbbf24;fill-opacity:1}
.psu-bat.lvl-low .psu-bat-seg.on{fill:#f87171;fill-opacity:1}
.psu-bat.lvl-na .psu-bat-seg.on{fill:#94a3b8;fill-opacity:.6}
.psu-bat .psu-bat-bolt{display:none}
.psu-bat.charging .psu-bat-bolt{display:inline;animation:psuBatBolt 1.2s ease-in-out infinite}
.psu-bat .psu-bat-seg.chg,.psu-bat .psu-bat-seg.wave{fill:#6ef53b}
.psu-bat.lvl-mid .psu-bat-seg.chg,.psu-bat.lvl-mid .psu-bat-seg.wave{fill:#fbbf24}
.psu-bat.lvl-low .psu-bat-seg.chg,.psu-bat.lvl-low .psu-bat-seg.wave{fill:#f87171}
.psu-bat .psu-bat-down{display:none}
.psu-bat.discharging .psu-bat-down{display:inline;animation:batDown 1.4s ease-in-out infinite}
.psu-bat.discharging .psu-bat-rim{stroke:#f59e0b}
.psu-bat.charging .psu-bat-rim{stroke:#4ade80}
.psu-bat.charging .psu-bat-rim{animation:psuBatRim 2.4s ease-in-out infinite}
.psu-bat.lvl-low:not(.charging) #psu-bat-soc{animation:psuBatBolt 1.6s ease-in-out infinite;fill:#fecaca}
@keyframes psuBatNext{0%,100%{fill-opacity:.15}50%{fill-opacity:1}}
@keyframes psuBatRim{0%,100%{stroke-opacity:.55}50%{stroke-opacity:1}}
@keyframes psuBatBolt{0%,100%{opacity:1}50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){.psu-bat *{animation:none!important}}
/* Battery page */
.bpage{display:flex;flex-direction:column;gap:14px;width:100%}
.bh-card{padding:12px 16px 14px;border-radius:22px;display:flex;flex-direction:column;gap:10px}
.bh-head{margin-bottom:0;gap:10px;min-width:0}
.bh-title{min-width:0;flex:1 1 auto}
.bh-title .prot-card-title{flex:none}
.bh-sub{font-size:12px;font-weight:600;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;margin-left:4px}
.bh-pill{display:inline-flex;align-items:center;gap:6px;font-family:inherit;cursor:pointer;flex-shrink:0;line-height:1.4}
.bh-pill i{width:7px;height:7px;border-radius:50%;background:currentColor}
.bh-pill.bad i{animation:bhBlink 1.2s ease-in-out infinite}
.bh-hero{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:8px;align-items:center}
.bh-gauge{min-width:0;width:100%;max-width:250px;justify-self:center}
.bh-gauge .gbox{max-width:250px}
.bh-gauge .gtxt{padding-top:6%}
.bh-gauge .gico,.bh-gauge .gico svg{width:24px;height:24px}
.bh-gauge .gnum{font-size:clamp(28px,4.6cqi,44px);font-variant-numeric:tabular-nums}
.bh-gauge .gunit{font-size:clamp(15px,2cqi,20px);font-weight:800}
.bh-gauge .gset{font-size:12.5px;font-weight:700;color:#475569}
.bh-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.bh-tile,.bh-cells{background:rgba(255,255,255,.65);border:1px solid rgba(226,232,240,.9);border-radius:16px;min-width:0;box-sizing:border-box}
.bh-tile{display:flex;flex-direction:column;gap:6px;padding:10px 12px}
.bh-th{display:flex;align-items:center;gap:6px;min-width:0}
.bh-ico{display:inline-flex;flex:none}.bh-ico .bic{width:16px;height:16px}
.bh-lbl{font-size:10.5px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bh-tv{display:flex;align-items:baseline;gap:4px;min-width:0}
.bh-tv span{font-family:'Roboto Mono',monospace;font-size:20px;font-weight:800;color:#0f172a;line-height:1.1;font-variant-numeric:tabular-nums;white-space:nowrap}
.bh-tv small{font-size:12px;font-weight:700;color:#64748b;white-space:nowrap}
.bh-cells{display:flex;flex-direction:column;gap:8px;padding:10px 12px}
.bh-cells-h{margin-bottom:0}
.bh-cells-h .prot-card-icon .bic{width:16px;height:16px}
.bh-cells-h b{font-family:'Roboto Mono',monospace;font-size:12px;font-weight:800;color:#0f172a;white-space:nowrap}
.bh-chips{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}
.bh-chip{padding:5px 2px;border-radius:12px;background:rgba(255,255,255,.8);border:1px solid rgba(226,232,240,.9);color:#0f172a;font-family:'Roboto Mono',monospace;font-size:12px;font-weight:800;text-align:center;font-variant-numeric:tabular-nums}
.bh-chips.many .bh-chip{font-size:10.5px;padding:4px 1px}
.bh-chip.hi{border-color:#0284c7;color:#0369a1;background:rgba(2,132,199,.08)}
.bh-chip.lo{border-color:#f59e0b;color:#b45309;background:rgba(245,158,11,.1)}
.bh-chip.none{color:#94a3b8}
.bh-bal{height:6px;border-radius:999px;background:#dbe3f0;overflow:hidden}
.bh-bal i{display:block;height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,#12b455,#5fdc8c);transition:width .8s ease}
.bh-bal i.warn{background:linear-gradient(90deg,#f59e0b,#fbbf24)}.bh-bal i.bad{background:linear-gradient(90deg,#dc2626,#f87171)}
.bh-card.off .gnum,.bh-card.off .bh-tv span,.bh-card.off .bh-cells-h b,.bh-card.off .gico{color:#94a3b8;filter:none}
.bh-card.off .bh-ico,.bh-card.off .bh-cells-h .prot-card-icon{filter:grayscale(1);opacity:.55}
@container (max-width:620px){
  .bh-card{padding:10px 12px 12px}
  .bh-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
  .bh-tv span{font-size:17px}
  .bh-sub{display:none}
}
@container (max-width:380px){.bh-hero{grid-template-columns:minmax(0,1fr)}.bh-gauge{max-width:220px}}
.bh-art{position:relative;min-width:0}
.bh-art::after{content:'';position:absolute;left:12%;right:8%;bottom:2%;height:10%;border-radius:50%;background:radial-gradient(closest-side,rgba(15,40,90,.28),transparent);z-index:-1}
.ba-svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 0 18px rgba(74,222,128,.18))}
.bh-card.chg .ba-svg{filter:drop-shadow(0 0 22px rgba(74,222,128,.38))}
.ba-screen text{font-variant-numeric:tabular-nums}
.ba-soc,.ba-val{fill:#fff}.ba-soc-l{fill:#f8fafc}.ba-lbl{fill:#cbd5e1}
.ba-spec{fill:#cbd5e1;letter-spacing:1px}.ba-screen.off .ba-spec{fill:#64748b}
.ba-div{stroke:#3b82f6;stroke-opacity:.55;stroke-width:4}
.ba-bar{fill:#0b1d3f;stroke:#4ade80;stroke-width:5;stroke-opacity:.8}
.ba-seg{fill:#9fb4d6;fill-opacity:.1;transition:fill .4s,fill-opacity .4s}
.ba-cell-cap{fill:#4ade80;fill-opacity:.85}.ba-cell-body{fill:#0b1d3f;stroke:#4ade80;stroke-width:7}
.ba-fill{fill:#5ee636}.ba-bolt{fill:#f0fdf4;fill-opacity:.95}
.ba-ico{fill:#38bdf8}.ba-ico-o{fill:none;stroke:#38bdf8;stroke-width:6}.ba-ico-t{fill:#38bdf8}
.ba-screen.lvl-ok .ba-seg.on{fill:#7cf545;fill-opacity:1}
.ba-screen.lvl-mid .ba-seg.on{fill:#fbbf24;fill-opacity:1}.ba-screen.lvl-mid .ba-fill{fill:#fbbf24}
.ba-screen.lvl-mid .ba-bar,.ba-screen.lvl-mid .ba-cell-body{stroke:#fbbf24}.ba-screen.lvl-mid .ba-cell-cap{fill:#fbbf24}
.ba-screen.lvl-low .ba-seg.on{fill:#f87171;fill-opacity:1}.ba-screen.lvl-low .ba-fill{fill:#f87171}
.ba-screen.lvl-low .ba-bar,.ba-screen.lvl-low .ba-cell-body{stroke:#f87171}.ba-screen.lvl-low .ba-cell-cap{fill:#f87171}
.ba-screen.lvl-na .ba-bar,.ba-screen.lvl-na .ba-cell-body{stroke:#64748b}.ba-screen.lvl-na .ba-cell-cap{fill:#64748b}
.ba-screen.off .ba-soc,.ba-screen.off .ba-val,.ba-screen.off .ba-soc-l{fill:#64748b}
.ba-screen.off .ba-ico,.ba-screen.off .ba-ico-t{fill:#475569}.ba-screen.off .ba-ico-o{stroke:#475569}
.ba-screen .ba-seg.chg,.ba-screen .ba-seg.wave{fill:#7cf545}
.ba-screen.lvl-mid .ba-seg.chg,.ba-screen.lvl-mid .ba-seg.wave{fill:#fbbf24}.ba-screen.lvl-low .ba-seg.chg,.ba-screen.lvl-low .ba-seg.wave{fill:#f87171}
.ba-screen .ba-bolt{opacity:0;transition:opacity .3s}
.ba-screen.charging .ba-bolt{opacity:1;animation:psuBatBolt 1.2s ease-in-out infinite}
.ba-screen.discharging .ba-soc-l{fill:#fde68a}.ba-screen.charging .ba-soc-l{fill:#bbf7d0}.ba-screen.idle .ba-soc-l{fill:#cbd5e1}
/* charge run: segment k of m animated ones lights at step k and stays lit until the column is full */
${(() => { let k = ''; for (let m = 1; m <= 10; m++) for (let i = 0; i < m; i++) {
  const n = m + 2, on = (i / n) * 100, end = ((m + 1) / n) * 100, r = 2.5;
  k += `@keyframes batFill-${m}-${i}{0%{fill-opacity:.1}${on > 0 ? `${on.toFixed(2)}%{fill-opacity:.1}` : ''}${Math.min(on + r, end).toFixed(2)}%,${end.toFixed(2)}%{fill-opacity:1}${Math.min(100, end + r).toFixed(2)}%,100%{fill-opacity:.1}}\n`;
} return k; })()}
@keyframes batDip{0%,100%{fill-opacity:1}12%{fill-opacity:.35}28%{fill-opacity:1}}
@keyframes batDipTop{0%,100%{fill-opacity:1}12%{fill-opacity:.08}30%{fill-opacity:1}}
@keyframes batSegBlink{0%,100%{fill-opacity:1}50%{fill-opacity:.15}}
@keyframes batSegWave{0%{fill-opacity:.08}25%,55%{fill-opacity:.85}80%,100%{fill-opacity:.08}}
@keyframes batSegDrain{0%,100%{fill-opacity:1}50%{fill-opacity:.3}}
.bh-card.dis .ba-svg{filter:drop-shadow(0 0 22px rgba(245,158,11,.32))}
.bh-card.idle .ba-svg{filter:drop-shadow(0 0 16px rgba(59,130,246,.18))}
.bh-mode{display:inline-flex;align-items:center;gap:5px;padding:3px 10px 3px 8px;border-radius:999px;font-size:12px;font-weight:800;line-height:1.4;white-space:nowrap;flex-shrink:0;border:1px solid transparent}
.bh-mode-ico{display:inline-flex}.bh-mode-ico:empty{display:none}
.bh-mode.m-chg{color:#15803d;background:rgba(34,197,94,.12);border-color:rgba(34,197,94,.35)}
.bh-mode.m-chg .bh-mode-ico{animation:bhBlink 1.2s ease-in-out infinite}
.bh-mode.m-dis{color:#b45309;background:rgba(245,158,11,.12);border-color:rgba(245,158,11,.38)}
.bh-mode.m-dis .bh-mode-ico{animation:batDown 1.4s ease-in-out infinite}
.bh-mode.m-idle{color:#475569;background:rgba(100,116,139,.1);border-color:rgba(100,116,139,.28)}
.bh-mode.m-na{display:none}
@keyframes batDown{0%,100%{transform:translateY(-1px)}50%{transform:translateY(2px)}}
@container (min-width:1000px){
  .bh-card{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);column-gap:16px;row-gap:10px;align-items:center}
  .bh-card > .bh-head,.bh-card > .bh-cells{grid-column:1 / -1}
  .bh-tiles{grid-template-columns:repeat(2,minmax(0,1fr));align-self:center}
  .bh-tile{padding:12px 14px}
  .bh-tv span{font-size:22px}
}
@keyframes bhBlink{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes bhGlow{0%,100%{box-shadow:0 6px 18px rgba(15,40,90,.14)}50%{box-shadow:0 0 0 6px rgba(74,222,128,.25),0 6px 22px rgba(34,197,94,.35)}}
@media (prefers-reduced-motion:reduce){.bh-card *,.ba-screen *{animation:none!important}}
.bat-note{margin:0 0 10px;padding:10px 12px;border-radius:14px;background:rgba(10,124,255,.08);color:#1e3a8a;font-size:13px;line-height:1.45}
.bat-note.warn{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.bat-link{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:12px;background:#0a7cff;color:#fff;font-weight:700;font-size:13px;text-decoration:none}
.bat-link svg{width:16px;height:16px;flex-shrink:0}
.bat-list{display:flex;flex-direction:column;gap:8px;margin-bottom:6px}
.bat-item{display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px;border-radius:14px;border:1px solid rgba(148,180,220,.55);background:rgba(255,255,255,.7);color:#0f172a;font:inherit;font-size:14px;font-weight:700;text-align:left;cursor:pointer;box-sizing:border-box}
.bat-item:disabled{cursor:default;opacity:.7}
.bat-item.act{border-color:#0a7cff;background:rgba(10,124,255,.1);box-shadow:0 0 0 2px rgba(10,124,255,.18)}
.bat-item-ico{display:inline-flex;color:#12b455}.bat-item-ico svg{width:20px;height:20px}
.bat-item-name{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bat-item-soc{color:#475569;font-variant-numeric:tabular-nums}
.bat-item-chk{display:inline-flex;width:18px;color:#0a7cff}.bat-item-chk svg{width:18px;height:18px}
.bat-hint{margin:8px 0 0;color:#64748b;font-size:12px;line-height:1.4}
.nav button .nl-s{display:none}
@media (max-width: 820px){.nav{grid-template-columns:repeat(5,1fr)}}
@container (max-width: 760px){.nav{grid-template-columns:repeat(5,1fr)}}
@media (max-width: 480px){
  .nav button .ni{display:none}
  .nav button .nl.has-s{display:none}
  .nav button .nl-s{display:block;font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
}
@container (max-width: 440px){
  .nav button .ni{display:none}
  .nav button .nl.has-s{display:none}
  .nav button .nl-s{display:block;font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
}

/* "Keys" button: bottom edge level with the Auto cell */
.head-temp-wrap{align-items:flex-end}

/* Narrow layouts: the status line sits 5px lower; expanded it is centred across the card width */
@media (max-width: 820px){
  .psu-cell-large > .alert{top:calc(100% - 29px)}
  .psu-cell-large > .alert.open{left:50%}
}
@container (max-width: 760px){
  .psu-cell-large > .alert{top:calc(100% - 29px)}
  .psu-cell-large > .alert.open{left:50%}
}

/* Card content keeps its own stacking order, so nothing on the dashboard scrolls over the
   Home Assistant top bar; dialogs, menus and toasts live outside .wrap and stay on top */
.wrap{isolation:isolate}

/* the card is hidden (background tab, scrolled away): every animation stops */
ha-card.anim-paused *,ha-card.anim-paused *::before,ha-card.anim-paused *::after{animation-play-state:paused!important}
/* settings: fields that belong to a switch sit under it, indented */
.srow.sdep{padding-left:14px;border-left:2px solid rgba(10,124,255,.25)}
.srow[hidden]{display:none!important}
.sgrp-h{display:flex;align-items:center;gap:8px}
.sgrp-h .sinfo-btn{margin-left:2px}
.psu-prof-caption.dis{opacity:.55}
/* back to top */
.to-top{position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:7;width:46px;height:46px;border-radius:50%;border:0;
  display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;background:linear-gradient(135deg,#0084ff 0%,#0050c8 100%);
  box-shadow:0 6px 18px rgba(0,80,200,.35);opacity:0;transform:translateY(16px);pointer-events:none;transition:opacity .2s,transform .2s}
.to-top.show{opacity:1;transform:none;pointer-events:auto}
/* the active page scrolls inside the card: the button sits on the card's bottom-right corner */
.to-top.in{position:absolute;right:14px;bottom:14px}
:host{display:block;position:relative}
/* the last block of a page is never hidden under the bottom edge or the "to top" button */
.page{box-sizing:border-box;scroll-padding-bottom:72px}
@media (max-width: 820px){.page[data-page="profiles"].act{min-height:0}}
@container (max-width: 760px){.page[data-page="profiles"].act{min-height:0}}
.page.act::after{content:"";display:block;flex:none;height:calc(56px + env(safe-area-inset-bottom,0px))}
/* narrow screens: every page scrolls inside the card like Settings, so the top navigation stays put */
@media (max-width: 820px){
  .page{max-height:var(--page-max,calc(100dvh - 120px));overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
}
@container (max-width: 760px){
  .page{max-height:var(--page-max,calc(100dvh - 120px));overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
}
/* home header: Mains, temperatures and Auto have one width */
.head-net-badges .srcb,.head-temp-row .temp-mini-cell{width:112px;min-width:0;box-sizing:border-box}
@media (max-width: 600px){.head-net-badges .srcb,.head-temp-row .temp-mini-cell{width:100px}}
.prot-card-title-row .sinfo-btn{margin-left:4px}
`;
