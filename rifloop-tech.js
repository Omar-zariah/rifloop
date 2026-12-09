/* RIFLOOP | 04 — OUR TECHNOLOGY / INSIDE THE SIGNAL
   Interactive 4-exhibit engineering showcase: Deployment Equipment, Exploded Optical Fibre, Blueprint Layers, Simulated OTDR. */
(() => {
  if (customElements.get('rifloop-tech')) return;

  const fiberLayers = [
    { id: 'sheath', name: 'Outer HDPE Sheath', color: '#FCC70B', desc: 'Abrasion- and moisture-resistant outer jacket engineered for underground microduct blowing.' },
    { id: 'strength', name: 'Aramid Strength Members', color: '#9AA6B2', desc: 'Dielectric reinforcement yarns absorbing pulling and thermal stress without metallic conductivity.' },
    { id: 'buffer', name: 'Color-Coded Buffer Tubes', color: '#F5F7FA', desc: 'Loose-tube gel-free protection isolating fiber groups for clean tray routing and identification.' },
    { id: 'strand', name: 'Single-Mode Optical Core', color: '#24C8D8', desc: '9/125 µm glass core guiding 1310/1550 nm optical signals with minimal attenuation (illustrative).' }
  ];

  const otdrEvents = [
    { id: 'launch', label: '01 · LAUNCH PULSE', x: 56, y: 110, loss: '0.00 dB (Simulated)', desc: 'OTDR launch pulse enters the test fiber at 1550 nm via launch lead.' },
    { id: 'splice', label: '02 · FUSION SPLICE', x: 245, y: 148, loss: '~0.02 dB (Illustrative)', desc: 'Core-aligned arc fusion splice inside underground joint closure.' },
    { id: 'connector', label: '03 · ODF CONNECTOR', x: 430, y: 176, loss: '~0.25 dB (Illustrative)', desc: 'SC/APC patch panel interface inside distribution rack.' },
    { id: 'end', label: '04 · ENDPOINT REFLECTION', x: 610, y: 245, loss: 'End of Link', desc: 'Clean termination at subscriber / enterprise optical terminal.' }
  ];

  const css = `
    :host{display:block;background:#0B1018;color:#F5F7FA;font-family:'Inter',Arial,sans-serif;box-sizing:border-box}
    *{box-sizing:border-box}
    button,input{font:inherit;color:inherit}
    button{cursor:pointer}
    button:focus-visible,input:focus-visible,[tabindex]:focus-visible{outline:2px solid #24C8D8;outline-offset:3px}
    .wrap{max-width:1520px;margin:auto;padding:clamp(56px,7vw,104px) clamp(20px,5vw,76px);display:flex;flex-direction:column;gap:28px}
    .head{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap}
    .eyebrow,.mono,.tabs button,.badge,.layer-pill{font-family:'DM Mono',ui-monospace,Consolas,monospace;letter-spacing:.09em}
    .eyebrow{color:#FCC70B;font-size:11px;margin-bottom:10px}
    .eyebrow:before{content:'';display:inline-block;width:18px;height:1px;background:#FCC70B;vertical-align:middle;margin-right:9px}
    h2{font-family:'Space Grotesk','Inter',sans-serif;font-size:clamp(32px,4.4vw,60px);line-height:1.04;letter-spacing:-.035em;margin:0 0 10px}
    .intro{color:#9AA6B2;font-size:15px;line-height:1.6;margin:0;max-width:56ch}
    .tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
    .tabs button{background:#121923;border:1px solid #283442;border-top:2px solid #283442;padding:12px 14px;text-align:left;font-size:12px;color:#9AA6B2;transition:border-color .2s,color .2s,background .2s}
    .tabs button small{display:block;font-size:9px;margin-bottom:4px;color:#728292}
    .tabs button:hover{color:#F5F7FA;border-color:#445668}
    .tabs button.active{background:#16202c;border-color:#344454;border-top-color:#FCC70B;color:#F5F7FA}
    .tabs button.active small{color:#FCC70B}
    .stage{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(280px,0.65fr);gap:clamp(18px,3vw,40px);align-items:stretch}
    .visual-panel{position:relative;background:#101721;border:1px solid #273340;border-radius:4px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;min-height:360px}
    .panel-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;font-size:10px;color:#9AA6B2}
    .badge{color:#24C8D8;font-size:10px}
    .scene-box{flex:1;display:flex;align-items:center;justify-content:center}
    .scene-box svg{width:100%;height:auto;max-height:340px;display:block}
    .info-panel{border-left:1px solid #273340;padding:8px 0 8px 24px;display:flex;flex-direction:column;justify-content:space-between;gap:18px}
    .info-panel h3{font-family:'Space Grotesk','Inter',sans-serif;font-size:clamp(22px,2.4vw,34px);line-height:1.1;margin:0 0 10px;letter-spacing:-.025em}
    .info-panel p{color:#aebbc8;font-size:14px;line-height:1.65;margin:0}
    .controls-box{display:grid;gap:12px;padding-top:14px;border-top:1px solid #222d39}
    .action-btn{background:#16202b;border:1px solid #FCC70B;color:#FCC70B;padding:10px 14px;border-radius:4px;font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.08em;text-align:center;transition:background .2s,color .2s}
    .action-btn:hover{background:#FCC70B;color:#0B1018}
    .slider-row{display:grid;gap:6px;font-size:11px;color:#9AA6B2}
    .slider-row input[type=range]{width:100%;accent-color:#FCC70B}
    .layer-pills{display:flex;flex-wrap:wrap;gap:6px}
    .layer-pill{background:#141d27;border:1px solid #2c3a48;color:#b8c4cf;padding:6px 9px;border-radius:4px;font-size:10px}
    .layer-pill.active{border-color:#24C8D8;color:#24C8D8;background:rgba(36,200,216,.1)}
    .note{font-size:10px;color:#7e8d9c;line-height:1.45}
    .blow-pulse{stroke-dasharray:8 24;animation:none}
    .blowing .blow-pulse{animation:flow 1.1s linear infinite}
    .wheel{transform-box:fill-box;transform-origin:center}
    .blowing .wheel{animation:spin 1.2s linear infinite}
    .fiber-pulse{stroke-dasharray:10 42;animation:flow 1.8s linear infinite}
    .otdr-marker{cursor:pointer}
    .otdr-marker circle{transition:r .2s,fill .2s}
    .otdr-marker.active circle{fill:#24C8D8;r:7}
    .otdr-trace{stroke-dasharray:800;stroke-dashoffset:0;transition:stroke-dashoffset 1s ease}
    .otdr-trace.replaying{stroke-dashoffset:800;transition:none}
    @keyframes flow{to{stroke-dashoffset:-64}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @media(max-width:900px){
      .stage{grid-template-columns:1fr}
      .info-panel{border-left:0;border-top:1px solid #273340;padding:18px 0 0}
      .tabs{grid-template-columns:repeat(2,minmax(0,1fr))}
    }
    @media(prefers-reduced-motion:reduce){
      .blowing .blow-pulse,.blowing .wheel,.fiber-pulse{animation:none!important}
      .otdr-trace{transition:none!important}
    }
  `;

  class RifloopTech extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.tab = 0;
      this.blowing = false;
      this.explode = 55;
      this.activeLayer = 3;
      this.bpLayers = { route: true, chambers: true, obstacles: true };
      this.activeEvent = 1;
    }

    connectedCallback() {
      if (this.ready) return;
      this.ready = true;
      this.shadowRoot.innerHTML = `<style>${css}</style>
        <section class="wrap" aria-label="Our Technology">
          <header class="head">
            <div>
              <div class="eyebrow">04 / OUR TECHNOLOGY · INSIDE THE SIGNAL</div>
              <h2>Precision at every layer.</h2>
              <p class="intro">Inspect the deployment equipment, optical fibre layers, route engineering blueprints, and simulated OTDR verification behind RIFLOOP installations.</p>
            </div>
            <span class="mono" style="font-size:10px;color:#9AA6B2">ILLUSTRATIVE ENGINEERING EXHIBIT</span>
          </header>
          <div class="tabs" role="tablist" aria-label="Technology exhibits">
            <button type="button" role="tab" data-t="0" class="active" aria-selected="true"><small>01 / MACHINE</small>Deployment Equipment</button>
            <button type="button" role="tab" data-t="1" aria-selected="false"><small>02 / LAYERS</small>Optical Fibre</button>
            <button type="button" role="tab" data-t="2" aria-selected="false"><small>03 / ROUTE</small>Engineering Blueprint</button>
            <button type="button" role="tab" data-t="3" aria-selected="false"><small>04 / OTDR</small>Optical Testing</button>
          </div>
          <div class="stage">
            <div class="visual-panel">
              <div class="panel-bar mono"><span id="panelLabel">01 / PNEUMATIC CABLE BLOWING</span><span class="badge" id="panelBadge">INTERACTIVE SCHEMATIC</span></div>
              <div class="scene-box" id="sceneBox"></div>
            </div>
            <aside class="info-panel" aria-live="polite">
              <div>
                <p class="eyebrow" id="infoEyebrow" style="margin-bottom:8px">DEPLOYMENT EQUIPMENT</p>
                <h3 id="infoTitle">Air-assisted cable blowing</h3>
                <p id="infoDesc"></p>
              </div>
              <div class="controls-box" id="controlsBox"></div>
            </aside>
          </div>
        </section>`;

      this.shadowRoot.querySelectorAll('.tabs button').forEach(btn => {
        btn.addEventListener('click', () => this.selectTab(Number(btn.dataset.t)));
      });
      this.selectTab(0);
    }

    selectTab(idx) {
      this.tab = idx;
      this.shadowRoot.querySelectorAll('.tabs button').forEach((b, i) => {
        b.classList.toggle('active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
      this.render();
    }

    render() {
      const box = this.shadowRoot.getElementById('sceneBox');
      const ctrl = this.shadowRoot.getElementById('controlsBox');
      const pLbl = this.shadowRoot.getElementById('panelLabel');
      const pBdg = this.shadowRoot.getElementById('panelBadge');
      const iEye = this.shadowRoot.getElementById('infoEyebrow');
      const iTit = this.shadowRoot.getElementById('infoTitle');
      const iDesc = this.shadowRoot.getElementById('infoDesc');

      if (this.tab === 0) {
        pLbl.textContent = '01 / PNEUMATIC BLOWING SCHEMATIC';
        pBdg.textContent = this.blowing ? 'AIR FLOW ACTIVE ●' : 'READY';
        iEye.textContent = 'DEPLOYMENT EQUIPMENT';
        iTit.textContent = 'Air-assisted cable blowing';
        iDesc.textContent = 'A mechanical feeder and compressed-air chamber work together to float optical microcables through prepared HDPE ducts without tensile stress.';
        box.innerHTML = `<svg viewBox="0 0 680 280" class="${this.blowing ? 'blowing' : ''}" role="img" aria-label="Illustrative cable blowing machine schematic">
          <rect x="20" y="20" width="640" height="240" rx="6" fill="#0B1018" stroke="#263340"/>
          <circle cx="95" cy="145" r="52" fill="#18222d" stroke="#FCC70B" stroke-width="2.5" class="wheel"/>
          <circle cx="95" cy="145" r="18" fill="#0B1018" stroke="#9AA6B2"/>
          <text x="95" y="218" text-anchor="middle" fill="#9AA6B2" font-family="monospace" font-size="10">CABLE REEL</text>
          <rect x="205" y="95" width="165" height="92" rx="5" fill="#1B222C" stroke="#FCC70B" stroke-width="1.8"/>
          <circle cx="255" cy="126" r="16" fill="#2c3a48" stroke="#FCC70B" class="wheel"/>
          <circle cx="320" cy="126" r="16" fill="#2c3a48" stroke="#FCC70B" class="wheel"/>
          <text x="288" y="172" text-anchor="middle" fill="#FCC70B" font-family="monospace" font-size="10">BLOWING UNIT</text>
          <rect x="242" y="34" width="90" height="34" rx="4" fill="#131c26" stroke="#24C8D8"/>
          <path d="M287 68 V95" stroke="#24C8D8" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="287" y="55" text-anchor="middle" fill="#24C8D8" font-family="monospace" font-size="9">AIR INPUT</text>
          <path d="M370 142 H630" stroke="#2d3b49" stroke-width="24" stroke-linecap="round"/>
          <path d="M147 142 H630" stroke="#FCC70B" stroke-width="4" fill="none"/>
          <path d="M287 142 H630" class="blow-pulse" stroke="#24C8D8" stroke-width="3" fill="none"/>
          <text x="515" y="178" text-anchor="middle" fill="#9AA6B2" font-family="monospace" font-size="10">HDPE MICRODUCT PATHWAY</text>
        </svg>`;
        ctrl.innerHTML = `<button type="button" class="action-btn" id="blowBtn">${this.blowing ? 'Ⅱ PAUSE BLOWING DEMO' : '▶ RUN BLOWING DEMO'}</button>
          <p class="note">Illustrative schematic showing mechanical feed + compressed air cushions.</p>`;
        this.shadowRoot.getElementById('blowBtn').addEventListener('click', () => {
          this.blowing = !this.blowing;
          this.render();
        });
      } else if (this.tab === 1) {
        const sep = (this.explode / 100) * 68;
        const active = fiberLayers[this.activeLayer];
        pLbl.textContent = '02 / EXPLODED OPTICAL FIBRE VIEW';
        pBdg.textContent = `SEPARATION ${this.explode}%`;
        iEye.textContent = 'OPTICAL FIBRE CONSTRUCTION';
        iTit.textContent = active.name;
        iDesc.textContent = active.desc;
        box.innerHTML = `<svg viewBox="0 0 680 280" role="img" aria-label="Exploded view of optical fibre layers">
          <rect x="20" y="20" width="640" height="240" rx="6" fill="#0B1018" stroke="#263340"/>
          <g transform="translate(${-sep * 1.1} 0)">
            <rect x="110" y="92" width="160" height="96" rx="10" fill="#1B222C" stroke="#FCC70B" stroke-width="${this.activeLayer === 0 ? 3 : 1.5}"/>
            <text x="190" y="210" text-anchor="middle" fill="#FCC70B" font-family="monospace" font-size="10">SHEATH</text>
          </g>
          <g transform="translate(${-sep * 0.2} 0)">
            <rect x="235" y="106" width="130" height="68" rx="6" fill="#25313e" stroke="#9AA6B2" stroke-width="${this.activeLayer === 1 ? 3 : 1.5}" stroke-dasharray="6 4"/>
            <text x="300" y="198" text-anchor="middle" fill="#9AA6B2" font-family="monospace" font-size="10">STRENGTH</text>
          </g>
          <g transform="translate(${sep * 0.55} 0)">
            <rect x="340" y="118" width="120" height="44" rx="5" fill="#18232f" stroke="#F5F7FA" stroke-width="${this.activeLayer === 2 ? 3 : 1.5}"/>
            <text x="400" y="186" text-anchor="middle" fill="#F5F7FA" font-family="monospace" font-size="10">BUFFER TUBE</text>
          </g>
          <g transform="translate(${sep * 1.15} 0)">
            <line x1="420" y1="140" x2="575" y2="140" stroke="#24C8D8" stroke-width="5"/>
            <line x1="420" y1="140" x2="575" y2="140" class="fiber-pulse" stroke="#F5F7FA" stroke-width="3"/>
            <text x="500" y="168" text-anchor="middle" fill="#24C8D8" font-family="monospace" font-size="10">OPTICAL CORE</text>
          </g>
        </svg>`;
        ctrl.innerHTML = `<label class="slider-row"><span>SEPARATE LAYERS (${this.explode}%)</span><input type="range" id="explodeRange" min="0" max="100" value="${this.explode}"></label>
          <div class="layer-pills">${fiberLayers.map((l, i) => `<button type="button" class="layer-pill ${i === this.activeLayer ? 'active' : ''}" data-layer="${i}">${l.name.split(' ')[0]}</button>`).join('')}</div>
          <p class="note">Construction shown is illustrative; actual cable specifications depend on project design.</p>`;
        this.shadowRoot.getElementById('explodeRange').addEventListener('input', e => {
          this.explode = Number(e.target.value);
          this.render();
        });
        this.shadowRoot.querySelectorAll('[data-layer]').forEach(btn => {
          btn.addEventListener('click', () => {
            this.activeLayer = Number(btn.dataset.layer);
            this.render();
          });
        });
      } else if (this.tab === 2) {
        pLbl.textContent = '03 / ENGINEERING ROUTE BLUEPRINT';
        pBdg.textContent = 'LAYER CONTROLS';
        iEye.textContent = 'ENGINEERING & PLANNING';
        iTit.textContent = 'Interactive route blueprint';
        iDesc.textContent = 'Before civil works begin, routes, access chambers, and existing underground utilities are mapped to prevent conflicts and ensure clean duct alignment.';
        box.innerHTML = `<svg viewBox="0 0 680 280" role="img" aria-label="Interactive route blueprint">
          <rect x="20" y="20" width="640" height="240" rx="6" fill="#0B1018" stroke="#263340"/>
          <path d="M20 80 H660 M20 140 H660 M20 200 H660 M140 20 V260 M340 20 V260 M540 20 V260" stroke="#9AA6B2" stroke-opacity=".12"/>
          ${this.bpLayers.obstacles ? `<g stroke="#ff6b6b" stroke-width="2" stroke-dasharray="5 5" fill="none">
            <path d="M210 35 V245"/>
            <path d="M470 35 V245"/>
            <text x="218" y="55" fill="#ff8f8f" font-family="monospace" font-size="9">EXISTING UTILITY</text>
          </g>` : ''}
          ${this.bpLayers.route ? `<path d="M60 190 H245 L285 110 H500 L540 165 H620" fill="none" stroke="#FCC70B" stroke-width="3.5" stroke-linejoin="round"/>
            <path d="M60 190 H245 L285 110 H500 L540 165 H620" class="fiber-pulse" fill="none" stroke="#24C8D8" stroke-width="2.5"/>` : ''}
          ${this.bpLayers.chambers ? `<g fill="#1B222C" stroke="#24C8D8" stroke-width="2">
            <rect x="52" y="182" width="16" height="16"/>
            <rect x="277" y="102" width="16" height="16"/>
            <rect x="532" y="157" width="16" height="16"/>
          </g>` : ''}
        </svg>`;
        ctrl.innerHTML = `<div class="layer-pills">
          <button type="button" class="layer-pill ${this.bpLayers.route ? 'active' : ''}" data-bp="route">PLANNED ROUTE</button>
          <button type="button" class="layer-pill ${this.bpLayers.chambers ? 'active' : ''}" data-bp="chambers">CHAMBERS</button>
          <button type="button" class="layer-pill ${this.bpLayers.obstacles ? 'active' : ''}" data-bp="obstacles">UTILITIES</button>
        </div>
        <p class="note">Conceptual CAD/route layer visualization; no fabricated survey coordinates.</p>`;
        this.shadowRoot.querySelectorAll('[data-bp]').forEach(btn => {
          btn.addEventListener('click', () => {
            const k = btn.dataset.bp;
            this.bpLayers[k] = !this.bpLayers[k];
            this.render();
          });
        });
      } else {
        const ev = otdrEvents[this.activeEvent];
        pLbl.textContent = '04 / SIMULATED 1550 NM OTDR TRACE';
        pBdg.textContent = 'SIMULATED DATA';
        iEye.textContent = 'OPTICAL TESTING & VERIFICATION';
        iTit.textContent = ev.label;
        iDesc.textContent = `${ev.desc} (${ev.loss})`;
        box.innerHTML = `<svg viewBox="0 0 680 280" role="img" aria-label="Simulated OTDR trace with clickable events">
          <rect x="20" y="20" width="640" height="240" rx="6" fill="#0B1018" stroke="#263340"/>
          <path d="M40 70 H640 M40 125 H640 M40 180 H640 M40 235 H640" stroke="#9AA6B2" stroke-opacity=".14" stroke-dasharray="3 6"/>
          <path id="otdrTrace" class="otdr-trace" d="M56 110 L62 66 L70 118 L242 146 L248 150 L426 174 L432 152 L438 180 L606 205 L612 165 L620 245" fill="none" stroke="#24C8D8" stroke-width="2.6" stroke-linejoin="round"/>
          ${otdrEvents.map((m, i) => `<g class="otdr-marker ${i === this.activeEvent ? 'active' : ''}" data-ev="${i}" tabindex="0" role="button" aria-label="${m.label}">
            <circle cx="${m.x}" cy="${m.y}" r="5.5" fill="#FCC70B" stroke="#0B1018" stroke-width="2"/>
            <text x="${m.x}" y="${Math.max(48, m.y - 14)}" text-anchor="middle" fill="${i === this.activeEvent ? '#24C8D8' : '#9AA6B2'}" font-family="monospace" font-size="9">0${i + 1}</text>
          </g>`).join('')}
        </svg>`;
        ctrl.innerHTML = `<div class="layer-pills">${otdrEvents.map((m, i) => `<button type="button" class="layer-pill ${i === this.activeEvent ? 'active' : ''}" data-evbtn="${i}">0${i + 1}</button>`).join('')}</div>
          <button type="button" class="action-btn" id="replayOtdr">↺ REPLAY SIMULATED SIGNAL</button>
          <p class="note">All OTDR traces and dB values shown are simulated for illustration only.</p>`;
        this.shadowRoot.querySelectorAll('[data-ev],[data-evbtn]').forEach(el => {
          el.addEventListener('click', () => {
            this.activeEvent = Number(el.dataset.ev ?? el.dataset.evbtn);
            this.render();
          });
        });
        this.shadowRoot.getElementById('replayOtdr').addEventListener('click', () => {
          const trace = this.shadowRoot.getElementById('otdrTrace');
          if (!trace) return;
          trace.classList.add('replaying');
          void trace.getBoundingClientRect();
          trace.classList.remove('replaying');
        });
      }
    }
  }

  customElements.define('rifloop-tech', RifloopTech);
})();
