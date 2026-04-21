import React, { useState, useEffect, useRef } from 'react'

/* ─── Direction → animation class map ───────────────────────────────────── */
const DIR_MAP = {
  up:    { out: 'layer-outDown',  in: 'layer-inTop'    },
  down:  { out: 'layer-outUp',    in: 'layer-inBottom' },
  left:  { out: 'layer-outRight', in: 'layer-inLeft'   },
  right: { out: 'layer-outLeft',  in: 'layer-inRight'  },
}

/* ─── Theme definitions ──────────────────────────────────────────────────── */
const THEMES = {
  ocean: {
    name: 'Ocean',
    navigatorType: 'dolphin', navigatorAxis: 'y',
    navigatorColor: '#4FC3F7', navigatorSize: 90,
    startPos: { x: 400, y: 350 }, lineStart: 300, lineEnd: 400,
    next: 'beach', prev: null,
    shapes: [
      { id: 'fish1', type: 'fish', x: 180, y: 340, size: 55, color: '#FF7043', zIndex: 3, constraints: { minX: 80,  maxX: 380, minY: 240, maxY: 440 } },
      { id: 'fish2', type: 'fish', x: 560, y: 310, size: 45, color: '#FFCA28', zIndex: 3, constraints: { minX: 460, maxX: 700, minY: 210, maxY: 410 } },
      { id: 'fish3', type: 'fish', x: 340, y: 260, size: 50, color: '#26C6DA', zIndex: 3, constraints: { minX: 240, maxX: 500, minY: 160, maxY: 360 } },
      { id: 'fish4', type: 'fish', x: 700, y: 380, size: 42, color: '#AB47BC', zIndex: 3, constraints: { minX: 600, maxX: 800, minY: 280, maxY: 460 } },
      { id: 'oyster1', type: 'oyster', x: 200, y: 530, size: 65, color: '#B0BEC5', zIndex: 2, constraints: { minX: 100, maxX: 340, minY: 460, maxY: 590 } },
      { id: 'oyster2', type: 'oyster', x: 560, y: 550, size: 55, color: '#90A4AE', zIndex: 2, constraints: { minX: 460, maxX: 680, minY: 480, maxY: 600 } },
      { id: 'oyster3', type: 'oyster', x: 390, y: 540, size: 48, color: '#CFD8DC', zIndex: 2, constraints: { minX: 300, maxX: 510, minY: 470, maxY: 595 } },
      { id: 'coral1', type: 'coral', x: 130, y: 490, size: 70, color: '#FF5252', zIndex: 1, constraints: { minX: 60,  maxX: 230, minY: 420, maxY: 570 } },
      { id: 'coral2', type: 'coral', x: 680, y: 500, size: 60, color: '#FF8A65', zIndex: 1, constraints: { minX: 600, maxX: 760, minY: 430, maxY: 570 } },
    ],
  },
  beach: {
    name: 'Beach',
    navigatorType: 'crab', navigatorAxis: 'x',
    navigatorColor: '#EF5350', navigatorSize: 75,
    startPos: { x: 450, y: 500 }, lineStart: 400, lineEnd: 500,
    next: 'mountain', prev: 'ocean',
    shapes: [
      { id: 'castle1',   type: 'castle',   x: 180, y: 390, size: 110, color: '#F9A825', zIndex: 2, constraints: { minX: 80,  maxX: 320, minY: 300, maxY: 500 } },
      { id: 'castle2',   type: 'castle',   x: 660, y: 410, size: 90,  color: '#F57F17', zIndex: 2, constraints: { minX: 560, maxX: 760, minY: 320, maxY: 510 } },
      { id: 'umbrella1', type: 'umbrella', x: 440, y: 330, size: 130, color: '#E53935', zIndex: 3, constraints: { minX: 340, maxX: 600, minY: 240, maxY: 450 } },
      { id: 'umbrella2', type: 'umbrella', x: 260, y: 300, size: 110, color: '#1E88E5', zIndex: 3, constraints: { minX: 160, maxX: 400, minY: 220, maxY: 430 } },
      { id: 'umbrella3', type: 'umbrella', x: 700, y: 315, size: 100, color: '#43A047', zIndex: 3, constraints: { minX: 600, maxX: 800, minY: 230, maxY: 440 } },
      { id: 'shell1',    type: 'shell',    x: 330, y: 530, size: 55,  color: '#FFA726', zIndex: 1, constraints: { minX: 230, maxX: 450, minY: 460, maxY: 590 } },
      { id: 'shell2',    type: 'shell',    x: 560, y: 515, size: 48,  color: '#FF7043', zIndex: 1, constraints: { minX: 460, maxX: 670, minY: 445, maxY: 580 } },
      { id: 'shell3',    type: 'shell',    x: 140, y: 540, size: 42,  color: '#FFCC02', zIndex: 1, constraints: { minX: 70,  maxX: 250, minY: 470, maxY: 595 } },
      { id: 'starfish1', type: 'starfish', x: 450, y: 535, size: 45,  color: '#E91E63', zIndex: 1, constraints: { minX: 360, maxX: 560, minY: 465, maxY: 592 } },
    ],
  },
  mountain: {
    name: 'Mountain',
    navigatorType: 'bird', navigatorAxis: 'y',
    navigatorColor: '#FFCA28', navigatorSize: 50,
    startPos: { x: 400, y: 350 }, lineStart: 300, lineEnd: 400,
    next: 'sky', prev: 'beach',
    shapes: [
      { id: 'mtn1',   type: 'mountain', x: 160, y: 440, size: 170, color: '#546E7A', zIndex: 1, constraints: { minX: 60,  maxX: 310, minY: 340, maxY: 550 } },
      { id: 'mtn2',   type: 'mountain', x: 590, y: 415, size: 150, color: '#607D8B', zIndex: 1, constraints: { minX: 490, maxX: 740, minY: 315, maxY: 530 } },
      { id: 'mtn3',   type: 'mountain', x: 390, y: 460, size: 130, color: '#455A64', zIndex: 1, constraints: { minX: 300, maxX: 530, minY: 360, maxY: 565 } },
      { id: 'tree1',  type: 'pinetree', x: 290, y: 375, size: 100, color: '#2E7D32', zIndex: 2, constraints: { minX: 190, maxX: 440, minY: 275, maxY: 490 } },
      { id: 'tree2',  type: 'pinetree', x: 700, y: 360, size: 90,  color: '#388E3C', zIndex: 2, constraints: { minX: 600, maxX: 800, minY: 260, maxY: 480 } },
      { id: 'tree3',  type: 'pinetree', x: 120, y: 400, size: 85,  color: '#1B5E20', zIndex: 2, constraints: { minX: 50,  maxX: 220, minY: 300, maxY: 510 } },
      { id: 'stone1', type: 'stone',    x: 460, y: 525, size: 55,  color: '#78909C', zIndex: 1, constraints: { minX: 360, maxX: 610, minY: 455, maxY: 590 } },
      { id: 'stone2', type: 'stone',    x: 210, y: 515, size: 50,  color: '#90A4AE', zIndex: 1, constraints: { minX: 110, maxX: 330, minY: 445, maxY: 580 } },
      { id: 'deer1',  type: 'deer',     x: 520, y: 430, size: 70,  color: '#8D6E63', zIndex: 3, constraints: { minX: 420, maxX: 660, minY: 340, maxY: 530 } },
    ],
  },
  sky: {
    name: 'Sky',
    navigatorType: 'celestial', navigatorAxis: 'y',
    navigatorColor: '#FFD700', navigatorColorNight: '#E8EAF6', navigatorSize: 90,
    startPos: { x: 700, y: 350 }, lineStart: 300, lineEnd: 400,
    next: 'space', prev: 'mountain',
    shapes: [
      { id: 'cloud1', type: 'cloud', x: 180, y: 230, size: 120, color: '#FFFFFF', zIndex: 2, constraints: { minX: 80,  maxX: 380, minY: 130, maxY: 350 } },
      { id: 'cloud2', type: 'cloud', x: 520, y: 290, size: 140, color: '#F5F5F5', zIndex: 1, constraints: { minX: 420, maxX: 700, minY: 190, maxY: 410 } },
      { id: 'cloud3', type: 'cloud', x: 80,  y: 370, size: 100, color: '#FAFAFA', zIndex: 1, constraints: { minX: 30,  maxX: 260, minY: 270, maxY: 475 } },
      { id: 'cloud4', type: 'cloud', x: 360, y: 440, size: 90,  color: '#EEEEEE', zIndex: 1, constraints: { minX: 270, maxX: 510, minY: 345, maxY: 540 } },
      { id: 'sbird1', type: 'flybird', x: 140, y: 340, size: 45, color: '#37474F', zIndex: 3, constraints: { minX: 70,  maxX: 290, minY: 240, maxY: 450 } },
      { id: 'sbird2', type: 'flybird', x: 580, y: 360, size: 50, color: '#263238', zIndex: 3, constraints: { minX: 480, maxX: 700, minY: 260, maxY: 465 } },
      { id: 'sbird3', type: 'flybird', x: 370, y: 290, size: 38, color: '#455A64', zIndex: 3, constraints: { minX: 280, maxX: 510, minY: 195, maxY: 400 } },
      { id: 'balloon1', type: 'balloon', x: 300, y: 350, size: 80, color: '#E91E63', zIndex: 2, constraints: { minX: 200, maxX: 440, minY: 250, maxY: 470 } },
    ],
  },
  space: {
    name: 'Outer Space',
    navigatorType: 'asteroid', navigatorAxis: 'y',
    navigatorColor: '#90A4AE', navigatorSize: 75,
    startPos: { x: 400, y: 400 }, lineStart: 350, lineEnd: 450,
    next: null, prev: 'sky',
    shapes: [
      { id: 'planet1', type: 'planet',   x: 190, y: 290, size: 100, color: '#FF7043', zIndex: 2, constraints: { minX: 90,  maxX: 340, minY: 190, maxY: 450 } },
      { id: 'planet2', type: 'planet',   x: 610, y: 240, size: 120, color: '#42A5F5', zIndex: 2, constraints: { minX: 510, maxX: 760, minY: 140, maxY: 410 } },
      { id: 'planet3', type: 'ringed',   x: 740, y: 420, size: 80,  color: '#CE93D8', zIndex: 2, constraints: { minX: 660, maxX: 800, minY: 340, maxY: 520 } },
      { id: 'comet1',  type: 'comet',    x: 370, y: 170, size: 70,  color: '#ECEFF1', zIndex: 3, constraints: { minX: 270, maxX: 530, minY: 90,  maxY: 310 } },
      { id: 'comet2',  type: 'comet',    x: 190, y: 460, size: 55,  color: '#B0BEC5', zIndex: 3, constraints: { minX: 110, maxX: 370, minY: 380, maxY: 560 } },
      { id: 'star1',   type: 'bigstar',  x: 140, y: 455, size: 30,  color: '#FFF176', zIndex: 1, constraints: { minX: 70,  maxX: 240, minY: 385, maxY: 555 } },
      { id: 'star2',   type: 'bigstar',  x: 695, y: 425, size: 35,  color: '#FFD54F', zIndex: 1, constraints: { minX: 615, maxX: 785, minY: 355, maxY: 525 } },
      { id: 'star3',   type: 'bigstar',  x: 335, y: 505, size: 25,  color: '#FFF9C4', zIndex: 1, constraints: { minX: 265, maxX: 445, minY: 440, maxY: 580 } },
      { id: 'star4',   type: 'bigstar',  x: 520, y: 195, size: 28,  color: '#FFECB3', zIndex: 1, constraints: { minX: 445, maxX: 630, minY: 125, maxY: 295 } },
      { id: 'astr1',   type: 'smallasteroid', x: 500, y: 350, size: 45, color: '#78909C', zIndex: 2, constraints: { minX: 420, maxX: 630, minY: 280, maxY: 455 } },
    ],
  },
}

