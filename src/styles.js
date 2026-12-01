const CARD_STYLES = `
  :host {
    display: block;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
    --primary: #0284c7;
    --primary-light: #38bdf8;
    --primary-glow: rgba(56, 189, 248, 0.4);
    --success: #16a34a;
    --success-glow: rgba(34, 197, 94, 0.35);
    --warning: #ea580c;
    --warning-glow: rgba(234, 88, 12, 0.35);
    --card-bg: rgba(255, 255, 255, 0.82);
    --card-border: rgba(255, 255, 255, 0.9);
    --glass-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.04);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .ha-card-container {
    display: flex;
    background: #eef3f9;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
    position: relative;
    min-height: 480px;
  }

  /* Desktop Sidebar */
  .sidebar {
    width: 82px;
    background: #0f172a;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24px 0 20px;
    flex-shrink: 0;
    gap: 16px;
    z-index: 2;
  }

  .nav-btn {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    border: none;
    background: transparent;
    color: #94a3b8;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    font-size: 10px;
    font-weight: 600;
    transition: all 0.2s ease;
  }

  .nav-btn svg {
    width: 22px;
    height: 22px;
    stroke: currentColor;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .nav-btn:hover {
    color: #f8fafc;
    background: rgba(255, 255, 255, 0.06);
  }

  .nav-btn.active {
    color: #ffffff;
    background: #0284c7;
    box-shadow: 0 4px 14px rgba(2, 132, 199, 0.45);
  }

  .sidebar-bottom {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 0 8px;
    text-align: center;
  }

  .device-badge-icon {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: rgba(2, 132, 199, 0.15);
    color: #38bdf8;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 16px;
  }

  .device-badge-name {
    font-size: 9px;
    font-weight: 700;
    color: #cbd5e1;
    letter-spacing: 0.5px;
  }

  /* Main Workspace */
  .workspace {
    flex: 1;
    min-width: 0;
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    background: radial-gradient(circle at top left, #f8fafc 0%, #eef3f9 100%);
  }

  /* Mobile Top Navigation (hidden on desktop) */
  .mobile-nav {
    display: none;
    width: 100%;
    background: #0f172a;
    border-radius: 16px;
    padding: 6px;
    justify-content: space-around;
    align-items: center;
    gap: 4px;
  }

  .mobile-nav .nav-btn {
    flex: 1;
    height: 44px;
    border-radius: 10px;
  }

  /* Header */
  .top-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }

  .title-group h1 {
    font-size: 24px;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.5px;
    line-height: 1.2;
  }

  .title-group p {
    font-size: 13px;
    color: #64748b;
    font-weight: 500;
  }

  .status-chips {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .chip {
    padding: 6px 14px;
    border-radius: 20px;
    background: #ffffff;
    border: 1px solid rgba(226, 232, 240, 0.8);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
    font-size: 12px;
    font-weight: 600;
    color: #334155;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .chip-online {
    color: #15803d;
  }

  .dot-online {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 10px #22c55e;
    display: inline-block;
  }

  .dot-offline {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #ef4444;
    display: inline-block;
  }

  /* Safe Mode Banner */
  .safe-mode-banner {
    display: flex;
    align-items: center;
    gap: 12px;
    background: linear-gradient(135deg, rgba(2, 132, 199, 0.08) 0%, rgba(224, 242, 254, 0.7) 100%);
    border: 1px solid rgba(2, 132, 199, 0.25);
    border-left: 4px solid #0284c7;
    border-radius: 14px;
    padding: 12px 16px;
    color: #0369a1;
  }

  .safe-icon {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
  }

  .safe-text h4 {
    font-size: 13px;
    font-weight: 700;
    color: #0c4a6e;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .safe-text p {
    font-size: 11px;
    color: #0369a1;
    margin-top: 2px;
    line-height: 1.4;
  }

  /* Dashboard Grid */
  .dashboard-grid {
    display: grid;
    grid-template-columns: 1.25fr 1fr;
    gap: 20px;
    align-items: start;
  }

  /* 3D PSU Visual Unit Container */
  .psu-unit-card {
    background: #ffffff;
    border-radius: 20px;
    padding: 16px;
    box-shadow: var(--glass-shadow);
    border: 1px solid var(--card-border);
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow: hidden;
  }

  .psu-wrapper {
    width: 100%;
    position: relative;
    max-width: 680px;
  }

  .psu-svg-element {
    width: 100%;
    height: auto;
    display: block;
    filter: drop-shadow(0 15px 25px rgba(15, 23, 42, 0.12));
    user-select: none;
  }

  /* Telemetry Cards Column */
  .telemetry-column {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .telemetry-card {
    background: #ffffff;
    border-radius: 20px;
    padding: 18px 20px;
    box-shadow: var(--glass-shadow);
    border: 1px solid var(--card-border);
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  /* Stat Gauges Row */
  .gauges-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .gauge-tile {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    position: relative;
  }

  .gauge-tile .label {
    font-size: 12px;
    font-weight: 700;
    color: #64748b;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .gauge-tile .value {
    font-size: 26px;
    font-weight: 900;
    color: #0f172a;
    margin: 8px 0 4px;
    letter-spacing: -0.5px;
  }

  .gauge-tile .unit {
    font-size: 14px;
    font-weight: 700;
    color: #94a3b8;
    margin-left: 2px;
  }

  .gauge-tile .subtext {
    font-size: 11px;
    color: #94a3b8;
    font-weight: 600;
  }

  /* Power & Energy Tile */
  .stats-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .stat-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 14px 16px;
  }

  .stat-card .header {
    font-size: 11px;
    font-weight: 700;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .stat-card .number {
    font-size: 22px;
    font-weight: 900;
    color: #0f172a;
    margin: 8px 0 6px;
  }

  .stat-card .bar-bg {
    height: 6px;
    background: #e2e8f0;
    border-radius: 4px;
    overflow: hidden;
  }

  .stat-card .bar-fill-power {
    height: 100%;
    background: linear-gradient(90deg, #0284c7, #38bdf8);
    border-radius: 4px;
    transition: width 0.3s ease;
  }

  .stat-card .bar-fill-energy {
    height: 100%;
    background: linear-gradient(90deg, #16a34a, #4ade80);
    border-radius: 4px;
    transition: width 0.3s ease;
  }

  /* Diagnostic / Hardware status row */
  .hardware-status-row {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 16px;
  }

  .status-box {
    background: #ffffff;
    border-radius: 20px;
    padding: 16px 20px;
    box-shadow: var(--glass-shadow);
    border: 1px solid var(--card-border);
  }

  .status-box h3 {
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .protection-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .protection-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    font-weight: 600;
    color: #475569;
    padding: 4px 0;
    border-bottom: 1px dashed #f1f5f9;
  }

  .protection-item:last-child {
    border-bottom: none;
  }

  .badge-ok {
    font-size: 11px;
    font-weight: 700;
    color: #16a34a;
    background: #dcfce7;
    padding: 2px 8px;
    border-radius: 12px;
  }

  .fan-indicator-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    text-align: center;
  }

  .fan-circle {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: #f0fdf4;
    border: 2px solid #bbf7d0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #16a34a;
  }

  .fan-circle.spinning svg {
    animation: spin 3s linear infinite;
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  /* History Mini Graph */
  .chart-box {
    background: #ffffff;
    border-radius: 20px;
    padding: 16px 20px;
    box-shadow: var(--glass-shadow);
    border: 1px solid var(--card-border);
  }

  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .chart-header h3 {
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .chart-legend {
    display: flex;
    gap: 12px;
    font-size: 11px;
    font-weight: 600;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .legend-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .chart-svg-container {
    width: 100%;
    height: 120px;
  }

  /* ======================================================== */
  /* MOBILE ADAPTATION & RESPONSIVE BREAKPOINTS               */
  /* ======================================================== */

  @media (max-width: 900px) {
    .dashboard-grid {
      grid-template-columns: 1fr;
    }
    .hardware-status-row {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 768px) {
    .ha-card-container {
      flex-direction: column;
      border-radius: 18px;
    }
    .sidebar {
      display: none;
    }
    .mobile-nav {
      display: flex;
    }
    .workspace {
      padding: 16px;
      gap: 16px;
    }
    .top-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }
    .status-chips {
      width: 100%;
      justify-content: flex-start;
    }
    .title-group h1 {
      font-size: 20px;
    }
    .psu-unit-card {
      padding: 10px;
      border-radius: 16px;
    }
  }

  @media (max-width: 480px) {
    .workspace {
      padding: 12px;
      gap: 14px;
    }
    .gauges-row, .stats-row {
      grid-template-columns: 1fr;
    }
    .gauge-tile .value {
      font-size: 24px;
    }
    .chip {
      padding: 4px 10px;
      font-size: 11px;
    }
    .safe-mode-banner {
      padding: 10px 12px;
    }
  }
`;
