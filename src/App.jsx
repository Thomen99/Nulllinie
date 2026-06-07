import { useState, useEffect, useRef } from "react";

const DARK = {
  bg: "#0a0812", bgCard: "#110e1a", bgCard2: "#16121f", border: "#2a1f3d",
  accent1: "#7c3aed", red: "#e11d48", blue: "#1d4ed8",
  gradText: "linear-gradient(135deg, #e11d48 0%, #7c3aed 50%, #1d4ed8 100%)",
  gradBtn: "linear-gradient(135deg, #7c3aed, #1d4ed8)",
  gradWish: "linear-gradient(135deg, #f97316, #e11d48, #7c3aed)",
  textMain: "#f0eaf8", textSub: "#9985b8", textMuted: "#5c4f72",
  green: "#22c55e", orange: "#f97316",
  inputBg: "#0a0812", navBg: "rgba(10,8,18,0.88)", drawerBg: "#0f0c18",
  settingsBg: "rgba(10,8,18,0.92)",
};
const LIGHT = {
  bg: "#f5f3ff", bgCard: "#ffffff", bgCard2: "#faf8ff", border: "#e2d9f3",
  accent1: "#7c3aed", red: "#e11d48", blue: "#1d4ed8",
  gradText: "linear-gradient(135deg, #e11d48 0%, #7c3aed 50%, #1d4ed8 100%)",
  gradBtn: "linear-gradient(135deg, #7c3aed, #1d4ed8)",
  gradWish: "linear-gradient(135deg, #f97316, #e11d48, #7c3aed)",
  textMain: "#1a1033", textSub: "#5b4b8a", textMuted: "#9b8bbf",
  green: "#16a34a", orange: "#ea6d00",
  inputBg: "#f0eaff", navBg: "rgba(245,243,255,0.93)", drawerBg: "#ffffff",
  settingsBg: "rgba(245,243,255,0.96)",
};

// ── ICONS ─────────────────────────────────────────────────────────────
function Icon({ name, size = 18, color = "#9985b8", strokeWidth = 1.5 }) {
  const s = { width: size, height: size, flexShrink: 0 };
  const p = { fill: "none", stroke: color, strokeWidth, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    home: <><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></>,
    health: <><path d="M12 21C12 21 4 13.5 4 8.5a5 5 0 0110 0 5 5 0 0110 0C24 13.5 12 21 12 21z"/><path d="M9 8.5h6M12 5.5v6"/></>,
    phone: <><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="17" r="1"/></>,
    music: <><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></>,
    car: <><path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M5 12h14"/></>,
    bolt: <><path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z"/></>,
    drop: <><path d="M12 2C12 2 5 10 5 14.5a7 7 0 0014 0C19 10 12 2 12 2z"/></>,
    cart: <><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 01-8 0"/></>,
    pet: <><circle cx="9" cy="7" r="2"/><circle cx="15" cy="7" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><path d="M12 22c-3 0-6-2-6-5 0-2 2-3 4-4l2-1 2 1c2 1 4 2 4 4 0 3-3 5-6 5z"/></>,
    gamepad: <><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4"/><circle cx="15" cy="11" r="1"/><circle cx="17" cy="13" r="1"/></>,
    plane: <><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 22-7z"/></>,
    sneaker: <><path d="M2 15s2-2 5-2 4 2 7 2 5-2 8-2"/><path d="M4 18h16a2 2 0 000-4l-4-5H8L4 14a2 2 0 000 4z"/></>,
    guitar: <><path d="M9 3l6 6"/><path d="M14 2l8 8-5 5-3-3-4 4a4 4 0 01-6-6l4-4-3-3 5-5z"/><circle cx="8" cy="16" r="2"/></>,
    beach: <><path d="M22 17H2a5 5 0 015-5h10a5 5 0 015 5z"/><path d="M6 17V9"/><path d="M6 9s4-3 8 0"/><circle cx="18" cy="6" r="2"/></>,
    laptop: <><rect x="3" y="4" width="18" height="13" rx="1"/><path d="M2 20h20"/></>,
    bag: <><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M16 10a4 4 0 01-8 0"/></>,
    camera: <><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></>,
    bike: <><circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M12 5h4l2 5-7 2-3-5H5"/><path d="M5 17l4-7h6l4 7"/></>,
    star: <><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></>,
    target: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
    gift: <><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 13h18"/><path d="M12 8c0-2 2-6 4-4s-1 4-4 4zm0 0c0-2-2-6-4-4s1 4 4 4z"/></>,
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    debt: <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>,
    budget: <><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/><path d="M8 12h8M12 8v8"/></>,
    wish: <><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    close: <><path d="M18 6L6 18M6 6l12 12"/></>,
    edit: <><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
    check: <><path d="M20 6L9 17l-5-5"/></>,
    warning: <><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path d="M12 9v4M12 17h.01"/></>,
    trend: <><path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></>,
    piggy: <><path d="M19 8a4 4 0 00-4-4H9a7 7 0 000 14h5a4 4 0 000-8H9"/><path d="M19 8h2l1 4h-3"/><circle cx="9" cy="12" r="1"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
    back: <><path d="M19 12H5M12 5l-7 7 7 7"/></>,
  };
  return <svg viewBox="0 0 24 24" style={s} {...p}>{paths[name] || paths.star}</svg>;
}

const FIXED_ICONS = [
  {key:"home"},{key:"health"},{key:"phone"},{key:"music"},{key:"card"},{key:"car"},
  {key:"bolt"},{key:"drop"},{key:"cart"},{key:"pet"},{key:"gamepad"},{key:"laptop"},
];
const WISH_ICONS = [
  {key:"target"},{key:"plane"},{key:"sneaker"},{key:"guitar"},{key:"beach"},{key:"gamepad"},
  {key:"laptop"},{key:"bag"},{key:"camera"},{key:"gift"},{key:"bike"},{key:"star"},
];
const DEBT_COLORS = ["#e11d48","#7c3aed","#1d4ed8","#0891b2","#d97706"];
const WISH_COLORS = ["#f97316","#7c3aed","#0891b2","#22c55e","#e11d48","#d97706"];
const TABS = [
  {label:"Dashboard",icon:"dashboard"},
  {label:"Schulden",icon:"debt"},
  {label:"Budget",icon:"budget"},
  {label:"Gönnen",icon:"wish"},
  {label:"Kalender",icon:"calendar"},
];
const FREQ_OPTS = [
  {val:"monthly",label:"Monatlich",divisor:1},
  {val:"quarterly",label:"Quartalsweise",divisor:3},
  {val:"biannual",label:"Halbjährlich",divisor:6},
  {val:"yearly",label:"Jährlich",divisor:12},
];
const STORAGE_KEY = "nulllinie_v4";
const DEFAULT_STATE = {
  income: 5200,
  debts: [
    {id:1,name:"Kreditkarte Visa",total:4200,remaining:3100,monthly:350,interest:12.5,color:"#e11d48",dueDay:1},
    {id:2,name:"Autokredit",total:18000,remaining:11400,monthly:600,interest:4.9,color:"#7c3aed",dueDay:5},
    {id:3,name:"Privatkredit UBS",total:8000,remaining:5600,monthly:280,interest:7.2,color:"#1d4ed8",dueDay:15},
  ],
  fixed: [
    {id:1,name:"Miete",icon:"home",amount:1450,freq:"monthly",dueDay:1},
    {id:2,name:"Krankenkasse",icon:"health",amount:380,freq:"monthly",dueDay:10},
    {id:3,name:"Handy Abo",icon:"phone",amount:49,freq:"monthly",dueDay:20},
    {id:4,name:"Netflix / Spotify",icon:"music",amount:28,freq:"monthly",dueDay:15},
  ],
  wishes: [
    {id:1,name:"Städtereise Wien",icon:"plane",goal:800,saved:240,monthly:80,color:"#f97316"},
    {id:2,name:"Neue Sneakers",icon:"sneaker",goal:250,saved:120,monthly:50,color:"#7c3aed"},
  ],
  planned: [
    {id:1,name:"Zahnarzt Rechnung",amount:320,dueDate:"2026-06-18",icon:"health",paid:false,reminder:"3"},
    {id:2,name:"Sofa auf Rechnung",amount:680,dueDate:"2026-06-28",icon:"home",paid:false,reminder:"7"},
  ],
};
function loadState() {
  try { const r = localStorage.getItem(STORAGE_KEY); if (r) return JSON.parse(r); } catch {}
  return DEFAULT_STATE;
}