/* ─── Shape SVG renderer ─────────────────────────────────────────────────── */
function ShapeSVG({ sh, isActive }) {
  const glow = isActive ? `drop-shadow(0 0 18px ${sh.color})` : `drop-shadow(0 3px 6px rgba(0,0,0,.3))`
  const s = sh.size

  switch (sh.type) {

    /* ── OCEAN ── */
    case 'dolphin': return (
      <g filter={glow}>
        {/* body */}
        <ellipse cx={s*.52} cy={s*.48} rx={s*.38} ry={s*.22} fill="#4FC3F7"/>
        {/* belly */}
        <ellipse cx={s*.45} cy={s*.55} rx={s*.25} ry={s*.12} fill="#E1F5FE"/>
        {/* snout */}
        <path d={`M${s*.82},${s*.44} Q${s*.96},${s*.46} ${s*.88},${s*.52}`} stroke="#4FC3F7" strokeWidth={s*.06} fill="none" strokeLinecap="round"/>
        {/* tail */}
        <path d={`M${s*.14},${s*.48} Q${s*.04},${s*.34} ${s*.1},${s*.28} Q${s*.16},${s*.42} ${s*.14},${s*.48} Q${s*.04},${s*.62} ${s*.1},${s*.7} Q${s*.16},${s*.54} ${s*.14},${s*.48}Z`} fill="#039BE5"/>
        {/* dorsal fin */}
        <path d={`M${s*.58},${s*.3} Q${s*.65},${s*.15} ${s*.72},${s*.27} Q${s*.65},${s*.3} ${s*.58},${s*.3}Z`} fill="#0288D1"/>
        {/* pectoral fin */}
        <path d={`M${s*.55},${s*.52} Q${s*.62},${s*.65} ${s*.52},${s*.64} Q${s*.5},${s*.56} ${s*.55},${s*.52}Z`} fill="#0288D1"/>
        {/* eye */}
        <circle cx={s*.78} cy={s*.43} r={s*.04} fill="#1A237E"/>
        <circle cx={s*.79} cy={s*.42} r={s*.015} fill="#fff"/>
        {/* smile */}
        <path d={`M${s*.84},${s*.5} Q${s*.88},${s*.54} ${s*.86},${s*.56}`} stroke="#0288D1" strokeWidth={s*.025} fill="none" strokeLinecap="round"/>
      </g>
    )

    case 'fish': return (
      <g filter={glow}>
        {/* body */}
        <ellipse cx={s*.58} cy={s*.5} rx={s*.33} ry={s*.22} fill={sh.color}/>
        {/* tail fin */}
        <path d={`M${s*.26},${s*.5} Q${s*.08},${s*.28} ${s*.14},${s*.22} Q${s*.22},${s*.38} ${s*.26},${s*.5} Q${s*.08},${s*.72} ${s*.14},${s*.78} Q${s*.22},${s*.62} ${s*.26},${s*.5}Z`} fill={sh.color} opacity={.85}/>
        {/* dorsal fin */}
        <path d={`M${s*.5},${s*.3} Q${s*.58},${s*.12} ${s*.68},${s*.28} Z`} fill={sh.color} opacity={.8}/>
        {/* belly shine */}
        <ellipse cx={s*.6} cy={s*.55} rx={s*.18} ry={s*.09} fill="rgba(255,255,255,.25)"/>
        {/* scales suggestion */}
        <path d={`M${s*.5},${s*.44} Q${s*.58},${s*.4} ${s*.66},${s*.44}`} stroke="rgba(0,0,0,.15)" strokeWidth={s*.02} fill="none"/>
        <path d={`M${s*.44},${s*.52} Q${s*.54},${s*.47} ${s*.64},${s*.52}`} stroke="rgba(0,0,0,.12)" strokeWidth={s*.018} fill="none"/>
        {/* eye */}
        <circle cx={s*.82} cy={s*.44} r={s*.07} fill="#fff"/>
        <circle cx={s*.83} cy={s*.44} r={s*.045} fill="#1A237E"/>
        <circle cx={s*.845} cy={s*.43} r={s*.018} fill="#fff"/>
        {/* pectoral fin */}
        <path d={`M${s*.62},${s*.55} Q${s*.68},${s*.7} ${s*.56},${s*.67}Z`} fill={sh.color} opacity={.75}/>
      </g>
    )

    case 'oyster': return (
      <g filter={glow}>
        <path d={`M${s*.1},${s*.55} Q${s*.5},${s*.1} ${s*.9},${s*.55} Q${s*.5},${s*.8} ${s*.1},${s*.55}Z`} fill="#90A4AE"/>
        <path d={`M${s*.18},${s*.54} Q${s*.5},${s*.18} ${s*.82},${s*.54} Q${s*.5},${s*.73} ${s*.18},${s*.54}Z`} fill="#B0BEC5"/>
        {/* ridges */}
        {[.3,.45,.6,.75].map((t,i)=>(
          <path key={i} d={`M${s*(.1+t*.8*.1)},${s*(.55-.1*t)} Q${s*.5},${s*(.18+.1*t)} ${s*(1-.1-t*.8*.1)},${s*(.55-.1*t)}`} stroke="rgba(0,0,0,.12)" strokeWidth={s*.018} fill="none"/>
        ))}
        {/* pearl */}
        <circle cx={s*.5} cy={s*.52} r={s*.1} fill="rgba(255,255,255,.85)"/>
        <circle cx={s*.46} cy={s*.49} r={s*.04} fill="rgba(255,255,255,.95)"/>
      </g>
    )

    case 'coral': return (
      <g filter={glow}>
        <rect x={s*.46} y={s*.4} width={s*.08} height={s*.6} rx={s*.04} fill={sh.color}/>
        <rect x={s*.3} y={s*.55} width={s*.08} height={s*.45} rx={s*.04} fill={sh.color} transform={`rotate(-15,${s*.34},${s*.55})`}/>
        <rect x={s*.62} y={s*.52} width={s*.08} height={s*.48} rx={s*.04} fill={sh.color} transform={`rotate(15,${s*.66},${s*.52})`}/>
        <circle cx={s*.5} cy={s*.38} r={s*.1} fill={sh.color}/>
        <circle cx={s*.3} cy={s*.5} r={s*.09} fill={sh.color}/>
        <circle cx={s*.7} cy={s*.47} r={s*.09} fill={sh.color}/>
        {/* polyps */}
        {[[.5,.28],[.3,.41],[.7,.38]].map(([cx,cy],i)=>(
          <circle key={i} cx={s*cx} cy={s*cy} r={s*.05} fill="rgba(255,255,255,.4)"/>
        ))}
      </g>
    )

    /* ── BEACH ── */
    case 'crab': return (
      <g filter={glow}>
        {/* body */}
        <ellipse cx={s*.5} cy={s*.52} rx={s*.3} ry={s*.22} fill="#EF5350"/>
        {/* shell texture */}
        <ellipse cx={s*.5} cy={s*.5} rx={s*.24} ry={s*.17} fill="#E53935" opacity={.6}/>
        <path d={`M${s*.3},${s*.5} Q${s*.5},${s*.35} ${s*.7},${s*.5}`} stroke="#C62828" strokeWidth={s*.025} fill="none"/>
        {/* big claws */}
        <g>
          <path d={`M${s*.2},${s*.48} L${s*.02},${s*.3} Q${s*-.04},${s*.22} ${s*.04},${s*.18} Q${s*.1},${s*.14} ${s*.14},${s*.22} L${s*.18},${s*.38}`} stroke="#EF5350" strokeWidth={s*.07} fill="none" strokeLinecap="round"/>
          <ellipse cx={s*.04} cy={s*.2} rx={s*.07} ry={s*.05} fill="#EF5350"/>
          <path d={`M${s*.8},${s*.48} L${s*.98},${s*.3} Q${s*1.04},${s*.22} ${s*.96},${s*.18} Q${s*.9},${s*.14} ${s*.86},${s*.22} L${s*.82},${s*.38}`} stroke="#EF5350" strokeWidth={s*.07} fill="none" strokeLinecap="round"/>
          <ellipse cx={s*.96} cy={s*.2} rx={s*.07} ry={s*.05} fill="#EF5350"/>
        </g>
        {/* legs */}
        {[-1,1].map(side=>([.35,.5,.65].map((y,i)=>(
          <line key={`${side}${i}`} x1={s*(side<0?.22:.78)} y1={s*y} x2={s*(side<0?.04:.96)} y2={s*(y+.12)} stroke="#EF5350" strokeWidth={s*.04} strokeLinecap="round"/>
        ))))}
        {/* eyes on stalks */}
        <line x1={s*.4} y1={s*.33} x2={s*.36} y2={s*.22} stroke="#E53935" strokeWidth={s*.04}/>
        <circle cx={s*.35} cy={s*.2} r={s*.05} fill="#212121"/>
        <circle cx={s*.37} cy={s*.19} r={s*.02} fill="#fff"/>
        <line x1={s*.6} y1={s*.33} x2={s*.64} y2={s*.22} stroke="#E53935" strokeWidth={s*.04}/>
        <circle cx={s*.65} cy={s*.2} r={s*.05} fill="#212121"/>
        <circle cx={s*.67} cy={s*.19} r={s*.02} fill="#fff"/>
      </g>
    )

    case 'castle': return (
      <g filter={glow}>
        {/* base */}
        <rect x={s*.15} y={s*.45} width={s*.7} height={s*.55} fill={sh.color} rx={s*.02}/>
        {/* towers */}
        <rect x={s*.08} y={s*.28} width={s*.22} height={s*.42} fill={sh.color}/>
        <rect x={s*.7}  y={s*.28} width={s*.22} height={s*.42} fill={sh.color}/>
        {/* main tower */}
        <rect x={s*.35} y={s*.18} width={s*.3} height={s*.38} fill={sh.color}/>
        {/* battlements */}
        {[.08,.16,.24,.08+.62,.16+.62,.24+.62].map((x,i)=>(
          <rect key={i} x={s*x} y={s*.2} width={s*.07} height={s*.1} fill={sh.color}/>
        ))}
        {[.35,.43,.51,.59].map((x,i)=>(
          <rect key={i} x={s*x} y={s*.1} width={s*.07} height={s*.1} fill={sh.color}/>
        ))}
        {/* door */}
        <path d={`M${s*.42},${s*1} L${s*.42},${s*.72} Q${s*.5},${s*.64} ${s*.58},${s*.72} L${s*.58},${s*1}`} fill="#5D4037"/>
        {/* windows */}
        <rect x={s*.2} y={s*.36} width={s*.1} height={s*.12} rx={s*.02} fill="#5D4037"/>
        <rect x={s*.7} y={s*.36} width={s*.1} height={s*.12} rx={s*.02} fill="#5D4037"/>
        <rect x={s*.44} y={s*.28} width={s*.12} height={s*.14} rx={s*.03} fill="#5D4037"/>
        {/* texture lines */}
        {[.52,.6,.68,.76,.84,.92].map((y,i)=>(
          <line key={i} x1={s*.15} y1={s*y} x2={s*.85} y2={s*y} stroke="rgba(0,0,0,.1)" strokeWidth={s*.01}/>
        ))}
        <line x1={s*.5} y1={s*.45} x2={s*.5} y2={s*1} stroke="rgba(0,0,0,.1)" strokeWidth={s*.01}/>
      </g>
    )

    case 'umbrella': return (
      <g filter={glow}>
        {/* canopy */}
        <path d={`M${s*.5},${s*.15} Q${s*.02},${s*.22} ${s*.02},${s*.5} Q${s*.18},${s*.38} ${s*.34},${s*.5} Q${s*.5},${s*.38} ${s*.66},${s*.5} Q${s*.82},${s*.38} ${s*.98},${s*.5} Q${s*.98},${s*.22} ${s*.5},${s*.15}Z`} fill={sh.color}/>
        {/* panel dividers */}
        {[s*.34,s*.5,s*.66].map((x,i)=>(
          <line key={i} x1={s*.5} y1={s*.15} x2={x} y2={s*.5} stroke="rgba(0,0,0,.18)" strokeWidth={s*.02}/>
        ))}
        {/* canopy edge scallops */}
        <path d={`M${s*.02},${s*.5} Q${s*.1},${s*.62} ${s*.18},${s*.5} Q${s*.26},${s*.62} ${s*.34},${s*.5} Q${s*.42},${s*.62} ${s*.5},${s*.5} Q${s*.58},${s*.62} ${s*.66},${s*.5} Q${s*.74},${s*.62} ${s*.82},${s*.5} Q${s*.9},${s*.62} ${s*.98},${s*.5}`} fill={sh.color} stroke="rgba(0,0,0,.12)" strokeWidth={s*.01}/>
        {/* pole */}
        <line x1={s*.5} y1={s*.5} x2={s*.5} y2={s*.92} stroke="#8D6E63" strokeWidth={s*.05} strokeLinecap="round"/>
        {/* hook */}
        <path d={`M${s*.5},${s*.92} Q${s*.5},${s*1.02} ${s*.4},${s*1.02} Q${s*.3},${s*1.02} ${s*.3},${s*.93}`} stroke="#8D6E63" strokeWidth={s*.05} fill="none" strokeLinecap="round"/>
        {/* tip top */}
        <circle cx={s*.5} cy={s*.13} r={s*.04} fill="rgba(255,255,255,.7)"/>
      </g>
    )

    case 'shell': return (
      <g filter={glow}>
        <path d={`M${s*.5},${s*.9} Q${s*.05},${s*.7} ${s*.08},${s*.35} Q${s*.5},${s*.05} ${s*.92},${s*.35} Q${s*.95},${s*.7} ${s*.5},${s*.9}Z`} fill={sh.color}/>
        {/* ribs */}
        {[-.35,-.2,-.07,.07,.2,.35].map((t,i)=>(
          <path key={i} d={`M${s*.5},${s*.9} Q${s*(s*.5/s+t*.6)},${s*.4} ${s*(.5+t*.46)},${s*.18}`} stroke="rgba(255,255,255,.3)" strokeWidth={s*.02} fill="none" strokeLinecap="round"/>
        ))}
        <path d={`M${s*.5},${s*.9} Q${s*.5},${s*.4} ${s*.5},${s*.1}`} stroke="rgba(255,255,255,.4)" strokeWidth={s*.025} fill="none"/>
        {/* inner shine */}
        <path d={`M${s*.5},${s*.82} Q${s*.2},${s*.65} ${s*.22},${s*.4} Q${s*.5},${s*.18} ${s*.78},${s*.4} Q${s*.8},${s*.65} ${s*.5},${s*.82}Z`} fill="rgba(255,255,255,.15)"/>
      </g>
    )

    case 'starfish': return (
      <g filter={glow}>
        {[...Array(5)].map((_,i)=>{
          const a = (i*2*Math.PI/5)-Math.PI/2
          const ia = a + Math.PI/5
          const ox = s*.5+Math.cos(a)*s*.44, oy = s*.5+Math.sin(a)*s*.44
          const ix = s*.5+Math.cos(ia)*s*.18, iy = s*.5+Math.sin(ia)*s*.18
          return null
        })}
        <polygon
          points={[...Array(10)].map((_,i)=>{
            const a = (i*Math.PI/5)-Math.PI/2
            const r = i%2===0 ? s*.44 : s*.18
            return `${s*.5+Math.cos(a)*r},${s*.5+Math.sin(a)*r}`
          }).join(' ')}
          fill={sh.color}
        />
        {/* texture dots */}
        {[...Array(5)].map((_,i)=>{
          const a = (i*2*Math.PI/5)-Math.PI/2
          return <circle key={i} cx={s*.5+Math.cos(a)*s*.28} cy={s*.5+Math.sin(a)*s*.28} r={s*.04} fill="rgba(255,255,255,.4)"/>
        })}
        <circle cx={s*.5} cy={s*.5} r={s*.1} fill={sh.color}/>
        <circle cx={s*.5} cy={s*.5} r={s*.06} fill="rgba(255,255,255,.4)"/>
      </g>
    )

    /* ── MOUNTAIN ── */
    case 'mountain': return (
      <g filter={glow}>
        {/* main peak */}
        <path d={`M${s*.5},${s*.04} L${s*.96},${s*1} L${s*.04},${s*1}Z`} fill={sh.color}/>
        {/* snow cap */}
        <path d={`M${s*.5},${s*.04} L${s*.38},${s*.28} Q${s*.5},${s*.22} ${s*.62},${s*.28}Z`} fill="#ECEFF1"/>
        {/* shading */}
        <path d={`M${s*.5},${s*.04} L${s*.96},${s*1} L${s*.56},${s*1}Z`} fill="rgba(0,0,0,.18)"/>
        {/* cliff lines */}
        <path d={`M${s*.38},${s*.28} Q${s*.3},${s*.55} ${s*.18},${s*.78}`} stroke="rgba(255,255,255,.15)" strokeWidth={s*.025} fill="none"/>
        <path d={`M${s*.62},${s*.28} Q${s*.68},${s*.5} ${s*.78},${s*.72}`} stroke="rgba(0,0,0,.12)" strokeWidth={s*.02} fill="none"/>
      </g>
    )

    case 'pinetree': return (
      <g filter={glow}>
        {/* trunk */}
        <rect x={s*.44} y={s*.78} width={s*.12} height={s*.22} fill="#5D4037" rx={s*.02}/>
        {/* layers */}
        <polygon points={`${s*.5},${s*.04} ${s*.82},${s*.44} ${s*.18},${s*.44}`} fill={sh.color}/>
        <polygon points={`${s*.5},${s*.22} ${s*.86},${s*.58} ${s*.14},${s*.58}`} fill={sh.color}/>
        <polygon points={`${s*.5},${s*.4}  ${s*.9},${s*.76}  ${s*.1},${s*.76}`}  fill={sh.color}/>
        {/* snow on branches */}
        <polygon points={`${s*.5},${s*.04} ${s*.62},${s*.44} ${s*.38},${s*.44}`} fill="rgba(236,239,241,.5)"/>
        <polygon points={`${s*.5},${s*.22} ${s*.64},${s*.58} ${s*.36},${s*.58}`} fill="rgba(236,239,241,.3)"/>
      </g>
    )

    case 'stone': return (
      <g filter={glow}>
        <ellipse cx={s*.5} cy={s*.58} rx={s*.46} ry={s*.36} fill={sh.color}/>
        <ellipse cx={s*.46} cy={s*.54} rx={s*.38} ry={s*.28} fill={sh.color} opacity={.6}/>
        <path d={`M${s*.18},${s*.5} Q${s*.3},${s*.28} ${s*.55},${s*.26} Q${s*.75},${s*.28} ${s*.82},${s*.5}`} fill="rgba(255,255,255,.2)"/>
        <path d={`M${s*.3},${s*.52} L${s*.5},${s*.4} L${s*.65},${s*.48}`} stroke="rgba(0,0,0,.15)" strokeWidth={s*.025} fill="none"/>
      </g>
    )

    case 'deer': return (
      <g filter={glow}>
        {/* body */}
        <ellipse cx={s*.5} cy={s*.62} rx={s*.28} ry={s*.2} fill={sh.color}/>
        {/* neck + head */}
        <rect x={s*.56} y={s*.36} width={s*.12} height={s*.2} rx={s*.05} fill={sh.color} transform={`rotate(15,${s*.62},${s*.46})`}/>
        <ellipse cx={s*.72} cy={s*.32} rx={s*.11} ry={s*.09} fill={sh.color}/>
        {/* antlers */}
        <path d={`M${s*.68},${s*.24} L${s*.62},${s*.1} M${s*.62},${s*.1} L${s*.56},${s*.04} M${s*.62},${s*.1} L${s*.7},${s*.06}`} stroke="#6D4C41" strokeWidth={s*.03} fill="none" strokeLinecap="round"/>
        <path d={`M${s*.76},${s*.24} L${s*.8},${s*.1} M${s*.8},${s*.1} L${s*.74},${s*.04} M${s*.8},${s*.1} L${s*.88},${s*.08}`} stroke="#6D4C41" strokeWidth={s*.025} fill="none" strokeLinecap="round"/>
        {/* legs */}
        {[[.36,.82,.34,1],[.44,.82,.42,1],[.54,.82,.56,1],[.64,.82,.66,1]].map(([x1,y1,x2,y2],i)=>(
          <line key={i} x1={s*x1} y1={s*y1} x2={s*x2} y2={s*y2} stroke={sh.color} strokeWidth={s*.07} strokeLinecap="round"/>
        ))}
        {/* eye */}
        <circle cx={s*.76} cy={s*.3} r={s*.03} fill="#212121"/>
        <circle cx={s*.775} cy={s*.29} r={s*.012} fill="#fff"/>
        {/* nose */}
        <ellipse cx={s*.82} cy={s*.35} rx={s*.03} ry={s*.02} fill="#8D6E63"/>
        {/* belly spot */}
        <ellipse cx={s*.48} cy={s*.65} rx={s*.14} ry={s*.1} fill="rgba(255,255,255,.25)"/>
      </g>
    )

    /* ── SKY ── */
    case 'cloud': return (
      <g filter="drop-shadow(0 4px 12px rgba(0,0,0,.15))">
        <circle cx={s*.28} cy={s*.6}  r={s*.24} fill={sh.color}/>
        <circle cx={s*.5}  cy={s*.45} r={s*.32} fill={sh.color}/>
        <circle cx={s*.72} cy={s*.6}  r={s*.24} fill={sh.color}/>
        <circle cx={s*.38} cy={s*.55} r={s*.26} fill={sh.color}/>
        <circle cx={s*.62} cy={s*.55} r={s*.26} fill={sh.color}/>
        <rect x={s*.06} y={s*.6} width={s*.88} height={s*.28} fill={sh.color} rx={s*.04}/>
        {/* highlight */}
        <ellipse cx={s*.42} cy={s*.38} rx={s*.16} ry={s*.08} fill="rgba(255,255,255,.6)"/>
      </g>
    )

    case 'flybird': return (
      <g filter={glow}>
        {/* left wing */}
        <path d={`M${s*.5},${s*.5} Q${s*.2},${s*.2} ${s*.05},${s*.35}`} stroke={sh.color} strokeWidth={s*.08} fill="none" strokeLinecap="round"/>
        <path d={`M${s*.5},${s*.5} Q${s*.3},${s*.28} ${s*.1},${s*.3}`}  stroke={sh.color} strokeWidth={s*.04} fill="none" strokeLinecap="round" opacity={.5}/>
        {/* right wing */}
        <path d={`M${s*.5},${s*.5} Q${s*.8},${s*.2} ${s*.95},${s*.35}`} stroke={sh.color} strokeWidth={s*.08} fill="none" strokeLinecap="round"/>
        <path d={`M${s*.5},${s*.5} Q${s*.7},${s*.28} ${s*.9},${s*.3}`}  stroke={sh.color} strokeWidth={s*.04} fill="none" strokeLinecap="round" opacity={.5}/>
        {/* body */}
        <ellipse cx={s*.5} cy={s*.52} rx={s*.08} ry={s*.06} fill={sh.color}/>
        {/* head */}
        <circle cx={s*.58} cy={s*.46} r={s*.06} fill={sh.color}/>
        {/* beak */}
        <path d={`M${s*.64},${s*.45} L${s*.72},${s*.47} L${s*.64},${s*.5}Z`} fill="#FFA000"/>
        {/* eye */}
        <circle cx={s*.6} cy={s*.45} r={s*.02} fill="#fff"/>
        <circle cx={s*.605} cy={s*.45} r={s*.01} fill="#212121"/>
        {/* tail */}
        <path d={`M${s*.42},${s*.54} Q${s*.32},${s*.62} ${s*.28},${s*.58}`} stroke={sh.color} strokeWidth={s*.05} fill="none" strokeLinecap="round"/>
      </g>
    )

    case 'balloon': return (
      <g filter={glow}>
        {/* balloon */}
        <ellipse cx={s*.5} cy={s*.4} rx={s*.32} ry={s*.38} fill={sh.color}/>
        {/* highlight */}
        <ellipse cx={s*.38} cy={s*.26} rx={s*.1} ry={s*.13} fill="rgba(255,255,255,.35)"/>
        {/* panel lines */}
        {[-.18,0,.18].map((t,i)=>(
          <path key={i} d={`M${s*.5},${s*.04} Q${s*(.5+t*.8)},${s*.4} ${s*.5},${s*.78}`} stroke="rgba(0,0,0,.12)" strokeWidth={s*.02} fill="none"/>
        ))}
        {/* knot */}
        <ellipse cx={s*.5} cy={s*.8} rx={s*.05} ry={s*.04} fill={sh.color} opacity={.8}/>
        {/* basket + ropes */}
        <line x1={s*.38} y1={s*.82} x2={s*.35} y2={s*.95} stroke="#8D6E63" strokeWidth={s*.02}/>
        <line x1={s*.62} y1={s*.82} x2={s*.65} y2={s*.95} stroke="#8D6E63" strokeWidth={s*.02}/>
        <rect x={s*.32} y={s*.95} width={s*.36} height={s*.15} rx={s*.03} fill="#8D6E63"/>
        {/* basket weave */}
        <line x1={s*.4} y1={s*.95} x2={s*.4} y2={s*1.1} stroke="rgba(0,0,0,.2)" strokeWidth={s*.01}/>
        <line x1={s*.5} y1={s*.95} x2={s*.5} y2={s*1.1} stroke="rgba(0,0,0,.2)" strokeWidth={s*.01}/>
        <line x1={s*.6} y1={s*.95} x2={s*.6} y2={s*1.1} stroke="rgba(0,0,0,.2)" strokeWidth={s*.01}/>
        <line x1={s*.32} y1={s*1.02} x2={s*.68} y2={s*1.02} stroke="rgba(0,0,0,.2)" strokeWidth={s*.01}/>
      </g>
    )

    case 'sun': return (
      <g filter={glow}>
        {/* rays */}
        {[...Array(12)].map((_,i)=>{
          const a = (i*Math.PI)/6
          return <line key={i} x1={s*.5+Math.cos(a)*s*.36} y1={s*.5+Math.sin(a)*s*.36} x2={s*.5+Math.cos(a)*s*.5} y2={s*.5+Math.sin(a)*s*.5} stroke="#FFD54F" strokeWidth={s*.04} strokeLinecap="round"/>
        })}
        <circle cx={s*.5} cy={s*.5} r={s*.32} fill="#FFD700"/>
        <circle cx={s*.5} cy={s*.5} r={s*.28} fill="#FFCA28"/>
        {/* face */}
        <circle cx={s*.42} cy={s*.44} r={s*.04} fill="#E65100"/>
        <circle cx={s*.58} cy={s*.44} r={s*.04} fill="#E65100"/>
        <path d={`M${s*.38},${s*.58} Q${s*.5},${s*.68} ${s*.62},${s*.58}`} stroke="#E65100" strokeWidth={s*.03} fill="none" strokeLinecap="round"/>
        {/* shine */}
        <ellipse cx={s*.4} cy={s*.38} rx={s*.08} ry={s*.05} fill="rgba(255,255,255,.35)" transform={`rotate(-30,${s*.4},${s*.38})`}/>
      </g>
    )

    case 'moon': return (
      <g filter={glow}>
        <circle cx={s*.5} cy={s*.5} r={s*.42} fill="#FFF9C4"/>
        <circle cx={s*.66} cy={s*.42} r={s*.36} fill="#1A237E"/>
        {/* craters */}
        <circle cx={s*.28} cy={s*.4}  r={s*.07} fill="rgba(0,0,0,.12)"/>
        <circle cx={s*.34} cy={s*.62} r={s*.05} fill="rgba(0,0,0,.1)"/>
        <circle cx={s*.2}  cy={s*.56} r={s*.04} fill="rgba(0,0,0,.08)"/>
        {/* shine */}
        <ellipse cx={s*.3} cy={s*.32} rx={s*.08} ry={s*.05} fill="rgba(255,255,255,.4)" transform={`rotate(-25,${s*.3},${s*.32})`}/>
      </g>
    )

    /* ── SPACE ── */
    case 'planet': return (
      <g filter={glow}>
        <circle cx={s*.5} cy={s*.5} r={s*.42} fill={sh.color}/>
        {/* bands */}
        <path d={`M${s*.1},${s*.42} Q${s*.5},${s*.35} ${s*.9},${s*.42}`} stroke="rgba(0,0,0,.2)" strokeWidth={s*.08} fill="none"/>
        <path d={`M${s*.12},${s*.56} Q${s*.5},${s*.62} ${s*.88},${s*.56}`} stroke="rgba(255,255,255,.15)" strokeWidth={s*.06} fill="none"/>
        <path d={`M${s*.2},${s*.34} Q${s*.5},${s*.28} ${s*.8},${s*.34}`} stroke="rgba(255,255,255,.1)" strokeWidth={s*.04} fill="none"/>
        {/* shine */}
        <ellipse cx={s*.36} cy={s*.32} rx={s*.12} ry={s*.08} fill="rgba(255,255,255,.3)" transform={`rotate(-30,${s*.36},${s*.32})`}/>
      </g>
    )

    case 'ringed': return (
      <g filter={glow}>
        {/* ring back */}
        <ellipse cx={s*.5} cy={s*.5} rx={s*.48} ry={s*.14} fill="none" stroke={sh.color} strokeWidth={s*.1} opacity={.5}/>
        <circle cx={s*.5} cy={s*.5} r={s*.32} fill={sh.color}/>
        {/* ring front */}
        <path d={`M${s*.18},${s*.5} Q${s*.5},${s*.64} ${s*.82},${s*.5}`} stroke={sh.color} strokeWidth={s*.1} fill="none" opacity={.8}/>
        <ellipse cx={s*.38} cy={s*.38} rx={s*.1} ry={s*.07} fill="rgba(255,255,255,.3)" transform={`rotate(-20,${s*.38},${s*.38})`}/>
      </g>
    )

    case 'comet': return (
      <g filter={glow}>
        {/* tail glow layers */}
        <path d={`M${s*.72},${s*.5} Q${s*.3},${s*.26} ${s*.02},${s*.36}`} stroke={sh.color} strokeWidth={s*.18} fill="none" strokeLinecap="round" opacity={.12}/>
        <path d={`M${s*.72},${s*.5} Q${s*.32},${s*.3} ${s*.06},${s*.38}`} stroke={sh.color} strokeWidth={s*.1}  fill="none" strokeLinecap="round" opacity={.25}/>
        <path d={`M${s*.72},${s*.5} Q${s*.36},${s*.34} ${s*.1},${s*.4}`}  stroke={sh.color} strokeWidth={s*.06} fill="none" strokeLinecap="round" opacity={.5}/>
        <path d={`M${s*.72},${s*.5} Q${s*.38},${s*.38} ${s*.14},${s*.42}`} stroke={sh.color} strokeWidth={s*.03} fill="none" strokeLinecap="round" opacity={.8}/>
        {/* nucleus */}
        <circle cx={s*.76} cy={s*.5} r={s*.2} fill={sh.color}/>
        <circle cx={s*.76} cy={s*.5} r={s*.14} fill="rgba(255,255,255,.6)"/>
        <circle cx={s*.72} cy={s*.46} r={s*.06} fill="rgba(255,255,255,.9)"/>
      </g>
    )

    case 'bigstar': return (
      <g filter={glow}>
        {/* outer glow */}
        <circle cx={s*.5} cy={s*.5} r={s*.46} fill={sh.color} opacity={.15}/>
        <circle cx={s*.5} cy={s*.5} r={s*.36} fill={sh.color} opacity={.2}/>
        <polygon
          points={[...Array(10)].map((_,i)=>{
            const a = (i*Math.PI/5)-Math.PI/2
            const r = i%2===0 ? s*.42 : s*.18
            return `${s*.5+Math.cos(a)*r},${s*.5+Math.sin(a)*r}`
          }).join(' ')}
          fill={sh.color}
        />
        <circle cx={s*.5} cy={s*.5} r={s*.08} fill="rgba(255,255,255,.8)"/>
      </g>
    )

    case 'asteroid': return (
      <g filter={glow}>
        <path d={`M${s*.5},${s*.12} Q${s*.74},${s*.08} ${s*.88},${s*.28} Q${s*.98},${s*.5} ${s*.84},${s*.72} Q${s*.68},${s*.94} ${s*.44},${s*.9} Q${s*.18},${s*.88} ${s*.1},${s*.66} Q${s*.02},${s*.42} ${s*.18},${s*.24} Q${s*.3},${s*.1} ${s*.5},${s*.12}Z`} fill={sh.color}/>
        {/* craters */}
        <circle cx={s*.38} cy={s*.38} r={s*.1} fill="rgba(0,0,0,.2)"/>
        <circle cx={s*.62} cy={s*.55} r={s*.13} fill="rgba(0,0,0,.18)"/>
        <circle cx={s*.44} cy={s*.66} r={s*.07} fill="rgba(0,0,0,.15)"/>
        {/* highlight */}
        <path d={`M${s*.3},${s*.22} Q${s*.5},${s*.16} ${s*.66},${s*.26}`} stroke="rgba(255,255,255,.3)" strokeWidth={s*.04} fill="none" strokeLinecap="round"/>
      </g>
    )

    case 'smallasteroid': return (
      <g filter={glow}>
        <path d={`M${s*.5},${s*.15} Q${s*.7},${s*.1} ${s*.84},${s*.3} Q${s*.92},${s*.52} ${s*.78},${s*.76} Q${s*.6},${s*.92} ${s*.38},${s*.88} Q${s*.14},${s*.8} ${s*.1},${s*.58} Q${s*.06},${s*.36} ${s*.24},${s*.2} Q${s*.36},${s*.12} ${s*.5},${s*.15}Z`} fill={sh.color}/>
        <circle cx={s*.42} cy={s*.42} r={s*.09} fill="rgba(0,0,0,.18)"/>
        <circle cx={s*.6}  cy={s*.6}  r={s*.07} fill="rgba(0,0,0,.15)"/>
        <path d={`M${s*.28},${s*.26} Q${s*.48},${s*.2} ${s*.62},${s*.3}`} stroke="rgba(255,255,255,.28)" strokeWidth={s*.03} fill="none" strokeLinecap="round"/>
      </g>
    )

    default:
      return <circle cx={s*.5} cy={s*.5} r={s*.46} fill={sh.color} filter={glow}/>
  }
}

