/* RIFLOOP V2 — standalone scroll-driven fibre infrastructure experience.
   Usage: load rifloop-network.js with a deferred script tag, then add <rifloop-network>.
   Optional: compact (hide heading and stage description), visual-only (hide all interface text), style="--rifloop-sticky-top:80px". */
(() => {
  if (customElements.get('rifloop-network')) return;
  const stages = [
    ['Survey & planning','Define the route. Locate the distribution points.'],
    ['Civil works','Prepare the underground route for the network.'],
    ['Duct installation','Lay the protective infrastructure for optical fibre.'],
    ['Fibre deployment','Blow and connect fibre through the duct network.'],
    ['Testing & activation','Verify optical performance and bring connections to life.']
  ];
  const p=(x,y,z=0)=>[550+(x-y)*48,280+(x+y-10)*24-z];
  const xy=(a)=>a.map(v=>v.toFixed(1)).join(',');
  const line=(pts)=>pts.map((a,i)=>(i?'L':'M')+xy(p(...a))).join(' ');
  const poly=(pts,attrs='')=>`<polygon points="${pts.map(a=>xy(p(...a))).join(' ')}" ${attrs}/>`;
  const path=(pts,attrs='')=>`<path d="${line(pts)}" ${attrs}/>`;
  const rect=(x,y,w,d,z,attrs)=>poly([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],attrs);
  function block(x,y,w,d,h,kind='building'){
    let s=rect(x-.08,y-.08,w+.16,d+.16,0,'fill="#0B1018" opacity=".5"');
    s+=poly([[x,y+d,0],[x+w,y+d,0],[x+w,y+d,h],[x,y+d,h]],'fill="#1B222C" stroke="#9AA6B2" stroke-opacity=".24"');
    s+=poly([[x+w,y,0],[x+w,y+d,0],[x+w,y+d,h],[x+w,y,h]],'fill="#0B1018" stroke="#9AA6B2" stroke-opacity=".25"');
    s+=rect(x,y,w,d,h,'fill="#1B222C" stroke="#9AA6B2" stroke-opacity=".65"');
    s+=rect(x+.09,y+.09,w-.18,d-.18,h+.2,'fill="#9AA6B2" fill-opacity=".07" stroke="#9AA6B2" stroke-opacity=".14"');
    if(kind==='house'){
      s+=poly([[x,y,h],[x+w,y,h],[x+w,y+d/2,h+14],[x,y+d/2,h+14]],'fill="#1B222C" stroke="#9AA6B2" stroke-opacity=".5"');
      s+=poly([[x,y+d/2,h+14],[x+w,y+d/2,h+14],[x+w,y+d,h],[x,y+d,h]],'fill="#9AA6B2" fill-opacity=".24" stroke="#9AA6B2" stroke-opacity=".5"');
      s+=poly([[x+w,y,h],[x+w,y+d/2,h+14],[x+w,y+d,h]],'fill="#1B222C" stroke="#9AA6B2" stroke-opacity=".35"');
    }
    for(let z=10;z<h-5;z+=16){
      for(let i=.13;i<w-.14;i+=.28) s+=poly([[x+i,y+d+.002,z],[x+i+.12,y+d+.002,z],[x+i+.12,y+d+.002,z+6],[x+i,y+d+.002,z+6]],'fill="#9AA6B2" opacity=".31" class="window"');
      for(let i=.14;i<d-.14;i+=.28) s+=poly([[x+w+.002,y+i,z],[x+w+.002,y+i+.12,z],[x+w+.002,y+i+.12,z+6],[x+w+.002,y+i,z+6]],'fill="#9AA6B2" opacity=".19" class="window"');
    }
    if(kind!=='house'){
      s+=rect(x+.16,y+.18,w*.32,d*.36,h+3,'fill="#53616E" stroke="#9AA6B2" stroke-opacity=".6"');
      s+=rect(x+w*.60,y+d*.52,w*.22,d*.24,h+1,'fill="#151E29" stroke="#9AA6B2" stroke-opacity=".5"');
      s+=path([[x+.17,y+.22,h+4],[x+w*.43,y+.22,h+4]],'stroke="#24C8D8" stroke-opacity=".45" stroke-width="1"');
    }
    if(kind==='hub'){
      s+=rect(x+.19,y+.19,w-.38,d-.38,h+.4,'fill="#FCC70B" fill-opacity=".13" stroke="#FCC70B" stroke-opacity=".7"');
      s+=path([[x+.18,y+d+.01,12],[x+w-.18,y+d+.01,12]],'stroke="#FCC70B" stroke-width="2"');
    }
    return s;
  }
  const buildings=[
    {a:[.5,.5,1.04,1.12,72,'hub']},{a:[3.0,.54,.95,1.07,92]},{a:[4.05,.55,.65,1.02,55]},
    {a:[6.0,.6,1.35,.9,33,'house']},{a:[8.25,.65,1.15,1.1,52]},
    {a:[.52,2.9,1.0,1.12,42]},{a:[3.02,3.0,1.35,1.25,116]},
    {a:[5.9,2.88,.95,1.25,65]},{a:[7.98,3.04,1.1,1.3,94]},
    {a:[.52,5.83,.96,1.3,26,'house']},{a:[3.05,5.93,.9,1.12,50]},
    {a:[5.85,5.85,1.35,1.05,35,'house']},{a:[8.0,5.88,1.15,1.22,32,'house']},
    {a:[.62,8.19,1.05,1.06,34,'house']},{a:[3.02,8.14,1.3,1.03,34,'house']},
    {a:[5.91,8.17,1.05,1.05,31,'house']},{a:[8.12,8.19,1.2,1.05,44]}
  ];
  const routes=[
    [[1.55,1.2],[2.2,1.2],[2.2,7.65],[7.55,7.65],[7.55,1.2],[8.25,1.2]],
    [[2.2,4.75],[7.55,4.75],[9.15,4.75]],
    [[5.25,4.75],[5.25,1.12],[4.7,1.12]],
    [[5.25,4.75],[5.25,7.65],[5.25,8.7],[5.91,8.7]],
    [[2.2,4.75],[1.54,4.75],[1.54,4.02]],
    [[2.2,7.65],[2.2,8.7],[1.67,8.7]],
    [[2.2,7.65],[3.65,7.65],[3.65,8.14]],
    [[7.55,7.65],[8.65,7.65],[8.65,8.19]],
    [[7.55,4.75],[7.55,3.65],[7.98,3.65]],
    [[5.25,4.75],[4.0,4.75],[4.0,4.25]],
    [[7.55,7.65],[7.55,6.35],[8.0,6.35]],
    [[2.2,7.65],[2.2,6.35],[1.48,6.35]],
    [[5.25,4.75],[5.25,3.5],[5.9,3.5]],
    [[2.2,1.2],[3.0,1.2]], [[5.25,1.12],[6.0,1.12]], [[5.25,6.35],[5.85,6.35]], [[2.2,6.35],[3.05,6.35]]
  ];
  const nodes=[[2.2,4.75],[5.25,4.75],[7.55,4.75],[2.2,7.65],[5.25,7.65],[7.55,7.65],[2.2,1.2],[7.55,1.2]];
  const terminal=routes.map(r=>r[r.length-1]);
  const points=[
    {name:'Network hub',type:'01 / CORE',a:[1.03,1.03,75],stage:0,description:'The point of presence connects the local access network to the backbone. Optical distribution frames organise outgoing fibre links.'},
    {name:'Civil works',type:'02 / BUILD',a:[2.2,5.45,0],stage:1,description:'Surveyed routes are excavated, prepared and reinstated. Chambers provide access for future installation and maintenance.'},
    {name:'Duct infrastructure',type:'03 / PROTECT',a:[5.25,7.65,0],stage:2,description:'Protective ducts and microducts form a continuous pathway for fibre cables, connecting chambers and distribution points.'},
    {name:'Fibre installation',type:'04 / CONNECT',a:[7.55,2.65,0],stage:3,description:'Compressed air and controlled mechanical feeding install optical cable through the microduct network.'},
    {name:'Optical distribution',type:'05 / DISTRIBUTE',a:[7.55,4.75,9],stage:4,description:'A distribution point routes fibres towards buildings and individual connections. Splicing and labelling keep the network maintainable.'},
    {name:'End-user connection',type:'06 / ACTIVATE',a:[8.6,8.7,44],stage:4,description:'Optical testing verifies the installed link before service activation. Light pulses illustrate the connected access network.'}
  ];
  function makeScene(){
    let grid='';for(let i=0;i<=10;i++){grid+=path([[i,0],[i,10]],'stroke="#9AA6B2" stroke-opacity=".13"');grid+=path([[0,i],[10,i]],'stroke="#9AA6B2" stroke-opacity=".13"');}
    let road='';for(const i of [2.2,4.75,7.55]){road+=path([[i,.17],[i,9.83]],'stroke="#0B1018" stroke-width="18" opacity=".9"');road+=path([[.17,i],[9.83,i]],'stroke="#0B1018" stroke-width="18" opacity=".9"');}
    let traces='';for(const i of [2.2,4.75,7.55]){traces+=path([[i,.17],[i,9.83]],'stroke="#9AA6B2" stroke-width=".8" stroke-dasharray="3 8" opacity=".2"');traces+=path([[.17,i],[9.83,i]],'stroke="#9AA6B2" stroke-width=".8" stroke-dasharray="3 8" opacity=".2"');}
    const layer=(cls,attrs)=>`<g class="${cls}">${routes.map((r,i)=>path(r,`pathLength="1" data-route="${i}" ${attrs}`)).join('')}</g>`;
    const dot=(a,cls,r)=>{let [x,y]=p(...a);return `<g class="${cls}" transform="translate(${x} ${y})"><circle r="${r*2.2}" class="halo"/><circle r="${r}" class="ring"/><circle r="${r*.42}" class="core"/></g>`;};
    const landscaping=[[.25,2.65],[1.75,3.9],[3,2.6],[4.6,3.1],[5.9,1.95],[7.05,3.9],[8.0,2.65],[9.4,3.8],[.3,7.1],[1.8,8.1],[3,7.15],[4.6,8.3],[6,7.1],[9.5,7.1],[8.1,9.65]].map(([x,y])=>{const [a,b]=p(x,y);return `<g transform="translate(${a} ${b})"><ellipse rx="7" ry="3" fill="#050A0F" opacity=".7"/><path d="M0 0v-15" stroke="#56656A" stroke-width="2"/><path d="M-9 -11L0 -28L9 -11L0 -5Z" fill="#263D3C" stroke="#526E65" stroke-width=".7"/><path d="M0 -28V-5L9 -11Z" fill="#1D2D30"/></g>`}).join('');
    const chambers=nodes.map(([x,y])=>rect(x-.15,y-.15,.30,.30,1,'fill="#53616E" stroke="#A7B2BD" stroke-width=".7"')).join('');
    const markers=points.map((v,i)=>{const [x,y]=p(...v.a);return `<g class="hotspot" data-hotspot="${i}" role="button" tabindex="0" aria-label="Explore ${v.name}" transform="translate(${x} ${y-13})"><circle r="17" class="hot-hit"/><circle r="11" class="hot-ring"/><circle r="7.5" class="hot-core"/><text y="3.2" text-anchor="middle">${i+1}</text></g>`}).join('');
    const excavator=`<g class="machine excavator"><ellipse rx="18" ry="7" fill="#080D12" opacity=".7"/><path d="M-15 2l21 10 19-9-20-10z" fill="#49525B" stroke="#88939B"/><path d="M-13 -9l19 9 15-7-19-9z" fill="#FCC70B"/><path d="M-13 -9V0L6 9V0z" fill="#99791C"/><path d="M6 0V9l15-7v-9z" fill="#C6A329"/><path d="M-7 -9v-13l12 5v13z" fill="#344653" stroke="#E6B919"/><g class="boom"><path d="M13 -5L23 -26L39 -14L42 2" fill="none" stroke="#FCC70B" stroke-width="5" stroke-linejoin="round"/><path d="M37 1l12 5-4 6-12-5z" fill="#D4A921"/></g></g>`;
    const van=`<g class="machine van"><ellipse rx="18" ry="7" fill="#080D12" opacity=".6"/><path d="M-17 -9l21 10 18-9-21-10z" fill="#E1E6E8"/><path d="M-17 -9V3L4 13V1z" fill="#98A5AF"/><path d="M4 1v12L22 4V-8z" fill="#53616E"/><path d="M12 -7l10-5v8l-10 5z" fill="#263747"/><path d="M-11 1l12 6" stroke="#FCC70B" stroke-width="3"/><ellipse cx="-11" cy="7" rx="3" ry="4" fill="#0B1018"/><ellipse cx="0" cy="12" rx="3" ry="4" fill="#0B1018"/></g>`;
    const reel=`<g class="machine reel"><path d="M-12 6l23 11 18-9-23-11z" fill="#465361" stroke="#8594A0"/><ellipse cx="4" cy="-2" rx="12" ry="15" fill="#A4852E" stroke="#FCC70B"/><path d="M4 -17l13-6v29L4 13z" fill="#6A5525"/><ellipse cx="17" cy="-8" rx="12" ry="15" fill="#D0A83C" stroke="#F7D66D"/><ellipse cx="17" cy="-8" rx="6" ry="8" fill="#17222B"/><circle cx="17" cy="-8" r="2.5" fill="#D4A921"/></g>`;
    const buildingsSvg=buildings.sort((a,b)=>a.a[0]+a.a[1]-b.a[0]-b.a[1]).map(b=>block(...b.a)).join('');
    const label=(a,tx,ty,t,anchor='start')=>{let [x,y]=p(...a);return `<g class="map-label"><path d="M${x},${y} L${tx+(anchor==='end'? -20:20)},${ty+6} H${tx}"/><text x="${tx}" y="${ty}" text-anchor="${anchor}">${t}</text></g>`;};
    return `<svg viewBox="0 0 1100 590" role="group" aria-label="Isometric fibre optic network from route planning to activation" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#9AA6B2" opacity=".18"/></pattern><radialGradient id="ambient"><stop stop-color="#FCC70B" stop-opacity=".07"/><stop offset="1" stop-color="#FCC70B" stop-opacity="0"/></radialGradient><filter id="glow" x="-50%" y="-70%" width="200%" height="240%"><feGaussianBlur stdDeviation="4"/></filter></defs><rect width="1100" height="590" fill="url(#dots)" opacity=".65"/><ellipse cx="550" cy="310" rx="520" ry="280" fill="url(#ambient)"/><g fill="none" stroke="#9AA6B2" opacity=".17"><ellipse cx="550" cy="280" rx="522" ry="262" stroke-dasharray="2 10"/><path d="M35 280H1065M550 10V555" stroke-dasharray="3 9"/></g>
    ${poly([[0,10,0],[10,10,0],[10,10,-22],[0,10,-22]],'fill="#1B222C" stroke="#9AA6B2" stroke-opacity=".25"')}${poly([[10,0,0],[10,10,0],[10,10,-22],[10,0,-22]],'fill="#0B1018" stroke="#9AA6B2" stroke-opacity=".28"')}${rect(0,0,10,10,0,'fill="#1B222C" stroke="#9AA6B2" stroke-opacity=".45"')}
    <g fill="none">${grid}${road}${traces}</g><g class="landscape">${landscaping}</g><g class="chambers">${chambers}</g>
    ${layer('survey','fill="none" stroke="#FCC70B" stroke-width="1.5" stroke-dasharray=".015 .012" opacity=".72"')}
    ${layer('trench','fill="none" stroke="#0B1018" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"')}
    ${layer('duct-edge','fill="none" stroke="#9AA6B2" stroke-width="9" stroke-opacity=".6" stroke-linejoin="round" stroke-linecap="round"')}
    ${layer('duct','fill="none" stroke="#1B222C" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"')}
    ${layer('fibre-glow','fill="none" stroke="#FCC70B" stroke-width="8" stroke-linejoin="round" filter="url(#glow)" opacity=".85"')}
    ${layer('fibre','fill="none" stroke="#FCC70B" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"')}
    <g class="signals" fill="none" stroke="#F5F7FA" stroke-width="2.1" stroke-linecap="round">${routes.map((r,i)=>path(r,`class="packet" pathLength="1" style="animation-delay:${-i*.41}s;animation-duration:${2.8+i%4*.55}s"`)).join('')}</g>
    <g class="equipment">${excavator}${van}${reel}</g><g class="city">${buildingsSvg}</g><g class="nodes">${nodes.map(a=>dot(a,'junction',5)).join('')}</g><g class="terminals">${terminal.map(a=>dot(a,'endpoint',3)).join('')}</g>
    <g class="hub-beacon" transform="translate(${xy(p(1.03,1.03,75))})"><circle r="16" fill="none" stroke="#FCC70B" opacity=".38" class="beacon"/><circle r="6" fill="#FCC70B"/><circle r="2.5" fill="#F5F7FA"/></g>
    ${label([1.03,1.03,75],110,59,'DISTRIBUTION HUB')}${label([7.55,4.75],1018,211,'DISTRIBUTION NODE','end')}${label([5.25,7.65],205,514,'UNDERGROUND FIBRE')}
    <g class="test-label" transform="translate(825 476)"><rect width="190" height="33" rx="3" fill="#0B1018" stroke="#FCC70B" stroke-opacity=".5"/><path d="M12 17h7l4-8 5 15 5-11 4 4h7" fill="none" stroke="#24C8D8" stroke-width="1.5"/><text x="53" y="20" fill="#F5F7FA" font-size="10" letter-spacing="1.1">OPTICAL TESTING</text></g><g class="hotspots">${markers}</g></svg>`;
  }
  class RifloopNetwork extends HTMLElement {
    connectedCallback(){
      if(this.shadowRoot){window.addEventListener('scroll',this._schedule,{passive:true});window.addEventListener('resize',this._schedule);this._reduce.addEventListener('change',this._mode);this._mode();return;}
      const root=this.attachShadow({mode:'open'});
      root.innerHTML=`<style>
      :host{display:block;position:relative;--rifloop-bg:#0B1018;--rifloop-accent:#FCC70B;--rifloop-sticky-top:0px;color:#F5F7FA;font-family:'Inter',Arial,sans-serif;box-sizing:border-box;background:var(--rifloop-bg)}*{box-sizing:border-box}.track{height:390vh;position:relative}.sticky{height:calc(100vh - var(--rifloop-sticky-top));height:calc(100svh - var(--rifloop-sticky-top));min-height:380px;position:sticky;top:var(--rifloop-sticky-top);display:flex;flex-direction:column;justify-content:center;overflow:hidden;padding:clamp(18px,3vw,42px) clamp(16px,5vw,72px);isolation:isolate}.top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;z-index:1}.kicker,.status,.index,.hint,.legend,.step{font:500 10px/1.4 'DM Mono',ui-monospace,Consolas,monospace;letter-spacing:.13em;text-transform:uppercase}.kicker{color:var(--rifloop-accent);margin-bottom:9px}.kicker:before{content:'';display:inline-block;width:18px;height:1px;vertical-align:middle;background:currentColor;margin-right:9px}h2{font-family:'Space Grotesk','Inter',sans-serif;font-size:clamp(28px,4.4vw,58px);font-weight:600;letter-spacing:-.055em;line-height:1.04;margin:0 0 8px}.description{color:#9AA6B2;font-size:clamp(12px,1.2vw,15px);margin:0;line-height:1.5}.status{text-align:right;white-space:nowrap;color:#9AA6B2;padding-top:6px}.status b{color:var(--rifloop-accent);font-weight:500}.scene{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;position:relative;margin:0 auto;width:100%;max-width:1240px}.scene svg{display:block;width:100%;height:100%;overflow:visible;max-height:660px}.map-label{font:10px 'DM Mono',ui-monospace,Consolas,monospace;letter-spacing:1px;fill:#9AA6B2}.map-label path{fill:none;stroke:#9AA6B2;stroke-opacity:.6;stroke-dasharray:3 4}.ring{fill:#0B1018;stroke:#FCC70B;stroke-width:1.4}.core{fill:#FCC70B}.halo{fill:#FCC70B;opacity:.13}.endpoint .ring{stroke:#24C8D8}.endpoint .core,.endpoint .halo{fill:#24C8D8}.packet{stroke-dasharray:.025 .975;animation:flow 4s linear infinite}.beacon{transform-box:fill-box;transform-origin:center;animation:beacon 2.4s ease-out infinite}.signals,.terminals,.test-label{opacity:0}.test-label{font-family:'DM Mono',ui-monospace,Consolas,monospace}.city .window{transition:fill .6s}.live .city .window{fill:#FCC70B}.bottom{z-index:2;display:grid;gap:12px}.metadata{display:flex;justify-content:space-between;align-items:center;gap:8px}.legend{display:flex;gap:14px;color:#9AA6B2;letter-spacing:.08em}.legend span{display:flex;align-items:center;gap:6px}.legend i{display:inline-block;width:12px;height:2px;background:#FCC70B}.legend span:nth-child(2) i{background:#24C8D8}.hint{color:#9AA6B2;white-space:nowrap}.steps{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}.step{text-align:left;position:relative;border:0;background:none;color:#9AA6B2;padding:11px 0 0;cursor:pointer;letter-spacing:.045em;font-size:11px;line-height:1.4}.step:before,.step:after{content:'';position:absolute;top:0;left:0;height:2px;width:100%;background:#1B222C}.step:after{width:var(--fill,0%);background:var(--rifloop-accent)}.step.active{color:#F5F7FA}.step.active .index{color:var(--rifloop-accent)}.index{display:block;margin-bottom:3px;color:#9AA6B2;font-size:9px}.step:focus-visible{outline:1px solid #FCC70B;outline-offset:5px}:host([visual-only]) .top,:host([visual-only]) .bottom,:host([visual-only]) .map-label{display:none}:host([compact]) .top{display:none}:host([compact]) .sticky{padding-top:12px}:host([compact]) .scene{max-width:1400px}@keyframes flow{to{stroke-dashoffset:-1}}@keyframes beacon{0%{transform:scale(.7);opacity:.7}100%{transform:scale(1.7);opacity:0}}@media(max-width:650px){.track{height:330vh}.sticky{padding:24px 16px}.top{gap:8px}.status{font-size:9px;white-space:normal;min-width:60px}.scene{width:115%;margin-left:-7.5%}.map-label{display:none}.steps{gap:6px}.step{font-size:9px;letter-spacing:0}.legend{font-size:8px;gap:8px}.hint{font-size:8px}.kicker{font-size:9px}.description{max-width:230px}}@media(max-height:520px) and (min-width:651px){.sticky{padding:10px 28px}.description{display:none}h2{font-size:26px}.kicker{margin-bottom:4px}.bottom{gap:5px}}@media(prefers-reduced-motion:reduce){.packet,.beacon{animation:none}.city .window{transition:none}.track{height:auto}.sticky{position:relative;height:auto;min-height:0}.scene{height:auto;aspect-ratio:1100/590;flex:none}.hint{display:none}}

      :host{--rifloop-accent:#FCC70B}.track{height:510vh}.sticky{padding-top:clamp(16px,3vh,32px);padding-bottom:clamp(14px,2.5vh,28px)}.scene{max-width:1440px}.scene svg{overflow:hidden;max-height:780px;touch-action:pan-y}.top h2{font-size:clamp(28px,4vw,54px)}.hotspot{cursor:pointer;outline:none}.hotspot .hot-hit{fill:transparent}.hot-ring{fill:#0B1018;stroke:#FCC70B;stroke-width:1;opacity:.85}.hot-core{fill:#FCC70B;stroke:#0B1018;stroke-width:1}.hotspot text{fill:#0B1018;font:bold 9px ui-monospace,monospace;pointer-events:none}.hotspot:hover .hot-ring,.hotspot:focus-visible .hot-ring,.hotspot.selected .hot-ring{stroke-width:2.5;stroke:#F5F7FA;opacity:1}.hotspot.selected .hot-core{fill:#F5F7FA}.hotspot.future{opacity:.36}.hotspot.future:hover,.hotspot.future:focus-visible{opacity:1}.machine{pointer-events:none}.chambers{opacity:.5}.controls{display:flex;align-items:center;gap:8px}.control{border:1px solid #3A4651;background:#131C26;color:#F5F7FA;padding:7px 11px;border-radius:4px;font:500 10px/1.2 ui-monospace,monospace;cursor:pointer;white-space:nowrap}.control:hover,.control:focus-visible,.control[aria-pressed=true]{border-color:#FCC70B;color:#FCC70B}.scrub{flex:1;min-width:45px;accent-color:#FCC70B;cursor:ew-resize}.percentage{font:11px ui-monospace,monospace;color:#FCC70B;min-width:36px;text-align:right}.inspector{position:absolute;right:0;bottom:4%;width:min(260px,30%);padding:15px;background:rgba(11,16,24,.96);border:1px solid #46515B;border-top:2px solid #FCC70B;border-radius:5px;z-index:4;box-shadow:0 14px 40px #0006}.inspector[hidden]{display:none}.inspector .eyebrow{color:#FCC70B;font:10px ui-monospace,monospace;letter-spacing:.1em}.inspector h3{font-size:17px;line-height:1.2;margin:8px 0}.inspector p{font-size:12px;line-height:1.5;color:#BAC3CB;margin:0 0 10px}.inspector .close{float:right;background:none;color:#F5F7FA;border:0;font-size:20px;cursor:pointer;line-height:1}.inspector .detail{display:block;width:100%;height:65px;border:1px solid #263442;margin:6px 0 10px;background:#111A24}.inspector .jump{width:100%;text-align:left}.status b{font-variant-numeric:tabular-nums}.map-label{opacity:.6}.map-label text{font-size:9px}.legend{flex-wrap:wrap}.legend span:nth-child(3) i{height:6px;width:6px;border-radius:50%;background:#FCC70B}.scene .hotspots{transition:opacity .15s}.city,.landscape{transition:opacity .3s}.xray-mode .city{opacity:.13}.xray-mode .landscape{opacity:.12}.xray-mode .equipment{opacity:.25}.xray-mode .duct-edge{filter:brightness(1.5)}.xray-mode .trench{filter:brightness(2)}.xray-mode .survey{opacity:1!important}.scene .machine{transition:opacity .25s}:host([visual-only]) .hotspots,:host([visual-only]) .inspector{display:none}:host([visual-only][interactive]) .hotspots{display:block}:host([visual-only][interactive]) .inspector:not([hidden]){display:block}:host([visual-only]) .sticky{padding:0}.scene .test-label{pointer-events:none}@media(max-width:650px){.track{height:420vh}.sticky{padding:18px 12px}.scene{width:108%;margin-left:-4%}.controls{gap:5px}.control{padding:6px 7px;font-size:9px}.inspector{right:4%;bottom:0;width:min(270px,92%);padding:10px}.inspector .detail{display:none}.inspector p{font-size:11px;margin-bottom:7px}.hotspot .hot-hit{r:24px}.legend span:nth-child(3){display:none}.status{min-width:55px}.step{font-size:9px}.bottom{gap:8px}}@media(prefers-reduced-motion:reduce){.track{height:auto}.sticky{height:auto}.scene{aspect-ratio:1100/630}.hotspot,.machine,.city,.landscape{transition:none}.controls .play{display:none}}
      </style><div class="track"><div class="sticky"><div class="top"><div><div class="kicker">RIFLOOP / Network infrastructure</div><h2>Survey &amp; planning</h2><p class="description">Define the route. Locate the distribution points.</p></div><div class="status">Stage <b>01</b> / 05<br>Interactive schematic</div></div><div class="scene">${makeScene()}<aside class="inspector" hidden aria-label="Infrastructure detail"><button class="close" type="button" aria-label="Close detail">×</button><div class="eyebrow"></div><h3></h3><svg class="detail" viewBox="0 0 240 70" aria-hidden="true"></svg><p></p><button class="control jump" type="button">Explore this stage ↗</button></aside></div><div class="bottom"><div class="metadata"><div class="legend"><span><i></i> Fibre route</span><span><i></i> End connection</span><span><i></i> Explore point</span></div><span class="hint">Scroll or explore the map ↓</span></div><div class="controls"><button class="control play" type="button" aria-pressed="false">▶ Play</button><button class="control reset" type="button">↺ Reset</button><button class="control zoom" type="button" aria-pressed="false">＋ Zoom</button><button class="control xray" type="button" aria-pressed="false">X-ray</button><input class="scrub" aria-label="Network construction progress" type="range" min="0" max="1000" value="0"><span class="percentage">0%</span></div><div class="steps" aria-label="Network construction stages">${stages.map((s,i)=>`<button class="step" type="button" data-step="${i}"><span class="index">0${i+1}</span>${s[0]}</button>`).join('')}</div></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      this._track=q('.track');this._sticky=q('.sticky');this._reduce=matchMedia('(prefers-reduced-motion: reduce)');
      const layers={};for(const k of ['trench','duct-edge','duct','fibre-glow','fibre'])layers[k]=qa(`.${k} path`);
      const buttons=qa('.step');const clamp=x=>Math.max(0,Math.min(1,x));let previous=-1;
      let current=0,selected=-1,zoom=false,playing=false,playFrame=0,playStart=0;
      const svg=q('.scene > svg'), hotspots=qa('.hotspot'), inspector=q('.inspector'), scrub=q('.scrub'), play=q('.play');
      const illustrations=[
        '<path d="M20 53H220" stroke="#53616E"/><rect x="70" y="9" width="100" height="44" rx="3" fill="#263442" stroke="#9AA6B2"/><path d="M80 20H160M80 30H160M80 40H160" stroke="#FCC70B" stroke-dasharray="4 5"/><path d="M170 20h35v28" stroke="#24C8D8" fill="none"/>',
        '<path d="M0 16H65L88 59H152L175 16H240V70H0Z" fill="#3B3934"/><path d="M0 16H65M175 16H240" stroke="#9AA6B2" stroke-width="4"/><path d="M88 59H152" stroke="#FCC70B" stroke-width="2" stroke-dasharray="5 4"/>',
        '<path d="M0 10H240V70H0Z" fill="#3B3934"/><rect x="16" y="22" width="208" height="41" rx="8" fill="#111A24" stroke="#9AA6B2"/>'+[55,98,141,184].map(x=>`<circle cx="${x}" cy="42" r="15" fill="#A46E28" stroke="#FCC70B"/><circle cx="${x}" cy="42" r="9" fill="#111A24" stroke="#D5B05C"/>`).join(''),
        '<path d="M12 32H220" stroke="#7C692D" stroke-width="24" stroke-linecap="round"/><path d="M12 32H220" stroke="#111A24" stroke-width="16" stroke-linecap="round"/><path d="M8 32H178" stroke="#FCC70B" stroke-width="3"/><path d="M182 26l12 6-12 6M203 26l12 6-12 6" fill="none" stroke="#24C8D8" stroke-width="2"/>',
        '<rect x="78" y="8" width="84" height="54" rx="5" fill="#263442" stroke="#9AA6B2"/><path d="M12 35H95Q120 35 120 18H230M120 35H230M120 35V53H230" stroke="#FCC70B" stroke-width="2" fill="none"/><circle cx="120" cy="35" r="5" fill="#24C8D8"/>',
        '<path d="M10 13H230M10 35H230M10 57H230M30 5V65M80 5V65M130 5V65M180 5V65" stroke="#263442"/><path d="M12 12H65L69 26H121L125 39H178L182 54H225" fill="none" stroke="#FCC70B" stroke-width="2"/><circle cx="125" cy="39" r="3" fill="#24C8D8"/>'
      ];
      const setCamera=()=>{let scale=zoom?1.38:1;let cx=550,cy=275;if(zoom&&selected>=0){const a=p(...points[selected].a);cx=550+(a[0]-550)*.55;cy=275+(a[1]-275)*.55;}else if(!this._reduce.matches){scale+=.025*Math.sin(current*Math.PI);cx+=10*Math.sin(current*Math.PI*2);cy-=8*Math.sin(current*Math.PI);}let w=1100/scale,h=630/scale;cx=Math.max(w/2,Math.min(1100-w/2,cx));cy=Math.max(-40+h/2,Math.min(590-h/2,cy));svg.setAttribute('viewBox',`${cx-w/2} ${cy-h/2} ${w} ${h}`);};
      const position=(el,route,amount)=>{let pathEl=layers.trench[route];const len=pathEl.getTotalLength(),pos=pathEl.getPointAtLength(clamp(amount)*len);el.setAttribute('transform',`translate(${pos.x} ${pos.y-4})`);};
      const moveTo=(value,behavior='smooth')=>{value=clamp(value);if(this._reduce.matches){this._render(value);return;}const top=parseFloat(getComputedStyle(this._sticky).top)||0;const span=this._track.offsetHeight-this._sticky.offsetHeight;window.scrollTo({top:window.scrollY+this._track.getBoundingClientRect().top-top+span*value,behavior});};
      const stopPlay=()=>{playing=false;cancelAnimationFrame(playFrame);play.setAttribute('aria-pressed','false');play.textContent='▶ Play';};
      const closeDetail=()=>{selected=-1;inspector.hidden=true;hotspots.forEach(h=>h.classList.remove('selected'));setCamera();};
      const openDetail=i=>{selected=i;const item=points[i];hotspots.forEach((h,n)=>h.classList.toggle('selected',n===i));inspector.hidden=false;inspector.querySelector('.eyebrow').textContent=item.type;inspector.querySelector('h3').textContent=item.name;inspector.querySelector('p').textContent=item.description;inspector.querySelector('.detail').innerHTML=illustrations[i];setCamera();};
      hotspots.forEach((h,i)=>{h.addEventListener('click',()=>{stopPlay();openDetail(i)});h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();stopPlay();openDetail(i)}});});
      q('.close').addEventListener('click',()=>{let old=selected;closeDetail();if(old>=0)hotspots[old].focus()});
      root.addEventListener('keydown',e=>{if(e.key==='Escape'&&selected>=0)closeDetail()});
      q('.jump').addEventListener('click',()=>{if(selected>=0)moveTo((points[selected].stage+.82)/5)});
      q('.zoom').addEventListener('click',()=>{zoom=!zoom;q('.zoom').setAttribute('aria-pressed',String(zoom));q('.zoom').textContent=zoom?'− Zoom':'＋ Zoom';setCamera()});
      q('.xray').addEventListener('click',()=>{let active=q('.scene').classList.toggle('xray-mode');q('.xray').setAttribute('aria-pressed',String(active));});
      q('.reset').addEventListener('click',()=>{stopPlay();closeDetail();q('.scene').classList.remove('xray-mode');q('.xray').setAttribute('aria-pressed','false');zoom=false;q('.zoom').setAttribute('aria-pressed','false');q('.zoom').textContent='＋ Zoom';moveTo(0)});
      scrub.addEventListener('input',()=>{stopPlay();moveTo(Number(scrub.value)/1000,'instant')});
      play.addEventListener('click',()=>{if(playing){stopPlay();return;}if(this._reduce.matches)return;playing=true;play.setAttribute('aria-pressed','true');play.textContent='Ⅱ Pause';let start=current>=.995?0:current;playStart=performance.now();const tick=now=>{if(!playing)return;const v=Math.min(1,start+(now-playStart)/24000);moveTo(v,'instant');if(v>=1)stopPlay();else playFrame=requestAnimationFrame(tick);};playFrame=requestAnimationFrame(tick);});
      this.addEventListener('wheel',stopPlay,{passive:true});this.addEventListener('touchstart',stopPlay,{passive:true});
      this._render=(progress)=>{
        current=clamp(progress);const t=current*5;let stage=Math.min(4,Math.floor(t));
        const draw=(key,amount)=>layers[key].forEach((el,i)=>{const offset=(i===0?0:.28+(i-1)*.024);const f=clamp((amount-offset)/(1-offset));el.style.strokeDasharray='1';el.style.strokeDashoffset=String(1-f);el.style.visibility=f>0?'visible':'hidden';});
        draw('trench',clamp(t-1));draw('duct-edge',clamp(t-2));draw('duct',clamp(t-2));draw('fibre-glow',clamp(t-3));draw('fibre',clamp(t-3));
        q('.survey').style.opacity=String(1-.74*clamp(t-1));q('.signals').style.opacity=String(clamp((t-4)*4));q('.terminals').style.opacity=String(clamp((t-4)*2));q('.test-label').style.opacity=String(clamp((t-4)*2.5));q('.scene').classList.toggle('live',t>4.15);
        q('.nodes').style.opacity=String(.45+.55*clamp(t/2));
        if(stage!==previous){q('h2').textContent=stages[stage][0];q('.description').textContent=stages[stage][1];q('.status b').textContent='0'+(stage+1);buttons.forEach((b,i)=>{b.classList.toggle('active',i===stage);if(i===stage)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});previous=stage;}
        buttons.forEach((b,i)=>b.style.setProperty('--fill',`${clamp(t-i)*100}%`));
        scrub.value=Math.round(current*1000);q('.percentage').textContent=Math.round(current*100)+'%';
        hotspots.forEach((h,i)=>h.classList.toggle('future',stage<points[i].stage));
        q('.excavator').style.opacity=String(clamp((t-.75)*4)*clamp((2.55-t)*3));position(q('.excavator'),0,clamp((t-1)/1.3));
        q('.reel').style.opacity=String(clamp((t-2.35)*4)*clamp((4.25-t)*3));position(q('.reel'),1,clamp((t-2.4)/2));
        q('.van').style.opacity=String(clamp((t-3.65)*4));position(q('.van'),3,clamp((t-3.7)/1.2));
        q('.chambers').style.opacity=String(.3+.7*clamp(t-1));setCamera();
      };
      let pending=0;this._update=()=>{pending=0;if(this._reduce.matches)return;const span=this._track.offsetHeight-this._sticky.offsetHeight;const top=parseFloat(getComputedStyle(this._sticky).top)||0;this._render(span>0?clamp((top-this._track.getBoundingClientRect().top)/span):0);};
      this._schedule=()=>{if(!pending)pending=requestAnimationFrame(this._update);};
      this._stop=()=>{stopPlay();if(pending)cancelAnimationFrame(pending);pending=0;};
      this._mode=()=>{if(this._reduce.matches){stopPlay();this._render(1);}else this._schedule();};
      buttons.forEach((b,i)=>b.addEventListener('click',()=>{stopPlay();moveTo((i+.8)/5);}));
      window.addEventListener('scroll',this._schedule,{passive:true});window.addEventListener('resize',this._schedule);this._reduce.addEventListener('change',this._mode);this._mode();
    }
    disconnectedCallback(){if(!this._schedule)return;window.removeEventListener('scroll',this._schedule);window.removeEventListener('resize',this._schedule);this._reduce.removeEventListener('change',this._mode);this._stop();}
  }
  customElements.define('rifloop-network',RifloopNetwork);
})();