// ── SHARED COMPONENTS ─────────────────────────────────────────────────
function GlowOrb({x,y,color,size=350,opacity=0.07}) {
  return <div style={{position:"fixed",left:x,top:y,width:size,height:size,borderRadius:"50%",background:color,opacity,filter:"blur(90px)",pointerEvents:"none",zIndex:0,transform:"translate(-50%,-50%)"}} />;
}
function AnimatedNumber({value,prefix="",decimals=0}) {
  const [disp,setDisp] = useState(value);
  const raf = useRef(); const prev = useRef(value);
  useEffect(()=>{
    const start=prev.current,end=value,t0=performance.now();
    const tick=(now)=>{
      const p=Math.min((now-t0)/700,1),e=1-Math.pow(1-p,3);
      setDisp(start+(end-start)*e);
      if(p<1) raf.current=requestAnimationFrame(tick); else prev.current=end;
    };
    raf.current=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(raf.current);
  },[value]);
  return <span>{prefix}{disp.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g,"'")}</span>;
}
function Bar({percent,color,h=5,glow=true,C=DARK}) {
  return (
    <div style={{background:C.border,borderRadius:99,overflow:"hidden",height:h}}>
      <div style={{width:`${Math.min(Math.max(percent,0),100)}%`,height:"100%",background:color||"linear-gradient(90deg,#e11d48,#7c3aed,#1d4ed8)",borderRadius:99,transition:"width 1s cubic-bezier(.4,0,.2,1)",boxShadow:glow?"0 0 8px rgba(124,58,237,0.4)":"none"}} />
    </div>
  );
}
function DonutChart({segments,size=160,stroke=22,C=DARK,children}) {
  const r=(size-stroke)/2,circ=2*Math.PI*r,cx=size/2,cy=size/2;
  let offset=0;
  const total=segments.reduce((s,x)=>s+x.value,0);
  const drawn=total>0?segments:[{value:1,color:C.border}];
  const arcs=drawn.map(seg=>{
    const pct=total>0?seg.value/total:1,dash=pct*circ-2,gap=circ-dash;
    const arc={color:seg.color,dash,gap,offset:circ-offset};
    offset+=pct*circ; return arc;
  });
  return (
    <div style={{position:"relative",width:size,height:size,flexShrink:0}}>
      <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.border} strokeWidth={stroke}/>
        {arcs.map((a,i)=>(
          <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={a.color} strokeWidth={stroke}
            strokeDasharray={`${Math.max(a.dash,0)} ${a.gap}`} strokeDashoffset={a.offset}
            strokeLinecap="butt" style={{transition:"stroke-dasharray 0.8s cubic-bezier(.4,0,.2,1)"}}/>
        ))}
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>{children}</div>
    </div>
  );
}
function Modal({title,onClose,children,C=DARK}) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.75)",backdropFilter:"blur(12px)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:20}} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:22,padding:"26px 24px",width:"100%",maxWidth:420,boxShadow:"0 24px 80px rgba(0,0,0,0.6)",maxHeight:"90vh",overflowY:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div style={{fontSize:16,fontWeight:700,color:C.textMain}}>{title}</div>
          <button onClick={onClose} style={{background:"transparent",border:"none",cursor:"pointer",display:"flex"}}><Icon name="close" size={18} color={C.textMuted}/></button>
        </div>
        {children}
      </div>
    </div>
  );
}
function Field({label,value,onChange,type="text",prefix,C=DARK}) {
  const [focused,setFocused]=useState(false);
  return (
    <div style={{marginBottom:13}}>
      <label style={{display:"block",color:C.textMuted,fontSize:10,marginBottom:5,fontWeight:600,letterSpacing:"0.07em",textTransform:"uppercase"}}>{label}</label>
      <div style={{position:"relative"}}>
        {prefix&&<span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:C.textMuted,fontSize:12,pointerEvents:"none"}}>{prefix}</span>}
        <input type={type} value={value} onChange={e=>onChange(e.target.value)} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
          style={{width:"100%",background:C.inputBg,border:`1px solid ${focused?C.accent1:C.border}`,borderRadius:10,padding:prefix?"11px 12px 11px 40px":"11px 13px",color:C.textMain,fontSize:14,outline:"none",boxSizing:"border-box",transition:"border-color 0.2s"}}/>
      </div>
    </div>
  );
}
function PrimaryBtn({children,onClick,gradient,C=DARK}) {
  return (
    <button onClick={onClick} style={{width:"100%",background:gradient||C.gradBtn,border:"none",borderRadius:11,padding:"13px",color:"#fff",fontWeight:700,fontSize:14,cursor:"pointer",boxShadow:"0 4px 20px rgba(124,58,237,0.3)",transition:"opacity 0.2s, transform 0.15s"}}
      onMouseEnter={e=>{e.currentTarget.style.opacity="0.85";e.currentTarget.style.transform="translateY(-1px)"}}
      onMouseLeave={e=>{e.currentTarget.style.opacity="1";e.currentTarget.style.transform=""}}
    >{children}</button>
  );
}
function SmallBtn({children,onClick,icon,C=DARK}) {
  return (
    <button onClick={onClick} style={{background:"transparent",border:`1px solid ${C.border}`,borderRadius:9,padding:"7px 12px",color:C.textSub,fontWeight:600,fontSize:11,cursor:"pointer",display:"flex",alignItems:"center",gap:5,transition:"border-color 0.2s, color 0.2s"}}
      onMouseEnter={e=>{e.currentTarget.style.borderColor=C.accent1;e.currentTarget.style.color=C.textMain}}
      onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.color=C.textSub}}
    >
      {icon&&<Icon name={icon} size={13} color="currentColor"/>}
      {children}
    </button>
  );
}
function IconPicker({icons,selected,onSelect,accentColor,C=DARK}) {
  return (
    <div style={{marginBottom:14}}>
      <div style={{color:C.textMuted,fontSize:10,marginBottom:8,fontWeight:600,letterSpacing:"0.07em",textTransform:"uppercase"}}>Icon wählen</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:6}}>
        {icons.map(({key})=>{
          const active=selected===key;
          return (
            <button key={key} onClick={()=>onSelect(key)} style={{aspectRatio:"1",borderRadius:10,border:`1.5px solid ${active?(accentColor||C.accent1):C.border}`,background:active?`${accentColor||C.accent1}22`:C.inputBg,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all 0.15s"}}>
              <Icon name={key} size={16} color={active?(accentColor||C.accent1):C.textMuted} strokeWidth={1.5}/>
            </button>
          );
        })}
      </div>
    </div>
  );
}
function DebtCard({debt,onDelete,C=DARK}) {
  const pct=((debt.total-debt.remaining)/debt.total)*100;
  const months=Math.ceil(debt.remaining/debt.monthly);
  return (
    <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:16,padding:"18px",position:"relative",overflow:"hidden",transition:"transform 0.2s, box-shadow 0.2s"}}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 28px rgba(124,58,237,0.12)"}}
      onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}
    >
      <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:debt.color}}/>
      <button onClick={()=>onDelete(debt.id)} style={{position:"absolute",top:10,right:10,background:"transparent",border:"none",cursor:"pointer",display:"flex"}}><Icon name="close" size={14} color={C.textMuted}/></button>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
        <div>
          <div style={{color:C.textMain,fontWeight:700,fontSize:14,marginBottom:2}}>{debt.name}</div>
          <div style={{color:C.textMuted,fontSize:11,display:"flex",alignItems:"center",gap:6}}><Icon name="trend" size={11} color={C.textMuted}/>{debt.interest}% · noch {months} Mt.</div>
        </div>
        <div style={{textAlign:"right",paddingRight:22}}>
          <div style={{color:C.textMain,fontWeight:800,fontSize:16,fontFamily:"monospace"}}>CHF {debt.remaining.toLocaleString("de-CH")}</div>
          <div style={{color:C.textMuted,fontSize:10}}>/ CHF {debt.total.toLocaleString("de-CH")}</div>
        </div>
      </div>
      <Bar percent={pct} color={debt.color} h={4} glow={false} C={C}/>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:8}}>
        <div style={{color:C.textMuted,fontSize:11}}>{pct.toFixed(0)}% abgezahlt</div>
        <div style={{color:C.green,fontSize:11,fontWeight:700,display:"flex",alignItems:"center",gap:4}}><Icon name="check" size={11} color={C.green}/>CHF {debt.monthly}/Mt.</div>
      </div>
    </div>
  );
}
function WishCard({wish,onDelete,onDeposit,C=DARK}) {
  const pct=(wish.saved/wish.goal)*100,done=wish.saved>=wish.goal;
  const monthsLeft=done?0:Math.ceil((wish.goal-wish.saved)/wish.monthly);
  return (
    <div style={{background:C.bgCard2,border:`1px solid ${done?"rgba(34,197,94,0.25)":C.border}`,borderRadius:16,padding:"18px",position:"relative",overflow:"hidden",transition:"transform 0.2s, box-shadow 0.2s"}}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 28px rgba(249,115,22,0.1)"}}
      onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}
    >
      <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:wish.color}}/>
      <button onClick={()=>onDelete(wish.id)} style={{position:"absolute",top:10,right:10,background:"transparent",border:"none",cursor:"pointer"}}><Icon name="close" size={14} color={C.textMuted}/></button>
      {done&&<div style={{position:"absolute",top:10,left:"50%",transform:"translateX(-50%)",background:"rgba(34,197,94,0.12)",border:"1px solid rgba(34,197,94,0.25)",borderRadius:20,padding:"2px 10px",fontSize:9,color:C.green,fontWeight:700,whiteSpace:"nowrap"}}>ERREICHT</div>}
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14,marginTop:done?16:0}}>
        <div style={{width:42,height:42,borderRadius:12,background:`${wish.color}18`,border:`1px solid ${wish.color}33`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={wish.icon} size={20} color={wish.color} strokeWidth={1.5}/></div>
        <div style={{flex:1}}>
          <div style={{color:C.textMain,fontWeight:700,fontSize:14}}>{wish.name}</div>
          <div style={{color:C.textMuted,fontSize:11,marginTop:2,display:"flex",alignItems:"center",gap:5}}>
            {done?<><Icon name="check" size={11} color={C.green}/><span style={{color:C.green}}>Wunsch erfüllt</span></>:<><Icon name="calendar" size={11} color={C.textMuted}/>{monthsLeft} Monate · CHF {wish.monthly}/Mt.</>}
          </div>
        </div>
      </div>
      <Bar percent={pct} color={wish.color} h={5} glow={false} C={C}/>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
        <div><span style={{color:C.textMain,fontWeight:800,fontSize:14,fontFamily:"monospace"}}>CHF {wish.saved.toLocaleString("de-CH")}</span><span style={{color:C.textMuted,fontSize:11}}> / {wish.goal.toLocaleString("de-CH")}</span></div>
        {!done&&<button onClick={()=>onDeposit(wish.id)} style={{background:`${wish.color}18`,border:`1px solid ${wish.color}33`,borderRadius:8,padding:"5px 11px",color:wish.color,fontSize:11,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:5,transition:"background 0.2s"}} onMouseEnter={e=>e.currentTarget.style.background=`${wish.color}33`} onMouseLeave={e=>e.currentTarget.style.background=`${wish.color}18`}><Icon name="plus" size={11} color={wish.color}/>Einzahlen</button>}
      </div>
    </div>
  );
}

function FaqItem({q,a,C=DARK}) {
  const [open,setOpen] = useState(false);
  return (
    <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:14,marginBottom:8,overflow:"hidden"}}>
      <button onClick={()=>setOpen(o=>!o)} style={{width:"100%",background:"transparent",border:"none",padding:"14px 16px",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
        <span style={{color:C.textMain,fontWeight:600,fontSize:13,textAlign:"left",flex:1}}>{q}</span>
        <Icon name={open?"close":"plus"} size={14} color={C.textMuted}/>
      </button>
      {open&&<div style={{padding:"0 16px 14px",color:C.textSub,fontSize:12,lineHeight:1.7,borderTop:`1px solid ${C.border}`,paddingTop:12}}>{a}</div>}
    </div>
  );
}