/* ─── Animated Backgrounds ───────────────────────────────────────────────── */
function OceanBG() {
  return (
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0}}>
      <defs>
        <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#0D47A1"/>
          <stop offset="40%"  stopColor="#1565C0"/>
          <stop offset="100%" stopColor="#006064"/>
        </linearGradient>
        <linearGradient id="surfaceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#29B6F6" stopOpacity=".9"/>
          <stop offset="100%" stopColor="#0288D1" stopOpacity=".4"/>
        </linearGradient>

        <style>{`
          .w1 { animation: waveAnim1 6s ease-in-out infinite; }
          .w2 { animation: waveAnim2 8s ease-in-out infinite; }
          .w3 { animation: waveAnim3 5s ease-in-out infinite; }
          .bubble { animation: bubbleRise 4s ease-in infinite; }
          .bubble2 { animation: bubbleRise 6s ease-in 1.5s infinite; }
          .bubble3 { animation: bubbleRise 5s ease-in 3s infinite; }
          @keyframes waveAnim1 {
            0%,100% { d: path("M0,60% Q15%,52% 30%,60% Q45%,68% 60%,60% Q75%,52% 90%,60% Q100%,64% 110%,60% L110%,100% L0,100%Z"); }
            50%      { d: path("M0,60% Q15%,68% 30%,60% Q45%,52% 60%,60% Q75%,68% 90%,60% Q100%,56% 110%,60% L110%,100% L0,100%Z"); }
          }
          @keyframes waveAnim2 {
            0%,100% { d: path("M-10%,70% Q10%,62% 30%,70% Q50%,78% 70%,70% Q90%,62% 110%,70% L110%,100% L-10%,100%Z"); }
            50%      { d: path("M-10%,70% Q10%,78% 30%,70% Q50%,62% 70%,70% Q90%,78% 110%,70% L110%,100% L-10%,100%Z"); }
          }
          @keyframes waveAnim3 {
            0%,100% { d: path("M0,80% Q20%,74% 40%,80% Q60%,86% 80%,80% Q100%,74% 110%,80% L110%,100% L0,100%Z"); }
            50%      { d: path("M0,80% Q20%,86% 40%,80% Q60%,74% 80%,80% Q100%,86% 110%,80% L110%,100% L0,100%Z"); }
          }
          @keyframes bubbleRise {
            0%   { transform: translateY(0) scale(1); opacity:.6; }
            100% { transform: translateY(-80vh) scale(1.4); opacity:0; }
          }
          .caustic { animation: causticMove 3s ease-in-out infinite alternate; }
          @keyframes causticMove {
            0%   { transform: translate(0,0) scale(1); opacity:.07; }
            100% { transform: translate(20px,10px) scale(1.1); opacity:.12; }
          }
        `}</style>
      </defs>
      <rect width="100%" height="100%" fill="url(#oceanGrad)"/>
      {/* caustic light patterns */}
      {[[20,30],[50,50],[75,20],[35,65],[65,75]].map(([x,y],i)=>(
        <ellipse key={i} cx={`${x}%`} cy={`${y}%`} rx="8%" ry="4%" fill="#4FC3F7" className="caustic" style={{animationDelay:`${i*.6}s`}}/>
      ))}
      {/* animated wave layers */}
      <path className="w1" fill="url(#surfaceGrad)" opacity=".5"/>
      <path className="w2" fill="#0288D1" opacity=".35"/>
      <path className="w3" fill="#01579B" opacity=".4"/>
      {/* bubbles */}
      {[[15,90],[40,85],[65,92],[80,88],[25,95]].map(([x,y],i)=>(
        <circle key={i} cx={`${x}%`} cy={`${y}%`} r={`${0.4+i*.15}%`} fill="none" stroke="rgba(255,255,255,.5)" strokeWidth="1"
          className={i%3===0?'bubble':i%3===1?'bubble2':'bubble3'} style={{animationDelay:`${i*.8}s`}}/>
      ))}
    </svg>
  )
}