function DayPicker({label, value, onChange, C=DARK}) {
  return (
    <div style={{marginBottom:14}}>
      <label style={{display:"block",color:C.textMuted,fontSize:10,marginBottom:6,fontWeight:600,letterSpacing:"0.07em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:5}}>
        <Icon name="calendar" size={11} color={C.textMuted}/>{label||"Fällig am"}
      </label>
      <div style={{position:"relative"}}>
        <select value={value} onChange={e=>onChange(e.target.value)} style={{
          width:"100%",background:C.inputBg,border:`1px solid ${C.border}`,borderRadius:10,
          padding:"11px 36px 11px 13px",color:C.textMain,fontSize:14,outline:"none",
          appearance:"none",WebkitAppearance:"none",cursor:"pointer",
        }}>
          {Array.from({length:31},(_,i)=>i+1).map(d=>(
            <option key={d} value={String(d)}>{d}. des Monats</option>
          ))}
        </select>
        <div style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </div>
      </div>
    </div>
  );
}

function DashboardHero({C,donutSegs,freeMoney,totalDebt,totalMonthlyDebt,totalFixed,totalWish,totalPlanned,debtFreeMonths,income,editIncome,incomeInput,setIncomeInput,setEditIncome,setIncome,debts,fixed,wishes,planned}) {
  const [chartView,setChartView] = useState("donut");

  // All individual bars sorted by amount descending
  const bars = [
    ...debts.map(d=>({label:d.name,amount:d.monthly,color:d.color,type:"Rate"})),
    ...fixed.map(f=>({label:f.name,amount:f.amount,color:C.accent1,type:"Fixkosten"})),
    ...wishes.filter(w=>w.saved<w.goal).map(w=>({label:w.name,amount:w.monthly,color:C.orange,type:"Wunsch"})),
    ...planned.filter(p=>!p.paid).map(p=>({label:p.name,amount:p.amount,color:"#f59e0b",type:"Geplant"})),
  ].sort((a,b)=>b.amount-a.amount);

  const maxBar = Math.max(...bars.map(b=>b.amount), 1);

  return (
    <div style={{background:"linear-gradient(135deg,rgba(225,29,72,0.05),rgba(124,58,237,0.08),rgba(29,78,216,0.05))",border:`1px solid rgba(124,58,237,0.15)`,borderRadius:20,padding:"20px",marginBottom:14}}>
      {/* Toggle */}
      <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}>
        <div style={{display:"flex",background:C.inputBg,border:`1px solid ${C.border}`,borderRadius:9,padding:3,gap:2}}>
          <button onClick={()=>setChartView("donut")} style={{padding:"5px 10px",borderRadius:6,border:"none",cursor:"pointer",background:chartView==="donut"?C.gradBtn:"transparent",color:chartView==="donut"?"#fff":C.textMuted,fontSize:10,fontWeight:700,transition:"all 0.2s"}}>◉ Übersicht</button>
          <button onClick={()=>setChartView("bar")} style={{padding:"5px 10px",borderRadius:6,border:"none",cursor:"pointer",background:chartView==="bar"?C.gradBtn:"transparent",color:chartView==="bar"?"#fff":C.textMuted,fontSize:10,fontWeight:700,transition:"all 0.2s"}}>▦ Ausgaben</button>
        </div>
      </div>

      {chartView==="donut"?(
        <div style={{display:"flex",alignItems:"center",gap:18}}>
          <DonutChart segments={donutSegs} size={130} stroke={18} C={C}>
            <div style={{textAlign:"center"}}>
              <div style={{color:C.textMuted,fontSize:8,letterSpacing:"0.07em",textTransform:"uppercase"}}>Frei</div>
              <div style={{color:freeMoney>=0?C.green:C.red,fontWeight:900,fontSize:15,fontFamily:"monospace",lineHeight:1.1}}><AnimatedNumber value={Math.abs(freeMoney)} prefix={freeMoney<0?"-":""}/></div>
              <div style={{color:C.textMuted,fontSize:8}}>CHF</div>
            </div>
          </DonutChart>
          <div style={{flex:1,display:"flex",flexDirection:"column",gap:8}}>
            {[{label:"Raten",val:totalMonthlyDebt,color:C.red},{label:"Fixkosten",val:totalFixed,color:C.accent1},{label:"Wünsche",val:totalWish,color:C.orange},...(totalPlanned>0?[{label:"Geplant",val:totalPlanned,color:"#f59e0b"}]:[]),{label:"Frei",val:Math.max(freeMoney,0),color:C.green}].map(s=>(
              <div key={s.label} style={{display:"flex",alignItems:"center",gap:7}}>
                <div style={{width:7,height:7,borderRadius:2,background:s.color,flexShrink:0}}/>
                <span style={{color:C.textMuted,fontSize:11,width:58,flexShrink:0}}>{s.label}</span>
                <span style={{color:s.color,fontSize:11,fontWeight:800,fontFamily:"monospace"}}>CHF {s.val.toLocaleString("de-CH")}</span>
              </div>
            ))}
          </div>
        </div>
      ):(
        <div>
          <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:12,display:"flex",alignItems:"center",gap:5}}>
            <Icon name="budget" size={11} color={C.textMuted}/>Alle Ausgaben — monatlich
          </div>
          {bars.length===0&&<div style={{color:C.textMuted,fontSize:12,textAlign:"center",padding:"16px 0"}}>Noch keine Einträge</div>}
          {bars.map((b,i)=>{
            const pct=(b.amount/maxBar)*100;
            return (
              <div key={i} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,flex:1,minWidth:0}}>
                    <div style={{width:6,height:6,borderRadius:2,background:b.color,flexShrink:0}}/>
                    <span style={{color:C.textMain,fontSize:12,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.label}</span>
                    <span style={{color:C.textMuted,fontSize:9,background:`${b.color}18`,border:`1px solid ${b.color}30`,borderRadius:4,padding:"1px 5px",flexShrink:0}}>{b.type}</span>
                  </div>
                  <span style={{color:b.color,fontSize:12,fontWeight:800,fontFamily:"monospace",flexShrink:0,marginLeft:8}}>CHF {b.amount.toFixed(0)}</span>
                </div>
                <div style={{background:C.border,borderRadius:99,overflow:"hidden",height:6}}>
                  <div style={{
                    width:`${pct}%`,height:"100%",background:b.color,borderRadius:99,
                    transition:"width 0.8s cubic-bezier(.4,0,.2,1)",
                    boxShadow:`0 0 6px ${b.color}66`,
                  }}/>
                </div>
              </div>
            );
          })}
          {/* Total */}
          <div style={{marginTop:14,paddingTop:12,borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{color:C.textSub,fontSize:12,fontWeight:700}}>Total Ausgaben</span>
            <span style={{color:C.red,fontWeight:900,fontSize:15,fontFamily:"monospace"}}>CHF {bars.reduce((s,b)=>s+b.amount,0).toFixed(0)}</span>
          </div>
        </div>
      )}

      {/* Lohn row */}
      <div style={{marginTop:16,paddingTop:14,borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{color:C.textMuted,fontSize:11,display:"flex",alignItems:"center",gap:5}}><Icon name="trend" size={12} color={C.textMuted}/>Monatslohn</div>
        {!editIncome?(
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{color:C.textMain,fontWeight:800,fontFamily:"monospace",fontSize:14}}>CHF {income.toLocaleString("de-CH")}</span>
            <SmallBtn onClick={()=>{setIncomeInput(String(income));setEditIncome(true);}} icon="edit" C={C}>Ändern</SmallBtn>
          </div>
        ):(
          <div style={{display:"flex",gap:7,alignItems:"center"}}>
            <input value={incomeInput} onChange={e=>setIncomeInput(e.target.value)} type="number" style={{background:C.inputBg,border:`1px solid ${C.accent1}`,borderRadius:8,padding:"5px 9px",color:C.textMain,fontSize:13,width:80,outline:"none"}}/>
            <button onClick={()=>{setIncome(parseFloat(incomeInput)||income);setEditIncome(false);}} style={{background:C.gradBtn,border:"none",borderRadius:8,padding:"5px 9px",cursor:"pointer",display:"flex",alignItems:"center"}}><Icon name="check" size={13} color="#fff"/></button>
          </div>
        )}
      </div>
    </div>
  );
}