function BeachBG() {
  return (
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0}}>
      <defs>
        <linearGradient id="skyBeach" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#87CEEB"/>
          <stop offset="55%" stopColor="#FFB74D"/>
        </linearGradient>
        <linearGradient id="sandGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#FFD54F"/>
          <stop offset="100%" stopColor="#FF8F00"/>
        </linearGradient>
        <style>{`
          .cloud-drift { animation: cloudDrift 20s linear infinite; }
          .cloud-drift2 { animation: cloudDrift 30s linear 5s infinite; }
          .sw1 { animation: shoreWave 4s ease-in-out infinite; }
          .sw2 { animation: shoreWave 4s ease-in-out 1.5s infinite; }
          .sandprt { animation: sandParticle 6s ease-in-out infinite; }
          .heatwave { animation: heatWave 3s ease-in-out infinite; }
          @keyframes cloudDrift { from{transform:translateX(-20%)} to{transform:translateX(120%)} }
          @keyframes shoreWave {
            0%,100% { d: path("M0,72% Q25%,68% 50%,72% Q75%,76% 100%,72% L100%,100% L0,100%Z"); opacity:.5; }
            50%      { d: path("M0,72% Q25%,76% 50%,72% Q75%,68% 100%,72% L100%,100% L0,100%Z"); opacity:.8; }
          }
          @keyframes sandParticle {
            0%,100%{ transform:translate(0,0); opacity:.4; }
            50%    { transform:translate(30px,-10px); opacity:.8; }
          }
          @keyframes heatWave {
            0%,100%{ opacity:.06; transform:scaleY(1); }
            50%    { opacity:.12; transform:scaleY(1.05); }
          }
        `}</style>
      </defs>
      <rect width="100%" height="100%" fill="url(#skyBeach)"/>
      {/* sun */}
      <circle cx="80%" cy="18%" r="6%" fill="#FFD700" opacity=".9"/>
      <circle cx="80%" cy="18%" r="7%" fill="#FFD700" opacity=".2"/>
      {/* drifting clouds */}
      <g className="cloud-drift" opacity=".75">
        <ellipse cx="20%" cy="15%" rx="8%" ry="4%" fill="#fff"/>
        <ellipse cx="24%" cy="12%" rx="6%" ry="5%" fill="#fff"/>
        <ellipse cx="28%" cy="15%" rx="7%" ry="4%" fill="#fff"/>
      </g>
      <g className="cloud-drift2" opacity=".6">
        <ellipse cx="10%" cy="22%" rx="6%" ry="3%" fill="#fff"/>
        <ellipse cx="14%" cy="19%" rx="5%" ry="4%" fill="#fff"/>
        <ellipse cx="18%" cy="22%" rx="6%" ry="3%" fill="#fff"/>
      </g>
      {/* sea */}
      <rect x="0" y="55%" width="100%" height="20%" fill="#29B6F6" opacity=".55"/>
      <path className="sw1" fill="#4FC3F7" opacity=".6"/>
      <path className="sw2" fill="#81D4FA" opacity=".4"/>
      {/* sand */}
      <rect x="0" y="72%" width="100%" height="28%" fill="url(#sandGrad)"/>
      {/* heat shimmer */}
      <rect x="0" y="60%" width="100%" height="12%" fill="#FF8F00" className="heatwave"/>
      {/* sand particles */}
      {[[20,80],[45,85],[70,78],[85,83]].map(([x,y],i)=>(
        <circle key={i} cx={`${x}%`} cy={`${y}%`} r=".5%" fill="#FFD54F" className="sandprt" style={{animationDelay:`${i*1.2}s`}}/>
      ))}
    </svg>
  )
}

function MountainBG() {
  return (
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0}}>
      <defs>
        <linearGradient id="mountainSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#B3E5FC"/>
          <stop offset="40%" stopColor="#81C784"/>
          <stop offset="100%" stopColor="#2E7D32"/>
        </linearGradient>
        <style>{`
          .cloud-float { animation: cloudFloat 18s ease-in-out infinite alternate; }
          .cloud-float2 { animation: cloudFloat 24s ease-in-out 4s infinite alternate; }
          .mist { animation: mistDrift 12s ease-in-out infinite alternate; }
          .leaf { animation: leafFall 8s linear infinite; }
          @keyframes cloudFloat { from{transform:translateX(-5%)} to{transform:translateX(8%)} }
          @keyframes mistDrift  { from{transform:translateX(0) scaleX(1); opacity:.18} to{transform:translateX(4%) scaleX(1.05); opacity:.3} }
          @keyframes leafFall   { 0%{transform:translate(0,0) rotate(0deg); opacity:.8} 100%{transform:translate(30px,100vh) rotate(360deg); opacity:0} }
        `}</style>
      </defs>
      <rect width="100%" height="100%" fill="url(#mountainSky)"/>
      {/* distant mountains */}
      <polygon points="0,65% 15%,35% 30%,65%" fill="#455A64" opacity=".5"/>
      <polygon points="20%,65% 38%,30% 56%,65%" fill="#546E7A" opacity=".45"/>
      <polygon points="45%,65% 62%,28% 79%,65%" fill="#607D8B" opacity=".4"/>
      <polygon points="70%,65% 87%,32% 105%,65%" fill="#546E7A" opacity=".48"/>
      {/* snow caps */}
      <polygon points="15%,35% 10%,48% 20%,48%" fill="#ECEFF1" opacity=".6"/>
      <polygon points="38%,30% 32%,44% 44%,44%" fill="#ECEFF1" opacity=".6"/>
      <polygon points="62%,28% 56%,43% 68%,43%" fill="#ECEFF1" opacity=".6"/>
      {/* mist layers */}
      <rect x="-5%" y="58%" width="110%" height="10%" rx="5%" fill="#B2DFDB" className="mist" opacity=".22"/>
      <rect x="-5%" y="64%" width="110%" height="8%"  rx="5%" fill="#C8E6C9" className="mist" style={{animationDelay:'3s'}} opacity=".18"/>
      {/* clouds */}
      <g className="cloud-float" opacity=".8">
        <ellipse cx="22%" cy="18%" rx="9%" ry="4.5%" fill="#fff"/>
        <ellipse cx="27%" cy="15%" rx="7%" ry="5.5%" fill="#fff"/>
        <ellipse cx="32%" cy="18%" rx="8%" ry="4.5%" fill="#fff"/>
      </g>
      <g className="cloud-float2" opacity=".7">
        <ellipse cx="66%" cy="24%" rx="8%" ry="4%" fill="#fff"/>
        <ellipse cx="71%" cy="21%" rx="6%" ry="5%" fill="#fff"/>
        <ellipse cx="76%" cy="24%" rx="7%" ry="4%" fill="#fff"/>
      </g>
      {/* falling leaves */}
      {[[30,0],[60,10],[80,20],[15,5]].map(([x,d],i)=>(
        <ellipse key={i} cx={`${x}%`} cy="0" rx=".8%" ry=".5%" fill="#558B2F" className="leaf" style={{animationDelay:`${d}s`,animationDuration:`${6+i}s`}}/>
      ))}
      {/* ground */}
      <rect x="0" y="78%" width="100%" height="22%" fill="#2E7D32"/>
      <path d="M0,78% Q25%,75% 50%,78% Q75%,81% 100%,78% L100%,100% L0,100%Z" fill="#1B5E20"/>
    </svg>
  )
}