function CalendarTab({C, debts, fixed, wishes, planned, income}) {
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(null);

  const monthNames = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  const dayNames = ["Mo","Di","Mi","Do","Fr","Sa","So"];

  const firstDay = new Date(calYear, calMonth, 1);
  const lastDay = new Date(calYear, calMonth + 1, 0);
  const startDow = (firstDay.getDay() + 6) % 7;
  const daysInMonth = lastDay.getDate();

  const monthEvents = [
    ...debts.map(d => ({ day: d.dueDay||1, name: d.name, amount: -d.monthly, color: d.color, icon: "debt", type: "Rate" })),
    ...fixed.map(f => ({ day: f.dueDay||1, name: f.name, amount: -f.amount, color: "#7c3aed", icon: f.icon, type: "Fixkosten" })),
    ...wishes.filter(w => w.saved < w.goal).map(w => ({ day: 28, name: w.name, amount: -w.monthly, color: w.color, icon: w.icon, type: "Wunsch" })),
    ...planned.filter(p => !p.paid).map(p => {
      const d = new Date(p.dueDate);
      if (d.getMonth() === calMonth && d.getFullYear() === calYear)
        return { day: d.getDate(), name: p.name, amount: -p.amount, color: "#f59e0b", icon: p.icon, type: "Geplant" };
      return null;
    }).filter(Boolean),
    { day: 25, name: "Lohn", amount: income, color: "#22c55e", icon: "trend", type: "Einnahme" },
  ];

  const eventsForDay = (day) => monthEvents.filter(e => e.day === day);
  const isToday = (day) => day === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();

  const totalOut = monthEvents.filter(e => e.amount < 0).reduce((s, e) => s + Math.abs(e.amount), 0);
  const totalIn = monthEvents.filter(e => e.amount > 0).reduce((s, e) => s + e.amount, 0);
  const selectedEvents = selectedDay ? eventsForDay(selectedDay) : [];

  const prevMonth = () => { if(calMonth===0){setCalMonth(11);setCalYear(y=>y-1);}else setCalMonth(m=>m-1); setSelectedDay(null); };
  const nextMonth = () => { if(calMonth===11){setCalMonth(0);setCalYear(y=>y+1);}else setCalMonth(m=>m+1); setSelectedDay(null); };

  return (
    <div>
      {/* Month card */}
      <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:16,padding:"14px 16px",marginBottom:14}}>
        {/* Navigator */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <button onClick={prevMonth} style={{background:C.inputBg,border:`1px solid ${C.border}`,borderRadius:9,width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textSub} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <div style={{textAlign:"center"}}>
            <div style={{color:C.textMain,fontWeight:800,fontSize:16}}>{monthNames[calMonth]}</div>
            <div style={{color:C.textMuted,fontSize:11}}>{calYear}</div>
          </div>
          <button onClick={nextMonth} style={{background:C.inputBg,border:`1px solid ${C.border}`,borderRadius:9,width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textSub} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>

        {/* Summary */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
          <div style={{background:"rgba(34,197,94,0.08)",border:"1px solid rgba(34,197,94,0.18)",borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
            <div style={{color:C.textMuted,fontSize:9,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:3}}>Einnahmen</div>
            <div style={{color:C.green,fontWeight:800,fontSize:15,fontFamily:"monospace"}}>+CHF {totalIn.toLocaleString("de-CH")}</div>
          </div>
          <div style={{background:"rgba(225,29,72,0.08)",border:"1px solid rgba(225,29,72,0.18)",borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
            <div style={{color:C.textMuted,fontSize:9,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:3}}>Ausgaben</div>
            <div style={{color:C.red,fontWeight:800,fontSize:15,fontFamily:"monospace"}}>-CHF {totalOut.toLocaleString("de-CH")}</div>
          </div>
        </div>

        {/* Day headers */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:4}}>
          {dayNames.map(d=><div key={d} style={{textAlign:"center",color:C.textMuted,fontSize:10,fontWeight:600,padding:"4px 0"}}>{d}</div>)}
        </div>

        {/* Grid */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>
          {Array.from({length:startDow}).map((_,i)=><div key={`e${i}`}/>)}
          {Array.from({length:daysInMonth}).map((_,i)=>{
            const day = i + 1;
            const events = eventsForDay(day);
            const hasOut = events.some(e=>e.amount<0);
            const hasIn = events.some(e=>e.amount>0);
            const selected = selectedDay === day;
            const todayDay = isToday(day);
            return (
              <button key={day} onClick={()=>setSelectedDay(selected?null:day)} style={{
                aspectRatio:"1",borderRadius:9,border:`1.5px solid ${selected?C.accent1:todayDay?"rgba(124,58,237,0.4)":"transparent"}`,
                background:selected?"rgba(124,58,237,0.15)":todayDay?"rgba(124,58,237,0.08)":"transparent",
                display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,
                cursor:"pointer",padding:2,transition:"all 0.15s",
              }}>
                <span style={{color:selected?C.accent1:todayDay?C.accent1:C.textMain,fontSize:12,fontWeight:todayDay||selected?800:400,lineHeight:1}}>{day}</span>
                {(hasOut||hasIn)&&(
                  <div style={{display:"flex",gap:2}}>
                    {hasOut&&<div style={{width:4,height:4,borderRadius:"50%",background:C.red}}/>}
                    {hasIn&&<div style={{width:4,height:4,borderRadius:"50%",background:C.green}}/>}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected day detail */}
      {selectedDay&&selectedEvents.length>0&&(
        <div style={{marginBottom:14}}>
          <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:9,display:"flex",alignItems:"center",gap:5}}>
            <Icon name="calendar" size={11} color={C.textMuted}/>{selectedDay}. {monthNames[calMonth]}
          </div>
          {selectedEvents.map((e,i)=>(
            <div key={i} style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:11,padding:"12px 14px",marginBottom:7,display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:34,height:34,borderRadius:9,background:`${e.color}15`,border:`1px solid ${e.color}30`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={e.icon} size={15} color={e.color} strokeWidth={1.5}/></div>
              <div style={{flex:1}}><div style={{color:C.textMain,fontSize:13,fontWeight:600}}>{e.name}</div><div style={{color:C.textMuted,fontSize:10}}>{e.type}</div></div>
              <div style={{color:e.amount>=0?C.green:C.red,fontWeight:700,fontFamily:"monospace",fontSize:13}}>{e.amount>=0?"+":""}{e.amount.toLocaleString("de-CH")}</div>
            </div>
          ))}
          <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:11,padding:"10px 14px",display:"flex",justifyContent:"space-between"}}>
            <span style={{color:C.textSub,fontSize:12,fontWeight:600}}>Tagessaldo</span>
            <span style={{color:selectedEvents.reduce((s,e)=>s+e.amount,0)>=0?C.green:C.red,fontWeight:800,fontSize:13,fontFamily:"monospace"}}>
              {selectedEvents.reduce((s,e)=>s+e.amount,0)>=0?"+":""}CHF {selectedEvents.reduce((s,e)=>s+e.amount,0).toLocaleString("de-CH")}
            </span>
          </div>
        </div>
      )}

      {/* All events list */}
      <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:9,display:"flex",alignItems:"center",gap:5}}>
        <Icon name="calendar" size={11} color={C.textMuted}/>Alle Buchungen — {monthNames[calMonth]}
      </div>
      {[...monthEvents].sort((a,b)=>a.day-b.day).map((e,i)=>(
        <div key={i} style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:11,padding:"11px 14px",marginBottom:7,display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:28,height:28,borderRadius:7,background:C.inputBg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:C.textMuted,fontSize:11,fontWeight:700}}>{e.day}.</div>
          <div style={{width:28,height:28,borderRadius:7,background:`${e.color}15`,border:`1px solid ${e.color}25`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={e.icon} size={13} color={e.color} strokeWidth={1.5}/></div>
          <div style={{flex:1}}><div style={{color:C.textMain,fontSize:12,fontWeight:600}}>{e.name}</div><div style={{color:C.textMuted,fontSize:10}}>{e.type}</div></div>
          <div style={{color:e.amount>=0?C.green:C.red,fontWeight:700,fontFamily:"monospace",fontSize:12}}>{e.amount>=0?"+":"-"}CHF {Math.abs(e.amount).toLocaleString("de-CH")}</div>
        </div>
      ))}
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────
export default function Nulllinie() {
  const saved = loadState();
  const [tab,setTab] = useState(0);
  const [income,setIncome] = useState(saved.income);
  const [debts,setDebts] = useState(saved.debts);
  const [fixed,setFixed] = useState(saved.fixed);
  const [wishes,setWishes] = useState(saved.wishes);
  const [planned,setPlanned] = useState(saved.planned||[]);
  const [editIncome,setEditIncome] = useState(false);
  const [incomeInput,setIncomeInput] = useState(String(saved.income));
  const [menuOpen,setMenuOpen] = useState(false);
  const [showSettings,setShowSettings] = useState(false);
  const [showJahresrechnung,setShowJahresrechnung] = useState(false);
  const [showStrategie,setShowStrategie] = useState(false);
  const [showFaq,setShowFaq] = useState(false);
  const [theme,setTheme] = useState("dark");
  const [currency,setCurrency] = useState("CHF");
  const [language,setLanguage] = useState("DE");
  const C = theme==="light"?LIGHT:DARK;

  const [showDebtModal,setShowDebtModal] = useState(false);
  const [showFixedModal,setShowFixedModal] = useState(false);
  const [showWishModal,setShowWishModal] = useState(false);
  const [showPlannedModal,setShowPlannedModal] = useState(false);
  const [depositId,setDepositId] = useState(null);
  const [depositAmt,setDepositAmt] = useState("");
  const [newDebt,setNewDebt] = useState({name:"",total:"",monthly:"",interest:"",dueDay:"1"});
  const [newFixed,setNewFixed] = useState({name:"",amount:"",icon:"home",freq:"monthly",dueDay:"1"});
  const [newWish,setNewWish] = useState({name:"",goal:"",monthly:"",icon:"target"});
  const [newPlanned,setNewPlanned] = useState({name:"",amount:"",dueDate:"",icon:"card",reminder:"1"});

  useEffect(()=>{
    const s=document.createElement("style");
    s.textContent="@keyframes slideIn{from{transform:translateX(-100%)}to{transform:translateX(0)}}";
    document.head.appendChild(s);
    return ()=>document.head.removeChild(s);
  },[]);
  useEffect(()=>{
    try{localStorage.setItem(STORAGE_KEY,JSON.stringify({income,debts,fixed,wishes,planned}));}catch{}
  },[income,debts,fixed,wishes,planned]);

  const totalDebt=debts.reduce((s,d)=>s+d.remaining,0);
  const totalMonthlyDebt=debts.reduce((s,d)=>s+d.monthly,0);
  const totalFixed=fixed.reduce((s,f)=>s+f.amount,0);
  const totalWish=wishes.filter(w=>w.saved<w.goal).reduce((s,w)=>s+w.monthly,0);
  const totalPlanned=planned.filter(p=>!p.paid).reduce((s,p)=>s+p.amount,0);
  const totalCommitted=totalMonthlyDebt+totalFixed;
  const freeMoney=income-totalCommitted-totalWish-totalPlanned;
  const debtFreeMonths=totalMonthlyDebt>0?Math.ceil(totalDebt/totalMonthlyDebt):0;

  const addDebt=()=>{
    if(!newDebt.name||!newDebt.total||!newDebt.monthly)return;
    setDebts(d=>[...d,{id:Date.now(),name:newDebt.name,total:+newDebt.total,remaining:+newDebt.total,monthly:+newDebt.monthly,interest:+newDebt.interest||0,color:DEBT_COLORS[d.length%DEBT_COLORS.length],dueDay:+newDebt.dueDay||1}]);
    setNewDebt({name:"",total:"",monthly:"",interest:"",dueDay:"1"});setShowDebtModal(false);
  };
  const addFixed=()=>{
    if(!newFixed.name||!newFixed.amount)return;
    const div=FREQ_OPTS.find(f=>f.val===newFixed.freq)?.divisor||1;
    setFixed(f=>[...f,{id:Date.now(),name:newFixed.name,amount:+newFixed.amount/div,originalAmount:+newFixed.amount,freq:newFixed.freq,icon:newFixed.icon,dueDay:+newFixed.dueDay||1}]);
    setNewFixed({name:"",amount:"",icon:"home",freq:"monthly",dueDay:"1"});setShowFixedModal(false);
  };
  const addWish=()=>{
    if(!newWish.name||!newWish.goal||!newWish.monthly)return;
    setWishes(w=>[...w,{id:Date.now(),name:newWish.name,icon:newWish.icon,goal:+newWish.goal,saved:0,monthly:+newWish.monthly,color:WISH_COLORS[w.length%WISH_COLORS.length]}]);
    setNewWish({name:"",goal:"",monthly:"",icon:"target"});setShowWishModal(false);
  };
  const addPlanned=()=>{
    if(!newPlanned.name||!newPlanned.amount||!newPlanned.dueDate)return;
    setPlanned(p=>[...p,{id:Date.now(),name:newPlanned.name,amount:+newPlanned.amount,dueDate:newPlanned.dueDate,icon:newPlanned.icon,paid:false,reminder:newPlanned.reminder}]);
    setNewPlanned({name:"",amount:"",dueDate:"",icon:"card",reminder:"1"});setShowPlannedModal(false);
  };
  const doDeposit=()=>{
    const a=parseFloat(depositAmt);if(!a||a<=0)return;
    setWishes(ws=>ws.map(w=>w.id===depositId?{...w,saved:Math.min(w.saved+a,w.goal)}:w));
    setDepositId(null);setDepositAmt("");
  };
  const markPaid=(id)=>setPlanned(ps=>ps.map(p=>p.id===id?{...p,paid:true}:p));
  const payments=[
    ...debts.map(d=>({name:d.name,amount:d.monthly,day:1,type:"Rate",color:d.color,icon:"debt"})),
    ...fixed.map(f=>({name:f.name,amount:f.amount,day:5,type:"Fixkosten",color:C.accent1,icon:f.icon})),
    ...wishes.filter(w=>w.saved<w.goal).map(w=>({name:w.name,amount:w.monthly,day:28,type:"Wunsch",color:w.color,icon:w.icon})),
    ...planned.filter(p=>!p.paid).map(p=>{const d=new Date(p.dueDate);return{name:p.name,amount:p.amount,day:d.getDate(),type:"Geplant",color:C.orange,icon:p.icon,id:p.id,isPlanned:true,dueDate:p.dueDate,reminder:p.reminder};})
  ].sort((a,b)=>a.day-b.day);

  const donutSegs=[
    {value:totalMonthlyDebt,color:C.red,label:"Raten"},
    {value:totalFixed,color:C.accent1,label:"Fixkosten"},
    {value:totalWish,color:C.orange,label:"Wünsche"},
    {value:totalPlanned,color:"#f59e0b",label:"Geplant"},
    {value:Math.max(freeMoney,0),color:C.green,label:"Frei"},
  ].filter(s=>s.value>0);

  // ── RENDER ──
  return (
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"DM Sans, Segoe UI, sans-serif",color:C.textMain,position:"relative"}}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;600;700;800;900&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>
      <GlowOrb x="10%" y="15%" color="#e11d48" size={450} opacity={0.055}/>
      <GlowOrb x="85%" y="55%" color="#1d4ed8" size={500} opacity={0.06}/>
      <GlowOrb x="50%" y="35%" color="#7c3aed" size={400} opacity={0.055}/>

      {/* BURGER MENU */}
      {menuOpen&&(
        <div style={{position:"fixed",inset:0,zIndex:150,display:"flex"}} onClick={()=>setMenuOpen(false)}>
          <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.6)",backdropFilter:"blur(6px)"}}/>
          <div style={{position:"relative",width:280,height:"100%",background:C.drawerBg,borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",boxShadow:"4px 0 40px rgba(0,0,0,0.5)",animation:"slideIn 0.25s ease"}} onClick={e=>e.stopPropagation()}>
            {/* Header */}
            <div style={{padding:"52px 24px 20px",borderBottom:`1px solid ${C.border}`,flexShrink:0}}>
              <div style={{fontSize:22,fontWeight:900,letterSpacing:"-0.03em",background:C.gradText,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:3}}>Nulllinie</div>
              <div style={{color:C.textMuted,fontSize:10,letterSpacing:"0.07em"}}>SCHULDEN & LEBEN · SCHWEIZ</div>
            </div>
            {/* Feature buttons */}
            <div style={{flex:1,overflowY:"auto",padding:"16px 16px 8px"}}>
              <div style={{color:C.textMuted,fontSize:9,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10,paddingLeft:4}}>Features</div>
              {[
                {icon:"calendar",label:"Jahresrechnung",color:C.accent1,action:()=>{setMenuOpen(false);setShowJahresrechnung(true);}},
                {icon:"target",label:"Schulden-Strategie",color:C.red,action:()=>{setMenuOpen(false);setShowStrategie(true);}},
                {icon:"gift",label:"Hilfe & FAQ",color:C.blue,action:()=>{setMenuOpen(false);setShowFaq(true);}},
              ].map(item=>(
                <button key={item.label} onClick={item.action} style={{width:"100%",background:"transparent",border:`1px solid ${C.border}`,borderRadius:10,padding:"10px 16px",marginBottom:8,cursor:"pointer",display:"flex",alignItems:"center",gap:10,transition:"background 0.2s"}}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.04)"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                >
                  <Icon name={item.icon} size={16} color={item.color}/>
                  <span style={{color:C.textSub,fontSize:13,fontWeight:600,flex:1,textAlign:"left"}}>{item.label}</span>
                </button>
              ))}
            </div>
            {/* Settings button */}
            <div style={{flexShrink:0,borderTop:`1px solid ${C.border}`,padding:"10px 16px 28px"}}>
              <button onClick={()=>{setMenuOpen(false);setShowSettings(true);}} style={{width:"100%",background:"transparent",border:`1px solid ${C.border}`,borderRadius:10,padding:"10px 16px",cursor:"pointer",display:"flex",alignItems:"center",gap:10,transition:"background 0.2s"}} onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.04)"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <Icon name="settings" size={16} color={C.textMuted}/>
                <span style={{color:C.textSub,fontSize:13,fontWeight:600}}>Einstellungen</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS PAGE */}
      {showSettings&&(
        <div style={{position:"fixed",inset:0,zIndex:140,background:C.bg,overflowY:"auto",paddingBottom:100}}>
          <div style={{position:"sticky",top:0,background:C.settingsBg,backdropFilter:"blur(16px)",borderBottom:`1px solid ${C.border}`,padding:"18px 20px",zIndex:10,display:"flex",alignItems:"center",gap:14}}>
            <button onClick={()=>{setShowSettings(false);setMenuOpen(true);}} style={{background:`rgba(255,255,255,0.05)`,border:`1px solid ${C.border}`,borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
              <Icon name="back" size={16} color={C.textSub}/>
            </button>
            <div>
              <div style={{color:C.textMain,fontWeight:800,fontSize:18,letterSpacing:"-0.02em"}}>Einstellungen</div>
              <div style={{color:C.textMuted,fontSize:10,marginTop:1}}>Nulllinie Beta · v0.5</div>
            </div>
          </div>
          <div style={{padding:"20px 20px 0"}}>
            <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>Darstellung</div>
            {/* Theme */}
            <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px",marginBottom:10}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                <div style={{width:36,height:36,borderRadius:10,background:"rgba(249,115,22,0.1)",border:"1px solid rgba(249,115,22,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="star" size={16} color={C.orange} strokeWidth={1.5}/></div>
                <div><div style={{color:C.textMain,fontSize:14,fontWeight:700}}>Theme</div><div style={{color:C.textMuted,fontSize:11,marginTop:1}}>Helles oder dunkles Erscheinungsbild</div></div>
              </div>
              <div style={{display:"flex",gap:8}}>
                {[{val:"dark",label:"Dark ◑"},{val:"light",label:"Light ○"}].map(t=>(
                  <button key={t.val} onClick={()=>setTheme(t.val)} style={{flex:1,padding:"10px",borderRadius:10,cursor:"pointer",background:theme===t.val?C.gradBtn:C.inputBg,border:`1.5px solid ${theme===t.val?"transparent":C.border}`,color:theme===t.val?"#fff":C.textMuted,fontSize:12,fontWeight:700,transition:"all 0.2s",boxShadow:theme===t.val?"0 2px 12px rgba(124,58,237,0.35)":"none"}}>{t.label}</button>
                ))}
              </div>
            </div>
            {/* Currency */}
            <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px",marginBottom:10}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                <div style={{width:36,height:36,borderRadius:10,background:"rgba(124,58,237,0.1)",border:"1px solid rgba(124,58,237,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="trend" size={16} color={C.accent1} strokeWidth={1.5}/></div>
                <div><div style={{color:C.textMain,fontSize:14,fontWeight:700}}>Währung</div><div style={{color:C.textMuted,fontSize:11,marginTop:1}}>Wird überall angezeigt</div></div>
              </div>
              <div style={{display:"flex",gap:8}}>
                {["CHF","EUR","USD","GBP"].map(cv=>(
                  <button key={cv} onClick={()=>setCurrency(cv)} style={{flex:1,padding:"9px 4px",borderRadius:10,cursor:"pointer",background:currency===cv?C.gradBtn:C.inputBg,border:`1.5px solid ${currency===cv?"transparent":C.border}`,color:currency===cv?"#fff":C.textMuted,fontSize:12,fontWeight:700,transition:"all 0.15s"}}>{cv}</button>
                ))}
              </div>
            </div>
            {/* Language */}
            <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px",marginBottom:24}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                <div style={{width:36,height:36,borderRadius:10,background:"rgba(29,78,216,0.1)",border:"1px solid rgba(29,78,216,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="target" size={16} color={C.blue} strokeWidth={1.5}/></div>
                <div><div style={{color:C.textMain,fontSize:14,fontWeight:700}}>Sprache</div><div style={{color:C.textMuted,fontSize:11,marginTop:1}}>Deutsch · Français · Italiano</div></div>
              </div>
              <div style={{display:"flex",gap:8}}>
                {[{val:"DE",label:"Deutsch"},{val:"FR",label:"Français"},{val:"IT",label:"Italiano"}].map(l=>(
                  <button key={l.val} onClick={()=>setLanguage(l.val)} style={{flex:1,padding:"9px 4px",borderRadius:10,cursor:"pointer",background:language===l.val?"linear-gradient(135deg,#1d4ed8,#7c3aed)":C.inputBg,border:`1.5px solid ${language===l.val?"transparent":C.border}`,color:language===l.val?"#fff":C.textMuted,fontSize:11,fontWeight:700,transition:"all 0.15s"}}>{l.label}</button>
                ))}
              </div>
            </div>
            <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>Daten & Privatsphäre</div>
            <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:14,padding:"14px 16px",marginBottom:10,display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:36,height:36,borderRadius:10,background:"rgba(34,197,94,0.1)",border:"1px solid rgba(34,197,94,0.2)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name="piggy" size={16} color={C.green} strokeWidth={1.5}/></div>
              <div><div style={{color:C.textMain,fontSize:13,fontWeight:600}}>Lokale Speicherung</div><div style={{color:C.textMuted,fontSize:11,marginTop:2,lineHeight:1.4}}>Alle Daten bleiben auf deinem Gerät.</div></div>
            </div>
            <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:14,padding:"18px 16px",textAlign:"center",marginTop:14}}>
              <div style={{fontSize:24,fontWeight:900,letterSpacing:"-0.03em",background:C.gradText,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:4}}>Nulllinie</div>
              <div style={{color:C.textMuted,fontSize:11}}>Version 0.5 Beta · Made with 💜 in 🇨🇭</div>
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div style={{position:"relative",zIndex:10,padding:"22px 20px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:11}}>
            <button onClick={()=>setMenuOpen(true)} style={{background:`rgba(124,58,237,0.08)`,border:"1px solid rgba(124,58,237,0.18)",borderRadius:10,width:38,height:38,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,cursor:"pointer",flexShrink:0}} onMouseEnter={e=>e.currentTarget.style.background="rgba(124,58,237,0.18)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(124,58,237,0.08)"}>
              {[16,12,16].map((w,i)=><div key={i} style={{width:w,height:1.5,background:C.textSub,borderRadius:99}}/>)}
            </button>
            <div>
              <div style={{fontSize:22,fontWeight:900,letterSpacing:"-0.04em",background:C.gradText,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Nulllinie</div>
              <div style={{color:C.textMuted,fontSize:9,marginTop:1,letterSpacing:"0.08em"}}>SCHULDEN & LEBEN · SCHWEIZ</div>
            </div>
          </div>
          <div style={{background:freeMoney>=0?"rgba(34,197,94,0.08)":"rgba(225,29,72,0.08)",border:`1px solid ${freeMoney>=0?"rgba(34,197,94,0.18)":"rgba(225,29,72,0.18)"}`,borderRadius:14,padding:"10px 14px",textAlign:"right"}}>
            <div style={{fontSize:9,color:C.textMuted,letterSpacing:"0.07em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:4,justifyContent:"flex-end"}}><Icon name="piggy" size={10} color={C.textMuted}/>Wirklich frei</div>
            <div style={{fontWeight:900,fontSize:16,color:freeMoney>=0?C.green:C.red,fontFamily:"monospace",marginTop:2}}><AnimatedNumber value={freeMoney} prefix="CHF "/></div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{position:"relative",zIndex:10,padding:"18px 20px 100px"}}>

        {/* DASHBOARD */}
        {tab===0&&(()=>{
          return (
            <div>
              {/* Donut / Line chart toggle */}
              <DashboardHero C={C} donutSegs={donutSegs} freeMoney={freeMoney} totalDebt={totalDebt} totalMonthlyDebt={totalMonthlyDebt} totalFixed={totalFixed} totalWish={totalWish} totalPlanned={totalPlanned} debtFreeMonths={debtFreeMonths} income={income} editIncome={editIncome} incomeInput={incomeInput} setIncomeInput={setIncomeInput} setEditIncome={setEditIncome} setIncome={setIncome} debts={debts} fixed={fixed} wishes={wishes} planned={planned}/>
              {/* Schulden */}
              <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:16,padding:"16px",marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",display:"flex",alignItems:"center",gap:5}}><Icon name="debt" size={11} color={C.textMuted}/>Gesamtschulden</div>
                  <div style={{color:C.textMain,fontWeight:900,fontSize:16,fontFamily:"monospace",background:C.gradText,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}><AnimatedNumber value={totalDebt} prefix="CHF "/></div>
                </div>
                <Bar percent={debts.reduce((s,d)=>s+d.total,0)>0?((debts.reduce((s,d)=>s+d.total,0)-totalDebt)/debts.reduce((s,d)=>s+d.total,0))*100:100} h={6} C={C}/>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:7}}>
                  <div style={{color:C.textMuted,fontSize:10}}>{debtFreeMonths>0?<>Schuldenfrei in <span style={{color:C.textMain,fontWeight:700}}>{debtFreeMonths} Mt.</span></>:<span style={{color:C.green,fontWeight:700}}>Schuldenfrei!</span>}</div>
                  <div style={{color:C.textMuted,fontSize:10}}>CHF {totalMonthlyDebt}/Mt.</div>
                </div>
              </div>
              {/* Nächste Zahlungen */}
              <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:16,padding:"14px 16px",marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:11}}>
                  <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",display:"flex",alignItems:"center",gap:5}}><Icon name="calendar" size={11} color={C.textMuted}/>Nächste Zahlungen</div>
                  <button onClick={()=>setTab(4)} style={{background:"transparent",border:"none",color:C.accent1,fontSize:10,fontWeight:600,cursor:"pointer"}}>Alle →</button>
                </div>
                {payments.slice(0,3).map((p,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:10,marginBottom:i<2?9:0}}>
                    <div style={{width:28,height:28,borderRadius:7,background:`${p.color}15`,border:`1px solid ${p.color}25`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={p.icon} size={13} color={p.color} strokeWidth={1.5}/></div>
                    <div style={{flex:1}}><div style={{color:C.textMain,fontSize:12,fontWeight:600}}>{p.name}</div><div style={{color:C.textMuted,fontSize:10}}>{p.type} · {p.day}.</div></div>
                    <div style={{color:C.red,fontWeight:700,fontSize:12,fontFamily:"monospace"}}>-{p.amount}</div>
                  </div>
                ))}
              </div>
              {/* Geplante Ausgaben preview */}
              {totalPlanned>0&&(
                <div style={{background:"rgba(245,158,11,0.06)",border:"1px solid rgba(245,158,11,0.18)",borderRadius:14,padding:"13px 15px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                    <div style={{color:"#f59e0b",fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",display:"flex",alignItems:"center",gap:5,fontWeight:700}}><Icon name="warning" size={11} color="#f59e0b"/>Geplante Ausgaben</div>
                    <span style={{color:"#f59e0b",fontWeight:800,fontSize:13,fontFamily:"monospace"}}>-CHF {totalPlanned.toLocaleString("de-CH")}</span>
                  </div>
                  <div style={{color:C.textSub,fontSize:11,lineHeight:1.5}}>Bereits vom freien Budget abgezogen.</div>
                </div>
              )}
            </div>
          );
        })()}

        {/* SCHULDEN */}
        {tab===1&&(
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={{color:C.textMuted,fontSize:11,display:"flex",alignItems:"center",gap:5}}><Icon name="debt" size={12} color={C.textMuted}/>{debts.length} aktive Schulden</div>
              <SmallBtn onClick={()=>setShowDebtModal(true)} icon="plus" C={C}>Rate hinzufügen</SmallBtn>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {debts.map(d=><DebtCard key={d.id} debt={d} onDelete={id=>setDebts(ds=>ds.filter(x=>x.id!==id))} C={C}/>)}
            </div>
            {debts.length===0&&<div style={{textAlign:"center",padding:"60px 0"}}><div style={{display:"flex",justifyContent:"center",marginBottom:14}}><Icon name="check" size={48} color={C.green} strokeWidth={1}/></div><div style={{fontWeight:800,color:C.textMain,fontSize:18,marginBottom:6}}>Nulllinie erreicht!</div></div>}
          </div>
        )}

        {/* BUDGET */}
        {tab===2&&(
          <div>
            {/* Summary bar */}
            <div style={{background:"linear-gradient(135deg,rgba(124,58,237,0.08),rgba(29,78,216,0.05))",border:`1px solid rgba(124,58,237,0.15)`,borderRadius:16,padding:"18px",marginBottom:14}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:8}}>
                {[{l:"Fixkosten",v:totalFixed,c:C.accent1},{l:"Raten",v:totalMonthlyDebt,c:C.red},{l:"Geplant",v:totalPlanned,c:"#f59e0b"},{l:"Wünsche",v:totalWish,c:C.orange}].map(s=>(
                  <div key={s.l} style={{textAlign:"center"}}>
                    <div style={{color:C.textMuted,fontSize:9,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:3}}>{s.l}</div>
                    <div style={{color:s.c,fontWeight:800,fontSize:12,fontFamily:"monospace"}}>CHF {s.v.toLocaleString("de-CH")}</div>
                  </div>
                ))}
              </div>
              <div style={{marginTop:14,paddingTop:14,borderTop:`1px solid ${C.border}`}}>
                <Bar percent={((totalCommitted+totalWish+totalPlanned)/income)*100} h={6} C={C}/>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
                  <div style={{color:C.textMuted,fontSize:10}}>{(((totalCommitted+totalWish+totalPlanned)/income)*100).toFixed(0)}% verplant</div>
                  <div style={{color:freeMoney>=0?C.green:C.red,fontSize:10,fontWeight:700}}>{freeMoney>=0?`CHF ${freeMoney.toLocaleString("de-CH")} frei`:`CHF ${Math.abs(freeMoney).toLocaleString("de-CH")} Defizit`}</div>
                </div>
              </div>
            </div>

            {/* Fixkosten */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:9}}>
              <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em"}}>Fixkosten</div>
              <SmallBtn onClick={()=>setShowFixedModal(true)} icon="plus" C={C}>Hinzufügen</SmallBtn>
            </div>
            {fixed.map(f=>(
              <div key={f.id} style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:11,padding:"11px 14px",marginBottom:7,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:32,height:32,borderRadius:9,background:"rgba(124,58,237,0.1)",border:"1px solid rgba(124,58,237,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name={f.icon} size={15} color={C.accent1} strokeWidth={1.5}/></div>
                  <div>
                    <div style={{color:C.textMain,fontSize:13,fontWeight:600}}>{f.name}</div>
                    <div style={{color:C.textMuted,fontSize:10}}>{f.freq&&f.freq!=="monthly"?`${FREQ_OPTS.find(o=>o.val===f.freq)?.label} · CHF ${f.originalAmount?.toLocaleString("de-CH")||""}`:""} monatlich</div>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <span style={{color:C.textMain,fontWeight:700,fontFamily:"monospace",fontSize:13}}>CHF {f.amount.toFixed(0)}</span>
                  <button onClick={()=>setFixed(fs=>fs.filter(x=>x.id!==f.id))} style={{background:"transparent",border:"none",cursor:"pointer"}}><Icon name="close" size={13} color={C.textMuted}/></button>
                </div>
              </div>
            ))}

            {/* Raten */}
            <div style={{marginTop:14,marginBottom:9,color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em"}}>Monatliche Raten</div>
            {debts.map(d=>(
              <div key={d.id} style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:11,padding:"11px 14px",marginBottom:7,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:32,height:32,borderRadius:9,background:`${d.color}15`,border:`1px solid ${d.color}30`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="debt" size={15} color={d.color} strokeWidth={1.5}/></div>
                  <div><div style={{color:C.textMain,fontSize:13,fontWeight:600}}>{d.name}</div><div style={{color:C.textMuted,fontSize:10}}>{d.interest}% Zins</div></div>
                </div>
                <span style={{color:C.red,fontWeight:700,fontFamily:"monospace",fontSize:13}}>CHF {d.monthly}</span>
              </div>
            ))}

            {/* Geplante Ausgaben */}
            <div style={{marginTop:14,display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:9}}>
              <div style={{color:"#f59e0b",fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",fontWeight:700,display:"flex",alignItems:"center",gap:5}}><Icon name="warning" size={11} color="#f59e0b"/>Geplante Ausgaben</div>
              <SmallBtn onClick={()=>setShowPlannedModal(true)} icon="plus" C={C}>Hinzufügen</SmallBtn>
            </div>
            <div style={{background:"rgba(245,158,11,0.06)",border:"1px solid rgba(245,158,11,0.15)",borderRadius:12,padding:"10px 14px",marginBottom:10,display:"flex",alignItems:"flex-start",gap:8}}>
              <Icon name="warning" size={13} color="#f59e0b" strokeWidth={1.5}/>
              <div style={{color:C.textSub,fontSize:11,lineHeight:1.5}}>Rechnungen die du erwartest aber noch nicht bezahlt hast. Werden sofort vom freien Budget abgezogen.</div>
            </div>
            {planned.filter(p=>!p.paid).map(p=>{
              const due=new Date(p.dueDate),daysLeft=Math.ceil((due-new Date())/(1000*60*60*24)),urgent=daysLeft<=3;
              return (
                <div key={p.id} style={{background:C.bgCard2,border:`1px solid ${urgent?"rgba(245,158,11,0.35)":C.border}`,borderRadius:11,padding:"11px 14px",marginBottom:7,display:"flex",alignItems:"center",gap:11}}>
                  <div style={{width:32,height:32,borderRadius:9,background:"rgba(245,158,11,0.1)",border:"1px solid rgba(245,158,11,0.2)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={p.icon} size={14} color="#f59e0b" strokeWidth={1.5}/></div>
                  <div style={{flex:1}}>
                    <div style={{color:C.textMain,fontSize:13,fontWeight:600}}>{p.name}</div>
                    <div style={{color:urgent?"#f59e0b":C.textMuted,fontSize:10,marginTop:1}}>
                      {urgent?`⚡ In ${daysLeft} Tagen fällig`:`Fällig ${due.toLocaleDateString("de-CH")}`}
                      {p.reminder&&p.reminder!=="none"&&<span style={{marginLeft:6,color:C.accent1}}>· 🔔 {p.reminder==="1"?"1 Tag":p.reminder==="3"?"3 Tage":"1 Woche"}</span>}
                    </div>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5}}>
                    <span style={{color:"#f59e0b",fontWeight:800,fontSize:13,fontFamily:"monospace"}}>-CHF {p.amount}</span>
                    <button onClick={()=>markPaid(p.id)} style={{background:"rgba(34,197,94,0.1)",border:"1px solid rgba(34,197,94,0.2)",borderRadius:6,padding:"3px 8px",color:C.green,fontSize:10,fontWeight:700,cursor:"pointer"}}>Bezahlt ✓</button>
                  </div>
                </div>
              );
            })}
            {planned.filter(p=>!p.paid).length===0&&(
              <div style={{textAlign:"center",padding:"16px 0",color:C.textMuted,fontSize:12}}>Keine ausstehenden Ausgaben</div>
            )}
            {planned.filter(p=>p.paid).length>0&&(
              <div style={{marginTop:8}}>
                <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:8}}>Bereits bezahlt</div>
                {planned.filter(p=>p.paid).map(p=>(
                  <div key={p.id} style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:11,padding:"9px 14px",marginBottom:6,display:"flex",alignItems:"center",gap:10,opacity:0.5}}>
                    <Icon name="check" size={13} color={C.green}/>
                    <div style={{flex:1,color:C.textSub,fontSize:12}}>{p.name}</div>
                    <div style={{color:C.textMuted,fontSize:12,fontFamily:"monospace",textDecoration:"line-through"}}>CHF {p.amount}</div>
                    <button onClick={()=>setPlanned(ps=>ps.filter(x=>x.id!==p.id))} style={{background:"transparent",border:"none",cursor:"pointer"}}><Icon name="close" size={12} color={C.textMuted}/></button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* GÖNNEN */}
        {tab===3&&(
          <div>
            <div style={{background:"linear-gradient(135deg,rgba(249,115,22,0.08),rgba(225,29,72,0.06),rgba(124,58,237,0.08))",border:"1px solid rgba(249,115,22,0.15)",borderRadius:18,padding:"20px",marginBottom:16,textAlign:"center",position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",inset:0,background:"radial-gradient(circle at 50% 0%,rgba(249,115,22,0.07),transparent 70%)"}}/>
              <div style={{display:"flex",justifyContent:"center",marginBottom:8}}><Icon name="star" size={28} color={C.orange} strokeWidth={1}/></div>
              <div style={{color:C.textMain,fontWeight:800,fontSize:15,marginBottom:4}}>Schulden & trotzdem leben</div>
              <div style={{color:C.textSub,fontSize:12,lineHeight:1.6}}>Plane kleine Freuden. Die App zeigt dir<br/>wann du dir etwas gönnen kannst.</div>
              {totalWish>0&&<div style={{marginTop:12,background:"rgba(249,115,22,0.08)",border:"1px solid rgba(249,115,22,0.18)",borderRadius:10,padding:"7px 14px",display:"inline-flex",alignItems:"center",gap:6}}><Icon name="piggy" size={13} color={C.orange}/><span style={{color:C.orange,fontWeight:700,fontSize:12}}>CHF {totalWish}/Mt. reserviert</span></div>}
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:13}}>
              <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",display:"flex",alignItems:"center",gap:5}}><Icon name="wish" size={11} color={C.textMuted}/>{wishes.length} Wünsche</div>
              <SmallBtn onClick={()=>setShowWishModal(true)} icon="plus" C={C}>Wunsch hinzufügen</SmallBtn>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {wishes.map(w=><WishCard key={w.id} wish={w} onDelete={id=>setWishes(ws=>ws.filter(x=>x.id!==id))} onDeposit={id=>{setDepositId(id);setDepositAmt("");}} C={C}/>)}
            </div>
            {wishes.length===0&&<div style={{textAlign:"center",padding:"48px 0"}}><div style={{display:"flex",justifyContent:"center",marginBottom:12}}><Icon name="star" size={40} color={C.textMuted} strokeWidth={1}/></div><div style={{fontWeight:700,color:C.textMain,marginBottom:6}}>Noch keine Wünsche</div><div style={{color:C.textMuted,fontSize:12}}>Du verdienst auch Freude — trotz Schulden.</div></div>}
          </div>
        )}

        {/* KALENDER */}
        {tab===4&&<CalendarTab C={C} debts={debts} fixed={fixed} wishes={wishes} planned={planned} income={income}/>}
      </div>

      {/* MODALS */}
      {showDebtModal&&<Modal title="Rate hinzufügen" onClose={()=>setShowDebtModal(false)} C={C}>
        <Field label="Name" value={newDebt.name} onChange={v=>setNewDebt(d=>({...d,name:v}))} C={C}/>
        <Field label="Gesamtbetrag" value={newDebt.total} onChange={v=>setNewDebt(d=>({...d,total:v}))} type="number" prefix="CHF" C={C}/>
        <Field label="Monatliche Rate" value={newDebt.monthly} onChange={v=>setNewDebt(d=>({...d,monthly:v}))} type="number" prefix="CHF" C={C}/>
        <Field label="Zinssatz" value={newDebt.interest} onChange={v=>setNewDebt(d=>({...d,interest:v}))} type="number" prefix="%" C={C}/>
        <DayPicker label="Fällig am" value={newDebt.dueDay} onChange={v=>setNewDebt(d=>({...d,dueDay:v}))} C={C}/>
        <PrimaryBtn onClick={addDebt} C={C}>Schuld hinzufügen</PrimaryBtn>
      </Modal>}

      {showFixedModal&&(
        <Modal title="Fixkosten hinzufügen" onClose={()=>setShowFixedModal(false)} C={C}>
          <Field label="Bezeichnung" value={newFixed.name} onChange={v=>setNewFixed(f=>({...f,name:v}))} C={C}/>
          <Field label="Betrag" value={newFixed.amount} onChange={v=>setNewFixed(f=>({...f,amount:v}))} type="number" prefix="CHF" C={C}/>
          <div style={{marginBottom:14}}>
            <div style={{color:C.textMuted,fontSize:10,marginBottom:8,fontWeight:600,letterSpacing:"0.07em",textTransform:"uppercase"}}>Zahlungsfrequenz</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              {FREQ_OPTS.map(opt=>{
                const active=newFixed.freq===opt.val;
                const monthly=newFixed.amount?(parseFloat(newFixed.amount)/opt.divisor).toFixed(2):null;
                return <button key={opt.val} onClick={()=>setNewFixed(f=>({...f,freq:opt.val}))} style={{background:active?"rgba(124,58,237,0.15)":C.inputBg,border:`1.5px solid ${active?C.accent1:C.border}`,borderRadius:10,padding:"9px 11px",cursor:"pointer",textAlign:"left",transition:"all 0.15s"}}><div style={{color:active?C.textMain:C.textSub,fontSize:12,fontWeight:active?700:500}}>{opt.label}</div>{monthly&&<div style={{color:active?C.accent1:C.textMuted,fontSize:10,marginTop:2}}>= CHF {monthly}/Mt.</div>}</button>;
              })}
            </div>
          </div>
          <IconPicker icons={FIXED_ICONS} selected={newFixed.icon} onSelect={k=>setNewFixed(f=>({...f,icon:k}))} accentColor={C.accent1} C={C}/>
          <DayPicker label="Zahltag des Monats" value={newFixed.dueDay} onChange={v=>setNewFixed(f=>({...f,dueDay:v}))} C={C}/>
          <PrimaryBtn onClick={addFixed} C={C}>Fixkosten speichern</PrimaryBtn>
        </Modal>
      )}

      {showWishModal&&(
        <Modal title="Wunsch hinzufügen" onClose={()=>setShowWishModal(false)} C={C}>
          <Field label="Was wünschst du dir?" value={newWish.name} onChange={v=>setNewWish(w=>({...w,name:v}))} C={C}/>
          <Field label="Zielbetrag" value={newWish.goal} onChange={v=>setNewWish(w=>({...w,goal:v}))} type="number" prefix="CHF" C={C}/>
          <Field label="Monatlich sparen" value={newWish.monthly} onChange={v=>setNewWish(w=>({...w,monthly:v}))} type="number" prefix="CHF" C={C}/>
          {newWish.goal&&newWish.monthly&&+newWish.monthly>0&&<div style={{background:"rgba(249,115,22,0.08)",border:"1px solid rgba(249,115,22,0.18)",borderRadius:10,padding:"10px 13px",marginBottom:14,display:"flex",alignItems:"center",gap:8}}><Icon name="calendar" size={14} color={C.orange}/><span style={{color:C.orange,fontSize:12,fontWeight:700}}>In {Math.ceil(+newWish.goal/+newWish.monthly)} Monaten erreichst du diesen Wunsch</span></div>}
          <IconPicker icons={WISH_ICONS} selected={newWish.icon} onSelect={k=>setNewWish(w=>({...w,icon:k}))} accentColor={C.orange} C={C}/>
          <PrimaryBtn onClick={addWish} gradient={C.gradWish} C={C}>Wunsch speichern</PrimaryBtn>
        </Modal>
      )}

      {showPlannedModal&&(
        <Modal title="Geplante Ausgabe" onClose={()=>setShowPlannedModal(false)} C={C}>
          <div style={{color:C.textSub,fontSize:12,marginBottom:16,lineHeight:1.6,background:"rgba(245,158,11,0.06)",border:"1px solid rgba(245,158,11,0.15)",borderRadius:10,padding:"10px 12px",display:"flex",gap:8,alignItems:"flex-start"}}><Icon name="warning" size={13} color="#f59e0b" strokeWidth={1.5}/><span>Der Betrag wird <strong style={{color:"#f59e0b"}}>sofort vom freien Budget abgezogen</strong>.</span></div>
          <Field label="Bezeichnung" value={newPlanned.name} onChange={v=>setNewPlanned(p=>({...p,name:v}))} C={C}/>
          <Field label="Betrag" value={newPlanned.amount} onChange={v=>setNewPlanned(p=>({...p,amount:v}))} type="number" prefix="CHF" C={C}/>
          <Field label="Fällig am" value={newPlanned.dueDate} onChange={v=>setNewPlanned(p=>({...p,dueDate:v}))} type="date" C={C}/>
          <div style={{marginBottom:16}}>
            <div style={{color:C.textMuted,fontSize:10,marginBottom:8,fontWeight:600,letterSpacing:"0.07em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:5}}><Icon name="calendar" size={11} color={C.textMuted}/>Erinnerung</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              {[{val:"none",label:"🔕 Keine",sub:"Keine Erinnerung"},{val:"1",label:"🔔 1 Tag",sub:"1 Tag vorher"},{val:"3",label:"🔔 3 Tage",sub:"3 Tage vorher"},{val:"7",label:"🔔 1 Woche",sub:"7 Tage vorher"}].map(opt=>{
                const active=newPlanned.reminder===opt.val;
                return <button key={opt.val} onClick={()=>setNewPlanned(p=>({...p,reminder:opt.val}))} style={{background:active?"rgba(124,58,237,0.15)":C.inputBg,border:`1.5px solid ${active?C.accent1:C.border}`,borderRadius:10,padding:"9px 10px",cursor:"pointer",textAlign:"left",transition:"all 0.15s"}}><div style={{color:active?C.textMain:C.textSub,fontSize:12,fontWeight:active?700:500}}>{opt.label}</div><div style={{color:C.textMuted,fontSize:10,marginTop:1}}>{opt.sub}</div></button>;
              })}
            </div>
          </div>
          <IconPicker icons={FIXED_ICONS} selected={newPlanned.icon} onSelect={k=>setNewPlanned(p=>({...p,icon:k}))} accentColor="#f59e0b" C={C}/>
          <PrimaryBtn onClick={addPlanned} gradient="linear-gradient(135deg,#f59e0b,#f97316)" C={C}>Ausgabe planen</PrimaryBtn>
        </Modal>
      )}

      {depositId&&(
        <Modal title="Einzahlen" onClose={()=>setDepositId(null)} C={C}>
          {(()=>{const w=wishes.find(x=>x.id===depositId);return w?(
            <div>
              <div style={{textAlign:"center",marginBottom:20}}>
                <div style={{display:"flex",justifyContent:"center",marginBottom:8}}><div style={{width:52,height:52,borderRadius:14,background:`${w.color}18`,border:`1px solid ${w.color}33`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name={w.icon} size={26} color={w.color} strokeWidth={1.5}/></div></div>
                <div style={{color:C.textMain,fontWeight:700,fontSize:15}}>{w.name}</div>
                <div style={{color:C.textMuted,fontSize:12,marginTop:4}}>CHF {w.saved.toLocaleString("de-CH")} / CHF {w.goal.toLocaleString("de-CH")}</div>
                <div style={{marginTop:10}}><Bar percent={(w.saved/w.goal)*100} color={w.color} h={4} glow={false} C={C}/></div>
              </div>
              <Field label="Betrag einzahlen" value={depositAmt} onChange={setDepositAmt} type="number" prefix="CHF" C={C}/>
              <PrimaryBtn onClick={doDeposit} C={C}>Einzahlen</PrimaryBtn>
            </div>
          ):null;})()}
        </Modal>
      )}

      {/* ── JAHRESRECHNUNG ── */}
      {showJahresrechnung&&(()=>{
        const months=["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
        const yearlyIncome=income*12;
        const yearlyFixed=totalFixed*12;
        const yearlyDebt=totalMonthlyDebt*12;
        const yearlyWish=totalWish*12;
        const yearlyTotal=yearlyFixed+yearlyDebt+yearlyWish;
        const yearlyFree=(freeMoney+totalWish)*12;
        const cats=[
          {label:"Miete & Fixkosten",amount:yearlyFixed,color:C.accent1,icon:"home",pct:(yearlyFixed/yearlyIncome)*100},
          {label:"Schulden-Raten",amount:yearlyDebt,color:C.red,icon:"debt",pct:(yearlyDebt/yearlyIncome)*100},
          {label:"Wunsch-Sparpläne",amount:yearlyWish,color:C.orange,icon:"wish",pct:(yearlyWish/yearlyIncome)*100},
        ];
        return (
          <div style={{position:"fixed",inset:0,zIndex:140,background:C.bg,overflowY:"auto",paddingBottom:40}}>
            <div style={{position:"sticky",top:0,background:C.settingsBg,backdropFilter:"blur(16px)",borderBottom:`1px solid ${C.border}`,padding:"18px 20px",zIndex:10,display:"flex",alignItems:"center",gap:14}}>
              <button onClick={()=>setShowJahresrechnung(false)} style={{background:"rgba(255,255,255,0.05)",border:`1px solid ${C.border}`,borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
                <Icon name="back" size={16} color={C.textSub}/>
              </button>
              <div>
                <div style={{color:C.textMain,fontWeight:800,fontSize:18,letterSpacing:"-0.02em"}}>Jahresrechnung</div>
                <div style={{color:C.textMuted,fontSize:10,marginTop:1}}>Hochrechnung basierend auf deinen Daten</div>
              </div>
            </div>
            <div style={{padding:"20px"}}>
              {/* Hero summary */}
              <div style={{background:"linear-gradient(135deg,rgba(124,58,237,0.08),rgba(29,78,216,0.06))",border:`1px solid rgba(124,58,237,0.18)`,borderRadius:20,padding:"22px",marginBottom:18,textAlign:"center",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",inset:0,background:"radial-gradient(circle at 50% 0%,rgba(124,58,237,0.08),transparent 70%)"}}/>
                <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:6}}>Gesamteinnahmen {new Date().getFullYear()}</div>
                <div style={{fontSize:36,fontWeight:900,fontFamily:"monospace",background:C.gradText,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>CHF {yearlyIncome.toLocaleString("de-CH")}</div>
                <div style={{color:C.textMuted,fontSize:12,marginTop:6}}>CHF {income.toLocaleString("de-CH")} × 12 Monate</div>
                <div style={{marginTop:16,display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  <div style={{background:"rgba(225,29,72,0.08)",border:"1px solid rgba(225,29,72,0.18)",borderRadius:12,padding:"12px"}}>
                    <div style={{color:C.textMuted,fontSize:9,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:4}}>Gesamtausgaben</div>
                    <div style={{color:C.red,fontWeight:800,fontSize:17,fontFamily:"monospace"}}>CHF {yearlyTotal.toLocaleString("de-CH")}</div>
                  </div>
                  <div style={{background:"rgba(34,197,94,0.08)",border:"1px solid rgba(34,197,94,0.18)",borderRadius:12,padding:"12px"}}>
                    <div style={{color:C.textMuted,fontSize:9,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:4}}>Jährlich frei</div>
                    <div style={{color:C.green,fontWeight:800,fontSize:17,fontFamily:"monospace"}}>CHF {Math.max(yearlyFree,0).toLocaleString("de-CH")}</div>
                  </div>
                </div>
              </div>

              {/* Einnahmen */}
              <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>Einnahmen</div>
              <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px",marginBottom:18}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:36,height:36,borderRadius:10,background:"rgba(34,197,94,0.1)",border:"1px solid rgba(34,197,94,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="trend" size={16} color={C.green}/></div>
                    <div><div style={{color:C.textMain,fontWeight:700,fontSize:14}}>Monatslohn</div><div style={{color:C.textMuted,fontSize:11}}>× 12 Monate</div></div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{color:C.green,fontWeight:800,fontSize:16,fontFamily:"monospace"}}>CHF {yearlyIncome.toLocaleString("de-CH")}</div>
                    <div style={{color:C.textMuted,fontSize:10}}>CHF {income.toLocaleString("de-CH")}/Mt.</div>
                  </div>
                </div>
                <div style={{background:C.border,borderRadius:99,overflow:"hidden",height:5}}>
                  <div style={{width:"100%",height:"100%",background:C.green,borderRadius:99}}/>
                </div>
              </div>

              {/* Ausgaben nach Kategorie */}
              <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>Ausgaben nach Kategorie</div>
              {cats.map(cat=>(
                <div key={cat.label} style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px",marginBottom:10}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <div style={{width:36,height:36,borderRadius:10,background:`${cat.color}15`,border:`1px solid ${cat.color}30`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name={cat.icon} size={16} color={cat.color} strokeWidth={1.5}/></div>
                      <div><div style={{color:C.textMain,fontWeight:700,fontSize:14}}>{cat.label}</div><div style={{color:C.textMuted,fontSize:11}}>{cat.pct.toFixed(1)}% des Einkommens</div></div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{color:cat.color,fontWeight:800,fontSize:15,fontFamily:"monospace"}}>CHF {cat.amount.toLocaleString("de-CH")}</div>
                      <div style={{color:C.textMuted,fontSize:10}}>CHF {(cat.amount/12).toFixed(0)}/Mt.</div>
                    </div>
                  </div>
                  <div style={{background:C.border,borderRadius:99,overflow:"hidden",height:5}}><div style={{width:`${Math.min(cat.pct,100)}%`,height:"100%",background:cat.color,borderRadius:99,transition:"width 1s"}}/></div>
                </div>
              ))}

              {/* Monatsübersicht */}
              <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10,marginTop:8}}>Monat-für-Monat Hochrechnung</div>
              <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px"}}>
                {months.map((m,i)=>{
                  const mInc=income,mOut=totalCommitted+totalWish,mFree=mInc-mOut;
                  const barW=Math.min((mOut/mInc)*100,100);
                  return (
                    <div key={m} style={{marginBottom:i<11?12:0}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                        <span style={{color:C.textSub,fontSize:12,fontWeight:600,width:30}}>{m}</span>
                        <div style={{flex:1,margin:"0 10px",background:C.border,borderRadius:99,overflow:"hidden",height:4}}>
                          <div style={{width:`${barW}%`,height:"100%",background:`linear-gradient(90deg,${C.red},${C.accent1})`,borderRadius:99}}/>
                        </div>
                        <span style={{color:mFree>=0?C.green:C.red,fontSize:11,fontWeight:700,fontFamily:"monospace",width:60,textAlign:"right"}}>+{mFree.toLocaleString("de-CH")}</span>
                      </div>
                    </div>
                  );
                })}
                <div style={{marginTop:14,paddingTop:12,borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between"}}>
                  <span style={{color:C.textSub,fontSize:12,fontWeight:700}}>Jahresüberschuss</span>
                  <span style={{color:C.green,fontWeight:900,fontSize:14,fontFamily:"monospace"}}>CHF {Math.max(yearlyFree,0).toLocaleString("de-CH")}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── SCHULDEN-STRATEGIE ── */}
      {showStrategie&&(
        <div style={{position:"fixed",inset:0,zIndex:140,background:C.bg,overflowY:"auto",paddingBottom:40}}>
          <div style={{position:"sticky",top:0,background:C.settingsBg,backdropFilter:"blur(16px)",borderBottom:`1px solid ${C.border}`,padding:"18px 20px",zIndex:10,display:"flex",alignItems:"center",gap:14}}>
            <button onClick={()=>setShowStrategie(false)} style={{background:"rgba(255,255,255,0.05)",border:`1px solid ${C.border}`,borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}><Icon name="back" size={16} color={C.textSub}/></button>
            <div><div style={{color:C.textMain,fontWeight:800,fontSize:18,letterSpacing:"-0.02em"}}>Schulden-Strategie</div><div style={{color:C.textMuted,fontSize:10,marginTop:1}}>Welche Methode passt zu dir?</div></div>
          </div>
          <div style={{padding:"20px"}}>
            {/* Intro */}
            <div style={{background:`rgba(124,58,237,0.06)`,border:`1px solid rgba(124,58,237,0.15)`,borderRadius:14,padding:"14px 16px",marginBottom:20,display:"flex",gap:10}}>
              <Icon name="target" size={16} color={C.accent1} strokeWidth={1.5}/>
              <div style={{color:C.textSub,fontSize:12,lineHeight:1.6}}>Du hast <strong style={{color:C.textMain}}>CHF {totalDebt.toLocaleString("de-CH")}</strong> Gesamtschulden auf <strong style={{color:C.textMain}}>{debts.length} Positionen</strong>. Beide Methoden bringen dich ans Ziel — die Frage ist wie.</div>
            </div>
            {/* Schneeball */}
            <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:16,padding:"20px",marginBottom:14}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                <div style={{width:44,height:44,borderRadius:12,background:"rgba(29,78,216,0.1)",border:"1px solid rgba(29,78,216,0.25)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name="trend" size={20} color={C.blue} strokeWidth={1.5}/></div>
                <div><div style={{color:C.textMain,fontWeight:800,fontSize:16}}>❄️ Schneeball-Methode</div><div style={{color:C.textMuted,fontSize:11,marginTop:2}}>Kleinste Schuld zuerst</div></div>
              </div>
              <div style={{color:C.textSub,fontSize:13,lineHeight:1.7,marginBottom:14}}>Du zahlst die <strong style={{color:C.textMain}}>kleinste Schuld zuerst</strong> ab — egal wie hoch der Zinssatz ist. Sobald eine Schuld weg ist, rollst du die Rate auf die nächste.</div>
              <div style={{background:`rgba(29,78,216,0.06)`,borderRadius:10,padding:"12px 14px",marginBottom:12}}>
                <div style={{color:C.blue,fontWeight:700,fontSize:12,marginBottom:6}}>✓ Vorteile</div>
                {["Schnelle erste Erfolge — motiviert","Weniger offene Positionen","Psychologisch einfacher"].map(t=><div key={t} style={{color:C.textSub,fontSize:12,marginBottom:3}}>· {t}</div>)}
              </div>
              <div style={{color:C.textMuted,fontSize:11}}>⚠ Zahlt evtl. mehr Zinsen insgesamt</div>
              {debts.length>0&&<div style={{marginTop:14,paddingTop:14,borderTop:`1px solid ${C.border}`}}>
                <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:8}}>Deine Reihenfolge</div>
                {[...debts].sort((a,b)=>a.remaining-b.remaining).map((d,i)=>(
                  <div key={d.id} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                    <div style={{width:22,height:22,borderRadius:6,background:`${C.blue}20`,border:`1px solid ${C.blue}40`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:C.blue,flexShrink:0}}>{i+1}</div>
                    <div style={{flex:1}}><div style={{color:C.textMain,fontSize:12,fontWeight:600}}>{d.name}</div></div>
                    <div style={{color:C.textMuted,fontSize:11,fontFamily:"monospace"}}>CHF {d.remaining.toLocaleString("de-CH")}</div>
                  </div>
                ))}
              </div>}
            </div>
            {/* Lawine */}
            <div style={{background:C.bgCard2,border:`1px solid ${C.border}`,borderRadius:16,padding:"20px"}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                <div style={{width:44,height:44,borderRadius:12,background:"rgba(225,29,72,0.1)",border:"1px solid rgba(225,29,72,0.25)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name="warning" size={20} color={C.red} strokeWidth={1.5}/></div>
                <div><div style={{color:C.textMain,fontWeight:800,fontSize:16}}>🏔 Lawinen-Methode</div><div style={{color:C.textMuted,fontSize:11,marginTop:2}}>Höchster Zinssatz zuerst</div></div>
              </div>
              <div style={{color:C.textSub,fontSize:13,lineHeight:1.7,marginBottom:14}}>Du zahlst die Schuld mit dem <strong style={{color:C.textMain}}>höchsten Zinssatz zuerst</strong> ab. Das spart am meisten Geld — aber dauert länger bis zum ersten Erfolg.</div>
              <div style={{background:"rgba(225,29,72,0.06)",borderRadius:10,padding:"12px 14px",marginBottom:12}}>
                <div style={{color:C.red,fontWeight:700,fontSize:12,marginBottom:6}}>✓ Vorteile</div>
                {["Spart am meisten Zinsen","Mathematisch optimal","Kürzere Gesamtlaufzeit"].map(t=><div key={t} style={{color:C.textSub,fontSize:12,marginBottom:3}}>· {t}</div>)}
              </div>
              <div style={{color:C.textMuted,fontSize:11}}>⚠ Erste Erfolge lassen länger auf sich warten</div>
              {debts.length>0&&<div style={{marginTop:14,paddingTop:14,borderTop:`1px solid ${C.border}`}}>
                <div style={{color:C.textMuted,fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:8}}>Deine Reihenfolge</div>
                {[...debts].sort((a,b)=>b.interest-a.interest).map((d,i)=>(
                  <div key={d.id} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                    <div style={{width:22,height:22,borderRadius:6,background:`${C.red}20`,border:`1px solid ${C.red}40`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:C.red,flexShrink:0}}>{i+1}</div>
                    <div style={{flex:1}}><div style={{color:C.textMain,fontSize:12,fontWeight:600}}>{d.name}</div></div>
                    <div style={{color:C.textMuted,fontSize:11,fontFamily:"monospace"}}>{d.interest}%</div>
                  </div>
                ))}
              </div>}
            </div>
          </div>
        </div>
      )}

      {/* ── HILFE & FAQ ── */}
      {showFaq&&(
        <div style={{position:"fixed",inset:0,zIndex:140,background:C.bg,overflowY:"auto",paddingBottom:40}}>
          <div style={{position:"sticky",top:0,background:C.settingsBg,backdropFilter:"blur(16px)",borderBottom:`1px solid ${C.border}`,padding:"18px 20px",zIndex:10,display:"flex",alignItems:"center",gap:14}}>
            <button onClick={()=>setShowFaq(false)} style={{background:"rgba(255,255,255,0.05)",border:`1px solid ${C.border}`,borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}><Icon name="back" size={16} color={C.textSub}/></button>
            <div><div style={{color:C.textMain,fontWeight:800,fontSize:18,letterSpacing:"-0.02em"}}>Hilfe & FAQ</div><div style={{color:C.textMuted,fontSize:10,marginTop:1}}>Häufige Fragen & Tipps</div></div>
          </div>
          <div style={{padding:"20px"}}>
            {[
              {q:"Was bedeutet 'Wirklich frei'?",a:"Das ist dein echtes verfügbares Geld nach ALLEN Abzügen: Fixkosten, Schulden-Raten, Wunsch-Sparpläne und geplante Ausgaben. Nicht was du verdienst — was wirklich übrig bleibt."},
              {q:"Was sind geplante Ausgaben?",a:"Rechnungen die du heute erhältst, aber erst in 2-4 Wochen bezahlst. Wichtig: Nulllinie zieht sie sofort vom freien Budget ab, damit du kein Geld doppelt einplanst."},
              {q:"Wie funktioniert die Zahlungsfrequenz?",a:"Du kannst Fixkosten als jährlich, quartalsweise oder halbjährlich eingeben. Nulllinie rechnet automatisch den monatlichen Anteil aus — so siehst du immer was ein Monat wirklich kostet."},
              {q:"Was ist der Unterschied zwischen Schneeball und Lawine?",a:"Schneeball: kleinste Schuld zuerst → schnelle Erfolgserlebnisse. Lawine: höchster Zinssatz zuerst → spart mehr Geld. Beide funktionieren — wähle was dich motivierter hält."},
              {q:"Wo werden meine Daten gespeichert?",a:"Nur auf deinem Gerät, im Browser-Speicher (localStorage). Keine Cloud, kein Server, keine Registrierung. Deine Daten gehen nirgendwo hin."},
              {q:"Was passiert wenn ich den Browser-Cache leere?",a:"Die Daten gehen verloren. Ein Export-Feature (PDF/CSV) ist in Planung. Bis dahin: Screenshot machen oder Notizen führen."},
              {q:"Kann ich mehrere Konten verwalten?",a:"Noch nicht — aber Multi-Konto-Unterstützung ist für eine spätere Version geplant."},
            ].map((faq,i)=>(
              <FaqItem key={i} q={faq.q} a={faq.a} C={C}/>
            ))}
            <div style={{background:`rgba(124,58,237,0.06)`,border:`1px solid rgba(124,58,237,0.15)`,borderRadius:14,padding:"16px",marginTop:8,textAlign:"center"}}>
              <div style={{color:C.accent1,fontWeight:700,fontSize:13,marginBottom:6}}>💜 Nulllinie ist in Entwicklung</div>
              <div style={{color:C.textSub,fontSize:12,lineHeight:1.6}}>Wir bauen die App die wir selbst gebraucht hätten. Feedback ist willkommen.</div>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM NAV */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,zIndex:50,background:C.navBg,backdropFilter:"blur(20px)",borderTop:`1px solid ${C.border}`,display:"flex",alignItems:"stretch"}}>
        {TABS.map((t,i)=>{
          const active=tab===i,isWish=i===3;
          const activeColor=isWish?C.orange:C.accent1;
          return (
            <button key={t.label} onClick={()=>setTab(i)} style={{flex:1,padding:"10px 4px 12px",border:"none",cursor:"pointer",background:"transparent",display:"flex",flexDirection:"column",alignItems:"center",gap:4,position:"relative",transition:"opacity 0.15s"}}>
              {active&&<div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:32,height:2,borderRadius:99,background:isWish?C.gradWish:C.gradBtn,boxShadow:`0 0 10px ${activeColor}99`}}/>}
              <div style={{width:38,height:28,borderRadius:10,background:active?`${activeColor}18`:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"background 0.2s"}}>
                <Icon name={t.icon} size={18} color={active?activeColor:C.textMuted} strokeWidth={active?2:1.5}/>
              </div>
              <span style={{fontSize:10,fontWeight:active?700:400,color:active?activeColor:C.textMuted,transition:"color 0.2s"}}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