function SkyBG({ isDay }) {
  return isDay ? (
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0}}>
      <defs>
        <linearGradient id="dayGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#1565C0"/>
          <stop offset="60%" stopColor="#42A5F5"/>
          <stop offset="100%" stopColor="#B3E5FC"/>
        </linearGradient>
        <style>{`
          .cloud-s { animation: cloudS 22s linear infinite; }
          .cloud-s2 { animation: cloudS2 34s linear 8s infinite; }
          .cloud-s3 { animation: cloudS3 28s linear 3s infinite; }
          @keyframes cloudS  { from{transform:translateX(-25%)} to{transform:translateX(120%)} }
          @keyframes cloudS2 { from{transform:translateX(-30%)} to{transform:translateX(120%)} }
          @keyframes cloudS3 { from{transform:translateX(120%)} to{transform:translateX(-30%)} }
        `}</style>
      </defs>
      <rect width="100%" height="100%" fill="url(#dayGrad)"/>
      {/* sun corona */}
      <circle cx="82%" cy="12%" r="9%"  fill="#FFD700" opacity=".08"/>
      <circle cx="82%" cy="12%" r="7%"  fill="#FFD700" opacity=".15"/>
      <circle cx="82%" cy="12%" r="5.5%" fill="#FFD700" opacity=".4"/>
      <circle cx="82%" cy="12%" r="4%"  fill="#FFF9C4"/>
      {/* clouds */}
      <g className="cloud-s" opacity=".85">
        <ellipse cx="15%" cy="25%" rx="10%" ry="5%" fill="#fff"/>
        <ellipse cx="20%" cy="21%" rx="8%"  ry="6%" fill="#fff"/>
        <ellipse cx="25%" cy="25%" rx="9%"  ry="5%" fill="#fff"/>
      </g>
      <g className="cloud-s2" opacity=".7">
        <ellipse cx="10%" cy="40%" rx="7%"  ry="3.5%" fill="#E3F2FD"/>
        <ellipse cx="14%" cy="37%" rx="6%"  ry="4.5%" fill="#E3F2FD"/>
        <ellipse cx="18%" cy="40%" rx="7%"  ry="3.5%" fill="#E3F2FD"/>
      </g>
      <g className="cloud-s3" opacity=".6">
        <ellipse cx="60%" cy="55%" rx="8%"  ry="4%" fill="#fff" opacity=".8"/>
        <ellipse cx="65%" cy="52%" rx="7%"  ry="5%" fill="#fff" opacity=".8"/>
        <ellipse cx="70%" cy="55%" rx="8%"  ry="4%" fill="#fff" opacity=".8"/>
      </g>
    </svg>
  ) : (
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0}}>
      <defs>
        <linearGradient id="nightGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#0D0D2B"/>
          <stop offset="100%" stopColor="#1A237E"/>
        </linearGradient>
        <style>{`
          .twinkling { animation: twinkle 2s ease-in-out infinite alternate; }
          @keyframes twinkle { from{opacity:.3} to{opacity:1} }
        `}</style>
      </defs>
      <rect width="100%" height="100%" fill="url(#nightGrad)"/>
      {/* stars */}
      {[[10,10],[22,5],[40,8],[55,15],[70,7],[85,12],[92,20],[15,30],[65,25],[80,40],[30,45],[50,35]].map(([x,y],i)=>(
        <circle key={i} cx={`${x}%`} cy={`${y}%`} r={`${.15+Math.random()*.2}%`} fill="#fff" className="twinkling" style={{animationDelay:`${i*.3}s`}}/>
      ))}
      {/* moon glow */}
      <circle cx="75%" cy="18%" r="7%"  fill="#FFF9C4" opacity=".08"/>
      <circle cx="75%" cy="18%" r="5%"  fill="#FFF9C4" opacity=".18"/>
      <circle cx="75%" cy="18%" r="3.5%" fill="#FFF9C4" opacity=".5"/>
    </svg>
  )
}

function SpaceBG() {
  return (
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0}}>
      <defs>
        <radialGradient id="spaceGrad" cx="50%" cy="40%">
          <stop offset="0%"   stopColor="#1A0533"/>
          <stop offset="50%"  stopColor="#0D0D2B"/>
          <stop offset="100%" stopColor="#000005"/>
        </radialGradient>
        <radialGradient id="nebula1" cx="30%" cy="40%">
          <stop offset="0%"  stopColor="#7B1FA2" stopOpacity=".35"/>
          <stop offset="100%" stopColor="transparent"/>
        </radialGradient>
        <radialGradient id="nebula2" cx="70%" cy="60%">
          <stop offset="0%"  stopColor="#1565C0" stopOpacity=".3"/>
          <stop offset="100%" stopColor="transparent"/>
        </radialGradient>
        <style>{`
          .star-t { animation: starTwinkle 3s ease-in-out infinite alternate; }
          .nebula-pulse { animation: nebulaPulse 8s ease-in-out infinite alternate; }
          .comet-anim { animation: cometFly 12s linear infinite; }
          @keyframes starTwinkle  { from{opacity:.2} to{opacity:.9} }
          @keyframes nebulaPulse  { from{opacity:.4} to{opacity:.7} }
          @keyframes cometFly     { from{transform:translate(-10%,-10%)} to{transform:translate(110%,80%)} }
        `}</style>
      </defs>
      <rect width="100%" height="100%" fill="url(#spaceGrad)"/>
      {/* nebulae */}
      <ellipse cx="30%" cy="40%" rx="35%" ry="30%" fill="url(#nebula1)" className="nebula-pulse"/>
      <ellipse cx="70%" cy="60%" rx="30%" ry="25%" fill="url(#nebula2)" className="nebula-pulse" style={{animationDelay:'3s'}}/>
      {/* star field */}
      {Array.from({length:80},(_,i)=>{
        const x = (i*37+13)%97
        const y = (i*61+7)%95
        const r = .08 + (i%5)*.06
        return <circle key={i} cx={`${x}%`} cy={`${y}%`} r={`${r}%`} fill="#fff" className="star-t" style={{animationDelay:`${(i*.17)%3}s`}}/>
      })}
      {/* shooting comet */}
      <g className="comet-anim" opacity=".6">
        <line x1="0" y1="0" x2="-4%" y2=".5%" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="0" cy="0" r=".3%" fill="white"/>
      </g>
      {/* milky way band */}
      <ellipse cx="50%" cy="50%" rx="80%" ry="12%" fill="rgba(200,200,255,.04)" transform="rotate(-25,50%,50%)"/>
    </svg>
  )
}

/* ─── Background selector ────────────────────────────────────────────────── */
function AnimatedBG({ themeKey, isDaytime }) {
  switch (themeKey) {
    case 'ocean':    return <OceanBG />
    case 'beach':    return <BeachBG />
    case 'mountain': return <MountainBG />
    case 'sky':      return <SkyBG isDay={isDaytime} />
    case 'space':    return <SpaceBG />
    default:         return null
  }
}

/* ─── Main Component ─────────────────────────────────────────────────────── */
export default function ThemeShapeExplorer() {
  const [themeKey, setThemeKey]           = useState('ocean')
  const [isDaytime, setIsDaytime]         = useState(true)
  const [shapes, setShapes]               = useState({})
  const [navPos, setNavPos]               = useState({ x: 400, y: 350 })
  const [dragging, setDragging]           = useState(null)
  const [transitioning, setTransitioning] = useState(false)
  const [layers, setLayers]               = useState([
    { id: 0, themeKey: 'ocean', isDaytime: true, active: true, animClass: '' },
  ])
  const layerIdRef   = useRef(1)
  const containerRef = useRef(null)

  useEffect(() => {
    const h = new Date().getHours()
    setIsDaytime(h >= 6 && h < 18)
  }, [])

  useEffect(() => {
    const t = THEMES[themeKey]
    const s = {}
    t.shapes.forEach(sh => { s[sh.id] = { ...sh } })
    setShapes(s)
    setNavPos(t.startPos)
  }, [themeKey])

  const doTransition = (newThemeKey, direction) => {
    if (transitioning) return
    setTransitioning(true)
    const maps  = DIR_MAP[direction]
    const newId = layerIdRef.current++
    setLayers(prev => [
      ...prev.map(l => l.active ? { ...l, active: false, animClass: maps.out } : l),
      { id: newId, themeKey: newThemeKey, isDaytime, active: true, animClass: maps.in },
    ])
    setTimeout(() => {
      setThemeKey(newThemeKey)
      setLayers([{ id: newId, themeKey: newThemeKey, isDaytime, active: true, animClass: '' }])
      setTransitioning(false)
    }, 2050)
  }

  const handleDragStart = (e, id) => { e.preventDefault(); setDragging(id) }
  const handleDragEnd   = ()       => setDragging(null)

  const handleDragMove = (e) => {
    if (!dragging || !containerRef.current || transitioning) return
    const rect = containerRef.current.getBoundingClientRect()
    const cx = (e.clientX ?? e.touches[0].clientX) - rect.left
    const cy = (e.clientY ?? e.touches[0].clientY) - rect.top
    const theme = THEMES[themeKey]

    if (dragging === 'navigator') {
      let x = cx, y = cy
      if (theme.navigatorAxis === 'y') {
        x = theme.startPos.x
        y = Math.max(theme.lineStart, Math.min(theme.lineEnd, y))
      } else {
        y = theme.startPos.y
        x = Math.max(theme.lineStart, Math.min(theme.lineEnd, x))
      }
      setNavPos({ x, y })
      if (theme.next && theme.navigatorAxis === 'y' && y <= theme.lineStart + 30) doTransition(theme.next, 'up')
      if (theme.next && theme.navigatorAxis === 'x' && x >= theme.lineEnd   - 30) doTransition(theme.next, 'right')
      if (theme.prev && theme.navigatorAxis === 'y' && y >= theme.lineEnd   - 30) doTransition(theme.prev, 'down')
      if (theme.prev && theme.navigatorAxis === 'x' && x <= theme.lineStart + 30) doTransition(theme.prev, 'left')
    } else {
      const sh = shapes[dragging]
      if (!sh) return
      const { constraints: c } = sh
      setShapes(prev => ({
        ...prev,
        [dragging]: { ...prev[dragging], x: Math.max(c.minX,Math.min(c.maxX,cx)), y: Math.max(c.minY,Math.min(c.maxY,cy)) }
      }))
    }
  }

  const theme    = THEMES[themeKey]
  const navType  = themeKey === 'sky' ? (isDaytime ? 'sun' : 'moon') : theme.navigatorType
  const navColor = themeKey === 'sky' ? (isDaytime ? theme.navigatorColor : theme.navigatorColorNight) : theme.navigatorColor
  const navShape = { id: 'navigator', type: navType, size: theme.navigatorSize, color: navColor }

  return (
    <div
      ref={containerRef}
      style={{ position:'relative', width:'100%', height:'100vh', overflow:'hidden', touchAction:'none', background:'#000', userSelect:'none' }}
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
    >
      {/* Animated background layers */}
      {layers.map(l => (
        <div key={l.id} className={`layer ${l.animClass}`} style={{ zIndex: l.active ? 2 : 1, overflow:'hidden' }}>
          <AnimatedBG themeKey={l.themeKey} isDaytime={l.isDaytime} />
        </div>
      ))}

      {/* Shapes */}
      <div style={{ position:'absolute', inset:0, zIndex:10 }}>
        {Object.values(shapes).sort((a,b) => a.zIndex - b.zIndex).map(sh => (
          <div key={sh.id} style={{
            position:'absolute',
            left: sh.x - sh.size/2, top: sh.y - sh.size/2,
            width: sh.size, height: sh.size,
            cursor: dragging === sh.id ? 'grabbing' : 'grab',
            transform: dragging === sh.id ? 'scale(1.1)' : 'scale(1)',
            transition: dragging === sh.id ? 'none' : 'transform .2s',
            zIndex: sh.zIndex + (dragging === sh.id ? 50 : 0),
          }}
            onMouseDown={e => handleDragStart(e, sh.id)}
            onTouchStart={e => handleDragStart(e, sh.id)}
          >
            <svg width={sh.size} height={sh.size} style={{overflow:'visible'}}>
              <ShapeSVG sh={sh} isActive={dragging === sh.id} />
            </svg>
          </div>
        ))}

        {/* Navigator */}
        <div style={{
          position:'absolute',
          left: navPos.x - theme.navigatorSize/2, top: navPos.y - theme.navigatorSize/2,
          width: theme.navigatorSize, height: theme.navigatorSize,
          cursor: dragging === 'navigator' ? 'grabbing' : 'grab',
          transform: dragging === 'navigator' ? 'scale(1.15)' : 'scale(1)',
          transition: dragging === 'navigator' ? 'none' : 'transform .2s',
          zIndex: 200,
        }}
          onMouseDown={e => handleDragStart(e, 'navigator')}
          onTouchStart={e => handleDragStart(e, 'navigator')}
        >
          <svg width={theme.navigatorSize} height={theme.navigatorSize} style={{overflow:'visible'}}>
            <ShapeSVG sh={navShape} isActive={dragging === 'navigator'} />
          </svg>
          <div style={{ position:'absolute', top:-38, left:'50%', transform:'translateX(-50%)', whiteSpace:'nowrap' }}>
            <span style={{ background:'#FFD700', color:'#111', padding:'3px 12px', borderRadius:999, fontSize:11, fontWeight:700, boxShadow:'0 2px 10px rgba(0,0,0,.5)', letterSpacing:.5 }}>
              🧭 NAVIGATOR
            </span>
          </div>
        </div>

        {/* Nav line */}
        {dragging === 'navigator' && !transitioning && (
          <div style={{
            position:'absolute',
            left:   theme.navigatorAxis === 'y' ? theme.startPos.x - 2 : theme.lineStart,
            top:    theme.navigatorAxis === 'y' ? theme.lineStart       : theme.startPos.y - 2,
            width:  theme.navigatorAxis === 'y' ? 4 : theme.lineEnd - theme.lineStart,
            height: theme.navigatorAxis === 'y' ? theme.lineEnd - theme.lineStart : 4,
            background: 'rgba(255,215,0,.75)', borderRadius:4, zIndex:300,
          }}/>
        )}
      </div>

      {/* HUD */}
      <div style={{ position:'absolute', top:28, left:'50%', transform:'translateX(-50%)', zIndex:500, textAlign:'center', pointerEvents:'none' }}>
        <h1 style={{ fontSize:52, fontWeight:200, color:'rgba(255,255,255,.92)', letterSpacing:14, margin:0, textShadow:'0 2px 24px rgba(0,0,0,.6)' }}>
          {theme.name.toUpperCase()}
        </h1>
        <p style={{ color:'rgba(255,255,255,.55)', fontSize:13, marginTop:6 }}>
          {themeKey === 'sky' && `${isDaytime ? '☀️ Day' : '🌙 Night'} • `}Drag the navigator to travel between worlds
        </p>
      </div>

      {/* Guide */}
      <div style={{ position:'absolute', top:118, left:22, zIndex:500, background:'rgba(0,0,0,.5)', backdropFilter:'blur(10px)', padding:'12px 16px', borderRadius:12, fontFamily:'monospace', fontSize:12, color:'rgba(255,255,255,.85)', pointerEvents:'none', lineHeight:1.7 }}>
        <b>{theme.name}</b><br/>
        {theme.navigatorAxis === 'y' ? `Drag Y: ${theme.lineStart}–${theme.lineEnd}` : `Drag X: ${theme.lineStart}–${theme.lineEnd}`}<br/>
        <span style={{color:'#69F0AE'}}>{theme.next && `↑/→ → ${THEMES[theme.next].name}`}</span><br/>
        <span style={{color:'#FFD740'}}>{theme.prev && `↓/← → ${THEMES[theme.prev].name}`}</span>
      </div>

      {/* Progress dots */}
      <div style={{ position:'absolute', bottom:22, left:'50%', transform:'translateX(-50%)', display:'flex', gap:10, zIndex:500 }}>
        {Object.keys(THEMES).map(k => (
          <div key={k} title={THEMES[k].name} style={{ width:10, height:10, borderRadius:'50%', background: themeKey===k ? '#fff' : 'rgba(255,255,255,.3)', transform: themeKey===k ? 'scale(1.4)' : 'scale(1)', transition:'all .3s', boxShadow: themeKey===k ? '0 0 8px rgba(255,255,255,.8)' : 'none' }}/>
        ))}
      </div>
    </div>
  )
}