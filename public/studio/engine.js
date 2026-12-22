const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>Math.round(n).toLocaleString("en-US");

/* Reporting ranges apply to weekly sample observations, inclusively. */
const REPORT_DATES=Array.from({length:12},(_,i)=>{const d=new Date(Date.UTC(2026,8,8+i*7));return d.toISOString().slice(0,10);});
function reportIndices(){return REPORT_DATES.map((d,i)=>i).filter(i=>REPORT_DATES[i]>=S.dateFrom&&REPORT_DATES[i]<=S.dateTo);}
function reportValues(values){return reportIndices().map(i=>values[i]);}
function reportLabels(){return reportIndices().map(i=>WK[i]);}
function reportTotal(values){return reportValues(values).reduce((a,b)=>a+b,0);}
function reportingControl(){return '<span id="studio-date-filter"></span>';}

/* ---------- Data (illustrative) ---------- */
const WK=["Sep 8","Sep 15","Sep 22","Sep 29","Oct 6","Oct 13","Oct 20","Oct 27","Nov 3","Nov 10","Nov 17","Nov 24"];
const BASE={clk:[300,320,310,335,330,318,360,298,305,340,352,348],imp:[9000,9300,9100,9800,9600,9300,10400,8800,9000,9900,10200,10100]};
const TYPE={Social:{c:"#b4521c",bg:"#fdeee3",label:"Social post",ic:"<svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='4' width='18' height='13' rx='4'/><path d='M8 21l4-4 4 4'/></svg>",desc:"Posts for Instagram, Facebook and LinkedIn"},Google:{c:"var(--studio-primary)",bg:"#e3f3ea",label:"Google post",ic:"<svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><path d='M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z'/><circle cx='12' cy='9.5' r='2.5'/></svg>",desc:"Short updates on your Google listing"},Landing:{c:"var(--studio-primary)",bg:"#e0f0f1",label:"Landing page",ic:"<svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='4' width='18' height='16' rx='3'/><path d='M3 9h18M9 9v11'/></svg>",desc:"A focused page for one service"},Blog:{c:"#8a6417",bg:"#f7ecd0",label:"Blog article",ic:"<svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><path d='M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z'/><path d='M4 19V5'/></svg>",desc:"Helpful articles for your website"},Video:{c:"#a33c2a",bg:"#fbe6e1",label:"Video post",ic:"<svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='6' width='13' height='12' rx='3'/><path d='M16 10l5-3v10l-5-3'/></svg>",desc:"Reels, Shorts and TikTok"}};
const STG={draft:["Draft","t-mut"],review:["Awaiting approval","t-warn"],scheduled:["Scheduled","t-info"],published:["Published","t-teal"],failed:["Failed","t-bad"]};
const CLINICS=[
  {id:"hd",name:"Harbor Dental",web:"harbordental.com",phone:"(415) 555-0100",hours:"Mon to Fri, 8am to 6pm",k:1,services:["Invisalign","Dental implants","Teeth whitening","Emergency care"],tone:"Friendly and welcoming",avoid:["guaranteed","painless","cheapest"],palette:[["#0d2b33","Deep harbour"],["#135766","Teal"],["#ec7b3b","Orange"],["#8fae9a","Sage"],["#f6f2ea","Cream"]]},
  {id:"ms",name:"Maple Smiles",web:"maplesmiles.com",phone:"(503) 555-0108",hours:"Tue to Sat, 9am to 5pm",k:.45,services:["Family dentistry","Cosmetic bonding","Kids checkups"],tone:"Warm and familiar",avoid:["best in town","fastest"],palette:[["#2f4a3a","Forest"],["#8fae9a","Sage"],["#e7e1c8","Linen"],["#b07d4f","Walnut"]]},
  {id:"bo",name:"Bay Orthodontics",web:"bayortho.com",phone:"(206) 555-0190",hours:"Mon to Thu, 8am to 5pm",k:.7,services:["Braces","Clear aligners","Retainers"],tone:"Professional and clear",avoid:["instant results","guaranteed"],palette:[["#1d3d4f","Slate"],["#5e8fa3","Harbour blue"],["#dbeaf0","Mist"],["#e08e5b","Apricot"]]}
];
let BRANCHES=[
  {id:"dt",c:"hd",name:"Downtown",addr:"1180 Main St, Harbor City",phone:"(415) 555-0142",web:"harbordental.com/downtown",share:.6,health:84,pos:22.9,pages:320,idx:88,speed:88,acc:{gbp:1,fb:1,ig:1},hours:"Mon to Fri, 8am to 6pm",bc:"var(--studio-primary)"},
  {id:"ws",c:"hd",name:"Westside",addr:"42 Pine Ave, Harbor City",phone:"(415) 555-0177",web:"harbordental.com/westside",share:.4,health:76,pos:25.0,pages:280,idx:92,speed:84,acc:{gbp:1,fb:1,ig:0},hours:"Tue to Sat, 9am to 5pm",bc:"#f26a2e"},
  {id:"ms",c:"ms",name:"Oakridge",addr:"7 Maple Rd, Oakridge",phone:"(503) 555-0108",web:"maplesmiles.com",share:1,health:67,pos:31.2,pages:140,idx:83,speed:79,acc:{gbp:0,fb:1,ig:1},hours:"Tue to Sat, 9am to 5pm",bc:"#8fd4ad"},
  {id:"bo",c:"bo",name:"Seaview",addr:"210 Bay St, Seaview",phone:"(206) 555-0190",web:"bayortho.com",share:1,health:91,pos:14.8,pages:210,idx:97,speed:93,acc:{gbp:1,fb:0,ig:1},hours:"Mon to Thu, 8am to 5pm",bc:"var(--studio-primary)"}
];
const ISS=[
  {id:1,b:"dt",sev:"high",st:"new",t:"Two implant pages are hidden from Google",why:"Most implant enquiries come through these pages. While hidden, people searching for implants cannot find them.",next:"A developer removes the hidden setting, then asks Google to visit the pages again.",tech:"Robots meta tag set to noindex on 2 URLs"},
  {id:2,b:"ws",sev:"med",st:"new",t:"Two service pages load slowly on phones",why:"Most patients search from a phone, and slow pages are often left before the booking button appears.",next:"Compress the large images on these pages. Studio can do this after you approve.",tech:"Mobile load time 4.1 s (target under 2.5 s)"},
  {id:3,b:"ms",sev:"high",st:"new",t:"Google reports errors on 2 pages",why:"Google cannot read these pages properly, so they may drop out of results.",next:"Ask your developer to check the two pages Google listed.",tech:"Crawl errors: 2 URLs returned 404"},
  {id:4,b:"bo",sev:"med",st:"new",t:"41 new pages are waiting for Google to visit",why:"New treatment pages cannot appear in search until Google knows they exist.",next:"Send the updated page list so Google can read all 41 pages.",tech:"Sitemap last sent 14 Nov"},
  {id:5,b:"ws",sev:"med",st:"progress",t:"Visits to the Invisalign page fell by almost half",why:"Fewer people reach this page from search, which can mean fewer consultation requests.",next:"We are watching this page and will flag it again if the drop continues.",tech:"Clicks down 46% vs the 4-week average"},
  {id:6,b:"dt",sev:"low",st:"progress",t:"Six team photos are missing descriptions",why:"Screen readers and image search cannot describe these photos.",next:"Descriptions are being added. We will re-check the page afterwards.",tech:"6 images without alt text"},
  {id:7,b:"ms",sev:"low",st:"done",t:"Image descriptions added to the team page",why:"Now visitors who use screen readers can understand the photos.",next:"Resolved on 25 Nov and re-checked.",tech:"Descriptions added to 6 images"}
];
const ACT=[["ok","Updated 6 image descriptions","Downtown · completed 25 Nov"],["info","Watching Invisalign traffic","Westside · since 24 Nov"],["rec","Add a booking button to the implant page","Recommendation · Harbor Dental"],["warn","Approve the page list for Seaview","Waiting for you"],["bad","Page list send failed for Oakridge","Failed · retry or ask your developer"]];
const ACTTAG={ok:["Automated","t-ok"],info:["Monitoring","t-info"],rec:["Recommendation","t-or"],warn:["Needs you","t-warn"],bad:["Failed","t-bad"]};
let CON=[
  {id:1,type:"Social",b:"dt",t:"A healthier smile starts here",st:"review",date:"Dec 9",time:"10:00",ch:"Instagram"},
  {id:2,type:"Blog",b:"ws",t:"What to expect at an implant consultation",st:"draft",date:"Dec 11",time:"09:00",ch:"Website"},
  {id:3,type:"Google",b:"dt",t:"Holiday hours",st:"scheduled",date:"Dec 12",time:"08:30",ch:"Google Business"},
  {id:4,type:"Social",b:"bo",t:"Free consultation week",st:"scheduled",date:"Dec 14",time:"09:00",ch:"Instagram"},
  {id:5,type:"Landing",b:"dt",t:"Invisalign for busy professionals",st:"review",date:"Dec 15",time:"09:00",ch:"Website"},
  {id:6,type:"Social",b:"ms",t:"Family dental month",st:"published",date:"Nov 28",time:"12:00",ch:"Facebook"},
  {id:7,type:"Google",b:"ws",t:"Winter smile tips",st:"published",date:"Nov 25",time:"10:00",ch:"Google Business"},
  {id:8,type:"Social",b:"ms",t:"Holiday hours on Instagram",st:"failed",date:"Dec 13",time:"12:00",ch:"Instagram"},
  {id:9,type:"Blog",b:"dt",t:"Flossing myths, gently corrected",st:"draft",date:"Dec 16",time:"09:00",ch:"Website"},
  {id:10,type:"Landing",b:"bo",t:"Clear aligners, step by step",st:"published",date:"Nov 20",time:"09:00",ch:"Website"}
];
const BRAND_ASSETS={hd:[["Logo","Organization-wide","t-teal"],["Team photo","Downtown only","t-or"],["Invisalign disclaimer","Required on treatment posts","t-warn"]],ms:[["Logo","Clinic-wide","t-teal"],["Front desk photo","Oakridge only","t-or"]],bo:[["Logo","Clinic-wide","t-teal"],["Aligner before and after","Requires consent","t-warn"]]};
const GUIDE=[["Clinical claims need a second reviewer","Required","t-warn"],["No patient stories without written consent","Required","t-warn"],["Pricing is shown as an estimate","Recommended","t-info"],['Say "patients", not "clients"',"Preference","t-mut"]];
const TOPIC_SETS={Social:["Invisalign for busy professionals","Teeth whitening myths","Winter smile care","Meet the team"],Google:["Holiday hours","New service","Patient tip","Team update"],Landing:["Invisalign","Dental implants","Emergency care","New patient offer"],Blog:["Dental implants, what to expect","Emergency dentist tips","Teeth whitening myths","Winter smile care"]};
const GOALS={Social:["Educate patients","Promote a treatment","Build trust"],Google:["Update patients","Promote a service"],Landing:["Book consultations","Promote an offer"],Blog:["Educate patients","Build trust"]};
const CHANNELS={Social:[["Instagram",1],["Facebook",1],["LinkedIn",0]],Google:[["Google Business",1]],Landing:[["Website",1]],Blog:[["Website",1]]};

/* ---------- State ---------- */
const S={dateFrom:"2026-09-08",dateTo:"2026-11-24",range:"12w",iopen:null,v:"seo",clinic:"hd",metric:"clicks",itab:"need",ctab:"all",cty:"all",pf:"clicks",pview:"month",pt:"all",pday:9,np:null};
const clinic=()=>CLINICS.find(c=>c.id===S.clinic);
const branchesOf=cid=>BRANCHES.filter(b=>b.c===cid);
const bName=id=>BRANCHES.find(b=>b.id===id)?.name||"";
const cur=()=>branchesOf(S.clinic);
const k=()=>clinic().k*brShare();
function healthOf(){const B=cur(),w=B.reduce((a,b)=>a+b.share,0);return Math.round(B.reduce((a,b)=>a+b.health*b.share,0)/w);}
function posOf(){const B=cur(),w=B.reduce((a,b)=>a+b.share,0);return B.reduce((a,b)=>a+b.pos*b.share,0)/w;}
function pagesOf(){const B=cur(),p=B.reduce((a,b)=>a+b.pages,0),i=B.reduce((a,b)=>a+b.pages*b.idx/100,0);return {p,i,pct:i/p*100};}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(window._t);window._t=setTimeout(()=>t.classList.remove("on"),2600);}

/* ---------- Visual helpers ---------- */
function ring(p,col,size,sw,center,sub,dark){
  const r=(size-sw)/2,C=2*Math.PI*r,d=Math.max(0,Math.min(1,p))*C;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${dark?"#ffffff1f":"var(--line2)"}" stroke-width="${sw}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${d.toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${size/2} ${size/2})"/></svg><div class="rc" style="color:${dark?"#fff":"var(--ink)"}"><b>${center}</b><small style="color:${dark?"#ffffff":"var(--muted)"}">${sub}</small></div></div>`;
}
function donut(parts,size){const r=(size-18)/2,C=2*Math.PI*r,t=parts.reduce((a,p)=>a+p[0],0)||1;let off=0;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--line2)" stroke-width="16"/>`+parts.map(p=>{const len=p[0]/t*C;const s=`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${p[1]}" stroke-width="16" stroke-dasharray="${Math.max(len-2,0)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 ${size/2} ${size/2})"/>`;off+=len;return s;}).join("")+`</svg>`;}
const spark=c=>`<svg class="spk" viewBox="0 0 96 34" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,26 14,20 28,23 42,14 56,17 70,9 96,5" fill="none" stroke="${c}" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
function kpi(l,v,d,good){return `<div class="kpi"><span>${l}</span><b class="num">${v}</b><em class="${good?"up":"dn"}">${d}</em>${spark(good?"var(--studio-primary)":"#f26a2e")}</div>`;}

function lineArea(el,vals,labels,col,f){
  if(!vals.length){el.innerHTML='<p class="report-empty">No sample data in this date range.</p>';return;}
  const W=640,H=240,L=50,R=10,T=14,B=28,n=vals.length;
  const mn=Math.min(...vals),mx=Math.max(...vals),pad=(mx-mn)*.2||1,lo=mn-pad,hi=mx+pad;
  const x=i=>L+i*(W-L-R)/Math.max(1,n-1),y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
  const P=vals.map((v,i)=>[x(i),y(v)]);
  const d=P.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
  const gid="g"+Math.random().toString(36).slice(2,8);
  let grid="";for(let q=0;q<4;q++){const v=lo+(hi-lo)*q/3,yy=T+(H-T-B)*(1-q/3);grid+=`<line x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}" stroke="var(--line2)"/><text x="${L-8}" y="${yy+4}" text-anchor="end" font-size="11" fill="#4a6660">${f(v)}</text>`;}
  const xl=labels.map((t,i)=>i%2?"":`<text x="${x(i)}" y="${H-8}" text-anchor="middle" font-size="11" fill="#4a6660">${t}</text>`).join("");
  el.innerHTML=`<div class="chart"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;overflow:visible"><defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${d} L${x(n-1)},${H-B} L${x(0)},${H-B} Z" fill="url(#${gid})"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>${P.map((p,i)=>i===n-2?`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#fff" stroke="${col}" stroke-width="2.5"/>`:"").join("")}${xl}</svg><div class="gl"></div><div class="tt2"></div></div>`;
  const wrap=el.querySelector(".chart"),svg=wrap.querySelector("svg"),gl=wrap.querySelector(".gl"),tt=wrap.querySelector(".tt2");
  wrap.onmousemove=e=>{const r=svg.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*W;let i=Math.round((px-L)/((W-L-R)/(n-1)));i=Math.max(0,Math.min(n-1,i));const p=P[i];gl.style.display="block";gl.style.left=(p[0]/W*100)+"%";tt.style.display="block";tt.style.left=(p[0]/W*100)+"%";tt.style.top=(p[1]/H*r.height)+"px";tt.innerHTML=`<b>${f(vals[i])}</b>${labels[i]}`;};
  wrap.onmouseleave=()=>{gl.style.display="none";tt.style.display="none";};
}
function stackBars(el,labels,series,cols){
  if(!labels.length){el.innerHTML='<p class="report-empty">No sample data in this date range.</p>';return;}
  const tot=labels.map((_,i)=>series.reduce((a,s)=>a+s[i],0)),mx=Math.max(...tot)||1;
  el.innerHTML=`<div class="sbars" style="display:flex;align-items:flex-end;gap:10px;height:280px">${labels.map((w,i)=>`<div class="sbar" tabindex="0" title="Week of ${w}: ${fmt(tot[i])}" style="flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;min-width:0"><div style="width:100%;max-width:36px;height:${tot[i]/mx*244}px;border-radius:8px 8px 3px 3px;overflow:hidden;display:flex;flex-direction:column-reverse;gap:2px">${series.map((s,q)=>`<i style="display:block;width:100%;height:${s[i]/tot[i]*100}%;background:${cols[q]}"></i>`).join("")}</div><span style="font-size:12px;color:#4a6660;margin-top:8px;height:18px;white-space:nowrap">${i%2?"":w}</span></div>`).join("")}</div>`;
}


/* ---------- Navigation ---------- */
const ICO=d=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const NAV=[["seo","SEO dashboard",ICO('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>')],["planner","Planner",ICO('<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>')],["content","Content studio",ICO('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>')],["brand","Brand library",ICO('<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>')],["perf","Performance",ICO('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>')],["branches","Branches",ICO('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')],["settings","Settings",ICO('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>')]];
function renderNav(){
  $("nav").innerHTML=`<div class="grp">Workspace</div>`+NAV.slice(0,3).map(n=>`<button class="nv" data-v="${n[0]}"><i>${n[2]}</i>${n[1]}</button>`).join("")
  +`<div class="grp">Manage</div>`+NAV.slice(3).map(n=>`<button class="nv" data-v="${n[0]}"><i>${n[2]}</i>${n[1]}</button>`).join("");
}
function renderSelectors(){
  const c=clinic(),n=branchesOf(c.id).length;
  $("selClinic").innerHTML=CLINICS.map(x=>`<option value="${x.id}" ${x.id===S.clinic?"selected":""}>${esc(x.name)}</option>`).join("");
  $("cswName").textContent=c.name;
  $("cswSub").textContent=n+(n>1?" branches":" branch");
  $("cswAv").textContent=c.name.split(" ").map(w=>w[0]).join("").slice(0,2);
}
function render(){
  document.querySelectorAll(".nv").forEach(b=>{const on=b.dataset.v===S.v&&(!b.dataset.cty||(S.v==="content"&&b.dataset.cty===S.cty));b.setAttribute("aria-current",on?"page":"false");});
  renderSelectors();
  const V={seo:vSEO,planner:vPlanner,content:vContent,brand:vBrand,perf:vPerf,branches:vBranches,settings:vSettings};
  $("page").innerHTML=V[S.v]();
  afterRender();
  window.dispatchEvent(new Event("studio-render"));
}
function afterRender(){
  if(S.v==="seo")lineArea($("chPerf"),reportValues(clkSeries(S.metric)),reportLabels(),"var(--studio-primary)",S.metric==="ctr"?(v=>v.toFixed(2)+"%"):(v=>fmt(v)));
  if(S.v==="perf")drawPerf();
}
const clkSeries=m=>{const f=k();return m==="ctr"?BASE.clk.map((c,i)=>+(c/BASE.imp[i]*100).toFixed(3)):(m==="impr"?BASE.imp:BASE.clk).map(v=>v*f);};

/* ---------- SEO dashboard ---------- */
function arcSVG(p,size,col){
  const sw=14,r=(size-sw)/2,L=Math.PI*r,d=Math.max(0,Math.min(1,p))*L;
  return `<svg viewBox="0 0 ${size} ${size/2+sw/2}" width="${size}" height="${size/2+sw/2}" aria-hidden="true"><path d="M${sw/2},${size/2} A${r},${r} 0 0 1 ${size-sw/2},${size/2}" fill="none" stroke="#ffffff1f" stroke-width="${sw}" stroke-linecap="round"/><path d="M${sw/2},${size/2} A${r},${r} 0 0 1 ${size-sw/2},${size/2}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${d.toFixed(1)} ${L.toFixed(1)}"/></svg>`;
}
function mbars(vals,col){const mx=Math.max(...vals)||1;return `<div class="mbars">${vals.map((v,i)=>`<i style="height:${Math.max(10,v/mx*100)}%;background:${i===vals.length-1?col:"#e3ece7"}"></i>`).join("")}</div>`;}
function pgUnitLbl(total){return total>100?`1 square ≈ ${Math.ceil(total/100)} pages · ${fmt(total)} in total`:`1 square = 1 page · ${fmt(total)} in total`;}
function waffle(p,total){const cells=100,on=Math.round(p*cells);return `<div class="wf2">${Array.from({length:cells},(_,i)=>`<i class="${i<on?"on":""}"></i>`).join("")}</div>`;}
function vSEO(){
  const keywordBranch=cur().find(b=>b.id===S.br);
  const f=k(),h=healthOf(),clk=Math.round(348*f),imp=Math.round(111279*f),pos=posOf(),pg=pagesOf();
  const iss=ISS.filter(i=>cur().some(b=>b.id===i.b));
  const need=iss.filter(i=>i.st==="new"),prog=iss.filter(i=>i.st==="progress"),done=iss.filter(i=>i.st==="done");
  const list=S.itab==="need"?need:S.itab==="prog"?prog:done;
  const sel=list.find(i=>i.id===S.iopen)||list[0];
  const SEV={high:["var(--bad)","High"],med:["var(--orange)","Medium"],low:["var(--teal2)","Low"]};
  const ST={new:["Needs you","t-or"],progress:["In progress","t-info"],done:["Resolved","t-ok"]};
  const perfTxt=clk<340*f?"Fewer people found you on Google this week than usual. Start with the Invisalign page.":"More people are finding this practice through Google Search this month.";
  const ctr=BASE.clk.map((c,i)=>c/BASE.imp[i]*100);
  const healthCol=h>=75?"#8fd4ad":"#e7a33e";
  return `
  <div class="ph seo-ph"><div><div class="eyebrow">SEO dashboard</div><h1>How patients find ${esc(clinic().name)}</h1><p>Plain-language health of your websites, with what needs you next.</p></div>
    <div class="end seo-dl"><div class="seo-controls">${reportingControl()}<button class="btn sm" data-seodl="1">Download report</button></div><span class="small seo-updated">Updated 7 Dec 2026, 13:41 UTC</span></div></div>

  <div class="bento seo-overview">
    <div class="dz-kpis s12">
    ${kcard("visits","Visits from Google",reportValues(BASE.clk.map(v=>v*f)),fmt,"var(--studio-primary)",false,false)}
    ${kcard("impr","Times shown",reportValues(BASE.imp.map(v=>v*f)),fmt,"#f26a2e",false,false)}
    ${kcard("ctr","Share who clicked",reportValues(BASE.clk.map((c,i)=>c/BASE.imp[i]*100)),v=>v.toFixed(2)+"%","var(--studio-primary)",false,false)}
    ${kcard("rank","Average ranking",reportValues(typeof POS!=="undefined"?POS:BASE.clk.map((c,i)=>23.6+(i%3)*0.4)),v=>v.toFixed(1),"var(--studio-primary)",true,true)}
    </div>
  </div>

  <div class="bento seo-pair seo-search-row">
    <section class="bhero s5" aria-label="Website health">
      <div>
        <div class="eb">Website health</div>
        <h2>${h>=75?"Your websites are healthy overall.":"Your websites need some care."}</h2>
        <p>${need.length?`${need.length} ${need.length===1?"item needs":"items need"} your attention. ${done.length} resolved recently.`:`Nothing needs your attention right now. ${done.length} resolved recently.`}</p>
        <div class="bhf"><span>${esc(clinic().web)}</span><span>${cur().length} ${cur().length>1?"branches":"branch"}</span><span>Sample data</span></div>
      </div>
      <div class="arcwrap">${arcSVG(h/100,230,"var(--seo-health-mint)")}<div class="arcc"><b>${h}</b><small>health score out of 100</small></div></div>
    </section>
    <section class="bcard dz-perf">
      <div class="bch"><div><h3>Search performance</h3><p>Selected weeks. Hover a week to see it.</p></div>
        <div class="pillset">${[["clicks","Visits"],["impr","Impressions"],["ctr","Click rate"]].map(m=>`<button aria-pressed="${S.metric===m[0]}" data-m="${m[0]}">${m[1]}</button>`).join("")}</div></div>
      <div id="chPerf"></div>
      <p class="explain">${reportIndices().length?perfTxt:"No weekly observations match these dates."}</p><p class="report-note">Sample observations: Sep 8 – Nov 24, 2026. Health, pages, speed and keywords are current snapshots.</p>
    </section>
  </div>

  <div class="bento seo-pair seo-pages-row">
    <section class="bcard s7 nxcard nq">
      <div class="nq-head"><div><span class="nq-eyb">Action queue</span><h3>Next steps</h3><p>${done.length} of ${iss.length} resolved · sorted by impact</p></div>${ring(iss.length?done.length/iss.length:0,"var(--studio-primary)",56,6,`${iss.length?Math.round(done.length/iss.length*100):0}%`,"",false)}</div>
      <div class="nq-seg">${iss.map(x=>`<i style="background:${x.st==="done"?"var(--studio-primary)":x.st==="progress"?"#8fd4ad":SEV[x.sev][0]}"></i>`).join("")}</div>
      <div class="nq-tabs">${[["need","Needs you",need.length],["prog","In progress",prog.length],["done","Resolved",done.length]].map(t=>`<button class="${S.itab===t[0]?"on":""}" data-it="${t[0]}" aria-pressed="${S.itab===t[0]}">${t[1]} <b>${t[2]}</b></button>`).join("")}</div>
      <div class="nq-list">${list.map(i=>{const on=sel&&sel.id===i.id,dn=i.st==="done",sc=dn?"var(--studio-primary)":SEV[i.sev][0];return `<div class="nq-row ${on?"on":""} ${dn?"done":""}" data-iopen="${i.id}" style="--sc:${sc}"><span class="nq-dot"></span><div class="nq-main"><div class="nq-meta"><span>${esc(bName(i.b))}</span><i>${SEV[i.sev][1]}</i></div><b>${esc(i.t)}</b>${on?`<p class="nq-next"><em>Next</em> ${esc(i.next)}</p>`:""}</div>${dn?`<span class="nq-ok">✓</span>`:`<div class="nq-act"><span class="pill ${ST[i.st][1]}">${ST[i.st][0]}</span><button class="btn sm p" data-iact="${i.id}">${i.st==="new"?"Approve":"Check"}</button></div>`}</div>`;}).join("")||`<div class="small" style="padding:18px 0">Nothing here. Nice work.</div>`}</div>
        </section>
    <section class="bcard s5 pgcard">
      <div class="bch" style="margin-bottom:6px"><div><h3>Pages in Google</h3><p>${pgUnitLbl(pg.p)}</p></div><div style="text-align:right"><div style="font-family:var(--serif);font-size:30px;line-height:1">${pg.pct.toFixed(1)}%</div><small class="small">stored</small></div></div>
      ${waffle(pg.pct/100,pg.p)}
      <div class="wf-legend"><span><i style="background:var(--studio-primary)"></i>On Google · ${fmt(pg.i)}</span><span><i style="background:#e3ece7"></i>Not yet · ${fmt(pg.p-pg.i)}</span></div>
      <div class="wf-rows">${cur().map(b=>`<div><span><b>${esc(b.name)}</b></span><b class="num">${b.idx}%</b><div class="trk"><i style="width:${b.idx}%;background:linear-gradient(90deg,var(--studio-primary),var(--studio-primary))"></i></div></div>`).join("")}</div>
    </section>

    <section class="bcard s5 spcard">
      <div class="sp-top"><div><h3>Speed on phones</h3><p>${cur().filter(b=>b.speed>=90).length} good · ${cur().filter(b=>b.speed>=50&&b.speed<90).length} needs work · ${cur().filter(b=>b.speed<50).length} poor</p></div></div>
      <div class="sp-grid">${cur().map(b=>{const c=spC(b.speed),lbl=b.speed>=90?"Good":b.speed>=50?"Needs work":"Poor";return `<div class="sp-phone"><div class="sp-screen"><span class="sp-notch"></span><div class="sp-arc">${arcSVG(b.speed/100,96,c)}</div><div class="sp-val">${b.speed}</div><small>out of 100</small></div><b>${esc(b.name)}</b><span class="sp-tag" style="background:color-mix(in srgb,${c} 13%,transparent);color:${c}">${lbl}</span></div>`;}).join("")}</div>
    </section>
  </div>

  <div class="bento seo-keyword-row">
    <section class="bcard s12 keyword-card" aria-label="Keyword scores">
      <div class="bch"><div><h3>Keyword scores</h3><p>${keywordBranch?`Search visibility for ${esc(keywordBranch.name)} · illustrative scores, not live rankings`:"Select one branch from the location menu to view its keyword scores."}</p></div><span class="keyword-sample">Sample data</span></div>
      ${keywordBranch?`<div class="keyword-scroll"><table class="keyword-table">
        <caption class="sr-only">Sample keyword scores for ${esc(keywordBranch.name)}</caption>
        <thead><tr><th scope="col">Keyword</th><th scope="col">Branch</th><th scope="col">Score</th><th scope="col">Position</th><th scope="col">Trend</th><th scope="col">Status</th></tr></thead>
        <tbody>${clinic().services.map((service,i)=>{const branch=keywordBranch,score=[82,74,68,59][i%4],position=[8,12,18,24][i%4];return `<tr><th scope="row">${esc(service.toLowerCase())} ${esc(branch.name.toLowerCase())}</th><td>${esc(branch.name)}</td><td><div class="keyword-score"><b>${score}<small>/100</small></b><span class="keyword-track"><i style="width:${score}%"></i></span></div></td><td class="keyword-position">${position}</td><td><span class="keyword-trend">↑ ${[3,2,4,1][i%4]} places</span></td><td><span class="keyword-status ${score>=75?"strong":"improve"}">${score>=75?"Strong":"Needs work"}</span></td></tr>`;}).join("")}</tbody>
      </table></div>`:`<div class="keyword-empty">Choose a single branch in the location menu above. Keywords are shown for that branch only.</div>`}
    </section>
  </div>`;
}
const spC=v=>v>=90?"var(--studio-primary)":v>=50?"#f26a2e":"#b84034";
const ICONC={ok:"var(--studio-primary)",info:"var(--studio-primary)",rec:"#f26a2e",warn:"#c99a33",bad:"#b84034"};
const ICONG={ok:ICO('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>'),info:ICO('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),rec:ICO('<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>'),warn:ICO('<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>'),bad:ICO('<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>')};
const ACTT=["Today, 09:12","Yesterday, 16:40","Mon, 11:05","Sun, 08:30","26 Nov"];


/* ---------- Performance ---------- */
function vPerf(){
  const f=k(),clk=Math.round(reportTotal(BASE.clk)*f),imp=Math.round(reportTotal(BASE.imp)*f),pos=reportIndices().length?posOf():null;
  return `
  <div class="ph"><div><div class="eyebrow">Performance</div><h1>What is working, and where</h1><p>Results across branches for ${esc(clinic().name)}.</p></div><div class="end">${reportingControl()}<span class="small">Sample data · Sep 8 – Nov 24, 2026</span></div></div>
  <div class="grid4">
    ${kpi("Organic visits, selected period",fmt(clk),"▼ 12% vs usual",false)}
    ${kpi("Impressions",fmt(imp),"▲ 4% vs usual",true)}
    ${kpi("Click rate",(imp?clk/imp*100:0).toFixed(2)+"%","▲ 0.04 pts",true)}
    ${kpi("Average position",pos===null?"—":pos.toFixed(1),"▲ 2.6 places",true)}
  </div>
  <div class="grid2">
    <section class="card"><div class="ch"><div><h3>Visits by branch</h3><p>Stacked by branch, weekly</p></div><div class="seg">${[["clicks","Visits"],["impr","Impressions"],["ctr","Click rate"]].map(m=>`<button aria-pressed="${S.pf===m[0]}" data-pf="${m[0]}">${m[1]}</button>`).join("")}</div></div>
      <div id="pStack"></div><div class="legend" id="pLeg"></div></section>
    <section class="card"><h3>From search to patients</h3><p>Only measurable steps show numbers</p>
      <div style="display:grid;gap:11px;margin-top:16px">
        <div class="fstep" style="background:var(--studio-primary);width:100%"><span>Shown in search</span><span class="num">${fmt(imp)}</span></div>
        <div class="fstep" style="background:var(--studio-primary);width:88%"><span>Clicked through</span><span class="num">${fmt(clk)}</span></div>
        <div class="fstep lock" style="width:80%"><span>Calls from search</span><span>Not connected</span></div>
        <div class="fstep lock" style="width:68%"><span>Bookings</span><span>Not connected</span></div>
        <div class="lock2">Connect call tracking to see calls and bookings.<button class="btn sm p" data-toast="Opening call tracking setup (prototype)" style="margin-left:auto">Connect</button></div>
      </div></section>
  </div>
  <div class="grid3">
    <section class="card"><h3>Where visits come from</h3><p>Sample split · not date-filtered</p>
      <div class="dwrap" style="margin-top:16px">${donut([[62,"var(--studio-primary)"],[21,"#f26a2e"],[9,"#8fd4ad"],[8,"var(--studio-primary)"]],150)}<div class="dleg">${[["Organic search",62,"var(--studio-primary)"],["Google Business",21,"#f26a2e"],["Social",9,"#8fd4ad"],["Direct",8,"var(--studio-primary)"]].map(x=>`<div><i style="background:${x[2]}"></i>${x[0]}<b>${x[1]}%</b></div>`).join("")}</div></div></section>
    <section class="card" style="grid-column:span 2"><h3>When people search</h3><p>Sample pattern, not date-filtered. Darker means more searches.</p>
      <div class="heat" style="margin-top:16px"><span></span>${["8a","10a","12p","2p","4p","6p"].map(x=>`<span style="text-align:center">${x}</span>`).join("")}${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,r)=>`<span>${d}</span>${["8a","10a","12p","2p","4p","6p"].map((x,c)=>{const v=((r*3+c*5+r*c)%9)/8;return `<i title="${d} ${x}" style="background:color-mix(in srgb,var(--studio-primary) ${Math.round(10+v*90)}%,#eef3f0)"></i>`;}).join("")}`).join("")}</div></section>
  </div>
  <div class="grid2">
    <section class="card"><h3>Branch ranking</h3><p>Current branch share · not date-filtered</p>
      <div style="margin-top:12px">${[...cur()].sort((a,b)=>b.share-a.share).map((b,i)=>{const ch=i?-12:18;return `<div class="hb"><span>${esc(b.name)}</span><div class="hbt"><i style="width:${b.share*100}%;background:${b.bc}"></i></div><b><span class="pill ${ch>=0?"tr-up":"tr-dn"}">${ch>=0?"▲":"▼"} ${Math.abs(ch)}% vs usual</span></b></div>`;}).join("")}</div></section>
    <section class="card"><h3>Content that brought visits</h3><p>Published and scheduled items · current snapshot</p>
      <div style="margin-top:8px">${CON.filter(c=>cur().some(b=>b.id===c.b)&&(c.st==="published"||c.st==="scheduled")).slice(0,3).map((c,q)=>`<div class="lrow" data-open="${c.id}"><span class="date">${esc(c.date)}</span><div><b>${esc(c.t)}</b><small>${esc(bName(c.b))} · ${esc(c.ch)}</small></div><b class="num">${fmt(260-q*60)} visits</b></div>`).join("")||`<div class="small">No published content for this clinic yet.</div>`}</div></section>
  </div>`;
}
function drawPerf(){
  const B=cur(),cols=["var(--studio-primary)","#f26a2e","#8fd4ad","var(--studio-primary)"],m=S.pf;
  if(m==="ctr"){lineArea($("pStack"),reportValues(BASE.clk.map((c,i)=>+(c/BASE.imp[i]*100).toFixed(3))),reportLabels(),"#f26a2e",v=>v.toFixed(2)+"%");$("pLeg").innerHTML=`<span><i style="background:#f26a2e"></i>Click rate, all branches</span>`;}
  else{const base=m==="impr"?BASE.imp:BASE.clk;stackBars($("pStack"),reportLabels(),B.map(b=>reportValues(base).map(v=>v*b.share*k())),B.map((b,i)=>cols[i%4]));$("pLeg").innerHTML=B.map((b,i)=>`<span><i style="background:${cols[i%4]}"></i>${esc(b.name)}</span>`).join("");}
}

/* ---------- PLANNER (calendar, colour by content type) ---------- */
function itemsForDay(d){return CON.filter(c=>cur().some(b=>b.id===c.b)&&parseInt(c.date.split(" ")[1])===d&&(S.pt==="all"||c.type===S.pt));}
function evBtn(c){const t=TYPE[c.type];return `<button class="ev ${c.st==="failed"?"fail":c.st==="draft"?"draft":""}" style="--tc:${t.c};--tc-bg:${t.bg}" data-open="${c.id}" title="${esc(c.t)}">${esc(c.t)}</button>`;}
function vPlanner(){
  const first=1,cells=[];
  for(let i=0;i<first;i++)cells.push(`<div class="d off"></div>`);
  for(let d=1;d<=31;d++){
    const its=itemsForDay(d);
    cells.push(`<div class="d ${d===S.pday?"sel":""} ${d===7?"today":""}" data-pday="${d}" role="button" tabindex="0"><span class="n">${d}${its.length?`<em>${its.length}</em>`:""}</span>${its.slice(0,2).map(evBtn).join("")}${its.length>2?`<span class="more">+${its.length-2} more</span>`:""}</div>`);
  }
  while(cells.length%7)cells.push(`<div class="d off"></div>`);
  const day=itemsForDay(S.pday);
  const allDays=CON.filter(c=>cur().some(b=>b.id===c.b)&&c.date.startsWith("Dec")&&(S.pt==="all"||c.type===S.pt)).sort((a,b)=>parseInt(a.date.split(" ")[1])-parseInt(b.date.split(" ")[1]));
  const typeFilters=[["all","All types","var(--studio-primary)","#e6f1f3"],...Object.keys(TYPE).map(t=>[t,TYPE[t].label+"s",TYPE[t].c,TYPE[t].bg])];
  return `
  <div class="ph"><div><div class="eyebrow">Planner</div><h1>December, at a glance</h1><p>Every post, page and update for ${esc(clinic().name)}, colour-coded by type.</p></div>
    <div class="end"><button class="btn p" data-new="1">+ New content</button></div></div>
  <div class="tabs" style="margin-bottom:18px">${typeFilters.map(t=>`<button class="tf" style="--tc:${t[2]};--tc-bg:${t[3]}" aria-pressed="${S.pt===t[0]}" data-pt="${t[0]}"><i></i>${t[1]}</button>`).join("")}</div>
  <div class="cal-wrap">
    <section class="card">
      <div class="cal-head">
        <button class="nav-mini" aria-label="Previous month" data-toast="Sample data covers December 2026 only">‹</button>
        <h3>December 2026</h3>
        <button class="nav-mini" aria-label="Next month" data-toast="Sample data covers December 2026 only">›</button>
        <div class="sp" style="flex:1"></div>
        <div class="seg">${[["month","Month"],["agenda","Agenda"]].map(v=>`<button aria-pressed="${S.pview===v[0]}" data-pview="${v[0]}">${v[1]}</button>`).join("")}</div>
      </div>
      ${S.pview==="month"?`<div class="cal">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(x=>`<div class="dh">${x}</div>`).join("")}${cells.join("")}</div>`
        :`<div class="agenda">${allDays.map(c=>`<div class="lrow" data-open="${c.id}" style="--tc:${TYPE[c.type].c};--tc-bg:${TYPE[c.type].bg}"><span class="date">${esc(c.date)}</span><div><b>${esc(c.t)}</b><small>${esc(TYPE[c.type].label)} · ${esc(bName(c.b))} · ${esc(c.time)}</small></div><span class="pill ${STG[c.st][1]}">${STG[c.st][0]}</span></div>`).join("")||`<div class="small">Nothing scheduled.</div>`}</div>`}
      <div class="legend-types" style="margin-top:16px">${Object.keys(TYPE).map(t=>`<span class="pill" style="background:${TYPE[t].bg};color:${TYPE[t].c}">${TYPE[t].label}</span>`).join("")}</div>
    </section>
    <aside class="card dayp">
      <div class="eyebrow" style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--orange);font-weight:700">Selected day</div>
      <h3 style="margin-top:4px">December ${S.pday}</h3>
      <p>${day.length?`${day.length} ${day.length===1?"item":"items"} planned`:"Nothing planned for this day."}</p>
      ${day.map(c=>`<div class="it" data-open="${c.id}" style="--tc:${TYPE[c.type].c}"><b>${esc(c.t)}</b><small>${esc(TYPE[c.type].label)} · ${esc(bName(c.b))} · ${esc(c.time)}</small><div style="margin-top:8px"><span class="pill ${STG[c.st][1]}">${STG[c.st][0]}</span></div></div>`).join("")}
      <button class="btn p" style="margin-top:14px;width:100%" data-new="1" data-day="${S.pday}">+ Add on December ${S.pday}</button>
      <p class="small" style="margin-top:12px">Publishing is not connected in this prototype, so statuses are sample data.</p>
    </aside>
  </div>`;
}

/* ---------- Content studio ---------- */
const SERIES=["SR-07 · Implants","SR-08 · Emergency care","SR-09 · Family dentistry"];
const HUBS=["/services/dental-implants","/services/invisalign","/services/emergency-dentist","/services/teeth-whitening"];
const BTYPES=["Educational guide","Myth buster","Patient FAQ","Seasonal tips"];
const PACES=["Weekly","Fortnightly","Monthly"];
const BSTAT=["Draft","In review","Scheduled","Published"];
const FLOW=["Post ID","Series ID","Clinic","Type","Topic","Service page","Pace","Start","End","Status"];
let BLOGS=[
 {pid:"BL-1041",sid:0,cl:"hd",type:"Educational guide",topic:"What to expect at an implant consultation",hub:0,pace:"Weekly",start:"2026-12-01",end:"2026-12-29",st:"Scheduled"},
 {pid:"BL-1042",sid:0,cl:"hd",type:"Patient FAQ",topic:"How long do implants last?",hub:0,pace:"Weekly",start:"2026-12-08",end:"2027-01-05",st:"In review"},
 {pid:"BL-1043",sid:1,cl:"hd",type:"Myth buster",topic:"Emergency visits: when to call us",hub:2,pace:"Fortnightly",start:"2026-12-15",end:"2027-01-12",st:"Draft"},
 {pid:"BL-1051",sid:2,cl:"ms",type:"Seasonal tips",topic:"Holiday treats that are kind to teeth",hub:3,pace:"Monthly",start:"2026-12-03",end:"2026-12-31",st:"Published"}
];
function blogView(){
  const rows=BLOGS.filter(b=>b.cl===S.clinic);
  const cnt=BSTAT.map(x=>[x,rows.filter(r=>r.st===x).length]);
  const stC={Draft:"t-mut",["In review"]:"t-warn",Scheduled:"t-info",Published:"t-teal"};
  return `
  <div class="ph"><div><div class="eyebrow">Content studio · Blogs</div><h1>Blog series</h1><p>Every article is planned, outlined, drafted, checked and approved in one flow.</p></div>
    <div class="end"><button class="btn p" data-bnew="1">+ New blog</button></div></div>
  ${typeTabs()}
  <div class="flow">${FLOW.map((f,i)=>`<div class="fstp"><span>${i+1}</span>${f}</div>`).join("")}</div>
  <div class="bstatus">${cnt.map(x=>`<div>${x[0]}<b>${x[1]}</b></div>`).join("")}</div>
  <section class="card" style="padding:4px 0 0;overflow:hidden"><div style="overflow-x:auto;padding:0 10px 6px"><table class="btbl">
    <thead><tr><th>Post ID</th><th>Series</th><th>Clinic</th><th>Type</th><th>Topic</th><th>Service page (hub)</th><th>Pace</th><th>Start</th><th>End</th><th>Status</th></tr></thead>
    <tbody>${rows.map(r=>`<tr><td><span class="pid">${esc(r.pid)}</span></td><td>${esc(SERIES[r.sid])}</td><td>${esc(clinicName(r.cl))}</td><td>${esc(r.type)}</td><td class="topic">${esc(r.topic)}</td><td>${esc(HUBS[r.hub])}</td><td><span class="pill t-mut">${esc(r.pace)}</span></td><td class="num">${esc(r.start)}</td><td class="num">${esc(r.end)}</td><td><span class="pill ${stC[r.st]||"t-mut"}">${esc(r.st)}</span></td></tr>`).join("")||`<tr><td colspan="10" style="text-align:center;padding:30px;color:var(--muted)">No blogs for this clinic yet.</td></tr>`}</tbody>
  </table></div></section>`;
}
const clinicName=id=>CLINICS.find(c=>c.id===id)?.name||"";
/* ---------- Blog creation: topic, plan, preferences, outline, draft, review, check, approve ---------- */
const BW_STEPS=["Topic","Plan","Preferences","Outline","Draft","Review","Check","Approve"];
const SUGG=["Is teeth whitening safe?","What to expect at an implant consultation","How long do implants last?","Holiday treats that are kind to teeth","When to visit an emergency dentist"];
const SERIES_TOPICS=[["Implant series",["Implant consultation","Implant aftercare","Implant myths"]],["Emergency series",["Toothache first steps","Broken tooth guide"]],["Family series",["Brushing with kids","First dental visit"]]];
const LENS=["Short · about 600 words","Standard · about 1,000 words","Long · about 1,600 words"];
const ALT_SECS=["Quick answer","Why it matters","Our approach","Next steps"];
function bwNew(){S.bw={i:0,src:"suggested",topic:"",plan:{sid:0,type:0,hub:0,pace:0,st:0,start:"2026-12-14",end:"2027-01-11"},aud:AUDS[0],goal:"Educate patients",tone:TONES[0],len:1,kw:"",secs:["Why this matters","What to expect","Common questions","When to book a visit"],title:"",intro:"",bodies:[],claims:false,gen:0};}
function openBlogWizard(){bwNew();renderBW();$("modal").classList.add("on");$("ov").classList.add("on");}
function bwCan(){const b=S.bw;switch(b.i){case 0:return !!b.topic.trim();case 2:return !!b.kw.length||true;case 3:return b.secs.length>=2;case 5:return !!b.title.trim();case 6:return b.claims;default:return true;}}
function bwGo(d){const b=S.bw;if(d>0&&!bwCan())return;const n=Math.max(0,Math.min(BW_STEPS.length-1,b.i+d));if(n===b.i)return;b.i=n;if(n===4)bwGen();renderBW();}
function bwGen(){const b=S.bw;b.gen=0;const t=()=>{if(S.bw!==b||b.i!==4)return;b.gen++;if(b.gen<3){renderBW();setTimeout(t,700);}else{b.title=b.topic.length>54?b.topic.slice(0,54)+"…":b.topic;b.intro=`At ${clinic().name}, we explain ${b.topic.toLowerCase()} in plain language, so you know what to expect before you visit.`;b.bodies=b.secs.map(x=>`${x}: a short, plain paragraph written for ${b.aud.toLowerCase()}, in a ${b.tone.split(" ")[0].toLowerCase()} tone, with one clear next step.`);b.i=5;renderBW();}};setTimeout(t,700);}
function bwFinish(status){const b=S.bw,pl=b.plan;BLOGS.unshift({pid:"BL-"+(BLOGS.length+1041),sid:pl.sid,cl:S.clinic,type:BTYPES[pl.type],topic:b.topic,hub:pl.hub,pace:PACES[pl.pace],start:pl.start,end:pl.end,st:status});closeAll();S.cty="Blog";render();toast("Blog saved as "+status.toLowerCase());}
function rangeN(){return {"4w":4,"8w":8,"12w":12}[S.range]||12;}
function bwRail(){const b=S.bw,pct=Math.round(b.i/(BW_STEPS.length-1)*100);
  const PH=[["Plan",[0,1,2]],["Create",[3,4]],["Review",[5,6]],["Publish",[7]]];
  const ph=PH.findIndex(x=>x[1].includes(b.i));
  return `<aside class="rail"><div class="rhead"><span class="rdot" style="background:var(--studio-primary)"></span><div><small>New blog</small><b>Blog article</b></div></div>
   <div class="rprog"><div class="rbar"><i style="width:${pct}%;background:var(--studio-primary)"></i></div><span>${pct}%</span></div>
   <ol class="rsteps">${PH.map((x,k)=>`<li class="${k<ph?"done":k===ph?"on":""}"><span class="rn">${k<ph?"✓":k+1}</span><span>${x[0]}</span></li>`).join("")}</ol>
   <p class="small" style="margin-top:14px;color:#bfe3d0">${BW_STEPS[b.i]}</p></aside>`;}
function bwBody(){const b=S.bw,pl=b.plan;
  const chips=(arr,key,cur)=>`<div class="chipset">${arr.map((x,k)=>`<button class="chip" aria-pressed="${cur===x}" data-bw="set" data-key="${key}" data-val="${esc(x)}">${esc(x)}</button>`).join("")}</div>`;
  const sel=(key,opts,v)=>`<select class="inp" data-bw="sel" data-key="${key}">${opts.map((o,k)=>`<option value="${k}" ${k===v?"selected":""}>${esc(o)}</option>`).join("")}</select>`;
  switch(b.i){
  case 0:return stepHeadBW("Choose a topic","Start from your own idea, a suggestion, a series, or what patients search for.")+
    `<div class="pillset" style="margin-bottom:18px">${[["own","Own topic"],["suggested","Suggested"],["series","From a series"],["recommended","Recommended"]].map(x=>`<button aria-pressed="${b.src===x[0]}" data-bw="src" data-val="${x[0]}">${x[1]}</button>`).join("")}</div>`+
    (b.src==="own"?`<input class="inp" data-bw="topic-in" value="${esc(b.topic)}" placeholder="Write your topic, for example: Is teeth whitening safe?">`:
     b.src==="suggested"?chips(SUGG,"topic",b.topic):
     b.src==="series"?SERIES_TOPICS.map(g=>`<div class="fld"><div class="flabel">${esc(g[0])}</div>${chips(g[1],"topic",b.topic)}</div>`).join(""):
     `<div class="fld"><div class="flabel">Based on what patients search for</div>${chips(SUGG.slice(2),"topic",b.topic)}</div>`);
  case 1:return stepHeadBW("Plan the article","Ten fields, in order. Your clinic is set for you.")+
    `<div class="fld2">
      <div><div class="fnum"><span>1</span>Post ID</div><input class="inp" value="BL-${BLOGS.length+1041}" readonly style="background:var(--cream)"></div>
      <div><div class="fnum"><span>2</span>Series ID</div>${sel("plan.sid",SERIES,pl.sid)}</div>
      <div><div class="fnum"><span>3</span>Clinic</div><input class="inp" value="${esc(clinic().name)}" readonly style="background:var(--cream)"></div>
      <div><div class="fnum"><span>4</span>Type</div>${sel("plan.type",BTYPES,pl.type)}</div>
      <div><div class="fnum"><span>5</span>Topic</div><input class="inp" value="${esc(b.topic)}" readonly style="background:var(--cream)"></div>
      <div><div class="fnum"><span>6</span>Service page (hub)</div>${sel("plan.hub",HUBS,pl.hub)}</div>
      <div><div class="fnum"><span>7</span>Pace</div>${sel("plan.pace",PACES,pl.pace)}</div>
      <div><div class="fnum"><span>8</span>Start date</div><input class="inp" type="date" data-bw="date" data-key="plan.start" value="${pl.start}"></div>
      <div><div class="fnum"><span>9</span>End date</div><input class="inp" type="date" data-bw="date" data-key="plan.end" value="${pl.end}"></div>
      <div><div class="fnum"><span>10</span>Status</div>${sel("plan.st",BSTAT,pl.st)}</div>
    </div>`;
  case 2:return stepHeadBW("Preferences","We use your brand voice by default. Adjust only what you need.")+
    `<div class="fld"><div class="flabel">Audience</div>${chips(AUDS,"aud",b.aud)}</div>
     <div class="fld"><div class="flabel">Goal</div>${chips(["Educate patients","Build trust","Promote a service"],"goal",b.goal)}</div>
     <div class="fld"><div class="flabel">Tone</div>${chips(TONES,"tone",b.tone)}</div>
     <div class="fld"><div class="flabel">Length</div>${chips(LENS,"len",LENS[b.len])}</div>
     <div class="fld"><div class="flabel">Keyword · optional</div><input class="inp" data-bw="kw" value="${esc(b.kw)}" placeholder="e.g. implant consultation"></div>`;
  case 3:return stepHeadBW("Outline","Edit, add or remove sections. Approve the structure to continue.")+
    `<div style="display:grid;gap:10px">${b.secs.map((x,k)=>`<div class="secrow"><span class="sn">${k+1}</span><input class="inp" data-bw="sec" data-k="${k}" value="${esc(x)}"><button class="btn sm" data-bw="del" data-k="${k}" ${b.secs.length<=2?"disabled":""}>Remove</button></div>`).join("")}</div>
     <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap"><button class="btn" data-bw="add">+ Add section</button><button class="btn" data-bw="regen-outline">Regenerate outline</button></div>`;
  case 4:return `<div class="wgen">${stepHeadBW("Writing your article","Sample copy is generated locally in this prototype.")}<div class="spinner"></div><div class="gsteps">${["Reading your brand voice","Writing each section","Checking wording"].map((m,k)=>`<div class="gs ${k<b.gen?"ok":k===b.gen?"on":""}"><span>${k<b.gen?"✓":k===b.gen?"●":"○"}</span>${m}</div>`).join("")}</div></div>`;
  case 5:return stepHeadBW("Review the article","Sample copy from this prototype. Verify clinical details and edit before use.")+
    `<div class="review" style="grid-template-columns:1fr 280px">
      <div>
        <div class="fld"><div class="flabel">Title</div><input class="inp" data-bw="title" value="${esc(b.title)}"></div>
        <div class="fld"><div class="flabel">Introduction</div><textarea class="inp ta" data-bw="intro">${esc(b.intro)}</textarea></div>
        ${b.secs.map((x,k)=>`<div class="fld"><div style="display:flex;justify-content:space-between;align-items:center"><div class="flabel">${esc(x)}</div><button class="btn sm" data-bw="regen-sec" data-k="${k}">Regenerate section</button></div><textarea class="inp ta" data-bw="body" data-k="${k}">${esc(b.bodies[k]||"")}</textarea></div>`).join("")}
      </div>
      <div class="card" style="padding:18px;align-self:start;display:grid;gap:12px">
        <div class="flabel">Details</div>
        <div class="small">Service page</div><b style="font-size:13px;word-break:break-all">${esc(HUBS[pl.hub])}</b>
        <div class="small">Reading time</div><b>About ${Math.max(3,Math.round(b.secs.length*0.9))} min</b>
        <div class="small">Length</div><b style="font-size:13px">${esc(LENS[b.len])}</b>
        <details><summary class="small" style="cursor:pointer;color:var(--teal);font-weight:600">Search preview</summary><p class="small" style="margin:8px 0 0">${esc(b.title)} — ${esc(clinic().name)}</p></details>
      </div></div>`;
  case 6:{const hubOk=!!HUBS[pl.hub],txtOk=!!(b.title&&b.intro&&b.bodies.length);
    const items=[[hubOk,"Service page linked","Readers can move from this article to the matching treatment page."],[txtOk,"Title, introduction and sections written","Every section has a paragraph."],[b.claims,"Treatment claims reviewed","Confirm no guarantees or unapproved prices appear in the text."]];
    return stepHeadBW("Quick checks","Each check is plain and specific. Nothing is published yet.")+
      `<div style="display:grid;gap:12px">${items.map((x,k)=>`<div class="chkcard ${x[0]?"ok":"todo"}"><span class="chki">${x[0]?"✓":"!"}</span><div><b>${esc(x[1])}</b><small>${esc(x[2])}</small></div>${k===2?`<button class="btn sm ${b.claims?"":"p"}" data-bw="claims">${b.claims?"Reviewed":"Mark reviewed"}</button>`:""}</div>`).join("")}</div>`;}
  case 7:return stepHeadBW("Approve and schedule","Choose the next step. Publishing is not connected in this prototype.")+
    `<div class="gcards">
      <button class="gcard" data-bw="final" data-val="In review"><b>Request review</b><small>Send to a designated reviewer, such as your dentist.</small></button>
      <button class="gcard" data-bw="final" data-val="Scheduled"><b>Approve and schedule</b><small>Goes live on ${dateLbl(pl.start)}.</small></button>
      <button class="gcard" disabled><b>Publish now</b><small>Not connected in this prototype.</small></button>
    </div>
    <div class="note" style="margin-top:16px">Saved as a draft if you close this window.</div>`;
  }
  return "";
}
function stepHeadBW(t,sub){const b=S.bw;return `<div class="whd"><div class="weye">Step ${b.i+1} of ${BW_STEPS.length}</div><h2>${t}</h2><p>${sub}</p></div>`;}
function renderBW(){$("modal").dataset.flow="blog";const b=S.bw;const can=bwCan();const showFoot=b.i!==4;
  $("modal").innerHTML=bwRail()+`<section class="wbody"><button class="x wclose" data-close aria-label="Close">×</button>${bwBody()}
    ${showFoot?`<div class="wfoot">${b.i>0?`<button class="btn ghost" data-bw="back">← Back</button>`:"<span></span>"}${b.i===7?"":`<button class="btn p" data-bw="next" ${can?"":"disabled"}>Continue</button>`}</div>`:""}</section>`;}
function bwClick(el){const b=S.bw,a=el.dataset.bw;
  if(a==="src"){b.src=el.dataset.val;renderBW();return;}
  if(a==="set"){const k=el.dataset.key,v=el.dataset.val;if(k==="topic")b.topic=v;else if(k==="len")b.len=LENS.indexOf(v);else b[k]=v;renderBW();return;}
  if(a==="claims"){b.claims=!b.claims;renderBW();return;}
  if(a==="next"){bwGo(1);return;}
  if(a==="back"){bwGo(-1);return;}
  if(a==="add"){b.secs.push(ALT_SECS[b.secs.length%ALT_SECS.length]);renderBW();return;}
  if(a==="del"){b.secs.splice(+el.dataset.k,1);renderBW();return;}
  if(a==="regen-outline"){b.secs=ALT_SECS.slice(0,4);renderBW();toast("New outline ready");return;}
  if(a==="regen-sec"){const k=+el.dataset.k;b.bodies[k]=`${b.secs[k]}: a fresh, plain paragraph for ${b.aud.toLowerCase()}, with one clear next step.`;renderBW();toast("Section rewritten");return;}
  if(a==="final"){bwFinish(el.dataset.val);return;}
}

function openBlogForm(){
  const n=BLOGS.length+1041;
  const sel=(id,opts,def)=>`<select class="inp" id="${id}">${opts.map((o,i)=>`<option value="${i}" ${i===def?"selected":""}>${esc(o)}</option>`).join("")}</select>`;
  openDrawer("New blog",`Follows the ten steps in order. Your clinic is set for you.`,
   `<div class="fnum"><span>1</span>Post ID</div><input class="inp" value="BL-${n}" readonly style="margin-bottom:16px;background:var(--cream)">
    <div class="fnum"><span>2</span>Series ID</div><div style="margin-bottom:16px">${sel("bfSeries",SERIES,0)}</div>
    <div class="fnum"><span>3</span>Clinic</div><input class="inp" value="${esc(clinic().name)}" readonly style="margin-bottom:16px;background:var(--cream)">
    <div class="fnum"><span>4</span>Type</div><div style="margin-bottom:16px">${sel("bfType",BTYPES,0)}</div>
    <div class="fnum"><span>5</span>Topic</div><input class="inp" id="bfTopic" placeholder="e.g. Is teeth whitening safe?" style="margin-bottom:16px">
    <div class="fnum"><span>6</span>Service page (hub)</div><div style="margin-bottom:16px">${sel("bfHub",HUBS,0)}</div>
    <div class="fnum"><span>7</span>Pace</div><div style="margin-bottom:16px">${sel("bfPace",PACES,0)}</div>
    <div class="fld2" style="margin-bottom:16px">
      <div><div class="fnum"><span>8</span>Start date</div><input class="inp" type="date" id="bfStart" value="2026-12-14"></div>
      <div><div class="fnum"><span>9</span>End date</div><input class="inp" type="date" id="bfEnd" value="2027-01-11"></div>
    </div>
    <div class="fnum"><span>10</span>Status</div><div>${sel("bfStatus",BSTAT,0)}</div>`,
   `<div style="display:grid;grid-template-columns:1fr 1.5fr;gap:10px"><button class="btn" data-close>Cancel</button><button class="btn p" data-bsave="1">Save blog</button></div>`);
}
function saveBlog(){
  const topic=($("bfTopic").value||"").trim();
  if(!topic){toast("Add a topic first");return;}
  const sd=$("bfStart").value,ed=$("bfEnd").value;
  if(ed&&sd&&ed<sd){toast("End date must be after the start date");return;}
  BLOGS.unshift({pid:"BL-"+(BLOGS.length+1041),sid:+$("bfSeries").value,cl:S.clinic,type:BTYPES[+$("bfType").value],topic,hub:+$("bfHub").value,pace:PACES[+$("bfPace").value],start:sd,end:ed,st:BSTAT[+$("bfStatus").value]});
  closeAll();S.cty="Blog";render();toast("Blog added to the series");
}
const SFC={all:"var(--studio-primary)",draft:"#9aa3a5",review:"#f26a2e",scheduled:"var(--studio-primary)",published:"var(--studio-primary)",failed:"#b84034"};
function typeTabs(){
  const B=cur(),all=CON.filter(c=>B.some(b=>b.id===c.b));
  const types=[["all","All content","var(--studio-primary)",all.length],...Object.keys(TYPE).filter(t=>t!=="Blog").map(t=>[t,TYPE[t].label+"s",TYPE[t].c,all.filter(c=>c.type===t).length]),["Blog","Blogs","#8a6417",BLOGS.filter(b=>b.cl===S.clinic).length]];
  return `<nav class="ctabs" role="tablist" aria-label="Content type">${types.map(t=>{const on=S.cty===t[0];return `<button class="ctab ${on?"on":""}" style="--tc:${t[2]}" role="tab" aria-selected="${on}" data-ctype="${t[0]}">${ctIcon(t[0])}${t[1]}<span class="cn">${t[3]}</span></button>`;}).join("")}</nav>`;
}
function vContent(){
  if(S.cty==="Landing")return lpWorkspace();
  if(S.cty==="Blog")return bxView();
  const B=cur(),all=CON.filter(c=>B.some(b=>b.id===c.b)),items=all.filter(c=>S.cty==="all"||c.type===S.cty);
  const list=items.filter(c=>S.ctab==="all"||c.st===S.ctab);
  const stats=[["all","All",items.length],["draft","Drafts",items.filter(c=>c.st==="draft").length],["review","Awaiting approval",items.filter(c=>c.st==="review").length],["scheduled","Scheduled",items.filter(c=>c.st==="scheduled").length],["published","Published",items.filter(c=>c.st==="published").length],["failed","Failed",items.filter(c=>c.st==="failed").length]];
  return `
  <div class="ph"><div><div class="eyebrow">Content studio</div><h1>Everything you publish</h1><p>Pick a content type, then narrow it by status.</p></div>
    <div class="end"><button class="btn p" data-new="1">+ New content</button></div></div>
  ${typeTabs()}
  <div class="sfchips">${stats.map(t=>`<button class="sch" aria-pressed="${S.ctab===t[0]}" data-ct="${t[0]}"><i style="background:${SFC[t[0]]}"></i>${t[1]}<em>${t[2]}</em></button>`).join("")}</div>
  <div class="cgrid">${list.map(c=>`<div class="ccard" data-open="${c.id}" role="button" tabindex="0"><div class="cov" style="background:${TYPE[c.type].bg}"><span class="chan" style="color:${TYPE[c.type].c}">${platIcons(c.ch)}${esc(TYPE[c.type].label)} · ${esc(c.ch)}</span><span>${esc(c.t)}</span></div><div class="cbody"><div class="cmeta"><span>${esc(bName(c.b))} · ${esc(c.date)}</span><span class="pill ${STG[c.st][1]}">${STG[c.st][0]}</span></div></div></div>`).join("")||`<div class="card small" style="grid-column:1/-1;text-align:center;padding:44px">Nothing here yet.</div>`}</div>`;
}

/* ---------- Brand library ---------- */
const GCARDS=[
  {t:"Clinical claims",tag:"Required",cls:"t-warn",ic:"!",c:"#c99a33",bg:"#fbf1d9",d:"Every treatment claim is checked by a second reviewer before it is approved.",a:"All posts and pages"},
  {t:"Patient stories",tag:"Required",cls:"t-warn",ic:"!",c:"#c99a33",bg:"#fbf1d9",d:"Patient stories need written consent. No names or photos without it.",a:"Social and blogs"},
  {t:"Pricing",tag:"Recommended",cls:"t-info",ic:"i",c:"var(--studio-primary)",bg:"#d8edf1",d:"Show prices as estimates and confirm them at consultation.",a:"Landing pages and offers"},
  {t:"Language",tag:"Preference",cls:"t-mut",ic:"✎",c:"#3f6f52",bg:"#dcebe0",d:"Say \"patients\", not \"clients\". Keep sentences short and plain.",a:"Everything"}
];
function vBranches(){
  const c=clinic(),B=branchesOf(c.id);
  const accBox=(lbl,on)=>`<div class="acc ${on?"on":""}"><span class="plat-row">${platIcon(lbl)}${lbl}</span><b>${on?"Connected":"Not connected"}</b></div>`;
  return `
  <div class="ph"><div><div class="eyebrow">Branches</div><h1>Your locations</h1><p>Each branch of ${esc(c.name)} has its own address, accounts and reporting.</p></div></div>
  <section class="clinic-card">
    <div>
      <div class="eyebrow" style="font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:#f26a2e;font-weight:700">Clinic</div>
      <h2>${esc(c.name)}</h2>
      <p style="color:#ffffff;margin:0">${B.length} ${B.length>1?"branches":"branch"} · ${c.services.map(esc).join(" · ")}</p>
      <div class="hmeta" style="margin-top:20px"><span>${esc(c.web)}</span><span>${esc(c.hours)}</span></div>
    </div>
    <div class="info">
      <div><span>☎</span>${esc(c.phone)}</div>
      <div><span>✉</span>hello@${esc(c.web)}</div>
      <div><span>⏱</span>${esc(c.hours)}</div>
    </div>
  </section>
  <div class="bgrid">
    ${B.map(b=>`<article class="bcard" style="--bc:${b.bc}">
      <div class="top2"><div><div class="flabel" style="color:${b.bc}">Branch</div><h3>${esc(b.name)}</h3></div>${ring(b.health/100,b.health>=75?"var(--studio-primary)":"#f26a2e",88,7,b.health,"health")}</div>
      <div class="row"><span>⌖</span>${esc(b.addr)}</div>
      <div class="row"><span>☎</span>${esc(b.phone)}</div>
      <div class="row"><span>↗</span>${esc(b.web)}</div>
      <div class="row"><span>⏱</span>${esc(b.hours)}</div>
      <div><div class="flabel" style="margin-bottom:8px">Connected accounts</div><div class="accs">${accBox("Google",b.acc.gbp)}${accBox("Facebook",b.acc.fb)}${accBox("Instagram",b.acc.ig)}</div></div>
      <div style="display:flex;gap:10px;justify-content:flex-end"><button class="btn sm" data-toast="Editing branch details is not connected in this prototype">Edit details</button><button class="btn sm p" data-toast="Opening branch SEO view (prototype)">View SEO</button></div>
    </article>`).join("")}
    <button class="add-card" data-addbr="1"><div><span>+</span>Add a branch to ${esc(c.name)}</div></button>
  </div>
  <p class="small" style="margin-top:18px">Branch splits are estimated until branch-level tracking is connected.</p>`;
}

function vSettings(){return vTeam();}

/* ---------- New content: step-by-step flow (follows the original post steps) ---------- */
const TONES=["Friendly and welcoming","Professional and clear","Warm and conversational"];
const AUDS=["New patients","Existing patients","Families"];
const OCC=["Christmas","Holidays","New Year","Valentine’s Day","Dental Hygiene Month","Back to school"];
const GOAL_DESC={"Educate patients":"Explain a treatment or answer a common question.","Promote a treatment":"Highlight a service with a clear next step.","Build trust":"Introduce the team and how you care for patients.","Update patients":"Share hours, closures or news.","Promote a service":"Highlight one service this month.","Book consultations":"Invite people to book a first visit.","Promote an offer":"Feature a limited offer clearly."};
const GOAL_LINE={"Educate patients":"Here is what to know before you visit.","Promote a treatment":"Ask about the options available this month.","Build trust":"Our team has helped many families like yours.","Update patients":"Our hours and details are listed below.","Promote a service":"Book in and see how it could work for you.","Book consultations":"Consultations are open this week.","Promote an offer":"Ask about this month's offer at reception."};
const WIZ_KEYS=["type","topic","goal","look","voice","gen","review","schedule","done"];
const WIZ_LBL={type:"Type",topic:"Topic",goal:"Goal",look:"Look",voice:"Voice",gen:"Generate",review:"Review",schedule:"Schedule",done:"Done",upload:"Upload",plan:"Goal and tone",bplan:"Plan",bcreate:"Create",breview:"Review",bpublish:"Publish",sgen:"Series",stopics:"Topics",sdone:"Done",xplan:"Plan",xgen:"Generate",xedit:"Edit",xrev:"Review",xsched:"Schedule",xdone:"Done",gplan:"Details",ggen:"Create",grev:"Review",gsched:"Schedule",gdone:"Done"};
const th=(l,t,w,h,bg,x="")=>`<i style="left:${l}%;top:${t}%;width:${w}%;height:${h}%;background:${bg};${x}"></i>`;
const LOOKS=[
 ["rotate","Rotate","A different look each draft",[0,1].map(r=>[0,1,2].map(c=>th(8+c*30,10+r*46,24,36,["#fde4d4","#f26a2e","#2b2a33","#dbeaf0","#f0f0f0","#fdf0c4"][r*3+c],"border-radius:5px")).join("")).join("")],
 ["pastel","Pastel shapes","Soft colours, rounded shapes",th(0,0,100,100,"#fbe2ec")+th(70,-10,50,60,"#cfe6ff","border-radius:50%")+th(12,20,40,6,"#1f6b4a","border-radius:3px")+th(30,40,42,60,"#fff","border-radius:10px")],
 ["centre","Centre frame","Picture framed in the middle",th(0,0,100,100,"#fff")+th(35,22,30,44,"#cbd5e1","border-radius:8px")+th(25,78,50,6,"#f26a2e","border-radius:3px")],
 ["bold","Bold colour","Brand colour fills the post",th(0,0,100,100,"#1f6b4a")+th(12,28,50,5,"#fff","border-radius:3px")+th(12,40,35,4,"#9fd0d8","border-radius:3px")+th(68,38,20,30,"#f26a2e","border-radius:6px")],
 ["bw","Black and white","B&W photo, one accent",th(0,0,100,55,"#9a9a9a")+th(0,55,100,45,"#ececec")+th(10,68,45,5,"#15131f","border-radius:3px")+th(10,80,20,4,"#f26a2e","border-radius:3px")],
 ["geo","Geometric","Clean blocks and angles",th(0,0,100,100,"#fff")+th(60,0,40,40,"#8fd4ad","clip-path:polygon(100% 0,0 0,100% 100%)")+th(15,40,30,40,"#d8e7de")],
 ["minimal","Minimal","Photo, logo and a short phrase",th(0,0,100,100,"#c9d6cf")+th(10,14,14,10,"#fff","border-radius:3px")+th(10,70,50,4,"#fff","border-radius:2px")],
 ["minbw","Minimal B&W","Bold black headline",th(0,0,100,62,"#9a9a9a")+th(0,62,100,38,"#ececec")+th(8,74,60,8,"#15131f","border-radius:2px")+th(8,86,30,4,"#f26a2e","border-radius:2px")],
 ["classic","Classic","Headline, picture, call to action",th(0,0,100,100,"#fff")+th(10,12,40,6,"#15131f","border-radius:3px")+th(10,24,80,40,"#d7dde6","border-radius:6px")+th(0,84,100,16,"#f26a2e")]
];
const topicTitle=n=>n.custom.trim()||(n.occ?n.occ+" at "+clinic().name:n.topic);
const dateLbl=iso=>new Date(iso+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"});
function npDefaults(){return {key:"type",type:"Social",topic:TOPIC_SETS.Social[0],custom:"",occ:"",goal:GOALS.Social[0],look:"rotate",tone:TONES[0],aud:AUDS[0],instr:"",branches:[cur()[0].id],ch:[CHANNELS.Social[0][0]],draft:null,msg:0,feedback:"",date:"2026-12-10",time:"10:00",tz:"Pacific Time (PT)",day:null,file:null,fileErr:"",show:"",cover:0,cta:"Book a consultation"};}
function wizKeys(){if(S.np.type==="Video")return VIDEO_KEYS;if(S.np.type==="Blog")return BLOG_KEYS;if(S.np.type==="Social")return SOCIAL_KEYS;if(S.np.type==="Google")return GOOGLE_KEYS;return WIZ_KEYS.filter(k=>k!=="look"||S.np.type==="Social");}
function canNext(){const n=S.np;switch(n.key){
  case "topic":return !!(n.custom.trim()||n.topic||n.occ)&&n.branches.length>0;
  case "goal":return !!n.goal;
  case "look":return !!n.look;
  case "voice":return !!(n.tone&&n.aud&&n.ch.length);
  case "xqty":case "gqty":return !!(NF(n).qty>=1&&NF(n).qty<=30);
  case "xplan":{const f=NF(n);return !!(f.platforms.length&&f.cta&&f.qty>=1&&f.qty<=30);}
  case "xcontent":return !!NF(n).topic;
  case "xreview":return NF(n).status==="approved";
  case "xcreate":{const f=NF(n);return f.status==="approved"&&!!f.cap;}
  case "gcreate":return NF(n).status==="approved";
  case "xgen":{const f=NF(n);return !!(f.cap&&f.platforms.every(x=>f.cap[x]&&f.cap[x].text.trim()));}
  case "xedit":{const f=NF(n);return !!(f.cap&&f.platforms.every(x=>f.cap[x]&&f.cap[x].text.trim()));}
  case "xrev":return NF(n).status==="approved";
  case "gplan":{const f=NF(n);return !!(f.cta&&f.qty>=1&&f.qty<=30);}
  case "gcontent":{const f=NF(n);return !!(f.topic&&(f.ptype==="Offer"?(f.otitle&&f.ostart&&f.oend):f.ptype==="Event"?(f.etitle&&f.estart&&f.eend):true));}
  case "greview":return NF(n).status==="approved";
  case "ggen":return !!NF(n).cap;
  case "grev":return NF(n).status==="approved";
  case "sgen":return !!(n.s&&n.s.approved);
  case "stopics":return !!(n.s&&n.s.topics&&n.s.topics.length);
  case "bplan":return !!(n.s&&n.s.approved&&n.s.topics&&n.s.topics.length);
  case "bcreate":{const p=nbPost();return !!(p&&p.body.length);}
  case "breview":{const p=nbPost();return !!(p&&p.status==="ready");}
  case "bpublish":{const p=nbPost();return !!(p&&p.status==="published");}
  case "xcta":case "gcta":return !!NF(n).cta;
  case "vcta":return !!n.cta;
  case "vplan":return !!(n.file&&n.show.trim()&&n.ch.length&&n.branches.length&&n.cta);
  case "vqty":return true;
  case "plan":return !!(n.file&&n.show.trim()&&n.ch.length&&n.branches.length&&n.goal&&n.tone&&n.cta);
  case "schedule":return !!n.date&&!!n.time;
  default:return true;}}
function goStep(d){const n=S.np,ks=wizKeys();let j=ks.indexOf(n.key)+d;if(d>0&&!canNext())return;if(d<0&&ks[j]==="gen")j--;if(j<0||j>=ks.length)return;n.key=ks[j];if(n.key==="gen")startGen();renderNew();}
function startGen(){const n=S.np;n.msg=0;const tick=()=>{if(S.np!==n||n.key!=="gen")return;n.msg++;if(n.msg<3){renderNew();setTimeout(tick,750);}else{n.draft=makeDraft(n);n.key="review";renderNew();}};setTimeout(tick,750);}
function makeDraft(n){if(n.type==="Video")return makeVideoDraft(n);const ver=(n.draft?n.draft.ver:0)+1,t=topicTitle(n),tl=t.toLowerCase(),cl=clinic().name;
  const lines=[`At ${cl}, we make ${tl} simple, clear and comfortable.`,`Thinking about ${tl}? Our team answers every question at your own pace.`,`Not sure where to start with ${tl}? Book a visit and we will walk you through the options.`];
  const tone=n.tone.startsWith("Warm")?"Come as you are.":n.tone.startsWith("Professional")?"Clear answers, clinical care.":"";
  return {title:t.length>48?t.slice(0,48)+"…":t,body:[lines[(ver-1)%3],GOAL_LINE[n.goal]||"",tone].filter(Boolean).join(" "),ver};}
function npProgress(n){return wizKeys().filter(k=>k!=="done").indexOf(n.key);}
function summaryRail(n){return `
  <div><span>Type</span><b>${esc(TYPE[n.type].label)}</b></div>
  ${n.topic||n.custom?`<div><span>Topic</span><b>${esc(topicTitle(n).slice(0,24))}</b></div>`:""}
  ${n.branches.length?`<div><span>Where</span><b>${n.branches.map(bName).join(", ")}</b></div>`:""}
  ${n.goal?`<div><span>Goal</span><b>${esc(n.goal)}</b></div>`:""}
  ${n.type==="Social"&&n.look?`<div><span>Look</span><b>${esc(LOOKS.find(l=>l[0]===n.look)[1])}</b></div>`:""}`;}
function stepHead(n,title,sub){const ks=wizKeys().filter(k=>k!=="done");return `<div class="whd"><div class="weye">Step ${ks.indexOf(n.key)+1} of ${ks.length}</div><h2>${title}</h2><p>${sub}</p></div>`;}
function bodyFor(n){
  if(n.key==="bplan"&&n.type==="Blog")return blogPlanNew(n);
  if(SX[n.key])return SX[n.key](n);
  if(n.key==="sgen")return seriesBody(n);
  if(n.key==="stopics")return topicsBody(n);
  if(n.key==="sdone")return seriesDoneBody(n);
  if(n.key==="done"&&n.type==="Blog")return blogDoneBody(n);
  switch(n.key){
  case "bplan":return blogPlanBody(n);
  case "bcreate":return blogCreateBody(n);
  case "breview":return blogReviewBody(n);
  case "bpublish":return blogPublishBody(n);
  case "upload":return videoUploadBody(n);
  case "plan":return videoPlanAll(n);
  case "type":return stepHead(n,"What would you like to create?","Pick a format. Each one has its own colour on the planner.")+
    `<div class="tgrid">${Object.keys(TYPE).map(x=>{const t=TYPE[x];return `<button class="tc2" style="--tc:${t.c};--tb:${t.bg}" aria-pressed="${n.type===x}" data-nptype="${x}"><span class="tic">${t.ic}</span><b>${t.label}</b><small>${t.desc}</small></button>`;}).join("")}</div>`;
  case "topic":return stepHead(n,"What is it about?","Choose a topic, or write your own. Add an occasion if there is one.")+
    `<div class="fld"><div class="flabel">Topic</div><div class="chipset">${TOPIC_SETS[n.type].map(x=>`<button class="chip" aria-pressed="${!n.custom&&!n.occ&&n.topic===x}" data-nptopic="${esc(x)}">${esc(x)}</button>`).join("")}</div>
      <input class="inp" id="npCustom" value="${esc(n.custom)}" placeholder="Or write your own idea" style="margin-top:6px"></div>
    <div class="fld"><div class="flabel">Occasion · optional</div><div class="chipset">${OCC.map(o=>`<button class="chip" aria-pressed="${n.occ===o}" data-npocc="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>
    <div class="fld"><div class="flabel">Where it appears</div><div class="chipset">${cur().map(b=>`<button class="chip" aria-pressed="${n.branches.includes(b.id)}" data-npbr="${b.id}">${esc(b.name)}</button>`).join("")}</div></div>`;
  case "goal":return stepHead(n,"What should it achieve?","This shapes the call to action and the wording.")+
    `<div class="gcards">${GOALS[n.type].map(g=>`<button class="gcard" aria-pressed="${n.goal===g}" data-npgoal="${esc(g)}"><b>${esc(g)}</b><small>${esc(GOAL_DESC[g]||"")}</small></button>`).join("")}</div>`;
  case "look":return stepHead(n,"Pick a look","Rotate gives each draft a different style. You can change it later.")+
    `<div class="lgrid">${LOOKS.map(l=>`<button class="lk" aria-pressed="${n.look===l[0]}" data-nplook="${l[0]}"><div class="lt">${l[3]}</div><b>${l[1]}</b><small>${l[2]}</small></button>`).join("")}</div>`;
  case "voice":return stepHead(n,"Voice and channel","We use your brand library by default. Change anything you need.")+
    `<div class="notice"><b>${esc(clinic().name)} brand voice</b><span>${esc(clinic().tone)}. We avoid: ${clinic().avoid.map(esc).join(", ")}.</span></div>
    <div class="twocol">
      <div class="fld"><div class="flabel">Tone</div><div class="chipset">${TONES.map(t=>`<button class="chip" aria-pressed="${n.tone===t}" data-nptone="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
      <div class="fld"><div class="flabel">Audience</div><div class="chipset">${AUDS.map(a=>`<button class="chip" aria-pressed="${n.aud===a}" data-npaud="${esc(a)}">${esc(a)}</button>`).join("")}</div></div>
    </div>
    <div class="fld"><div class="flabel">Channel</div><div class="chipset">${CHANNELS[n.type].map(c=>`<button class="chip" ${c[1]?"":"disabled"} aria-pressed="${n.ch.includes(c[0])}" data-npch="${c[0]}">${platIcon(c[0])}${c[0]}${c[1]?"":" · not connected"}</button>`).join("")}</div></div>
    <div class="fld"><div class="flabel">Your instructions · optional, followed first</div><textarea class="inp ta" id="npInstr" placeholder="For example: mention 10% off implant consultations this month">${esc(n.instr)}</textarea></div>`;
  case "gen":{const msgs=["Reading your brand voice",`Drafting for ${n.branches.map(bName).join(", ")}`,"Checking wording and claims"];
    return `<div class="wgen">${stepHead(n,"Creating your draft","This takes a few seconds. Your choices are kept.")}<div class="spinner"></div><div class="gsteps">${msgs.map((m,i)=>`<div class="gs ${i<n.msg?"ok":i===n.msg?"on":""}"><span>${i<n.msg?"✓":i===n.msg?"●":"○"}</span>${esc(m)}</div>`).join("")}</div></div>`;}
  case "review":{const d=n.draft,t=TYPE[n.type],L=LOOKS.find(l=>l[0]===n.look);
    return `${stepHead(n,"Here is your draft","Check the words. Nothing is published until you confirm.")}
    <div class="review">
      <div class="phone"><div class="scr"><div class="ph-hdr"><span class="av2">${esc(clinic().name.slice(0,2).toUpperCase())}</span><div><b>${esc(clinic().name)}</b><small>${esc(t.label)} · ${esc(n.ch[0]||"")}</small></div></div>
        <div class="pimg" style="background:${t.bg}">${n.type==="Video"?videoFrame(n):(n.type==="Social"?L[3]:"")}<div class="ptitle">${esc(d.title)}</div></div>
        <div class="ptxt">${esc(d.body)}<span class="tg">#${esc(clinic().name.replace(/\s/g,""))} #DentalCare</span></div></div></div>
      <div>
        <div class="fld"><div class="flabel">Title · version ${d.ver}</div><input class="inp" id="npTitle" value="${esc(d.title)}"></div>
        <div class="fld"><div class="flabel">Text</div><textarea class="inp ta" id="npBody" style="min-height:140px">${esc(d.body)}</textarea></div>
        ${n.feedback?`<div class="banner" style="background:var(--warn-s);color:var(--warn)">${esc(n.feedback)}</div>`:""}
        <div class="acts2" style="margin-top:14px">
          <button class="btn p" data-npapprove="1">Approve and continue</button>
          <button class="btn" data-npedit="1">Edit text</button>
          <button class="btn" data-npregen="1">Try another version</button>
          <button class="btn" data-npreject="1">Not this one</button>
        </div>
        <p class="small" style="margin-top:14px">Sample copy. AI generation is simulated in this prototype.</p>
      </div>
    </div>`;}
  case "schedule":return stepHead(n,"When should it go live?","Pick a time. Approved content waits in your schedule.")+
    `<div class="twocol">
      <div>
        <div class="fld"><div class="flabel">Date</div><input class="inp" type="date" id="npDate" value="${n.date}"></div>
        <div class="fld"><div class="flabel">Time</div><div class="chipset">${["09:00","10:00","12:00","15:00","18:00"].map(t=>`<button class="chip" aria-pressed="${n.time===t}" data-nptime="${t}">${t}</button>`).join("")}</div></div>
        <div class="fld"><div class="flabel">Time zone</div><select class="inp" id="npTz">${["Pacific Time (PT)","Mountain Time (MT)","Central Time (CT)","Eastern Time (ET)"].map(z=>`<option ${n.tz===z?"selected":""}>${z}</option>`).join("")}</select></div>
      </div>
      <div class="sumcard">
        <div><span>Type</span><b>${esc(TYPE[n.type].label)}</b></div>
        <div><span>Where</span><b>${n.branches.map(bName).join(", ")}</b></div>
        <div><span>Channel</span><b class="plat-row">${platIcons(n.ch.join(" "))}${esc(n.ch.join(", "))}</b></div>
        <div><span>Goes live</span><b>${dateLbl(n.date)}, ${n.time} ${esc(n.tz.split(" (")[0])}</b></div>
        <div><span>Approval</span><b style="color:var(--ok)">Approved by you</b></div>
        <p class="small" style="margin:4px 0 0">Publishing is not connected in this prototype. Scheduled items stay in Studio.</p>
      </div>
    </div>`;
  case "done":return `<div class="doneb"><div class="tick">✓</div><h2>Scheduled</h2><p>${n.branches.length} ${n.branches.length>1?"items":"item"} for ${n.branches.map(bName).join(", ")} on ${dateLbl(n.date)} at ${n.time}.</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><button class="btn p" data-npgoplanner="1">View in planner</button><button class="btn" data-npgocontent="1">Back to content</button></div></div>`;
  }
  return "";
}
function renderNew(){$("modal").dataset.flow=(S.np&&S.np.type==="Blog")?"blog":"content";
  const n=S.np,t=TYPE[n.type],ks=wizKeys(),ci=ks.indexOf(n.key),steps=ks.filter(k=>k!=="done"),total=steps.length;
  const pct=n.key==="done"?100:Math.round(ci/(total-1)*100);
  const rail=steps.map((k,i)=>{const st=n.key==="done"||i<ci?"done":i===ci?"on":"";return `<li class="${st}"><span class="rn">${st==="done"?"✓":i+1}</span><span>${WIZ_LBL[k]}</span></li>`;}).join("");
  const showFoot=!["gen","review","done","sdone","xsched","xdone","gsched","gdone","xcontent","gcontent"].includes(n.key);
  const foot=showFoot?`<div class="wfoot">${ci>0?`<button class="btn ghost" data-npback="1">← Back</button>`:"<span></span>"}${n.key==="schedule"?`<button class="btn p" data-npconfirm="1">Add to schedule</button>`:`<button class="btn p" data-npnext="1" ${canNext()?"":"disabled"}>${n.key==="vplan"?"Upload video":"Continue"}</button>`}</div>`:"";
  $("modal").innerHTML=`<aside class="rail">
      <div class="rhead"><span class="rdot" style="background:${t.c}"></span><div><small>New content</small><b>${esc(t.label)}</b></div></div>
      <div class="rprog"><div class="rbar"><i style="width:${pct}%;background:${t.c}"></i></div><span>${pct}%</span></div>
      <ol class="rsteps">${rail}</ol>
    </aside>
    <section class="wbody"><button class="x wclose" data-close aria-label="Close">×</button>${bodyFor(n)}${foot}</section>`;
}
function npConfirm(){
  const n=S.np;
  n.branches.forEach(bid=>CON.unshift({id:Date.now()+Math.random(),type:n.type,b:bid,t:n.draft.title,st:"scheduled",date:dateLbl(n.date),time:n.time,ch:n.ch.join(" + ")}));
  n.key="done";renderNew();
}
function closeAll(){$("modal").classList.remove("on");$("drawer").classList.remove("on");$("ov").classList.remove("on");}

/* ---------- Drawers: items and add branch ---------- */
function openDrawer(title,sub,body,foot){
  $("drawer").innerHTML=`<div class="dh"><div><h2>${title}</h2><p>${sub}</p></div><button class="x" data-close aria-label="Close">×</button></div><div class="db">${body}</div><div class="df">${foot}</div>`;
  $("drawer").classList.add("on");$("ov").classList.add("on");
}
function openItem(id){
  const c=CON.find(x=>x.id===id);if(!c)return;const t=TYPE[c.type];
  openDrawer(esc(c.t),`${esc(t.label)} · ${esc(bName(c.b))} · ${esc(c.date)} ${esc(c.time)}`,
    `<div class="cov" style="background:${t.bg};height:220px;border-radius:22px;margin-bottom:20px"><span class="chan" style="color:${t.c}">${esc(t.label)} · ${esc(c.ch)}</span><span>${esc(c.t)}</span></div>
     <div class="fld"><div class="flabel">Status</div><div><span class="pill ${STG[c.st][1]}">${STG[c.st][0]}</span></div></div>
     <div class="note">Publishing is not connected in this prototype.</div>`,
    `<div style="display:grid;grid-template-columns:1fr 1.5fr;gap:10px">${c.st==="review"||c.st==="draft"?`<button class="btn" data-close>Close</button><button class="btn p" data-approve="${c.id}">Approve</button>`:`<button class="btn" data-close>Close</button><button class="btn" disabled>No action needed</button>`}</div>`);
}
function openAddBranch(){
  const c=clinic();
  openDrawer("Add a branch",`Adds a location to ${esc(c.name)}.`,
    `<div class="fld"><div class="flabel">Branch name</div><input class="inp" id="nbName" placeholder="e.g. Eastside"></div>
     <div class="fld"><div class="flabel">Address</div><input class="inp" id="nbAddr" placeholder="Street, city"></div>
     <div class="fld"><div class="flabel">Phone</div><input class="inp" id="nbPhone" placeholder="(000) 000-0000"></div>
     <div class="note">New branches start with no connected accounts. Connect them afterwards.</div>`,
    `<div style="display:grid;grid-template-columns:1fr 1.5fr;gap:10px"><button class="btn" data-close>Cancel</button><button class="btn p" data-savebr="1">Save branch</button></div>`);
}
function saveBranch(){
  const name=($("nbName").value||"").trim();if(!name){toast("Add a branch name first");return;}
  const c=clinic();BRANCHES.push({id:"n"+Date.now(),c:c.id,name,addr:$("nbAddr").value||"Address to add",phone:$("nbPhone").value||c.phone,web:c.web,share:1,health:70,pos:28,pages:100,idx:85,speed:80,acc:{gbp:0,fb:0,ig:0},hours:c.hours,bc:"#8fd4ad"});
  closeAll();render();toast(name+" added to "+c.name);
}

/* ---------- Events ---------- */
document.addEventListener("click",e=>{
  const t=e.target,q=s=>t.closest(s);let b;
  if(b=q("[data-close]")){closeAll();return;}
  if(b=q("[data-v]")){S.v=b.dataset.v;if(b.dataset.cty)S.cty=b.dataset.cty;else if(b.dataset.v==="content")S.cty="all";S.ctab="all";render();window.scrollTo({top:0});return;}
  if(b=q("[data-range]")){S.range=b.dataset.range;render();return;}
  if(b=q("[data-m]")){S.metric=b.dataset.m;render();return;}
  if(b=q("[data-pf]")){S.pf=b.dataset.pf;render();return;}
  if(b=q("[data-it]")){S.itab=b.dataset.it;S.iopen=null;render();return;}
  if(b=q("[data-iopen]")){S.iopen=+b.dataset.iopen;render();return;}
  if(b=q("[data-ct]")){S.ctab=b.dataset.ct;render();return;}
  if(b=q("[data-pt]")){S.pt=b.dataset.pt;render();return;}
  if(b=q("[data-pview]")){S.pview=b.dataset.pview;render();return;}
  if(b=q("[data-pday]")){S.pday=+b.dataset.pday;render();return;}
  if(b=q("[data-iact]")){const i=ISS.find(x=>x.id===+b.dataset.iact);if(i&&i.st==="new"){i.st="progress";toast("Approved. Marked as in progress (prototype).");}else toast("Checked again. No change yet.");render();return;}
  if(b=q("[data-ctype]")){S.cty=b.dataset.ctype;render();return;}
  if(b=q("[data-new]")){S.np=npDefaults();if(b.dataset.day)S.np.day=+b.dataset.day;renderNew();$("modal").classList.add("on");$("ov").classList.add("on");return;}
  if(b=q("[data-nptype]")){const n=S.np,x=b.dataset.nptype;Object.assign(n,{type:x,topic:TOPIC_SETS[x][0],custom:"",occ:"",goal:GOALS[x][0],ch:(DEFCH[x]||[CHANNELS[x][0][0]])});if(x==="Landing"){closeAll();openLPNew(null);return;}renderNew();return;}
  if(b=q("[data-nptopic]")){Object.assign(S.np,{topic:b.dataset.nptopic,custom:"",occ:""});renderNew();return;}
  if(b=q("[data-npocc]")){const n=S.np,o=b.dataset.npocc;n.occ=n.occ===o?"":o;renderNew();return;}
  if(b=q("[data-npbr]")){const n=S.np,id=b.dataset.npbr;n.branches=n.branches.includes(id)?n.branches.filter(x=>x!==id):[...n.branches,id];renderNew();return;}
  if(b=q("[data-npgoal]")){S.np.goal=b.dataset.npgoal;renderNew();return;}
  if(b=q("[data-nplook]")){S.np.look=b.dataset.nplook;renderNew();return;}
  if(b=q("[data-nptone]")){S.np.tone=b.dataset.nptone;renderNew();return;}
  if(b=q("[data-npaud]")){S.np.aud=b.dataset.npaud;renderNew();return;}
  if(b=q("[data-npch]")){const n=S.np,c=b.dataset.npch;n.ch=n.ch.includes(c)?n.ch.filter(x=>x!==c):[...n.ch,c];renderNew();return;}
  if(b=q("[data-nptime]")){S.np.time=b.dataset.nptime;renderNew();return;}
  if(b=q("[data-npcta]")){S.np.cta=b.dataset.npcta;renderNew();return;}
  if(b=q("[data-npnext]")){if(S.np.key==="stopics")sCommit();goStep(1);return;}
  if(b=q("[data-npback]")){goStep(-1);return;}
  if(b=q("[data-npapprove]")){S.np.key="schedule";renderNew();return;}
  if(b=q("[data-npedit]")){const e=$("npBody");if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length);}return;}
  if(b=q("[data-npregen]")){S.np.draft=makeDraft(S.np);renderNew();toast("New version ready");return;}
  if(b=q("[data-npreject]")){Object.assign(S.np,{draft:null,key:"voice",feedback:"Tell us what to change in the voice step, then we will write it again."});renderNew();return;}
  if(b=q("[data-nbsug]")){S.np.b=Object.assign(S.np.b||{},{title:"What to expect at a first visit",kw:"first dental visit",q:"What happens at my first visit?",ang:"General"});renderNew();return;}
  if(b=q("[data-nbgen]")){nbGen();return;}
  if(b=q("[data-nbchg]")){const p=nbPost();if(p){p.status="changes";p.rev.push("Changes requested");}renderNew();toast("Changes requested from the writer");return;}
  if(b=q("[data-nbapp]")){nbApprove();return;}
  if(b=q("[data-nbcms]")){S.cmsOn=true;const p=nbPost();if(p&&(p.status==="ready"||p.status==="published")){p.cms="draft";p.rev.push("CMS draft simulated");}renderNew();toast("CMS connection simulated; no site was changed");return;}
  if(b=q("[data-nbsched]")){const p=nbPost();if(p){p.pub=$("nb_pub").value;p.rev.push("Scheduled for "+p.pub);}renderNew();toast("Scheduled");return;}
  if(b=q("[data-nbpub]")){nbPublish();return;}
  if(b=q("[data-nbview]")){closeAll();S.v="content";S.cty="Blog";S.bx.view="all";render();return;}
  if(b=q("[data-nbnew]")){S.np=npDefaults();S.np.type="Blog";S.np.key="type";renderNew();return;}
  if(b=q("[data-sappr]")){S.np.s.approved=true;renderNew();toast("Series approved. Now plan its topics.");return;}
  if(b=q("[data-sregen]")){S.np.s=null;sEnsure();renderNew();return;}
  if(b=q("[data-sbulk]")){const s=sEnsure();s.topics.forEach((t,k)=>{t.status=b.dataset.sbulk==="all"?"approved":(k<2?"approved":"proposed");});renderNew();return;}
  if(b=q("[data-nact]")){nact(b.dataset.nact,b);return;}
  if(b=q("[data-npconfirm]")){npConfirm();return;}
  if(b=q("[data-npgoplanner]")){closeAll();S.v="planner";render();return;}
  if(b=q("[data-npgocontent]")){closeAll();S.v="content";S.cty=S.np.type;S.ctab="all";render();return;}
  if(b=q("[data-open]")){openItem(+b.dataset.open);return;}
  if(b=q("[data-approve]")){const c=CON.find(x=>x.id===+b.dataset.approve);if(c)c.st="scheduled";closeAll();render();toast("Approved and added to the schedule (prototype)");return;}
  if(b=q("[data-addbr]")){openAddBranch();return;}
  if(b=q("[data-savebr]")){saveBranch();return;}
  if(b=q("[data-bnew]")){openBlogWizard();return;}
  if(b=q("[data-bw]")){bwClick(b);return;}
  if(b=q("[data-bsave]")){saveBlog();return;}
  if(b=q("[data-toast]")){toast(b.dataset.toast);return;}
});
document.addEventListener("input",e=>{const el=e.target,n=S.np;if(!n)return;
  if(el.id==="npShow"){S.np.show=el.value;const bt=document.querySelector("[data-npnext]");if(bt)bt.disabled=!canNext();return;}
  if(el.id==="npCover"){S.np.cover=el.value;return;}
  if(el.id==="npCustom"){n.custom=el.value;n.occ="";renderNew();const i=$("npCustom");i.focus();i.setSelectionRange(el.value.length,el.value.length);return;}
  if(el.id==="npInstr"){n.instr=el.value;return;}
  if(el.id==="npTitle"&&n.draft){n.draft.title=el.value;return;}
  if(el.id==="npBody"&&n.draft){n.draft.body=el.value;return;}
  if(el.id==="npDate"){n.date=el.value;return;}
});
document.addEventListener("change",e=>{
  if(e.target.id==="selClinic"){S.clinic=e.target.value;S.np=null;render();return;}
  if(e.target.id==="npTz"&&S.np){S.np.tz=e.target.value;return;}
  if(e.target.id==="npFile"&&S.np){handleVideo(e.target.files[0]);return;}
});
document.addEventListener("input",e=>{const el=e.target,a=el.dataset.bw;if(!a||!S.bw)return;const b=S.bw;
  if(a==="topic-in"){b.topic=el.value;const n=document.querySelector("[data-bw=next]");if(n)n.disabled=!bwCan();return;}
  if(a==="kw"){b.kw=el.value;return;}
  if(a==="sec"){b.secs[+el.dataset.k]=el.value;return;}
  if(a==="title"){b.title=el.value;return;}
  if(a==="intro"){b.intro=el.value;return;}
  if(a==="body"){b.bodies[+el.dataset.k]=el.value;return;}
});
document.addEventListener("change",e=>{const el=e.target,a=el.dataset.bw;if(!a||!S.bw)return;const b=S.bw,k=el.dataset.key;
  if(a==="sel"){const v=+el.value;if(k.startsWith("plan.")){b.plan[k.slice(5)]=v;}else b[k]=v;renderBW();return;}
  if(a==="date"){b.plan[k.slice(5)]=el.value;return;}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll();});
$("ov").addEventListener("click",closeAll);

(function(){const h=new Date().getHours();const part=h<12?"Good morning":h<17?"Good afternoon":"Good evening";$("greetTxt").textContent=part+", Alex";$("greetDate").textContent=new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});})();

/* ---------- Video post (upload, goal and tone, caption, review) ---------- */
const VIDEO_KEYS=["type","vplan","gen","review","schedule","done"];
const VIDEO_PLATS=[["Instagram Reels",1],["Facebook",1],["YouTube",0],["TikTok",0]];
const DEFCH={Video:["Instagram Reels","Facebook"]};
const CTAS=["Book a consultation","Call the clinic","Visit our website"];
TOPIC_SETS.Video=["Dr. Lee shows how to clean aligners","Behind the scenes at the clinic","A 30-second patient tip"];
GOALS.Video=["Awareness","Education","Engagement","Promotion","Appointment bookings"];
CHANNELS.Video=VIDEO_PLATS;
function handleVideo(file){
  if(!file)return;
  const okType=/\.(mp4|mov)$/i.test(file.name)||/video\/(mp4|quicktime)/.test(file.type);
  if(!okType){S.np.file=null;S.np.fileErr="Choose an MP4 or MOV file.";renderNew();return;}
  if(file.size>100*1024*1024){S.np.file=null;S.np.fileErr="This file is over 100 MB. Choose a smaller video.";renderNew();return;}
  S.np.file={name:file.name,size:file.size,url:URL.createObjectURL(file)};S.np.fileErr="";renderNew();
}
function videoUploadBody(n){const f=n.file;
  return stepHead(n,"Upload your video","An MP4 or MOV up to 100 MB. Upright (9:16) suits Reels, Shorts and TikTok best.")+
  `${n.fileErr?`<div class="banner" style="background:#fde6e4;color:#b0505a">${esc(n.fileErr)}</div>`:""}
   <div class="fld"><div class="flabel">Video file</div><input class="inp" type="file" id="npFile" accept="video/mp4,video/quicktime"><div class="small" style="margin-top:4px">${f?`${esc(f.name)} · ${(f.size/1048576).toFixed(1)} MB`:"No video chosen yet"}</div></div>
   ${f?`<video class="vpreview" src="${f.url}" controls playsinline preload="metadata"></video>`:""}
   <div class="fld"><div class="flabel">Post it to</div><div class="chipset">${CHANNELS.Video.map(c=>`<button class="chip" ${c[1]?"":"disabled"} aria-pressed="${n.ch.includes(c[0])}" data-npch="${c[0]}">${platIcon(c[0])}${c[0]}${c[1]?"":" · not connected"}</button>`).join("")}</div></div>
   <div class="banner">Once approved, it posts to ${esc(n.ch.join(", ")||"no platform chosen")}.</div>
   <div class="fld" style="margin-top:14px"><div class="flabel">What does the video show?</div><textarea class="inp ta" id="npShow" placeholder="For example: Dr. Lee shows how to clean Invisalign trays, filmed in our Concord office">${esc(n.show)}</textarea><small class="small">The caption is written from this. Only use facts you can verify.</small></div>
   <div class="fld"><div class="flabel">Thumbnail picture</div><small class="small">Optional. Your own cover image.</small><input class="inp" type="file" accept="image/*" data-thumb="1"></div>
   <div class="fld"><div class="flabel">Cover picture at second · optional</div><input class="inp" id="npCover" type="number" min="0" value="${n.cover}"></div>
   <div class="fld"><div class="flabel">Where it appears</div><div class="chipset">${cur().map(b=>`<button class="chip" aria-pressed="${n.branches.includes(b.id)}" data-npbr="${b.id}">${esc(b.name)}</button>`).join("")}</div></div>
   <p class="small">Requested by Alex Morgan (automatic)</p>`;
}
function videoPlanBody(n){
  return stepHead(n,"Goal and tone","Captions follow your brand voice. Choose the goal, tone and call to action.")+
  `<div class="fld"><div class="flabel">Goal</div><div class="chipset">${GOALS.Video.map(g=>`<button class="chip" aria-pressed="${n.goal===g}" data-npgoal="${esc(g)}">${esc(g)}</button>`).join("")}</div></div>
   <div class="twocol">
     <div class="fld"><div class="flabel">Tone</div><div class="chipset">${TONES.map(t=>`<button class="chip" aria-pressed="${n.tone===t}" data-nptone="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
     <div class="fld"><div class="flabel">Audience</div><div class="chipset">${AUDS.map(a=>`<button class="chip" aria-pressed="${n.aud===a}" data-npaud="${esc(a)}">${esc(a)}</button>`).join("")}</div></div>
   </div>
   <div class="fld"><div class="flabel">Call to action</div><div class="chipset">${CTAS.map(c=>`<button class="chip" aria-pressed="${n.cta===c}" data-npcta="${esc(c)}">${esc(c)}</button>`).join("")}</div></div>`;
}
function videoFrame(n){const f=n.file;return f?`<video src="${f.url}" muted playsinline style="width:100%;height:100%;object-fit:cover"></video>`:`<div style="display:grid;place-items:center;height:100%;color:var(--studio-primary);font-size:44px">▶</div>`;}
function makeVideoDraft(n){const ver=(n.draft?n.draft.ver:0)+1,show=n.show.trim()||"A short video from the clinic",first=(show.match(/^.{12,}?[.!?](?=\s|$)/)||[show])[0].replace(/[.!?]$/,"").trim()||show;
  const cta={"Book a consultation":"Book your visit through the link in our bio.","Call the clinic":"Call the clinic to book.","Visit our website":"Visit our website to find out more."}[n.cta]||"";
  const variants=[show,`Here is what we want you to see: ${show.charAt(0).toLowerCase()+show.slice(1)}`,`A quick look at ${first.toLowerCase()}.`];
  return {title:first.length>48?first.slice(0,48)+"…":first,body:[variants[(ver-1)%3],cta,`#${clinic().name.replace(/\s/g,"")} #DentalCare`].filter(Boolean).join(" "),ver};}
CON.unshift({id:11,type:"Video",b:"dt",t:"Dr. Lee shows how to clean aligners",st:"review",date:"Dec 17",time:"18:00",ch:"Instagram Reels + Facebook",g:"linear-gradient(160deg,#ece4f9,#c9b3ea)"});

/* ---------- Landing page plan (spreadsheet view) ---------- */
const LPCOLS=[["id","Page ID"],["topic","Topic"],["kw","Target keyword"],["city","City or area"],["aud","Audience and goal"],["offer","Offer"],["tpl","Template"],["facts","Facts (real only)"]];
let LPS=[
 {id:"LP-001",topic:"Invisalign for busy professionals",kw:"invisalign concord",city:"Concord",aud:"Working adults · book a consultation",offer:"Free consultation",tpl:"Service page",facts:"Dr. Lee, 12 years experience (verified)"},
 {id:"LP-002",topic:"Emergency dental care",kw:"emergency dentist",city:"Downtown",aud:"Patients in pain · call the clinic",offer:"",tpl:"Local landing page",facts:"Open Saturdays 9 to 2 (confirmed)"}
];
function landingSheet(){
  return `<div class="ph"><div><div class="eyebrow">Content studio · Landing pages</div><h1>Landing page plan</h1><p>One row per page. Only verified facts go in the last column.</p></div>
    <div class="end"><button class="btn p" data-lpnew="1">+ New page row</button></div></div>
  ${typeTabs()}
  <div class="lpsheet"><table class="lptbl"><thead><tr>${LPCOLS.map(c=>`<th>${c[1]}</th>`).join("")}</tr></thead>
    <tbody>${LPS.map(r=>`<tr>${LPCOLS.map(c=>c[0]==="id"?`<td class="lpid">${esc(r.id)}</td>`:`<td><input class="lpin" data-lpf="${c[0]}" data-lpid="${esc(r.id)}" value="${esc(r[c[0]]||"")}" placeholder="${c[1]}"></td>`).join("")}</tr>`).join("")}</tbody></table></div>
  <p class="note" style="margin-top:14px">Facts (real only) holds verified clinic details. Nothing in that column is invented.</p>`;
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-lpnew]");if(!b)return;LPS.push({id:"LP-"+String(LPS.length+1).padStart(3,"0"),topic:"",kw:"",city:"",aud:"",offer:"",tpl:"",facts:""});render();});
document.addEventListener("input",e=>{const el=e.target;if(!el.dataset||!el.dataset.lpf)return;const r=LPS.find(x=>x.id===el.dataset.lpid);if(r)r[el.dataset.lpf]=el.value;});

/* ---------- Blog management ---------- */
const BXS={proposed:["Proposed","t-info"],approved:["Approved","t-teal"],drafting:["Drafting","t-warn"],draftready:["Draft ready","t-or"],changes:["Needs changes","t-warn"],ready:["Ready to publish","t-ok"],published:["Published","t-ok"],rejected:["Rejected","t-mut"]};
const BXFLOW=[["proposed","Proposed"],["approved","Approved"],["drafting","Drafting"],["draftready","Draft ready"],["ready","Ready"],["published","Published"]];
const BXPROP=[
 {title:"Kids dental health",subject:"Children",notes:"Friendly, reassuring tone for parents.",audience:"Parents of young children",angle:"Practice",topics:["First dental visit","Brushing that works","Sugar and snacks","Sealants explained"]},
 {title:"Whitening and stain care",subject:"Cosmetic",notes:"Honest, evidence-based guidance.",audience:"Adults considering whitening",angle:"General",topics:["What whitening can and cannot do","Coffee and tea stains","Sensitivity after whitening"]}
];
let BSER=[
 {id:"SR-07",title:"Dental implants, step by step",subject:"Implants",notes:"Build trust before the consultation.",audience:"Adults considering implants",angle:"Practice",cl:"hd",status:"approved",pool:["Implant myths, answered"]},
 {id:"SR-08",title:"Emergency dental care",subject:"Emergencies",notes:"Clear, calm guidance for urgent situations.",audience:"Patients in pain",angle:"Local",cl:"hd",status:"approved",pool:[]},
 {id:"SR-09",title:"Family dentistry basics",subject:"Family care",notes:"Simple routines for children and parents.",audience:"Parents",angle:"General",cl:"hd",status:"proposed",pool:["Brushing with kids","First dental visit"]},
 {id:"SR-06",title:"Cosmetic myths",subject:"Cosmetic",notes:"Separate fact from marketing.",audience:"Adults",angle:"General",cl:"hd",status:"rejected",pool:[]}
];
const BXDEF_OUT=["Why this matters","What to expect","Next steps"];
const BXDOC_BODY=o=>`${o}: a plain paragraph for patients, written from the outline. [Editor: verify clinic facts before approval]`;
let BPOST=[
 {pid:"BL-1041",sid:"SR-07",cl:"hd",br:"dt",type:"Blog",title:"What to expect at an implant consultation",kw:"implant consultation",q:"What happens at my first implant visit?",angle:"Practice",vol:"~320/mo (estimate)",part:1,status:"published",outline:["Why a consultation matters","What happens on the day","Next steps"],body:["Why a consultation matters: a plain paragraph for patients.","What happens on the day: a plain paragraph for patients."],doc:null,fb:["Add one line on healing time."],rev:["Drafted 2 Dec","Approved 4 Dec","Published 6 Dec (confirmed)"],cms:"synced",live:"https://harbordental.com/blog/implant-consultation",updated:"6 Dec",pub:"2026-12-06",edited:false},
 {pid:"BL-1042",sid:"SR-07",cl:"hd",br:"dt",type:"Blog",title:"How long do implants last?",kw:"how long implants last",q:"How long will my implant last?",angle:"Practice",vol:"~210/mo (estimate)",part:2,status:"ready",outline:BXDEF_OUT.slice(),body:BXDEF_OUT.map(BXDOC_BODY),doc:null,fb:[],rev:["Drafted 5 Dec","Approved 7 Dec"],cms:"not_connected",live:"",updated:"7 Dec",pub:"2026-12-15",edited:false},
 {pid:"BL-1043",sid:"SR-07",cl:"hd",br:"ws",type:"Blog",title:"Implant aftercare, day by day",kw:"implant aftercare",q:"What should I do after my implant?",angle:"Local",vol:"Unavailable",part:3,status:"draftready",outline:BXDEF_OUT.slice(),body:BXDEF_OUT.map(BXDOC_BODY),doc:null,fb:[],rev:["Drafted 8 Dec"],cms:"none",live:"",updated:"8 Dec",pub:"",edited:false},
 {pid:"BL-1044",sid:"SR-07",cl:"hd",br:"dt",type:"Case Study",title:"Implant myths, answered",kw:"implant myths",q:"Are implants painful?",angle:"Practice",vol:"~90/mo (estimate)",part:4,status:"proposed",outline:[],body:[],doc:null,fb:[],rev:["Proposed by planner 8 Dec"],cms:"none",live:"",updated:"8 Dec",pub:"",edited:false},
 {pid:"BL-1045",sid:"SR-08",cl:"hd",br:"ws",type:"Blog",title:"Toothache: first steps",kw:"toothache what to do",q:"What should I do with a toothache?",angle:"Local",vol:"~480/mo (estimate)",part:1,status:"drafting",outline:BXDEF_OUT.slice(),body:[],doc:null,fb:[],rev:["Approved 8 Dec","Drafting started 8 Dec"],cms:"none",live:"",updated:"8 Dec",pub:"",edited:false},
 {pid:"BL-1046",sid:"SR-08",cl:"hd",br:"dt",type:"Blog",title:"A broken tooth: what to do",kw:"broken tooth",q:"What if my tooth breaks?",angle:"General",vol:"Unavailable",part:2,status:"approved",outline:[],body:[],doc:null,fb:[],rev:["Approved 8 Dec"],cms:"none",live:"",updated:"8 Dec",pub:"",edited:false},
 {pid:"BL-1048",sid:"SR-08",cl:"hd",br:"ws",type:"Blog",title:"Emergency visits: when to call us",kw:"emergency dentist",q:"When should I call an emergency dentist?",angle:"Local",vol:"~150/mo (estimate)",part:3,status:"changes",outline:BXDEF_OUT.slice(),body:BXDEF_OUT.map(BXDOC_BODY),doc:null,fb:["Shorten the intro; make the call number clearer."],rev:["Drafted 6 Dec","Changes requested 7 Dec"],cms:"none",live:"",updated:"7 Dec",pub:"",edited:false},
 {pid:"BL-1047",sid:null,cl:"ms",br:"ms",type:"Blog",title:"Holiday sweets: myths and tips",kw:"holiday sweets teeth",q:"Are holiday sweets bad for teeth?",angle:"General",vol:"Unavailable",part:1,status:"rejected",outline:[],body:[],doc:null,fb:[],rev:["Rejected 3 Dec"],cms:"none",live:"",updated:"3 Dec",pub:"",edited:false}
];
S.bx={view:"series",q:"",f:{br:"all",sid:"all",st:"all",tm:"all"},open:{"SR-07":true,"SR-08":true}};
S.bxp=0; S.bxdraft=null;
function bxPosts(){return BPOST.filter(p=>p.cl===S.clinic);}
function bxDateOk(p){const f=S.bx.f.tm;if(f==="all")return true;if(f==="has")return !!p.pub;if(f==="none")return !p.pub;const now=new Date("2026-12-09T12:00:00");if(!p.pub)return false;const d=new Date(p.pub+"T12:00:00");if(f==="past")return d<now;if(f==="next30")return d>=now&&d<=new Date(now.getTime()+30*864e5);return true;}
function bxVisible(){const f=S.bx.f,q=S.bx.q.trim().toLowerCase();return bxPosts().filter(p=>(f.br==="all"||p.br===f.br)&&(f.sid==="all"||(f.sid==="none"?!p.sid:p.sid===f.sid))&&(f.st==="all"||p.status===f.st)&&bxDateOk(p)&&(!q||p.title.toLowerCase().includes(q)||p.kw.toLowerCase().includes(q)));}
const bxPill=st=>`<span class="pill ${BXS[st][1]}">${BXS[st][0]}</span>`;
function bxNextAct(p){const m={proposed:["Approve or reject","approve"],approved:["Generate draft","draft"],drafting:["Writing…",""],draftready:["Open editor","edit"],changes:["Open editor","edit"],ready:["Schedule or publish","edit"],published:["View live","edit"],rejected:["Restore","restore"]};return m[p.status];}
function bxFlow(st){const i=BXFLOW.findIndex(x=>x[0]===st),dead=st==="rejected"||st==="changes";
  return `<div class="bxflow">${BXFLOW.map((x,k)=>`<span class="bxf ${i>=0&&k<=i&&!dead?"on":""} ${i===k&&!dead?"cur":""}">${x[1]}</span>`).join("")}</div>${dead?`<p class="small" style="margin:6px 0 0">${st==="rejected"?"Rejected. Kept on record so it is not suggested again.":"Needs changes from the editor before it can continue."}</p>`:""}`;}
function bxSerProg(sid){const ps=BPOST.filter(p=>p.sid===sid&&p.status!=="rejected"),c={planned:ps.length,approved:0,drafted:0,published:0};
  ps.forEach(p=>{if(["approved","drafting","draftready","changes","ready","published"].includes(p.status))c.approved++;if(["draftready","changes","ready","published"].includes(p.status))c.drafted++;if(p.status==="published")c.published++;});return c;}
function bxBar(c){const t=Math.max(c.planned,1),seg=(n,col)=>`<i style="width:${Math.max(0,n)/t*100}%;background:${col}"></i>`;return `<div class="bxbar">${seg(c.published,"var(--studio-primary)")}${seg(c.drafted-c.published,"#d9a441")}${seg(c.approved-c.drafted,"#7fc4a0")}${seg(c.planned-c.approved,"#d9e9e0")}</div>`;}
function bxRow(p){const na=bxNextAct(p),act=na&&na[1]?`<button class="btn sm ${na[1]==="approve"||na[1]==="draft"?"p":""}" data-bxa="${na[1]}" data-id="${p.pid}">${na[0]}</button>`:`<span class="small">${na?na[0]:""}</span>`;
  return `<div class="bxrow" data-bxopen="${p.pid}"><span class="bxpart">${p.part||"–"}</span><div class="bxtt"><b>${esc(p.title)}</b><small>${esc(bName(p.br))} · ${esc(p.type)} · ${esc(p.kw)}</small></div><div style="display:flex;gap:6px;align-items:center">${p.doc?'<span class="pill t-mut">Word</span>':""}${bxPill(p.status)}</div>${act}</div>`;}
function bxSeriesCard(s,posts){const c=bxSerProg(s.id),open=!!S.bx.open[s.id];
  return `<article class="bxser"><div class="bxsh"><div><div class="bxst">${esc(s.title)}</div><div class="small">${esc(s.subject)} · ${esc(s.audience)}</div></div><div class="bxsr">${bxPill(s.status)}<button class="bxchev" data-bxexp="${s.id}" aria-expanded="${open}">${open?"▴":"▾"}</button></div></div>
   ${bxBar(c)}
   <div class="bxcounts"><span><b>${c.planned}</b> planned</span><span><b>${c.approved}</b> approved</span><span><b>${c.drafted}</b> drafted</span><span><b>${c.published}</b> published</span></div>
   ${open?`<div class="bxtopics">${posts.map(bxRow).join("")||`<div class="small" style="padding:10px 4px">No topics yet.</div>`}<div class="bxsact"><button class="btn sm" data-bxs="gen" data-id="${s.id}">Generate topics</button></div></div>`:""}
  </article>`;}
function cmsText(p){return {none:"A sample CMS draft can be previewed after approval.",not_connected:"No CMS is connected. A real draft cannot be sent.",draft:"Prototype only: no CMS is connected, and nothing was sent.",synced:"Simulated sync; nothing was sent to a CMS."}[p.cms]||"";}
function bxNewPost(o){return Object.assign({pid:"BL-"+(1041+BPOST.length),type:"Blog",kw:o.title.toLowerCase(),q:"",angle:"General",vol:"Not yet estimated",part:1,status:"proposed",outline:[],body:[],doc:null,fb:[],rev:["Proposed by planner"],cms:"none",live:"",updated:"8 Dec",pub:"",edited:false,sid:null},o);}
function bxNextProp(){for(let i=0;i<BXPROP.length;i++){const c=BXPROP[(S.bxp+i)%BXPROP.length];if(!BSER.some(s=>s.title===c.title)){S.bxp=(S.bxp+i+1)%BXPROP.length;return c;}}return null;}
function bxBodyFor(p){return p.outline.map(BXDOC_BODY);}
function bxDoc(p){const html=`<html><head><meta charset="utf-8"><title>${esc(p.title)}</title></head><body><h1>${esc(p.title)}</h1><p><em>${esc(p.pid)} · ${esc(bName(p.br))} · Keyword: ${esc(p.kw)}</em></p><h2>Outline</h2><ul>${p.outline.map(o=>`<li>${esc(o)}</li>`).join("")}</ul>${p.body.map(b=>`<p>${esc(b)}</p>`).join("")}</body></html>`;return URL.createObjectURL(new Blob([html],{type:"application/msword"}));}
function bxPostAct(a,id){const p=BPOST.find(x=>x.pid===id);if(!p)return;
  if(a==="approve"){p.status="approved";p.rev.push("Approved by you");toast("Topic approved. It can be drafted in the next writer run.");render();return;}
  if(a==="reject"){p.status="rejected";p.rev.push("Rejected by you");toast("Topic rejected and kept on record.");render();return;}
  if(a==="restore"){p.status="proposed";p.rev.push("Restored to proposed");render();return;}
  if(a==="draft"){if(p.status!=="approved")return;if(!p.outline.length)p.outline=BXDEF_OUT.slice();p.status="drafting";p.rev.push("Drafting started");render();
    setTimeout(()=>{p.body=bxBodyFor(p);p.doc=bxDoc(p);p.status="draftready";p.rev.push("Draft and Word file generated");render();toast("Draft and Word file ready for review");},1200);return;}
  if(a==="edit"){openBxDetail(id);return;}
}
function bxSerAct(a,id){const s=BSER.find(x=>x.id===id);if(!s)return;
  if(a==="approve"){s.status="approved";s.pool=(BXPROP.find(x=>x.title===s.title)||{topics:["More patient questions","Care after the visit"]}).topics.slice();toast("Series approved. Generate topics when you are ready.");render();return;}
  if(a==="reject"){s.status="rejected";toast("Series rejected and kept on record.");render();return;}
  if(a==="regen"){const pr=bxNextProp();if(!pr){toast("No more suggestions. Plan a series manually.");return;}Object.assign(s,{title:pr.title,subject:pr.subject,notes:pr.notes,audience:pr.audience,angle:pr.angle,pool:pr.topics.slice()});render();return;}
  if(a==="gen"){if(!s.pool)s.pool=[];const take=s.pool.splice(0,2),picks=take.length?take:["More patient questions"];let part=Math.max(0,...BPOST.filter(p=>p.sid===id).map(p=>p.part||0));
    picks.forEach(t=>{part++;BPOST.push(bxNewPost({title:t,sid:id,cl:s.cl,br:cur()[0].id,part,status:"proposed"}));});toast(picks.length+" topics proposed for review");render();return;}
}
function bxDetAct(a,id){const p=BPOST.find(x=>x.pid===id);if(!p)return;const v=i=>{const el=$(i);return el?el.value:"";};
  if(a==="save"){p.title=v("bd_title").trim()||p.title;p.part=+v("bd_part")||p.part;if(p.body.length){const nb=v("bd_body").split(/\n\n+/).filter(Boolean);if(nb.join("\n")!==p.body.join("\n")){p.body=nb;p.edited=true;}}p.pub=v("bd_pub");p.rev.push("Edited by you");toast("Saved");openBxDetail(id);render();return;}
  if(a==="fb"){const t=v("bd_fb").trim();if(!t){toast("Write feedback first");return;}p.fb.push(t);openBxDetail(id);return;}
  if(a==="changes"){p.status="changes";p.rev.push("Changes requested");closeAll();render();toast("Changes requested from the writer");return;}
  if(a==="edapprove"){if(!p.body.length){toast("Generate a draft first");return;}p.status="ready";p.cms=S.cmsOn?"draft":"not_connected";p.rev.push("Approved by editor");closeAll();render();toast("Approved. CMS draft needs a connected CMS.");return;}
  if(a==="edreject"){p.status="rejected";p.rev.push("Rejected by editor");closeAll();render();return;}
  if(a==="schedule"){const d=v("bd_pub");if(!d){toast("Choose a publish date first");return;}p.pub=d;p.rev.push("Scheduled for "+d);openBxDetail(id);render();toast("Scheduled");return;}
  if(a==="markpub"){const u=v("bd_live").trim();if(!/^https?:\/\//.test(u)){toast("Add the live URL first");return;}if(!$("bd_conf").checked){toast("Confirm the post is live first");return;}p.status="published";p.live=u;p.updated="8 Dec";p.rev.push("Published (confirmed by you)");closeAll();render();toast("Marked as published");return;}
  if(a==="regen"){if(p.edited){toast("Your edits are kept. Regenerating would overwrite them.");return;}p.body=bxBodyFor(p);p.doc=bxDoc(p);p.rev.push("Draft regenerated");openBxDetail(id);render();return;}
  if(a==="cmsconn"){S.cmsOn=true;if(p.status==="ready"||p.status==="published"){if(p.cms!=="draft"){p.cms="draft";p.rev.push("CMS draft simulated");}}toast("CMS connection simulated; no site was changed");render();openBxDetail(id);return;}
  if(a==="restore"){p.status="proposed";closeAll();render();return;}
}
function openBxDetail(pid){const p=BPOST.find(x=>x.pid===pid);if(!p)return;const na=bxNextAct(p),s=BSER.find(x=>x.id===p.sid);
  const acts={proposed:`<button class="btn" data-bxa="reject" data-id="${p.pid}">Reject</button><button class="btn p" data-bxa="approve" data-id="${p.pid}">Approve</button>`,
    approved:`<button class="btn p" data-bxa="draft" data-id="${p.pid}">Generate draft</button>`,
    draftready:`<button class="btn" data-bxd="changes" data-id="${p.pid}">Request changes</button><button class="btn" data-bxd="edreject" data-id="${p.pid}">Reject</button><button class="btn p" data-bxd="edapprove" data-id="${p.pid}">Approve</button>`,
    changes:`<button class="btn" data-bxd="edreject" data-id="${p.pid}">Reject</button><button class="btn p" data-bxd="edapprove" data-id="${p.pid}">Approve</button>`,
    ready:`<button class="btn" data-bxd="schedule" data-id="${p.pid}">Schedule</button><button class="btn p" data-bxd="markpub" data-id="${p.pid}">Mark as published</button>`,
    rejected:`<button class="btn p" data-bxa="restore" data-id="${p.pid}">Restore</button>`,drafting:"",published:""}[p.status]||"";
  const wordCard=p.doc?`<div class="wfile"><span class="wic">W</span><div><b>${esc(p.pid)}.doc</b><small>Word file generated from the draft</small></div><a class="btn sm p" href="${p.doc}" download="${esc(p.pid)}.doc">Download</a></div>`:`<div class="wfile wfile-empty"><span class="wic">W</span><div><b>No Word file yet</b><small>Generate the draft to create the Word file.</small></div></div>`;
  const cmsBox=(p.status==="ready"||p.status==="published")?(S.cmsOn?`<div class="cmsbox"><div><b>Sample CMS draft</b><small>${esc(cmsText(p))}</small></div>${p.cms==="draft"?`<a class="btn sm" href="#cms-draft-${esc(p.pid)}" onclick="return false" title="Prototype preview link">Open sample CMS draft</a>`:""}</div>`:`<div class="cmsbox"><div><b>No CMS connected</b><small>Try the simulated connection; no draft will be sent.</small></div><button class="btn sm p" data-bxd="cmsconn" data-id="${p.pid}">Simulate CMS connection</button></div>`):`<div class="cmsbox cmsoff"><div><b>CMS link</b><small>Appears here once the blog is approved.</small></div></div>`;
  const liveBox=p.status==="published"&&p.live?`<div class="bxfld"><span class="lbl">Live URL</span><a href="${esc(p.live)}" target="_blank" style="color:var(--studio-primary);font-weight:600">${esc(p.live)}</a></div>`:"";
  const body=`<div class="bxnext"><span class="lbl">Next action</span><div style="font-weight:700;color:var(--studio-primary);margin-top:4px">${na?esc(na[0]):""}</div></div>
   ${bxFlow(p.status)}
   <div style="margin:14px 0">${wordCard}</div>
   <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Blog title</span><input class="inp" id="bd_title" value="${esc(p.title)}"></div>
   <div class="bxfld2" style="margin-bottom:12px"><div class="bxfld"><span class="lbl">Post ID</span><input class="inp" value="${esc(p.pid)}" readonly></div><div class="bxfld"><span class="lbl">Part number</span><input class="inp" id="bd_part" type="number" min="1" value="${p.part||""}"></div></div>
   <div class="small" style="margin-bottom:12px">${esc(s?s.title:"No series")} · ${esc(bName(p.br))} · ${esc(p.type)} · Updated ${esc(p.updated)}</div>
   <details class="bxdet" open><summary>Planning and SEO <span>▾</span></summary><div><div><span class="lbl">Target keyword</span>${esc(p.kw)}</div><div><span class="lbl">Question it answers</span>${esc(p.q)}</div><div><span class="lbl">Angle</span>${esc(p.angle)}</div><div><span class="lbl">Monthly searches</span>${esc(p.vol)}</div><div><span class="lbl">Outline</span><ol style="margin:4px 0 0 18px">${p.outline.map(o=>`<li>${esc(o)}</li>`).join("")||"<li class='small'>Not generated yet</li>"}</ol></div></div></details>
   <details class="bxdet" ${p.body.length?"open":""}><summary>Draft <span>▾</span></summary><div><div class="bxfld"><span class="lbl">Draft text</span><textarea class="inp ta" id="bd_body" rows="7" ${p.body.length?"":"disabled"}>${esc(p.body.join("\n\n"))}</textarea></div>${p.body.length?`<button class="btn sm" data-bxd="regen" data-id="${p.pid}">Regenerate draft</button>`:""}</div></details>
   <details class="bxdet" open><summary>Editor feedback <span>▾</span></summary><div>${p.fb.map(f=>`<div class="small">• ${esc(f)}</div>`).join("")||`<span class="small">No feedback yet.</span>`}<div style="display:flex;gap:8px"><input class="inp" id="bd_fb" placeholder="Add feedback for the writer"><button class="btn sm" data-bxd="fb" data-id="${p.pid}">Add</button></div></div></details>
   <details class="bxdet" open><summary>Publishing <span>▾</span></summary><div>${cmsBox}<div class="bxfld"><span class="lbl">Publish date</span><input class="inp" id="bd_pub" type="date" value="${p.pub}"></div>${liveBox}<div class="bxfld"><span class="lbl">Live URL</span><input class="inp" id="bd_live" value="${esc(p.live)}" placeholder="Added after the post is live"></div><label class="small" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="bd_conf"> I have confirmed this post is live</label></div></details>
   <details class="bxdet"><summary>Revision history <span>▾</span></summary><div>${p.rev.map(r=>`<div class="small">• ${esc(r)}</div>`).join("")}</div></details>`;
  openDrawer(esc(p.title),`Post ${esc(p.pid)}`,body,`<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap"><button class="btn" data-close>Close</button><button class="btn" data-bxd="save" data-id="${p.pid}">Save</button>${acts}</div>`);
}
function openBxNew(){const sers=BSER.filter(s=>s.cl===S.clinic&&s.status==="approved");
  openDrawer("New blog","Topic suggestions are simulated in this prototype; you decide.",
  `<div class="bxfld" style="margin-bottom:12px"><span class="lbl">Blog title</span><input class="inp" id="bn_title" placeholder="For example: What to expect at an implant consultation"></div>
   <div class="bxfld2" style="margin-bottom:12px"><div class="bxfld"><span class="lbl">Clinic / branch</span><select class="inp" id="bn_br">${cur().map(b=>`<option value="${b.id}">${esc(clinicName(S.clinic))} · ${esc(b.name)}</option>`).join("")}</select></div><div class="bxfld"><span class="lbl">Type</span><select class="inp" id="bn_type"><option>Blog</option><option>Case Study</option></select></div></div>
   <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Series</span><select class="inp" id="bn_sid"><option value="none">No series</option>${sers.map(s=>`<option value="${s.id}">${esc(s.title)}</option>`).join("")}</select></div>
   <div class="bxfld2" style="margin-bottom:12px"><div class="bxfld"><span class="lbl">Target keyword</span><input class="inp" id="bn_kw"></div><div class="bxfld"><span class="lbl">Angle</span><select class="inp" id="bn_ang"><option>General</option><option>Local</option><option>Practice</option></select></div></div>
   <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Question it answers</span><input class="inp" id="bn_q"></div>
   <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap"><button class="btn" data-bxs="suggest">Show sample suggestions</button><span class="small" style="align-self:center">Suggestions are simulated in this prototype. Search volume is an estimate.</span></div>
   <details class="bxdet"><summary>Advanced details <span>▾</span></summary><div><div class="bxfld"><span class="lbl">Monthly searches (estimate)</span><input class="inp" id="bn_vol" placeholder="Leave blank if unknown"></div><div class="bxfld"><span class="lbl">Requirements or outline</span><textarea class="inp ta" id="bn_req" placeholder="Optional"></textarea></div><div class="bxfld"><span class="lbl">Writer assignment</span><input class="inp" id="bn_wr" placeholder="Optional"></div></div></details>`,
  `<div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" data-close>Cancel</button><button class="btn p" data-bxs="add">Add as proposed</button></div>`);}
function openBxSeries(){const pr=S.bxdraft||(S.bxdraft=bxNextProp());if(!pr){toast("No more suggestions. Plan a series manually.");S.bxdraft=null;return;}
  openDrawer("New series suggestion","Sample suggestions are simulated. Edit, approve or reject them.",
  `<div class="bxfld" style="margin-bottom:12px"><span class="lbl">Series title</span><input class="inp" id="bs_title" value="${esc(pr.title)}"></div>
   <div class="bxfld2" style="margin-bottom:12px"><div class="bxfld"><span class="lbl">Subject</span><input class="inp" id="bs_sub" value="${esc(pr.subject)}"></div><div class="bxfld"><span class="lbl">Angle</span><input class="inp" id="bs_ang" value="${esc(pr.angle)}"></div></div>
   <div class="bxfld" style="margin-bottom:12px"><span class="lbl">General notes</span><textarea class="inp ta" id="bs_notes">${esc(pr.notes)}</textarea></div>
   <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Intended audience</span><input class="inp" id="bs_aud" value="${esc(pr.audience)}"></div>
   <div class="bxfld"><span class="lbl">Suggested sequence</span><ol style="margin:4px 0 0 18px;font-size:13.5px">${pr.topics.map(t=>`<li>${esc(t)}</li>`).join("")}</ol></div>`,
  `<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap"><button class="btn" data-bxs="pr">Reject</button><button class="btn" data-bxs="pg">Regenerate</button><button class="btn p" data-bxs="pa">Approve series</button></div>`);}
function bxView(){const V=bxVisible(),ser=BSER.filter(s=>s.cl===S.clinic),f=S.bx.f,v=S.bx.view;
  const sel=(key,label,opts)=>`<select class="bxsel" data-bxf="${key}" aria-label="${label}">${opts.map(o=>`<option value="${o[0]}" ${f[key]===o[0]?"selected":""}>${esc(o[1])}</option>`).join("")}</select>`;
  const approvedSers=ser.filter(s=>s.status==="approved");
  const empty=`<div class="small" style="padding:30px;text-align:center">Nothing here for these filters.</div>`;
  let body="";
  if(v==="series"){
    body+=ser.filter(s=>s.status==="proposed").map(s=>`<div class="bxprop"><span class="lbl">Sample suggestion · new series</span><h3>${esc(s.title)}</h3><p class="small" style="margin:0 0 12px">${esc(s.notes)} Audience: ${esc(s.audience)} · Angle: ${esc(s.angle)}</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn p" data-bxs="approve" data-id="${s.id}">Approve series</button><button class="btn" data-bxs="regen" data-id="${s.id}">Regenerate</button><button class="btn" data-bxs="reject" data-id="${s.id}">Reject</button></div></div>`).join("");
    body+=approvedSers.filter(s=>f.sid==="all"||f.sid===s.id).map(s=>bxSeriesCard(s,V.filter(p=>p.sid===s.id))).join("");
    const loose=V.filter(p=>!p.sid);if(loose.length)body+=`<section class="bxser"><div class="bxst" style="margin-bottom:6px">Unassigned blogs</div>${loose.map(bxRow).join("")}</section>`;
    const rej=ser.filter(s=>s.status==="rejected").length;if(rej)body+=`<p class="small">${rej} rejected series kept on record so they are not suggested again.</p>`;
    if(!body)body=empty;
  } else if(v==="all"){body=V.length?`<div class="bxgrid">${V.map(p=>{const na=bxNextAct(p),sr=BSER.find(x=>x.id===p.sid);return `<article class="bxc" data-bxopen="${esc(p.pid)}" tabindex="0"><div class="bxc-top">${bxPill(p.status)}<span class="bxc-id">${esc(p.pid)}</span></div><h4>${esc(p.title)}</h4><div class="bxc-meta"><span>${esc(bName(p.br))}</span><span>${esc(sr?sr.title:"No series")}</span>${p.part?`<span>Part ${p.part}</span>`:""}${p.doc?`<span class="bxc-word">Word file</span>`:""}</div><div class="bxc-foot"><span class="small">${p.pub?"Publish "+esc(p.pub):"No publish date"}</span>${na&&na[1]?`<button class="btn sm ${na[1]==="approve"||na[1]==="draft"?"p":""}" data-bxa="${na[1]}" data-id="${esc(p.pid)}">${na[0]}</button>`:`<span class="small">${na?esc(na[0]):""}</span>`}</div></article>`;}).join("")}</div>`:empty;}
  else if(v==="attn"){const L=V.filter(p=>["proposed","draftready","changes","ready"].includes(p.status));body=`<section class="bxser" style="padding:6px 18px">${L.map(bxRow).join("")||empty}</section>`;}
  else {const L=V.filter(p=>["ready","published"].includes(p.status)).sort((a,b)=>(a.pub||"z").localeCompare(b.pub||"z"));
    body=`<section class="bxser" style="padding:6px 18px">${L.map(p=>`<div class="bxrow2" data-bxopen="${p.pid}"><span class="date">${p.pub||"No date"}</span><div class="bxtt"><b>${esc(p.title)}</b><small>${esc(bName(p.br))}${p.live?` · <a href="${p.live}" target="_blank" style="color:var(--studio-primary)">Live URL</a>`:""}</small></div>${bxPill(p.status)}<span class="small">${p.status==="ready"?"Schedule or publish":""}</span></div>`).join("")||empty}</section>`;}
  return `<div class="ph"><div><div class="eyebrow">Content studio · Blogs</div><h1>Blogs</h1><p>Sample AI suggestions are simulated; you decide what gets written and published.</p></div><div class="end"><button class="btn" data-bxseries="1">Plan a series</button><button class="btn p" data-bxnew="1">+ Create blog</button></div></div>
  ${typeTabs()}
  <div class="bxstrip">${[["draft","Drafting",["drafting","draftready"]],["attn","Needs review",["proposed","changes","ready"]],["ok","Ready to publish",["ready"]],["live","Published",["published"]]].map(t=>{const n=bxPosts().filter(p=>t[2].includes(p.status)).length;return `<div class="bxs bxs-${t[0]}"><b>${n}</b><span>${t[1]}</span></div>`;}).join("")}</div>
  <div class="bxtool"><input class="bxsearch" id="bxq" placeholder="Search blogs or keywords" value="${esc(S.bx.q)}">${sel("br","Branch",[["all","All branches"],...cur().map(b=>[b.id,b.name])])}${sel("sid","Series",[["all","All series"],["none","No series"],...approvedSers.map(s=>[s.id,s.title])])}${sel("st","Status",[["all","All statuses"],...Object.keys(BXS).map(k=>[k,BXS[k][0]])])}${sel("tm","Publish date",[["all","Any date"],["next30","Next 30 days"],["past","Already passed"],["has","Scheduled (any date)"],["none","No publish date"]])}</div>
  <div class="bxviews">${[["series","Series view"],["all","All blogs"],["attn","Needs my attention"],["queue","Publishing queue"]].map(x=>`<button aria-selected="${v===x[0]}" data-bxview="${x[0]}">${x[1]}</button>`).join("")}</div>
  ${body}`;
}
document.addEventListener("click",e=>{const t=e.target;let b;
  if(b=t.closest("[data-bxnew]")){S.np=npDefaults();S.np.type="Blog";S.np.key="type";renderNew();$("modal").classList.add("on");$("ov").classList.add("on");return;}
  if(b=t.closest("[data-bxseries]")){S.bxdraft=null;openBxSeries();return;}
  if(b=t.closest("[data-bxview]")){S.bx.view=b.dataset.bxview;render();return;}
  if(b=t.closest("[data-bxexp]")){const k=b.dataset.bxexp;S.bx.open[k]=!S.bx.open[k];render();return;}
  if(b=t.closest("[data-bxs]")){const a=b.dataset.bxs,id=b.dataset.id;
    if(a==="pa"){const s={id:"SR-"+(20+BSER.length),title:$("bs_title").value.trim()||S.bxdraft.title,subject:$("bs_sub").value,notes:$("bs_notes").value,audience:$("bs_aud").value,angle:$("bs_ang").value,cl:S.clinic,status:"approved",pool:S.bxdraft.topics.slice()};BSER.push(s);S.bxdraft=null;closeAll();render();toast("Series approved");return;}
    if(a==="pr"){BSER.push({id:"SR-"+(20+BSER.length),title:S.bxdraft.title,subject:S.bxdraft.subject,notes:S.bxdraft.notes,audience:S.bxdraft.audience,angle:S.bxdraft.angle,cl:S.clinic,status:"rejected",pool:[]});S.bxdraft=null;closeAll();render();toast("Series rejected and kept on record");return;}
    if(a==="pg"){S.bxdraft=bxNextProp();openBxSeries();return;}
    if(a==="suggest"){$("bn_title").value=$("bn_title").value||"What to expect at a first visit";$("bn_kw").value=$("bn_kw").value||"first dental visit";$("bn_q").value=$("bn_q").value||"What happens at my first visit?";$("bn_ang").value="General";toast("Suggestions added. Edit anything you like.");return;}
    if(a==="add"){const title=$("bn_title").value.trim();if(!title){toast("Add a blog title first");return;}const sid=$("bn_sid").value==="none"?null:$("bn_sid").value;const part=Math.max(0,...BPOST.filter(p=>p.sid===sid&&sid).map(p=>p.part||0))+1;
      BPOST.push(bxNewPost({title,cl:S.clinic,br:$("bn_br").value,type:$("bn_type").value,sid,kw:$("bn_kw").value||title.toLowerCase(),q:$("bn_q").value,angle:$("bn_ang").value,vol:$("bn_vol").value||"Not yet estimated",part,status:"proposed",rev:["Proposed by you"]}));closeAll();S.bx.view="all";render();toast("Added as proposed");return;}
    bxSerAct(a,id);return;}
  if(b=t.closest("[data-bxa]")){bxPostAct(b.dataset.bxa,b.dataset.id);return;}
  if(b=t.closest("[data-bxd]")){bxDetAct(b.dataset.bxd,b.dataset.id);return;}
  if(b=t.closest("[data-bxopen]")){openBxDetail(b.dataset.bxopen);return;}
});
document.addEventListener("input",e=>{if(e.target.id!=="bxq")return;S.bx.q=e.target.value;render();const i=$("bxq");i.focus();i.setSelectionRange(i.value.length,i.value.length);});
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset||!el.dataset.bxf)return;S.bx.f[el.dataset.bxf]=el.value;render();});

/* ---------- Interactive KPI charts and range dropdown ---------- */
S.kpi={visits:11,impr:11,ctr:11,rank:11};
function kcard(key,label,vals,fmtFn,col,dark,lower){
  if(!vals.length)return `<article class="bk s3"><div class="bkh"><span>${label}</span></div><div class="kval"><b class="num">—</b></div><p class="report-empty">No sample data</p></article>`;
  const labels=reportLabels();
  const n=vals.length,sel=Math.min(S.kpi[key]??n-1,n-1),v=vals[sel],prev=sel>0?vals[sel-1]:null;
  const pct=prev?(v-prev)/prev*100:0,good=lower?pct<=0:pct>=0;
  const W=240,H=60,P=6,mn=Math.min(...vals),mx=Math.max(...vals),r=(mx-mn)||1;
  const X=i=>P+i*(W-2*P)/Math.max(1,n-1),Y=x=>H-P-((x-mn)/r)*(H-2*P);
  const pts=vals.map((x,i)=>[X(i),Y(x)]);
  const d=pts.map((q,i)=>(i?"L":"M")+q[0].toFixed(1)+" "+q[1].toFixed(1)).join(" "),gid="kg"+key;
  const hits=pts.map((q,i)=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="9" fill="transparent" tabindex="0" role="button" aria-label="Week of ${labels[i]}: ${fmtFn(vals[i])}" data-kpi="${key}" data-k="${i}"><title>${labels[i]} · ${fmtFn(vals[i])}</title></circle>`).join("");
  const svg=`<svg class="kspark" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}, ${n} weeks. Showing week of ${labels[sel]}: ${fmtFn(v)}"><defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".16"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${d} L${X(n-1).toFixed(1)},${H} L${X(0).toFixed(1)},${H} Z" fill="url(#${gid})"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${pts[sel][0].toFixed(1)}" cy="${pts[sel][1].toFixed(1)}" r="4" fill="${col}"/>${hits}</svg>`;
  return `<article class="bk s3"><div class="bkh"><span>${label}</span></div><div class="kval"><b class="num">${fmtFn(v)}</b><em class="${good?"up":"dn"}" title="${good?"Better":"Worse"} than the week before">${pct>=0?"▲":"▼"} ${Math.abs(pct).toFixed(1)}%</em></div>${svg}<div class="kfoot"><span title="The week this number describes. Click a point on the chart to view another week.">Week of ${labels[sel]}</span><div class="kfoot-r">${sel<n-1?`<button class="klatest" data-kpi="${key}" data-k="${n-1}">Latest</button>`:""}<div class="kinfo-wrap"><button class="kinfo" aria-describedby="kp_${key}" aria-label="About ${label}">${ICO('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>')}</button><div class="kinfo-pop" role="tooltip" id="kp_${key}">${KDESC[key]}<small>Change shows the difference from the previous week.</small></div></div></div></article>`;
}
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.dataset&&e.target.dataset.kpi){e.preventDefault();e.target.dispatchEvent(new MouseEvent("click",{bubbles:true}));}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-kpi]");if(!b)return;S.kpi[b.dataset.kpi]=+b.dataset.k;render();});
document.addEventListener("change",e=>{const el=e.target;if(el.dataset&&el.dataset.rangesel){S.range=el.value;render();}});

/* ---------- Blog flow in New content: Plan, Create, Review, Publish ---------- */
const BLOG_KEYS=["type","sgen","stopics","sdone"];
function nbPost(){const id=S.np&&S.np.bpid;return id?BPOST.find(x=>x.pid===id)||null:null;}
function nbReadDom(){const n=S.np;if(!n.b)n.b={};['title','br','type','sid','kw','q','ang','vol','part'].forEach(k=>{const el=$('nb_'+k);if(el)n.b[k]=el.value;});}
function nbEnsurePost(){const n=S.np,b=n.b||{},title=(b.title||"").trim();if(!title)return;const sid=b.sid&&b.sid!=="none"?b.sid:null;
  const part=+b.part||(sid?Math.max(0,...BPOST.filter(p=>p.sid===sid).map(p=>p.part||0))+1:1);
  const data={title,cl:S.clinic,br:b.br||cur()[0].id,type:b.type||"Blog",sid,kw:b.kw||title.toLowerCase(),q:b.q||"",angle:b.ang||"General",vol:b.vol||"Not yet estimated",part};
  const ex=nbPost();if(ex){Object.assign(ex,data);}else{const p=bxNewPost(Object.assign({status:"proposed",rev:["Planned in New content"]},data));BPOST.push(p);n.bpid=p.pid;}}
function bwPlanSave(){nbReadDom();nbEnsurePost();}
function nbGen(){const p=nbPost();if(!p)return;if(p.status==="proposed")p.status="approved";if(!p.outline.length)p.outline=BXDEF_OUT.slice();p.status="drafting";p.rev.push("Drafting started");renderNew();
  setTimeout(()=>{p.body=bxBodyFor(p);p.doc=bxDoc(p);p.status="draftready";p.rev.push("Draft and Word file generated");renderNew();toast("Draft and Word file ready");},1200);}
function nbApprove(){const p=nbPost();if(!p)return;const el=$("nb_body");if(el){const v=el.value;p.body=v.split(/\n\n+/).filter(Boolean);}p.status="ready";p.cms=S.cmsOn?"draft":"not_connected";p.rev.push("Approved by editor");renderNew();toast("Approved. Continue to publish.");}
function nbPublish(){const p=nbPost();if(!p)return;const u=$("nb_live").value.trim();if(!/^https?:\/\//.test(u)){toast("Add the live URL first");return;}if(!$("nb_conf").checked){toast("Confirm the post is live first");return;}
  p.status="published";p.live=u;p.updated="8 Dec";p.rev.push("Published (confirmed by you)");renderNew();toast("Marked as published");}
function wordCardNB(p){return p.doc?`<div class="wfile"><span class="wic">W</span><div><b>${esc(p.pid)}.doc</b><small>Word file generated from the draft</small></div><a class="btn sm p" href="${p.doc}" download="${esc(p.pid)}.doc">Download</a></div>`:"";}
function blogPlanBody(n){const b=n.b||(n.b={title:"",br:cur()[0].id,type:"Blog",sid:"none",kw:"",q:"",ang:"General",vol:"",part:""});
  const sers=BSER.filter(s=>s.cl===S.clinic&&s.status==="approved");
  return stepHead(n,"Plan the blog","Ask only what you need now. Advanced details are optional.")+
  `<div class="bxfld" style="margin-bottom:12px"><span class="lbl">Blog title</span><input class="inp" id="nb_title" value="${esc(b.title)}" placeholder="For example: What to expect at an implant consultation"></div>
   <div class="bxfld2" style="margin-bottom:12px"><div class="bxfld"><span class="lbl">Clinic / branch</span><select class="inp" id="nb_br">${cur().map(x=>`<option value="${x.id}" ${b.br===x.id?"selected":""}>${esc(x.name)}</option>`).join("")}</select></div><div class="bxfld"><span class="lbl">Type</span><select class="inp" id="nb_type"><option ${b.type==="Blog"?"selected":""}>Blog</option><option ${b.type==="Case Study"?"selected":""}>Case Study</option></select></div></div>
   <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Series</span><select class="inp" id="nb_sid"><option value="none">No series</option>${sers.map(s=>`<option value="${s.id}" ${b.sid===s.id?"selected":""}>${esc(s.title)}</option>`).join("")}</select></div>
   <div class="bxfld2" style="margin-bottom:12px"><div class="bxfld"><span class="lbl">Target keyword</span><input class="inp" id="nb_kw" value="${esc(b.kw||"")}"></div><div class="bxfld"><span class="lbl">Angle</span><select class="inp" id="nb_ang">${["General","Local","Practice"].map(a=>`<option ${b.ang===a?"selected":""}>${a}</option>`).join("")}</select></div></div>
   <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Question it answers</span><input class="inp" id="nb_q" value="${esc(b.q||"")}"></div>
   <button class="btn" data-nbsug="1">Show sample suggestions</button><p class="small">Suggestions are simulated in this prototype.</p>
   <details class="bxdet" style="margin-top:12px"><summary>Advanced details <span>▾</span></summary><div><div class="bxfld"><span class="lbl">Monthly searches (estimate)</span><input class="inp" id="nb_vol" value="${esc(b.vol||"")}" placeholder="Leave blank if unknown"></div><div class="bxfld"><span class="lbl">Part number</span><input class="inp" id="nb_part" type="number" min="1" value="${esc(b.part||"")}" placeholder="Automatic"></div></div></details>`;}
function blogCreateBody(n){const p=nbPost();if(!p)return stepHead(n,"Create the draft","Complete the plan first.");
  const act=p.status==="drafting"?`<div class="gsteps"><div class="gs on"><span>●</span>Writing the draft and Word file</div></div>`:
    (p.body.length?`<div class="bxfld"><span class="lbl">Draft preview</span><div class="small" style="white-space:pre-wrap">${esc(p.body[0])}</div></div><div style="margin-top:12px"><button class="btn sm" data-nbgen="1">Regenerate draft</button></div>`:`<button class="btn p" data-nbgen="1">Approve topic and generate draft</button>`);
  return stepHead(n,"Create the draft","Sample draft text and Word export are simulated here. Review and edit before using.")+
  `<div class="bxfld" style="margin-bottom:14px"><span class="lbl">Outline</span><ol style="margin:4px 0 0 18px">${(p.outline.length?p.outline:BXDEF_OUT).map(o=>`<li>${esc(o)}</li>`).join("")}</ol></div>${wordCardNB(p)}<div style="margin-top:14px">${act}</div>`;}
function blogReviewBody(n){const p=nbPost();if(!p||!p.body.length)return stepHead(n,"Review","Create the draft first.");
  return stepHead(n,"Review the draft","Edit anything you like, then approve or request changes.")+wordCardNB(p)+
  `<div class="bxfld" style="margin:14px 0"><span class="lbl">Draft</span><textarea class="inp ta" id="nb_body" rows="7">${esc(p.body.join("\n\n"))}</textarea></div>
   <div class="bxfld" style="margin-bottom:14px"><span class="lbl">Editor feedback</span>${p.fb.map(f=>`<div class="small">• ${esc(f)}</div>`).join("")||'<span class="small">No feedback yet.</span>'}</div>
   <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-nbchg="1">Request changes</button><button class="btn p" data-nbapp="1" ${p.status==="ready"?"disabled":""}>Approve draft</button></div>
   ${p.status==="ready"?`<p class="small" style="margin-top:12px">Approved. Continue to publish.</p>`:""}`;}
function blogPublishBody(n){const p=nbPost();if(!p)return stepHead(n,"Publish","Complete the plan first.");
  if(p.status!=="ready"&&p.status!=="published")return stepHead(n,"Publish","Approve the draft first. The CMS is not connected in this prototype.");
  const cms=S.cmsOn?`<div class="cmsbox"><div><b>Sample CMS draft</b><small>${esc(cmsText(p))}</small></div>${p.cms==="draft"?`<a class="btn sm" href="#cms-draft-${esc(p.pid)}" onclick="return false">Open sample CMS draft</a>`:""}</div>`:`<div class="cmsbox"><div><b>No real CMS is connected</b><small>Try the simulated draft preview; nothing will be sent.</small></div><button class="btn sm p" data-nbcms="1">Simulate CMS connection</button></div>`;
  return stepHead(n,"Publish","Demo-only CMS preview. Nothing is sent to a CMS or published.")+cms+
  `<div class="bxfld" style="margin:14px 0"><span class="lbl">Publish date</span><input class="inp" id="nb_pub" type="date" value="${p.pub||"2026-12-15"}"></div>
   <div style="margin-bottom:14px"><button class="btn" data-nbsched="1">Schedule</button></div>
   <div class="bxfld"><span class="lbl">Live URL</span><input class="inp" id="nb_live" value="${esc(p.live)}" placeholder="Paste the URL after it is live"></div>
   <label class="small" style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="nb_conf"> I have confirmed this post is live</label>
   <button class="btn p" data-nbpub="1" ${p.status==="published"?"disabled":""}>Mark as published</button>`;}
function blogDoneBody(n){const p=nbPost();return `<div class="doneb"><div class="tick">✓</div><h2>${p&&p.status==="published"?"Blog published":"Blog saved"}</h2><p>${p?esc(p.title):""}</p>
  ${p&&p.live?`<p class="small"><a href="${esc(p.live)}" target="_blank" style="color:var(--studio-primary)">${esc(p.live)}</a></p>`:""}
  <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><button class="btn p" data-nbview="1">View in Blogs</button><button class="btn" data-nbnew="1">Create another</button></div></div>`;}
document.addEventListener("input",e=>{const id=e.target.id;if(!id||id.indexOf("nb_")!==0||!S.np)return;nbReadDom();const bt=document.querySelector("[data-npnext]");if(bt)bt.disabled=!canNext();});

/* ---------- Blog series-first flow: Series, Topics (duration + parts), Done ---------- */
const SCAD=[{id:"q1-27-12",label:"Weekly, 12 weeks of Q1 2027",weeks:12,start:"2027-01-04"},{id:"q4-26-7",label:"Weekly, 7 weeks of Q4 2026",weeks:7,start:"2026-12-14"},{id:"q4-26-8",label:"Weekly, 8 weeks of Q4 2026",weeks:8,start:"2026-12-14"},{id:"q1-27-9",label:"Weekly, 9 weeks of Q1 2027",weeks:9,start:"2027-01-04"}];
const TOPIC_GEN=["Common questions","Care after the visit","Myths and facts","When to call us","Costs and planning","Choosing a dentist","Preparing for your visit","Questions to ask your dentist","Recovery at home","Follow-up care","Signs to watch for","Keeping results long term"];
function sEnsure(){const n=S.np;if(!n.s){const pr=bxNextProp()||BXPROP[0];n.s={title:pr.title,subject:pr.subject,notes:pr.notes,audience:pr.audience,angle:pr.angle,approved:false,cad:SCAD[0].id,topics:null,committed:false};}return n.s;}
function sCad(s){return SCAD.find(c=>c.id===s.cad)||SCAD[0];}
function sTopicsFor(s,count){const base=(BXPROP.find(x=>x.title===s.title)||{topics:[]}).topics.concat(TOPIC_GEN);const arr=(s.topics||[]).slice(0,count);
  for(let k=arr.length;k<count;k++){const t=base[k%base.length];arr.push({t:k<base.length?t:`${t} (part ${k+1})`,status:"proposed"});}return arr;}
function seriesBody(n){const s=sEnsure();
  return stepHead(n,"Series","Sample suggestions are simulated. Edit anything you like, then approve the series.")+
  `<div class="bxfld" style="margin-bottom:12px"><span class="lbl">Series title</span><input class="inp" data-sf="ser" data-f="title" value="${esc(s.title)}"></div>
   <div class="bxfld2" style="margin-bottom:12px"><div class="bxfld"><span class="lbl">Subject</span><input class="inp" data-sf="ser" data-f="subject" value="${esc(s.subject)}"></div><div class="bxfld"><span class="lbl">Angle</span><input class="inp" data-sf="ser" data-f="angle" value="${esc(s.angle)}"></div></div>
   <div class="bxfld" style="margin-bottom:12px"><span class="lbl">General notes</span><textarea class="inp ta" data-sf="ser" data-f="notes">${esc(s.notes)}</textarea></div>
   <div class="bxfld" style="margin-bottom:16px"><span class="lbl">Intended audience</span><input class="inp" data-sf="ser" data-f="audience" value="${esc(s.audience)}"></div>
   ${s.approved?`<div class="banner" style="background:#e3f3ea;color:var(--studio-primary)">Series approved. Continue to plan its topics.</div>`:`<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-sregen="1">Regenerate series</button><button class="btn p" data-sappr="1">Approve series</button></div>`}`;}
function topicsBody(n){const s=sEnsure(),cad=sCad(s),total=cad.weeks;s.topics=sTopicsFor(s,total);
  const rows=s.topics.map((t,k)=>{const d=new Date(cad.start+"T12:00:00");d.setDate(d.getDate()+7*k);const ds=d.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
    return `<div class="strow"><span class="spart">${k+1} of ${s.topics.length}, ${k<2?"Core":"Supporting"}</span><input class="inp" data-sf="t" data-k="${k}" value="${esc(t.t)}"><span class="sdate">${ds}</span><select class="inp sst" data-sf="st" data-k="${k}">${["proposed","approved","rejected"].map(x=>`<option value="${x}" ${t.status===x?"selected":""}>${x.charAt(0).toUpperCase()+x.slice(1)}</option>`).join("")}</select></div>`;}).join("");
  return stepHead(n,"Topics","Sample topics are prefilled. Edit any title or status; status suggestions are simulated.")+
  `<div class="bxfld" style="margin-bottom:12px"><span class="lbl">Duration</span><select class="inp" data-sf="cad">${SCAD.map(c=>`<option value="${c.id}" ${s.cad===c.id?"selected":""}>${esc(c.label)}</option>`).join("")}</select></div>
   <div class="sbulk"><button class="btn sm" data-sbulk="ai">Suggest statuses (demo)</button><button class="btn sm" data-sbulk="all">Approve all</button><span class="small">${total} topics · starts ${dateLbl(cad.start)}</span></div>
   <div class="stlist">${rows}</div>`;}
function sCommit(){const n=S.np,s=n.s;if(!s||s.committed)return;const cad=sCad(s),sid="SR-"+(20+BSER.length);
  BSER.push({id:sid,title:s.title,subject:s.subject,notes:s.notes,audience:s.audience,angle:s.angle,cl:S.clinic,status:"approved",pool:[],cadence:cad.label});
  s.topics.forEach((t,k)=>{const d=new Date(cad.start+"T12:00:00");d.setDate(d.getDate()+7*k);const iso=d.toISOString().slice(0,10);const st=t.status==="approved"?"approved":t.status==="rejected"?"rejected":"proposed";
    BPOST.push(bxNewPost({title:t.t,sid,cl:S.clinic,br:cur()[0].id,type:"Blog",kw:t.t.toLowerCase(),angle:s.angle,part:k+1,total:s.topics.length,status:st,pub:st==="approved"?iso:"",rev:["Created from series "+s.title]}));});
  s.committed=true;n.sid=sid;}
function seriesDoneBody(n){const s=n.s,cad=sCad(s);const appr=s.topics.filter(t=>t.status==="approved").length;
  return `<div class="doneb"><div class="tick">✓</div><h2>Series saved</h2><p>${esc(s.title)} · ${s.topics.length} topics · ${appr} approved</p><p class="small">${esc(cad.label)} · starts ${dateLbl(cad.start)}</p>
  <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><button class="btn p" data-nbview="1">View in Blogs</button><button class="btn" data-nbnew="1">Create another series</button></div></div>`;}
function sSetFromEl(el){const s=sEnsure(),f=el.dataset.sf;
  if(f==="ser"){s[el.dataset.f]=el.value;}
  else if(f==="t"){s.topics[+el.dataset.k].t=el.value;}
  else if(f==="st"){s.topics[+el.dataset.k].status=el.value;}
  else if(f==="cad"){s.cad=el.value;}}
document.addEventListener("input",e=>{const el=e.target;if(!el.dataset||!el.dataset.sf||!S.np)return;sSetFromEl(el);const bt=document.querySelector("[data-npnext]");if(bt)bt.disabled=!canNext();});
document.addEventListener("change",e=>{const el=e.target;if(el.id==="selClinic"){S.clinic=el.value;S.np=null;render();return;}if(!el.dataset||!el.dataset.sf||!S.np)return;sSetFromEl(el);renderNew();});

/* ---------- Landing pages: manual entry, templates, workspace ---------- */
let LPG=[
 {pid:"LP-001",type:"SEO Landing Page",topic:"Invisalign for busy professionals",aud:"Working adults",city:"Concord",goal:"Book a consultation",offer:"",cl:"hd",br:"dt",tpl:"A",facts:"Dr. Lee has practised for 12 years (verified)",notes:"",slug:"invisalign-concord",related:"Clear aligners overview",files:[],status:"review",by:"Alex Morgan",updated:"2026-12-08",live:""},
 {pid:"LP-002",type:"Campaign Landing Page",topic:"Winter whitening offer",aud:"Existing patients",city:"Downtown",goal:"Call the clinic",offer:"",cl:"hd",br:"ws",tpl:"C",facts:"",notes:"",slug:"",related:"",files:[],status:"draft",by:"Alex Morgan",updated:"2026-12-05",live:""},
 {pid:"LP-003",type:"SEO Landing Page",topic:"Emergency dental care",aud:"Patients in pain",city:"Downtown",goal:"Call the clinic",offer:"",cl:"hd",br:"dt",tpl:"B",facts:"Open Saturdays 9 to 2 (confirmed)",notes:"",slug:"emergency-dentist-downtown",related:"",files:["hours.pdf"],status:"ready",by:"Alex Morgan",updated:"2026-12-07",live:""},
 {pid:"LP-004",type:"SEO Landing Page",topic:"Clear aligners",aud:"Adults",city:"Seaview",goal:"Request a consultation",offer:"",cl:"bo",br:"bo",tpl:"A",facts:"Free consultation available (confirmed)",notes:"",slug:"clear-aligners-seaview",related:"",files:[],status:"published",by:"Alex Morgan",updated:"2026-11-20",live:"https://bayortho.com/clear-aligners-seaview"}
];
const LPT={A:{name:"Template A · Service page",desc:"Headline, short facts and one booking button. Best for a single treatment.",use:"SEO service pages"},B:{name:"Template B · Local page",desc:"City-led headline with a location block and a call button. Best for area pages.",use:"Local landing pages"},C:{name:"Template C · Campaign",desc:"Offer banner, short story and one clear action. Best for time-limited campaigns.",use:"Campaign and offer pages"}};
const LPSTAT={draft:BXS.proposed,review:BXS.draftready,approved:BXS.approved,drafting:BXS.drafting,changes:BXS.changes,draftready:BXS.draftready,ready:BXS.ready,published:BXS.published,rejected:BXS.rejected};
S.lpv="list";S.lpf={br:"all",type:"all",st:"all",up:"all"};S.lpq="";S.lpe=null;
function lpFiltered(){const f=S.lpf,q=S.lpq.trim().toLowerCase(),now=new Date("2026-12-09T12:00:00");
  return LPG.filter(r=>r.cl===S.clinic&&(f.br==="all"||r.br===f.br)&&(f.type==="all"||r.type===f.type)&&(f.st==="all"||r.status===f.st)&&(!q||(r.topic+" "+r.city).toLowerCase().includes(q))&&(f.up==="all"||(function(){const d=(now-new Date(r.updated+"T12:00:00"))/864e5;return f.up==="7"?d<=7:f.up==="30"?d<=30:d>30;})()));}
function lpPreview(r,mini){const t=r.tpl||"A",title=esc(r.topic||"Your page headline"),aud=esc(r.aud||"Who this page is for"),city=esc(r.city||"Your area"),cta=esc(r.goal||"Book a consultation"),offer=esc(r.offer||"");
  const facts=(r.facts||"").split(/\n+/).map(x=>x.trim()).filter(Boolean).slice(0,4);
  const fl=facts.length?facts.map(x=>`<li>${esc(x)}</li>`).join(""):`<li class="lpph">Verified facts appear here</li>`;
  const cls=`lpv tpl-${t}${mini?" mini":""}`;
  if(t==="C")return `<div class="${cls}">${offer?`<div class="lpv-offer">${offer}</div>`:`<div class="lpv-offer lpph">Your offer appears here</div>`}<div class="lpv-hero"><h3>${title}</h3><p>${aud}</p></div><div class="lpv-body"><ul>${fl}</ul><span class="lpv-cta">${cta}</span></div></div>`;
  if(t==="B")return `<div class="${cls}"><div class="lpv-hero"><span class="lpv-pin">${city}</span><h3>${title}</h3><p>${aud}</p></div><div class="lpv-body"><ul>${fl}</ul><div class="lpv-loc">Find us in ${city}</div><span class="lpv-cta">${cta}</span></div></div>`;
  return `<div class="${cls}"><div class="lpv-hero"><h3>${title}</h3><p>${aud}</p></div><div class="lpv-body"><ul>${fl}</ul><span class="lpv-cta">${cta}</span></div></div>`;}
function lpWorkspace(){const rows=lpFiltered(),v=S.lpv||"list";
  const sel=(key,label,arr)=>`<select class="bxsel" data-lpf="${key}" aria-label="${label}">${arr.map(o=>`<option value="${o[0]}" ${S.lpf[key]===o[0]?"selected":""}>${esc(o[1])}</option>`).join("")}</select>`;
  const st=r=>`<span class="lpstat ${LPSTAT[r.status][1]}">${LPSTAT[r.status][0]}</span>`;
  const body=v==="list"?`<div class="bxser" style="padding:4px 0;overflow:hidden"><div style="overflow-x:auto"><table class="btbl"><thead><tr><th>Page / topic</th><th>Type</th><th>Branch</th><th>Location</th><th>Template</th><th>Status</th><th>Requested by</th><th>Updated</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr data-lpopen="${esc(r.pid)}" style="cursor:pointer"><td><b>${esc(r.topic||"Untitled page")}</b><div class="small">${esc(r.pid)}</div></td><td>${esc(r.type)}</td><td>${esc(bName(r.br))}</td><td>${esc(r.city||"–")}</td><td>Template ${esc(r.tpl||"–")}</td><td>${st(r)}</td><td>${esc(r.by)}</td><td class="num">${esc(r.updated)}</td><td><button class="btn sm" data-lpopen="${esc(r.pid)}">View</button></td></tr>`).join("")||`<tr><td colspan="9" style="text-align:center;padding:30px;color:#5b7a6b">No landing pages match these filters.</td></tr>`}</tbody></table></div></div>`
    :`<div class="lpgrid">${rows.map(r=>`<button class="lpcard" data-lpopen="${esc(r.pid)}">${lpPreview(r,true)}<b>${esc(r.topic||"Untitled page")}</b><small>${esc(r.type)} · ${esc(bName(r.br))} · ${esc(r.city||"–")}</small><div>${st(r)}</div></button>`).join("")||`<div class="small" style="grid-column:1/-1;text-align:center;padding:30px">No landing pages match these filters.</div>`}</div>`;
  return `<div class="ph"><div><div class="eyebrow">Content studio · Landing pages</div><h1>Landing Pages</h1><p>You enter the details. Nothing is written for you.</p></div><div class="end"><button class="btn p" data-lpnew="1">+ Create landing page</button></div></div>
  ${typeTabs()}
  <div class="bxtool"><input class="bxsearch" id="lpq" placeholder="Search topic or city" value="${esc(S.lpq)}">${sel("br","Branch",[["all","All branches"],...cur().map(b=>[b.id,b.name])])}${sel("type","Page type",[["all","All page types"],["SEO Landing Page","SEO Landing Page"],["Campaign Landing Page","Campaign Landing Page"]])}${sel("st","Status",[["all","All statuses"],["draft","Draft"],["review","In review"],["ready","Ready to publish"],["published","Published"]])}${sel("up","Last updated",[["all","Any time"],["7","Last 7 days"],["30","Last 30 days"],["older","Older"]])}</div>
  <div class="bxviews">${[["list","List view"],["cards","Preview view"]].map(x=>`<button aria-selected="${v===x[0]}" data-lpview="${x[0]}">${x[1]}</button>`).join("")}</div>
  ${body}`;}
function lpCanGo(r,step){if(step==="details")return !!(r.topic&&r.topic.trim()&&r.city&&r.city.trim()&&r.type);if(step==="template")return !!r.tpl;return true;}
function lpCanReview(r){return !!(r.topic&&r.topic.trim()&&r.facts&&r.facts.trim()&&r.slug&&r.slug.trim());}
function openLPNew(pid){let rec;
  if(pid){rec=JSON.parse(JSON.stringify(LPG.find(x=>x.pid===pid)));}
  else rec={pid:"LP-"+String(LPG.length+1).padStart(3,"0"),type:"SEO Landing Page",topic:"",aud:"",city:"",goal:"",offer:"",cl:S.clinic,br:cur()[0].id,tpl:"",facts:"",notes:"",slug:"",related:"",files:[],status:"draft",by:"Alex Morgan",updated:"2026-12-09",live:""};
  S.lpe={rec,step:"plan",edit:!!pid,prev:rec.tpl||"A"};renderLP();$("modal").classList.add("on");$("ov").classList.add("on");}
function lpDetailsBody(r){const f=(lbl,hint,inner)=>`<div class="bxfld" style="margin-bottom:14px"><span class="lbl">${lbl}</span>${inner}${hint?`<small class="small">${hint}</small>`:""}</div>`;
  return `<div class="whd"><div class="weye">Step 1 of 3</div><h2>Page details</h2><p>Type each detail yourself. Short hints explain what goes in each field.</p></div>
  <div class="bxfld2" style="margin-bottom:14px"><div class="bxfld"><span class="lbl">Page ID</span><input class="inp" value="${esc(r.pid)}" readonly style="background:#f5f9f7"></div>
  <div class="bxfld"><span class="lbl">Page type</span><select class="inp" data-lpc="type"><option ${r.type==="SEO Landing Page"?"selected":""}>SEO Landing Page</option><option ${r.type==="Campaign Landing Page"?"selected":""}>Campaign Landing Page</option></select></div></div>
  ${f("Topic","What the page is about, in plain words.",`<input class="inp" data-lpi="topic" value="${esc(r.topic)}" placeholder="For example: Invisalign for busy professionals">`)}
  <div class="bxfld2">${f("Target audience","Who the page is for.",`<input class="inp" data-lpi="aud" value="${esc(r.aud)}" placeholder="For example: working adults">`)}${f("City / area","Where the clinic serves.",`<input class="inp" data-lpi="city" value="${esc(r.city)}" placeholder="For example: Concord">`)}</div>
  <div class="bxfld2">${f("Audience and goal","What you want the reader to do.",`<input class="inp" data-lpi="goal" value="${esc(r.goal)}" placeholder="For example: Book a consultation">`)}${f("Offer","Leave blank unless a real offer exists.",`<input class="inp" data-lpi="offer" value="${esc(r.offer)}" placeholder="Optional">`)}</div>
  <div class="bxfld"><span class="lbl">Clinic / branch</span><select class="inp" data-lpc="br">${cur().map(b=>`<option value="${b.id}" ${r.br===b.id?"selected":""}>${esc(b.name)}</option>`).join("")}</select></div>`;}
function lpTemplateBody(r){const e=S.lpe,prev=e.prev||r.tpl||"A";const rp=Object.assign({},r,{tpl:prev});
  const wire={A:'<i class="h"></i><i class="l"></i><i class="l s"></i><i class="b"></i>',B:'<i class="h s"></i><i class="k"></i><i class="b"></i>',C:'<i class="o"></i><i class="h"></i><i class="b"></i>'};
  return `<div class="lpt-q"><h3 id="lptQ">Which template would you like to use?</h3><p>Choose one layout. The preview below fills it with your details.</p></div>
  <div class="lptgrid" role="radiogroup" aria-labelledby="lptQ">${["A","B","C"].map(t=>{const nm=LPT[t].name.split(" · ");return `<button type="button" class="lptc ${r.tpl===t?"on":""}" role="radio" aria-checked="${r.tpl===t}" data-lpsel="${t}"><span class="lpt-top"><span class="lpt-letter">${t}</span><span class="lpt-ck"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></span><span class="lpt-wire" aria-hidden="true">${wire[t]}</span><b>${nm[0]}</b><span class="lpt-kind">${nm[1]||""}</span><small class="lpuse">${LPT[t].desc}</small></button>`;}).join("")}</div>
  <span class="lbl">Preview · Template ${prev}</span><div class="lpbig">${lpPreview(rp,false)}</div>`;}
function lpContentBody(r){const files=r.files.map((f,i)=>`<div class="small" style="display:flex;justify-content:space-between;gap:8px"><span>${esc(f)}</span><button class="btn sm" data-lprm="${i}">Remove</button></div>`).join("")||`<span class="small">No files added.</span>`;
  return `<div class="whd"><div class="weye">Step 3 of 3</div><h2>Content and information</h2><p>Only verified clinic facts. Nothing here is added for you.</p></div>
  <div class="twocol" style="gap:20px">
    <div>
      <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Facts · verified only</span><textarea class="inp ta" data-lpi="facts" placeholder="One fact per line. For example: Open Saturdays 9 to 2">${esc(r.facts)}</textarea></div>
      <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Source files</span><input class="inp" type="file" id="lp_files" multiple accept=".pdf,.doc,.docx,.txt">${files}</div>
      <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Notes for writer</span><textarea class="inp" data-lpi="notes" rows="3">${esc(r.notes)}</textarea></div>
      <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Slug</span><input class="inp" data-lpi="slug" value="${esc(r.slug)}" placeholder="For example: invisalign-concord"><small class="small">The end of the page web address.</small></div>
      <div class="bxfld"><span class="lbl">Sister links · related pages</span><input class="inp" data-lpi="related" value="${esc(r.related)}" placeholder="Separate pages with commas"></div>
    </div>
    <div><span class="lbl">Live preview</span><div id="lp_prev">${lpPreview(r,true)}</div></div>
  </div>`;}
function lpSave(status){const r=S.lpe.rec;if(!r.topic||!r.topic.trim()){toast("Add a topic first");return;}
  if(status==="review"&&!lpCanReview(r)){toast("Add facts and a slug before sending for review");return;}
  if(r.status!=="published")r.status=status==="review"?"review":"draft";r.updated="2026-12-09";
  const i=LPG.findIndex(x=>x.pid===r.pid);if(i>=0)LPG[i]=r;else LPG.push(r);
  closeAll();S.lpe=null;render();toast(status==="review"?"Sent for review":"Draft saved");}
function openLPDetail(pid){const r=LPG.find(x=>x.pid===pid);if(!r)return;
  const acts={draft:`<button class="btn p" data-lpst="review" data-id="${esc(r.pid)}">Send for review</button>`,review:`<button class="btn" data-lpst="draft" data-id="${esc(r.pid)}">Back to draft</button><button class="btn p" data-lpst="ready" data-id="${esc(r.pid)}">Mark ready</button>`,ready:`<button class="btn p" data-lpst="publish" data-id="${esc(r.pid)}">Publish</button>`,published:""}[r.status];
  const pubBox=r.status==="ready"?`<div class="bxfld" style="margin:10px 0"><span class="lbl">Live URL</span><input class="inp" id="lp_live" placeholder="Paste the URL after the page is live"></div><label class="small" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="lp_conf"> I have confirmed this page is live</label>`:"";
  const body=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><span class="lpstat ${LPSTAT[r.status][1]}">${LPSTAT[r.status][0]}</span><span class="pill t-mut">${esc(r.type)}</span></div>
   ${r.status==="published"?`<div class="lpbit">Live at <a href="${esc(r.live)}" target="_blank" style="color:var(--studio-primary);font-weight:700">${esc(r.live)}</a></div>`:""}
   <div class="lpbig">${lpPreview(r,false)}</div>
   <div class="bxfld" style="margin-bottom:10px"><span class="lbl">Facts</span><div class="small" style="white-space:pre-line">${esc(r.facts||"None entered yet")}</div></div>
   <div class="bxfld" style="margin-bottom:10px"><span class="lbl">Files</span><div class="small">${r.files.map(esc).join(", ")||"No files"}</div></div>
   <div class="bxfld2" style="margin-bottom:10px"><div><span class="lbl">Branch</span>${esc(bName(r.br))}</div><div><span class="lbl">Location</span>${esc(r.city||"–")}</div><div><span class="lbl">Template</span>${esc(r.tpl||"–")}</div><div><span class="lbl">Requested by</span>${esc(r.by)}</div><div><span class="lbl">Slug</span>${esc(r.slug||"–")}</div><div><span class="lbl">Last updated</span>${esc(r.updated)}</div></div>
   ${pubBox}`;
  openDrawer(esc(r.topic||"Untitled page"),esc(r.pid),body,`<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap"><button class="btn" data-close>Close</button><button class="btn" data-lpedit="${esc(r.pid)}">Edit</button>${acts||""}</div>`);}
function lpStatus(pid,act){const r=LPG.find(x=>x.pid===pid);if(!r)return;
  if(act==="review"){if(!lpCanReview(r)){toast("Add facts and a slug before sending for review");return;}r.status="review";}
  else if(act==="draft"){r.status="draft";}
  else if(act==="ready"){if(!lpCanReview(r)){toast("Add facts and a slug first");return;}r.status="ready";}
  else if(act==="publish"){const u=($("lp_live")||{value:""}).value.trim();if(!/^https?:\/\//.test(u)){toast("Add the live URL first");return;}if(!$("lp_conf")||!$("lp_conf").checked){toast("Confirm the page is live first");return;}r.status="published";r.live=u;}
  r.updated="2026-12-09";closeAll();render();toast("Status updated");}
document.addEventListener("click",e=>{const t=e.target;let b;
  if(b=t.closest("[data-lpnew]")){openLPNew(null);return;}
  if(b=t.closest("[data-lpedit]")){closeAll();openLPNew(b.dataset.lpedit);return;}
  if(b=t.closest("[data-lpview]")){S.lpv=b.dataset.lpview;render();return;}
  if(b=t.closest("[data-lpopen]")){openLPDetail(b.dataset.lpopen);return;}
  if(b=t.closest("[data-lpst]")){lpStatus(b.dataset.id,b.dataset.lpst);return;}
  if(b=t.closest("[data-lpgo]")){const e=S.lpe,i=LPPH.indexOf(e.step)+ +b.dataset.lpgo;if(i>=0&&i<LPPH.length){e.step=LPPH[i];renderLP();}return;}
  if(b=t.closest("[data-lpprev]")){S.lpe.prev=b.dataset.lpprev;renderLP();return;}
  if(b=t.closest("[data-lpsel]")){S.lpe.rec.tpl=b.dataset.lpsel;S.lpe.prev=b.dataset.lpsel;renderLP();return;}
  if(b=t.closest("[data-lprm]")){S.lpe.rec.files.splice(+b.dataset.lprm,1);renderLP();return;}
  if(b=t.closest("[data-lpsave]")){if(b.dataset.lpsave==="finish")lpFinish();else lpPersist(b.dataset.lpsave);return;}
});
document.addEventListener("input",e=>{const el=e.target,e2=S.lpe;
  if(el.id==="lpq"){S.lpq=el.value;render();const i=$("lpq");i.focus();i.setSelectionRange(i.value.length,i.value.length);return;}
  if(!e2||!el.dataset||!el.dataset.lpi)return;e2.rec[el.dataset.lpi]=el.value;
  const pv=$("lp_prev");if(pv)pv.innerHTML=lpPreview(e2.rec,true);});
document.addEventListener("change",e=>{const el=e.target,e2=S.lpe;
  if(el.dataset&&el.dataset.lpf){S.lpf[el.dataset.lpf]=el.value;render();return;}
  if(!e2)return;
  if(el.dataset&&el.dataset.lpc){e2.rec[el.dataset.lpc]=el.value;renderLP();return;}
  if(el.id==="lp_files"){const names=[...el.files].map(f=>f.name);e2.rec.files=e2.rec.files.concat(names);renderLP();return;}});

/* ---------- Social and Google post flows ---------- */
const SOCIAL_KEYS=["type","xplan","xcontent","xreview","xsched","xdone"];
const GOOGLE_KEYS=["type","gplan","gcontent","greview","gsched","gdone"];
const PLATCHK={Instagram:"Connected",Facebook:"Connected",LinkedIn:"Not connected",Google:"Connected"};
function NF(n){if(!n.fx)n.fx={platforms:["Instagram","Facebook"],goal:"Awareness",topic:"Next services in rotation",audience:"Local families",angle:"General",tone:"Warm",cta:"Book a consultation",branch:cur()[0].id,ptype:"Update",otitle:"",ostart:"",oend:"",oterms:"",etitle:"",estart:"",eend:"",media:[],status:"draft",cap:null,feedback:[],rev:[],sched:"",time:"10:00",tz:"Pacific Time (PT)",editPlat:"",qty:1,gap:1,items:null,cur:0,look:"Rotate",occasion:"",instr:""};return n.fx;}
function chipRow(key,arr,cur_,multi){return `<div class="chipset">${arr.map(v=>{const on=multi?cur_.includes(v):cur_===v;return `<button class="chip" aria-pressed="${on}" data-nchip="${key}" data-nval="${esc(v)}">${key==="platforms"?platIcon(v):""}${esc(v)}</button>`;}).join("")}</div>`;}
function fieldBlock(lbl,hint,inner){return `<div class="bxfld" style="margin-bottom:14px"><span class="lbl">${lbl}</span>${inner}${hint?`<small class="small">${hint}</small>`:""}</div>`;}
function branchSel(f,key){return `<select class="inp" data-nf="${key}">${cur().map(b=>`<option value="${b.id}" ${f[key]===b.id?"selected":""}>${esc(b.name)}</option>`).join("")}</select>`;}
function xplanBody(n){const f=NF(n);
  return stepHead(n,"Plan","Choose how many drafts, where they post and the call to action.")+
  fieldBlock("Clinic / branch","",branchSel(f,"branch"))+
  fieldBlock("How many","",qtyChips(f))+
  fieldBlock("Platforms","",chipRow("platforms",CHANNELS.Social.map(c=>c[0]),f.platforms,true))+
  `<div style="background:#e3f3ea;color:var(--studio-primary);border-radius:14px;padding:12px 14px;font-weight:600;margin:-4px 0 16px">Approved drafts post to ${esc(f.platforms.join(", ")||"no platform yet")}.</div>`+
  fieldBlock("Call to action","",chipRow("cta",CTAS,f.cta,false))+
  `<p class="small">Requested by Alex Morgan (automatic)</p>`;}
function xcontentBody(n){const f=NF(n);
  return stepHead(n,"Content","Pick the topic and look. Add your own instructions if you like.")+
  fieldBlock("Topic","",topicSelect(f))+
  fieldBlock("Look","",lookGrid(f))+
  fieldBlock("Occasion","Optional. The whole post is built around it.",occasionChips(f))+
  fieldBlock("Your instructions","Optional. Followed first.",`<textarea class="inp ta" data-nf="instr" rows="3" placeholder="For example: mention 10% off implant consultations this month">${esc(f.instr||"")}</textarea>`)+
  `<button class="btn p at-wide" data-nact="make" style="margin-top:8px">Make ${f.qty||1} draft${(f.qty||1)>1?"s":""}</button><p class="small" style="margin-top:10px">Sample copy. AI generation is simulated in this prototype.</p>`;}
function xreviewBody(n){const f=NF(n);if(!f.cap)genCaps(n);
  const plats=n.type==="Google"?["Google"]:f.platforms,pl=plats.includes(f.editPlat)?f.editPlat:plats[0],c=f.cap[pl]||{text:"",tags:""};
  const st=f.status==="approved"?'<span class="pill t-ok">Approved</span>':f.status==="rejected"?'<span class="pill t-bad">Rejected</span>':'<span class="pill t-info">Waiting for approval</span>';
  const tags=c.tags?c.tags.split(" ").filter(Boolean).map(t=>`<span class="rv-tag">${esc(t)}</span>`).join(""):"";
  return stepHead(n,"Review","These sample captions are simulated. Review and edit before use.")+
  `<div class="rv-card"><div class="rv-hd"><div><small>${esc(bName(f.branch))} · ${n.type==="Google"?"Google Business":"Social media"}</small><b>${esc(f.topic||"Your post")}</b></div>${st}</div>
   <div class="rv-tags"><span class="rv-tag">${esc(f.look)} look</span>${f.occasion?`<span class="rv-tag">${esc(f.occasion)}</span>`:""}</div>
   <div class="rv-acts"><button class="btn p" data-nact="approve">Approve</button><button class="btn" data-nact="reject">Reject</button><button class="btn" data-nact="newver">New version</button></div>
   ${postsRow(f)}
   <div class="rv-plats">${plats.map(x=>`<button class="chip" aria-pressed="${x===pl}" data-nedit="${x}">${platIcon(x)}${esc(x)}</button>`).join("")}</div>
   <div class="rv-cap"><span class="lbl">Caption</span><textarea class="inp ta" data-ncap="${pl}" rows="6">${esc(c.text)}</textarea>${tags?`<div class="rv-tags">${tags}</div>`:""}</div>
   <small class="small">Asked by Alex Morgan</small></div>`;}

function xgenBody(n){const f=NF(n);
  if(!f.cap)return stepHead(n,"Generate","Sample captions use your plan only; generation is simulated and adds no clinic facts.")+`<button class="btn p" data-nact="gen">Generate captions</button>`;
  return stepHead(n,"Generate","Review the versions for each platform. You edit them in the next step.")+postsRow(f)+
  f.platforms.map(x=>`<div class="pcard"><b class="plat-row">${platIcon(x)}${x}</b><p>${esc(f.cap[x]?f.cap[x].text:"")}</p>${f.cap[x]&&f.cap[x].tags?`<small>${esc(f.cap[x].tags)}</small>`:""}</div>`).join("")+
  `<button class="btn" data-nact="gen">Regenerate</button>`;}
function xeditBody(n){const f=NF(n),pl=f.platforms.includes(f.editPlat)?f.editPlat:f.platforms[0],c=f.cap[pl];
  return stepHead(n,"Edit","Edit the caption for each platform, add media and check the preview.")+postsRow(f)+
  `<div class="tabs" role="tablist" style="margin-bottom:14px">${f.platforms.map(x=>`<button role="tab" aria-selected="${x===pl}" data-nedit="${x}">${platIcon(x)}${x}</button>`).join("")}</div>`+
  fieldBlock("Caption","",`<textarea class="inp ta" data-ncap="${pl}" rows="5">${esc(c.text)}</textarea>`)+
  (c.tags!==undefined?fieldBlock("Hashtags","",`<input class="inp" data-ntag="${pl}" value="${esc(c.tags||"")}">`):"")+
  `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px"><button class="btn sm" data-nact="shorter" data-p="${pl}">Shorter</button><button class="btn sm" data-nact="warmer" data-p="${pl}">Warmer</button><button class="btn sm" data-nact="tags" data-p="${pl}">Add hashtags</button></div>`+
  fieldBlock("Call to action","",chipRow("cta",CTAS,f.cta,false))+
  fieldBlock("Media","",`<input class="inp" type="file" id="nmedia" multiple accept="image/*,video/*">${f.media.length?`<small class="small">${f.media.map(esc).join(", ")}</small>`:""}`)+
  `<div class="pcard"><b>Preview · ${pl}</b><p>${esc(c.text)}</p>${c.tags?`<small>${esc(c.tags)}</small>`:""}</div>`+
  `<button class="btn" data-nact="save" style="margin-top:12px">Save draft</button>`;}
function revBody(n){const f=NF(n),lbl={draft:"Waiting for review",approved:"Approved",changes:"Changes requested",rejected:"Rejected"}[f.status],tone={draft:"t-mut",approved:"t-ok",changes:"t-warn",rejected:"t-bad"}[f.status];
  return stepHead(n,"Review","Approve, request changes or reject. Approval is needed before scheduling.")+
  `<div style="margin-bottom:12px"><span class="pill ${tone}">${lbl}</span></div><div class="small" style="margin-bottom:10px">${f.qty||1} post(s) in this batch. Approving approves all of them.</div>`+
  (n.type==="Google"?`<div class="pcard"><b>${esc(bName(f.branch))}</b><p>${esc(f.cap?f.cap.Google.text:"")}</p><span class="pill t-info">${esc(f.cta)}</span></div>`:f.platforms.map(x=>`<div class="pcard"><b class="plat-row">${platIcon(x)}${x}</b><p>${esc(f.cap&&f.cap[x]?f.cap[x].text:"")}</p></div>`).join(""))+
  `<div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0"><button class="btn" data-nact="changes">Request changes</button><button class="btn" data-nact="reject">Reject</button><button class="btn p" data-nact="approve">Approve</button></div>`+
  fieldBlock("Reviewer feedback","",`<div style="display:flex;gap:8px"><input class="inp" id="nfb" placeholder="Add feedback for the writer"><button class="btn sm" data-nact="fb">Add</button></div>`)+
  (f.feedback.length?`<div class="small">${f.feedback.map(x=>"• "+esc(x)).join("<br>")}</div>`:"")+
  `<div class="small" style="margin-top:12px">Revisions: ${f.rev.map(esc).join(" · ")||"none yet"}</div>`;}
function schedBody(n,isG){const f=NF(n),plats=isG?["Google"]:f.platforms,hasConn=plats.some(x=>PLATCHK[x]==="Connected");
  const rows=plats.map(x=>{const ok=PLATCHK[x]==="Connected";return `<div class="acct"><span class="plat-row">${platIcon(x)}${x}</span><span class="pill ${ok?"t-ok":"t-mut"}">${ok?"Connected":"Not connected"}</span></div>`;}).join("");
  return stepHead(n,"Schedule","Account states are examples only. Nothing is published from this prototype.")+
  fieldBlock("Sample account status","",rows)+(f.qty>1?fieldBlock("Days between posts","Post 1 goes out on the date you choose. The others follow at this gap.",`<input class="inp" type="number" min="1" max="60" data-nf="gap" value="${f.gap||1}">`):"")+
  fieldBlock("Clinic / branch","",branchSel(f,"branch"))+
  `<div class="bxfld2" style="margin-bottom:14px"><div class="bxfld"><span class="lbl">Date</span><input class="inp" type="date" data-nf="sched" value="${f.sched}"></div><div class="bxfld"><span class="lbl">Time</span><input class="inp" type="time" data-nf="time" value="${f.time}"></div></div>`+
  fieldBlock("Time zone","",`<select class="inp" data-nf="tz">${["Pacific Time (PT)","Eastern Time (ET)","Central Time (CT)","Mountain Time (MT)"].map(z=>`<option ${f.tz===z?"selected":""}>${z}</option>`).join("")}</select>`)+
  `<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-nact="draft">Save draft</button><button class="btn" disabled title="Publishing is not connected in this prototype">Publish now</button><button class="btn p" data-nact="sched" ${f.sched&&hasConn?"":"disabled"}>Schedule post</button></div>
  <p class="small" style="margin-top:10px">Scheduling only saves a sample in Studio. Nothing is sent to a publishing account.</p>`;}
function gplanBody(n){const f=NF(n);
  return stepHead(n,"Plan","Choose the post type, call to action and how many posts.")+
  fieldBlock("Clinic / branch","",branchSel(f,"branch"))+
  fieldBlock("How many","",qtyChips(f))+
  fieldBlock("Post type","",chipRow("ptype",["Update","Offer","Event"],f.ptype,false))+
  fieldBlock("Call to action","",chipRow("cta",CTAS,f.cta,false));}
function gcontentBody(n){const f=NF(n);
  const offer=f.ptype==="Offer"?`<div class="bxfld2">${fieldBlock("Offer details","",`<input class="inp" data-nf="otitle" value="${esc(f.otitle)}" placeholder="For example: 10% off consultations">`)}${fieldBlock("Start date","",`<input class="inp" type="date" data-nf="ostart" value="${f.ostart}">`)}${fieldBlock("End date","",`<input class="inp" type="date" data-nf="oend" value="${f.oend}">`)}</div>${fieldBlock("Terms","Optional.",`<textarea class="inp ta" data-nf="oterms" rows="2">${esc(f.oterms)}</textarea>`)}`:"";
  const event=f.ptype==="Event"?`<div class="bxfld2">${fieldBlock("Event title","",`<input class="inp" data-nf="etitle" value="${esc(f.etitle)}">`)}${fieldBlock("Start date","",`<input class="inp" type="date" data-nf="estart" value="${f.estart}">`)}${fieldBlock("End date","",`<input class="inp" type="date" data-nf="eend" value="${f.eend}">`)}</div>`:"";
  return stepHead(n,"Content","Pick the topic and look. Add your own instructions if you like.")+
  fieldBlock("Topic","",topicSelect(f))+offer+event+
  fieldBlock("Look","",lookGrid(f))+
  fieldBlock("Occasion","Optional. The whole post is built around it.",occasionChips(f))+
  fieldBlock("Your instructions","Optional. Followed first.",`<textarea class="inp ta" data-nf="instr" rows="3" placeholder="For example: mention 10% off implant consultations this month">${esc(f.instr||"")}</textarea>`)+
  `<button class="btn p at-wide" data-nact="make" style="margin-top:8px">Make ${f.qty||1} draft${(f.qty||1)>1?"s":""}</button><p class="small" style="margin-top:10px">Sample copy. AI generation is simulated in this prototype.</p>`;}
function ggenBody(n){const f=NF(n);
  if(!f.cap)return stepHead(n,"Create the post","Sample text is generated from your details; no AI service is connected.")+`<button class="btn p" data-nact="gen">Generate Google post</button>`;
  return stepHead(n,"Create the post","Edit the text. The preview shows how it looks on your listing.")+postsRow(f)+
  fieldBlock("Post text","",`<textarea class="inp ta" data-gtext="1" rows="5">${esc(f.cap.Google.text)}</textarea>`)+
  `<div class="pcard"><b>${esc(bName(f.branch))}</b><p>${esc(f.cap.Google.text)}</p><span class="pill t-info">${esc(f.cta)}</span></div>`+
  `<button class="btn sm" data-nact="gen" style="margin-top:12px">Regenerate</button>`;}
function doneBody(n){const f=NF(n),when=f.sched?dateLbl(f.sched):"no date";
  return `<div class="doneb"><div class="tick">✓</div><h2>${f.status==="scheduled"?((f.qty||1)>1?(f.qty+" posts scheduled"):"Post scheduled"):"Post saved"}</h2><p>${esc(f.topic||f.otitle||f.etitle||"New post")}</p><p class="small">${n.type==="Google"?"Google Business":esc(f.platforms.join(", "))} · ${esc(bName(f.branch))} · ${esc(when)} at ${esc(f.time)}</p><button class="btn p" data-nact="view">View in Content studio</button></div>`;}
const SX={xcontent:n=>xcontentBody(n),xreview:n=>xreviewBody(n),gcontent:n=>gcontentBody(n),greview:n=>xreviewBody(n),xcreate:n=>xcreateBody(n),gcreate:n=>gcreateBody(n),xcta:ctaBody,gcta:ctaBody,vcta:ctaBody,vplan:videoPlanAll,vqty:qtyBody,xplan:xplanBody,xqty:qtyBody,gqty:qtyBody,xgen:n=>NF(n).cap?xeditBody(n):xgenBody(n),xedit:xeditBody,xrev:revBody,xsched:n=>schedBody(n,false),xdone:doneBody,gplan:gplanBody,ggen:ggenBody,grev:revBody,gsched:n=>schedBody(n,true),gdone:doneBody};
function nact(a,b){const n=S.np,f=NF(n);
  if(a==="gen"){genCaps(n);renderNew();return;}
  if(a==="make"){genCaps(n);const ks=wizKeys();n.key=ks[ks.indexOf(n.key)+1];renderNew();return;}
  if(a==="newver"){const k=(f.ver=(f.ver||0)+1),c=applyInstr(f,capsFor(n,k));if(f.items&&f.items[f.cur||0])f.items[f.cur||0].cap=c;f.cap=c;renderNew();return;}
  if(a==="pick"){f.cur=+b.dataset.pi;f.cap=f.items[f.cur].cap;renderNew();return;}
  if(a==="shorter"||a==="warmer"||a==="tags"){const c=f.cap&&f.cap[b.dataset.p];if(!c)return;if(a==="shorter")c.text=c.text.split(". ")[0].replace(/\.?$/,".");if(a==="warmer")c.text="Hello! "+c.text;if(a==="tags")c.tags=c.tags||("#"+bName(f.branch).replace(/\s/g,"")+" #DentalCare");renderNew();return;}
  if(a==="approve"||a==="changes"||a==="reject"){f.status=a==="approve"?"approved":a==="changes"?"changes":"rejected";f.rev.push(a==="approve"?"Approved by you":a==="changes"?"Changes requested":"Rejected");renderNew();return;}
  if(a==="fb"){const v=($("nfb")||{value:""}).value.trim();if(!v){toast("Write feedback first");return;}f.feedback.push(v);renderNew();return;}
  if(a==="save"||a==="draft"){toast("Draft saved");return;}
  if(a==="sched"){if(f.status!=="approved"){toast("Approve the post before scheduling");return;}
    const hasConn=(n.type==="Google"?["Google"]:f.platforms).some(x=>PLATCHK[x]==="Connected");if(!hasConn){toast("Connect a publishing account first");return;}
    for(let k=0;k<(f.qty||1);k++){CON.unshift({id:300+CON.length,type:n.type,b:f.branch,t:(f.topic||f.otitle||f.etitle||"New post")+((f.qty||1)>1?" #"+(k+1):""),st:"scheduled",date:dateLbl(addDays(f.sched,k*(f.gap||1))),time:f.time,ch:n.type==="Google"?"Google Business":f.platforms.join(" + "),g:"linear-gradient(160deg,#e3f3ea,#bfe3cf)"});}
    f.status="scheduled";const ks=wizKeys();n.key=ks[ks.indexOf(n.key)+1];renderNew();toast("Scheduled");return;}
  if(a==="view"){closeAll();S.v="content";S.cty=n.type;render();return;}
}
document.addEventListener("click",e=>{const t=e.target;let b;
  if(b=t.closest("[data-nchip]")){const f=NF(S.np),k=b.dataset.nchip,v=b.dataset.nval;if(k==="platforms")f.platforms=f.platforms.includes(v)?f.platforms.filter(x=>x!==v):f.platforms.concat(v);else{f[k]=k==="qty"?Number(v):v;if(k==="qty"){f.items=null;f.cap=null;}}renderNew();return;}
  if(b=t.closest("[data-nedit]")){NF(S.np).editPlat=b.dataset.nedit;renderNew();return;}
});
document.addEventListener("input",e=>{const el=e.target;if(!S.np||!el.dataset)return;const f=NF(S.np);
  if(el.dataset.gtext&&f.cap){f.cap.Google.text=el.value;}
  else if(el.dataset.ncap&&f.cap){f.cap[el.dataset.ncap].text=el.value;}
  else if(el.dataset.ntag&&f.cap){f.cap[el.dataset.ntag].tags=el.value;}
  else if(el.dataset.nf){f[el.dataset.nf]=(el.dataset.nf==="qty"||el.dataset.nf==="gap")?(Number(el.value)||1):el.value;if(el.dataset.nf==="qty"){f.items=null;f.cap=null;}}
  else return;
  const bt=document.querySelector("[data-npnext]");if(bt)bt.disabled=!canNext();});
document.addEventListener("change",e=>{const el=e.target;if(!S.np)return;
  if(el.dataset&&el.dataset.nf){NF(S.np)[el.dataset.nf]=el.value;renderNew();return;}
  if(el.id==="nmedia"){NF(S.np).media=NF(S.np).media.concat([...el.files].map(x=>x.name));renderNew();return;}
});

/* ---------- Authentication, workspaces, branch switcher, onboarding, team (prototype) ---------- */
const WS=[{id:"w1",name:"Harbor Dental Group",logo:"HD",clinics:["hd","ms"]},{id:"w2",name:"Bay Orthodontics",logo:"BO",clinics:["bo"]}];
let MEMBERS=[{n:"Alex Morgan",e:"alex@harbordental.com",st:"Active"},{n:"Priya Shah",e:"priya@harbordental.com",st:"Active"},{n:"Tom Reyes",e:"tom@maplesmiles.com",st:"Invited"},{n:"Lena Park",e:"lena@harbordental.com",st:"Expired"}];
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function brShare(){const b=BRANCHES.find(x=>x.id===S.br);return b?b.share:1;}
S.auth={view:"login",err:"",notice:"",email:"",pw:"",np1:"",np2:"",name:"",showPw:false,remember:true,user:null,wsIds:["w1","w2"]};
S.ws=null;S.swOpen=false;S.gate=null;S.onb=null;
function freshOnb(){return {step:1,wsName:"",cName:"",web:"",ind:"Dental",br:[{name:"",addr:"",city:"",state:"",zip:"",url:""}]};}
function enterWs(id){const w=WS.find(x=>x.id===id);if(!w)return;S.ws=id;const last=lsGet("vs_cl");S.clinic=w.clinics.includes(last)?last:w.clinics[0];
  const brs=branchesOf(S.clinic),lb=lsGet("vs_br");S.br=brs.length===1?brs[0].id:(brs.some(b=>b.id===lb)?lb:"all");
  lsSet("vs_ws",id);S.v="seo";S.swOpen=false;S.auth.view="done";render();}
function signOut(){S.ws=null;S.auth={...S.auth,user:null,view:"login",pw:"",np1:"",np2:"",err:"",notice:"Signed out."};render();}
function authBrand(){const src=(document.querySelector(".logofull")||{}).src||"";return `<div class="at-brand">${src?`<img src="${src}" alt="Vigorant Studio">`:"<b>Vigorant Studio</b>"}</div>`;}
function authLogin(){const a=S.auth;return `<div class="authcard">${authBrand()}<h1 class="at-h">Welcome back</h1><p class="at-p">Sign in to your workspace.</p>
  ${a.err?`<div class="at-err" role="alert">${esc(a.err)}</div>`:""}${a.notice?`<div class="at-ok" role="status">${esc(a.notice)}</div>`:""}
  <label class="at-l" for="au_email">Email</label><input id="au_email" class="inp" type="email" autocomplete="email" data-af="email" value="${esc(a.email)}" placeholder="you@clinic.com">
  <label class="at-l" for="au_pw">Password</label><div class="at-pw"><input id="au_pw" class="inp" type="${a.showPw?"text":"password"}" autocomplete="current-password" data-af="pw" value="${esc(a.pw)}" placeholder="At least 6 characters"><button class="at-eye" data-auth="pw">${a.showPw?"Hide":"Show"}</button></div>
  <div class="at-row"><label class="at-chk"><input type="checkbox" data-af="remember" ${a.remember?"checked":""}> Remember me</label><button class="at-link" data-auth="forgot">Forgot password?</button></div>
  <button class="btn p at-wide" data-auth="signin">Sign in</button>
  <div class="at-or">or</div><div class="at-social"><button class="btn at-g" disabled title="Coming soon"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google</button><button class="btn at-a" disabled title="Coming soon">Continue with Apple</button></div>
  <p class="at-p at-small at-center">Have an invitation? <button class="at-link" data-auth="invite">Join your workspace</button></p>
  <div class="at-demo"><b>Prototype.</b> Sign-in is simulated. Any email and a password of 6+ characters works. <button class="at-link" data-auth="invite">Open an invitation</button> · <button class="at-link" data-auth="expired">Expired invitation</button></div></div>`;}
function authForgot(){const a=S.auth;return `<div class="authcard">${authBrand()}<h1 class="at-h">Forgot password</h1><p class="at-p">We'll email you a link to reset it.</p>
  ${a.err?`<div class="at-err" role="alert">${esc(a.err)}</div>`:""}
  <label class="at-l" for="au_email">Email</label><input id="au_email" class="inp" type="email" data-af="email" value="${esc(a.email)}" placeholder="you@clinic.com">
  <button class="btn p at-wide" data-auth="sendreset">Send reset link</button><button class="at-link" data-auth="login">Back to sign in</button></div>`;}
function authSent(){return `<div class="authcard">${authBrand()}<div class="tick" style="margin:0 auto 14px">✓</div><h1 class="at-h">Check your email</h1><p class="at-p">If an account exists for ${esc(S.auth.email)}, a reset link is on its way. This is simulated in the prototype.</p>
  <button class="btn p at-wide" data-auth="toreset">I have a reset link</button><button class="at-link" data-auth="login">Back to sign in</button></div>`;}
function authReset(){const a=S.auth;return `<div class="authcard">${authBrand()}<h1 class="at-h">Set a new password</h1><p class="at-p">Use at least 8 characters.</p>
  ${a.err?`<div class="at-err" role="alert">${esc(a.err)}</div>`:""}
  <label class="at-l" for="np1">New password</label><input id="np1" class="inp" type="password" data-af="np1" value="${esc(a.np1)}">
  <label class="at-l" for="np2">Confirm password</label><input id="np2" class="inp" type="password" data-af="np2" value="${esc(a.np2)}">
  <button class="btn p at-wide" data-auth="setpw">Update password</button><button class="at-link" data-auth="login">Back to sign in</button></div>`;}
function authPick(){const a=S.auth,last=lsGet("vs_ws");return `<div class="authcard wide">${authBrand()}<h1 class="at-h">Choose a workspace</h1><p class="at-p">You belong to ${a.wsIds.length} workspaces.</p>
  <div class="wsl">${WS.filter(w=>a.wsIds.includes(w.id)).map(w=>`<button class="wsc" data-auth="pickws" data-id="${w.id}"><span class="wsc-logo">${esc(w.logo)}</span><span class="wsc-tx"><b>${esc(w.name)}</b><small>${w.clinics.map(c=>esc(clinicName(c))).join(" · ")}</small></span>${last===w.id?`<span class="pill t-mut">Last used</span>`:""}</button>`).join("")}</div>
  <button class="at-link" data-auth="onboard">+ Set up a new workspace</button></div>`;}
function authInvite(){const a=S.auth;return `<div class="authcard">${authBrand()}<h1 class="at-h">Join Harbor Dental Group</h1><p class="at-p">Priya Shah invited you to this workspace. Create your sign-in to accept.</p>
  ${a.err?`<div class="at-err" role="alert">${esc(a.err)}</div>`:""}
  <label class="at-l" for="au_name">Your name</label><input id="au_name" class="inp" data-af="name" value="${esc(a.name)}" placeholder="Full name">
  <label class="at-l" for="au_email">Invited email</label><input id="au_email" class="inp" type="email" data-af="email" value="${esc(a.email||"new.member@harbordental.com")}">
  <label class="at-l" for="au_pw">Create password</label><input id="au_pw" class="inp" type="password" data-af="pw" value="${esc(a.pw)}" placeholder="At least 8 characters">
  <button class="btn p at-wide" data-auth="accept">Accept invitation</button><button class="at-link" data-auth="login">Back to sign in</button></div>`;}
function authExpired(){return `<div class="authcard">${authBrand()}<div class="tick" style="margin:0 auto 14px;background:#fde6e4;color:#b84034">!</div><h1 class="at-h">This invitation has expired</h1><p class="at-p">Invitations are valid for 7 days. Ask the person who invited you to send a new one.</p>
  <button class="btn p at-wide" data-auth="reqinv">Request a new invitation</button><button class="at-link" data-auth="login">Back to sign in</button></div>`;}
function authOnb(){const o=S.onb||(S.onb=freshOnb()),st=o.step,err=S.auth.err?`<div class="at-err" role="alert">${esc(S.auth.err)}</div>`:"";
  const src=(document.querySelector(".logofull")||{}).src||"";const names=["Workspace","Clinic","Branches"];
  const pills=`<div class="ob-pills" aria-label="Setup progress">${names.map((x,k)=>`<div class="ob-pill ${k+1<st?"done":k+1===st?"on":""}"><span>${k+1<st?"✓":k+1}</span>${x}</div>`).join("")}</div>`;
  const head=(t,acc,sub)=>`<h1 class="at-h">${t} <span class="at-acc">${acc}</span></h1><p class="at-p">${sub}</p>`;
  let body;
  if(st===1)body=head("Name your","workspace","This is the group your clinics and branches sit in.")+err+
    `<label class="at-l" for="ob_ws">Workspace name</label><input id="ob_ws" class="inp" data-of="wsName" value="${esc(o.wsName)}" placeholder="Harbor Dental Group">`+
    `<label class="at-l">Logo <span class="at-opt">optional</span></label><label class="ob-drop"><input type="file" accept="image/*" hidden><span>Drop an image here or <u>browse</u></span></label>`+
    `<label class="at-chk at-terms"><input type="checkbox" checked> I'm setting this up for my practice</label>`;
  else if(st===2)body=head("Add your","clinic","The practice name is what patients see across your content.")+err+
    `<label class="at-l" for="ob_cn">Clinic or practice name</label><input id="ob_cn" class="inp" data-of="cName" value="${esc(o.cName)}" placeholder="Harbor Dental">`+
    `<div class="ob-2"><div><label class="at-l" for="ob_web">Website</label><input id="ob_web" class="inp" data-of="web" value="${esc(o.web)}" placeholder="yourclinic.com"></div><div><label class="at-l" for="ob_ind">Industry</label><select id="ob_ind" class="inp" data-of="ind">${["Dental","Orthodontics","Other"].map(x=>`<option ${o.ind===x?"selected":""}>${x}</option>`).join("")}</select></div></div>`;
  else body=head("Add your","branches","Each branch gets its own address and connected accounts. You can add more later in Settings.")+err+
    o.br.map((b,i)=>`<div class="ob-br"><div class="ob-brh"><b>Branch ${i+1}</b>${o.br.length>1?`<button class="ob-x" data-auth="obrm" data-i="${i}" aria-label="Remove branch ${i+1}">×</button>`:""}</div>
      <input class="inp" data-bf="name" data-bi="${i}" value="${esc(b.name)}" placeholder="Branch name, for example Downtown">
      <input class="inp" data-bf="addr" data-bi="${i}" value="${esc(b.addr)}" placeholder="Street address" style="margin-top:8px">
      <div class="ob-3"><input class="inp" data-bf="city" data-bi="${i}" value="${esc(b.city)}" placeholder="City"><input class="inp" data-bf="state" data-bi="${i}" value="${esc(b.state)}" placeholder="State"><input class="inp" data-bf="zip" data-bi="${i}" value="${esc(b.zip)}" placeholder="ZIP"></div>
      <input class="inp" data-bf="url" data-bi="${i}" value="${esc(b.url)}" placeholder="Location URL (optional)" style="margin-top:8px"></div>`).join("")+
    `<button class="ob-add" data-auth="obadd">+ Add another branch</button>`;
  const next=st<3?`<button class="btn p at-wide" data-auth="obnext">Continue</button>`:`<button class="btn p at-wide" data-auth="obfinish">Create workspace</button>`;
  const back=st>1?`<button class="ob-back" data-auth="obback">← Back</button>`:`<button class="ob-back" data-auth="${S.auth.wsIds&&S.auth.wsIds.length>1?"pick":"login"}">← Back</button>`;
  return `<div class="ob-wrap">${src?`<img class="ob-logo" src="${src}" alt="Vigorant Studio">`:""}${pills}<div class="ob-body">${body}</div><div class="ob-foot">${next}${back}</div></div>`;}
const FI={store:'<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9h16v11H4z"/><path d="M9 20v-6h6v6"/>',cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h3l2.4 11.2a1 1 0 001 .8h9.2a1 1 0 001-.8L21 8H7"/>',chart:'<path d="M4 19V11M10 19V5M16 19v-8M22 19H2"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',mail:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M4 7l8 6 8-6"/>',team:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0112 0M14 20a4 4 0 018 0"/>',pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',cal:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>'};
const SLIDE_SETS={
  login:[
    {h:"WELCOME BACK.",p:"Pick up where you left off and keep your clinics moving.",f:[["Manage your practice","Content, posts and pages for every branch.","store"],["Keep publishing","Schedule posts and approvals in one place.","cal"],["Keep growing","See visits, rankings and page health.","chart"]]},
    {h:"ONE CALENDAR.",p:"Every clinic and location, in one plan.",f:[["Plan across branches","Choose a branch for every piece of content.","pin"],["Approve before posting","Nothing goes live without sign-off.","check"],["Stay in sync","Platforms and accounts with their status.","team"]]},
    {h:"KNOW WHAT WORKS.",p:"Simple reporting for every branch.",f:[["Track visits","See how patients find each branch.","chart"],["Watch page health","Speed, indexing and issues in one view.","shield"],["Act on next steps","A clear list of what needs you.","check"]]}
  ],
  secure:[
    {h:"STAY PRIVATE.",p:"Clinic data is shared only with invited members.",f:[["Invitation only","Team members join by invitation.","team"],["Private workspace","Only members can see clinic data.","shield"],["Signed-in access","Sign out any time from the menu.","mail"]]},
    {h:"RESET IN A MINUTE.",p:"One link, sent to your email.",f:[["Single-use link","Each reset link works once.","mail"],["Expires in 30 minutes","For your security.","shield"],["Back to work","Sign in with your new password.","check"]]}
  ],
  team:[
    {h:"JOIN YOUR TEAM.",p:"Your clinic admin invites you.",f:[["Invitation only","No public sign-up.","team"],["Same access","Everyone shares workspace access.","check"],["Ready in minutes","Accept and start working.","cal"]]},
    {h:"INVITE EXPIRED?",p:"Ask for a fresh invitation.",f:[["Invitations last 7 days","Then they expire.","mail"],["Ask your admin","They can send a new one.","team"],["Sign in after accepting","You join the workspace.","check"]]}
  ],
  pick:[
    {h:"PICK A WORKSPACE.",p:"Each one keeps its own clinics and content.",f:[["Your workspaces","Switch any time.","store"],["Last used","We remember your choice.","check"],["New workspace","Set up another group.","plus"]]}
  ],
  onb:[
    {h:"START WITH YOUR WORKSPACE.",p:"The group your clinics sit in.",f:[["Name it","Use your group or company name.","store"],["Add a logo","Optional, shown in the menu.","shield"],["Continue","Next, add your clinic.","check"]]},
    {h:"ADD YOUR CLINIC.",p:"The name patients see.",f:[["Clinic name","Your practice name.","store"],["Website","Used for links in content.","pin"],["Industry","Dental by default.","check"]]},
    {h:"ADD YOUR BRANCHES.",p:"Each branch has its own details.",f:[["Address","Where each branch is.","pin"],["Accounts","Connect accounts per branch.","team"],["Add more later","From Settings.","plus"]]}
  ]
};
function slideGroup(v){return ({forgot:"secure",sent:"secure",reset:"secure",invite:"team",expired:"team",pick:"pick",onb:"onb"})[v]||"login";}
function authSide(){const src=(document.querySelector(".logofull")||{}).src||"";const g=slideGroup(S.auth.view),set=SLIDE_SETS[g],i=g==="onb"?Math.min((S.onb&&S.onb.step)||1,set.length)-1:Math.min(S.auth.slide||0,set.length-1),sl=set[i];
  return `<aside class="as-left" aria-roledescription="carousel"><div class="as-logo">${src?`<img src="${src}" alt="Vigorant Studio">`:"<b>Vigorant Studio</b>"}</div>
    <div class="as-slide" data-group="${g}" data-i="${i}"><h2 class="as-h as-h2">${sl.h}</h2><p class="as-p">${sl.p}</p>
    <div class="as-feat">${sl.f.map(x=>`<div class="as-fi"><span class="as-fic">${ICO(FI[x[2]]||FI.check)}</span><div><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join("")}</div></div>
    <div class="as-nav">${set.length>1?`<button class="as-pause" data-slidepause="1" aria-label="${S.auth.stopped?"Play slides":"Pause slides"}">${S.auth.stopped?"Play":"Pause"}</button>`:""}<div class="as-dots">${set.map((_,k)=>`<button class="${k===i?"on":""}" data-slide="${k}" aria-label="Slide ${k+1} of ${set.length}" aria-current="${k===i}"></button>`).join("")}</div></div></aside>`;}

function renderSide(){const el=$("auth")&&$("auth").querySelector(".as-left");if(el)el.outerHTML=authSide();}
function renderAuth(){const el=$("auth");if(!el)return;const logged=!!(S.auth.user&&S.ws);el.hidden=logged;if(logged)return;
  const v=S.auth.view,g=slideGroup(v);if(S.auth.group!==g){S.auth.group=g;S.auth.slide=0;}
  const inner=v==="login"?authLogin():v==="forgot"?authForgot():v==="sent"?authSent():v==="reset"?authReset():v==="pick"?authPick():v==="invite"?authInvite():v==="expired"?authExpired():v==="onb"?authOnb():authLogin();
  el.innerHTML=`<div class="authsplit">${authSide()}<div class="as-right"><div class="authwrap">${inner}</div></div></div>`;}

function authAct(a,el){const A=S.auth;A.err="";
  if(a==="pw"){A.showPw=!A.showPw;}
  else if(a==="forgot"){A.view="forgot";A.notice="";}
  else if(a==="login"){A.view="login";}
  else if(a==="sendreset"){if(!/@/.test(A.email)){A.err="Enter a valid email address.";}else A.view="sent";}
  else if(a==="toreset"){A.view="reset";}
  else if(a==="setpw"){if(A.np1.length<8)A.err="Use at least 8 characters.";else if(A.np1!==A.np2)A.err="Passwords do not match.";else{A.view="login";A.notice="Password updated. Sign in with your new password.";A.np1=A.np2="";}}
  else if(a==="signin"){if(!/@/.test(A.email)||A.pw.length<6){A.err="Email or password is incorrect. Try again.";}
    else{A.notice="";A.user={name:"Alex Morgan",email:A.email};A.wsIds=["w1","w2"];const last=lsGet("vs_ws");
      if(A.wsIds.length===1)enterWs(A.wsIds[0]);else{A.view="pick";if(last&&!A.wsIds.includes(last))lsSet("vs_ws","");}}}
  else if(a==="pickws"){enterWs(el.dataset.id);return;}
  else if(a==="invite"){A.view="invite";A.err="";}
  else if(a==="expired"){A.view="expired";}
  else if(a==="reqinv"){A.view="login";A.notice="A new invitation was sent (simulated).";}
  else if(a==="accept"){if(!A.name.trim())A.err="Enter your name.";else if(A.pw.length<8)A.err="Use at least 8 characters.";
    else{const em=A.email||"new.member@harbordental.com",m=MEMBERS.find(x=>x.e===em);if(m){m.n=A.name;m.st="Active";}else MEMBERS.push({n:A.name,e:em,st:"Active"});
      A.user={name:A.name,email:em};A.wsIds=["w1"];enterWs("w1");return;}}
  else if(a==="onboard"){S.onb=freshOnb();A.view="onb";}
  else if(a==="obback"){if(S.onb.step>1)S.onb.step--;else A.view="pick";}
  else if(a==="obnext"){const o=S.onb;if(o.step===1&&!o.wsName.trim())A.err="Name your workspace to continue.";else if(o.step===2&&!o.cName.trim())A.err="Add your clinic name to continue.";else o.step++;}
  else if(a==="obadd"){S.onb.br.push({name:"",addr:"",city:"",state:"",zip:"",url:""});}
  else if(a==="obrm"){S.onb.br.splice(+el.dataset.i,1);}
  else if(a==="obfinish"){const o=S.onb;if(!o.br.some(b=>b.name.trim()&&b.addr.trim())){A.err="Add at least one branch with a name and address.";}else{
      const cid="c"+Date.now().toString(36),wid="w"+Date.now().toString(36);
      CLINICS.push({id:cid,name:o.cName,web:o.web||"",phone:"",hours:"",k:1,services:[],tone:"",avoid:[],palette:[["#1f6b4a","Teal"]]});
      o.br.forEach((b,i)=>BRANCHES.push({id:cid+"b"+i,c:cid,name:b.name||("Branch "+(i+1)),addr:[b.addr,b.city,b.state,b.zip].filter(Boolean).join(", ")||"Address to add",phone:"",web:b.url||o.web||"",share:1/o.br.length,health:70,pos:28,pages:0,idx:80,speed:80,acc:{gbp:0,fb:0,ig:0},hours:"",bc:"#8fd4ad"}));
      WS.push({id:wid,name:o.wsName,logo:o.wsName.split(" ").map(x=>x[0]).join("").slice(0,2).toUpperCase(),clinics:[cid]});
      A.wsIds.push(wid);enterWs(wid);return;}}
  render();}
function renderSwitch(){const el=$("swArea");if(!el)return;if(!S.ws){el.innerHTML="";return;}
  const w=WS.find(x=>x.id===S.ws),cl=clinic(),brs=branchesOf(S.clinic),sel=brs.find(b=>b.id===S.br);
  const label=sel?sel.name:"All locations",sub=sel?sel.addr:brs.length+" branches";
  const ini=cl.name.split(" ").map(x=>x[0]).join("").slice(0,2);
  el.innerHTML=`<div class="swx"><button class="sw-btn" data-swt="1" aria-expanded="${!!S.swOpen}"><span class="sw-av">${esc(ini)}</span><span class="sw-tx"><b>${esc(cl.name)}</b><small>${esc(label)} · ${esc(sub)}</small></span><span class="sw-ch" aria-hidden="true">▾</span></button>
  ${S.swOpen?`<div class="sw-menu" role="menu"><div class="sw-hd">${esc(w.name)}</div>${w.clinics.map(cid=>{const c=CLINICS.find(x=>x.id===cid),bl=branchesOf(cid),allOn=S.clinic===cid&&S.br==="all";
    return `<div class="sw-grp"><div class="sw-cl">${esc(c.name)}</div>
    <button class="sw-it ${allOn?"on":""}" data-swc="${cid}" data-swb="all" role="menuitem"><span class="sw-dot"></span><span class="sw-it-tx"><b>All locations</b><small>${bl.length} branches · combined view</small></span>${allOn?'<span class="sw-ck">✓</span>':""}</button>
    ${bl.map(b=>{const on=S.clinic===cid&&S.br===b.id;return `<button class="sw-it ${on?"on":""}" data-swc="${cid}" data-swb="${b.id}" role="menuitem"><span class="sw-dot"></span><span class="sw-it-tx"><b>${esc(b.name)}</b><small>${esc(b.addr)}</small></span>${on?'<span class="sw-ck">✓</span>':""}</button>`;}).join("")}</div>`;}).join("")}
  <div class="sw-foot"><button data-logout="1">Sign out</button></div></div>`:""}</div>`;}
function vTeam(){const ws=WS.find(x=>x.id===S.ws)||WS[0],P=S.prefs;
  const clinics=ws.clinics.map(cid=>{const c=CLINICS.find(x=>x.id===cid),bl=branchesOf(cid);return `<div class="set-cl"><div class="set-clh"><div><b>${esc(c.name)}</b><small>${bl.length} branch${bl.length===1?"":"es"}</small></div><button class="btn sm" data-setb="${cid}">+ Add branch</button></div>${bl.map(b=>`<div class="set-br"><span class="set-dot"></span><div><b>${esc(b.name)}</b><small>${esc(b.addr)}</small></div></div>`).join("")}</div>`;}).join("");
  const tg=(k,on,label,sub)=>`<div class="set-row"><div><b>${label}</b><small>${sub}</small></div><button class="tg" role="switch" aria-checked="${on}" aria-label="${label}" data-pref="${k}"></button></div>`;
  const acc=[["Instagram","Connected"],["Facebook","Connected"],["LinkedIn","Not connected"],["Google Business","Connected"],["YouTube","Not connected"]].map(x=>`<div class="set-row set-plat">${platIcon(x[0])}<div><b>${x[0]}</b><small>${x[1]==="Connected"?"Ready to publish":"Connect to publish from Vigorant"}</small></div><span class="pill ${x[1]==="Connected"?"t-ok":"t-mut"}">${x[1]}</span></div>`).join("");
  return `<div class="ph"><div><div class="eyebrow">Settings</div><h1>Workspace settings</h1><p>Manage clinics, branches, your team and how content is approved.</p></div></div>
  <div class="set-grid">
    <section class="set-card"><div class="bxst">Workspace</div><div class="bxfld" style="margin-top:12px"><span class="lbl">Workspace name</span><input class="inp" value="${esc(ws.name)}" readonly></div>
      <div class="bxfld"><span class="lbl">Default time zone</span><select class="inp" data-pref-sel="tz">${["Pacific Time (PT)","Eastern Time (ET)","Central Time (CT)","Mountain Time (MT)"].map(z=>`<option ${P.tz===z?"selected":""}>${z}</option>`).join("")}</select></div></section>
    <section class="set-card set-wide"><div class="set-hd"><div class="bxst">Clinics and branches</div><button class="btn sm p" data-auth="onboard">+ Add clinic</button></div><p class="small">Each branch has its own address, accounts and reporting. Add a branch to any clinic below.</p>${clinics}</section>
    <section class="set-card set-wide"><div class="bxst">Team</div><p class="small">Invite people to this workspace. Everyone shares the same access.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0"><input class="inp" id="tm_email" type="email" placeholder="name@clinic.com" style="flex:1;min-width:220px"><button class="btn p" data-tm="invite">Send invitation</button></div>
      ${MEMBERS.map((m,i)=>`<div class="acct"><span><b>${esc(m.n||m.e)}</b><br><small class="small">${esc(m.e)}</small></span><span style="display:flex;gap:8px;align-items:center"><span class="pill ${m.st==="Active"?"t-ok":m.st==="Invited"?"t-info":"t-bad"}">${m.st}</span>${m.st!=="Active"?`<button class="btn sm" data-tm="resend" data-i="${i}">Resend</button>`:""}<button class="btn sm" data-tm="remove" data-i="${i}">Remove</button></span></div>`).join("")}</section>
    <section class="set-card"><div class="bxst">Notifications</div><div style="margin-top:6px">${tg("approvals",P.notify.approvals,"Approvals and changes","When content needs your decision")}${tg("drafts",P.notify.drafts,"Drafts ready","When a draft is ready for review")}${tg("failures",P.notify.failures,"Publishing failures","When something fails to publish")}${tg("weekly",P.notify.weekly,"Weekly report","A summary of SEO results each Monday")}</div></section>
    <section class="set-card"><div class="bxst">Content rules</div><div style="margin-top:6px">${tg("approval",P.approval,"Approval before scheduling","Only approved content can be scheduled")}${tg("branchrule",P.branchrule,"Choose a branch when All locations is selected","Never publish to every branch by accident")}</div></section>
    <section class="set-card set-wide"><div class="bxst">Publishing accounts</div><p class="small">Connections are shown for reference. Connecting accounts is not available in this prototype.</p><div style="margin-top:6px">${acc}</div></section>
  </div>`;}

function teamAct(a,el){const i=+el.dataset.i;
  if(a==="invite"){const v=($("tm_email")||{value:""}).value.trim();if(!/@/.test(v)){toast("Enter a valid email");return;}MEMBERS.push({n:"",e:v,st:"Invited"});toast("Invitation sent (simulated)");}
  if(a==="resend"){MEMBERS[i].st="Invited";toast("Invitation resent (simulated)");}
  if(a==="remove"){MEMBERS.splice(i,1);toast("Member removed");}
  render();}
const __baseRender=render;
render=function(){__baseRender();renderSwitch();renderAuth();};
(function(){const sa=document.createElement("div");sa.id="swArea";const nav=document.querySelector("nav#nav");if(nav)nav.insertAdjacentElement("beforebegin",sa);
  (document.getElementById("studio-root")||document.body).insertAdjacentHTML("beforeend",'<div id="auth" class="authov" hidden></div>');})();
/* branch gate: New content and blog/landing/series creation need a specific branch when All locations is selected */
document.addEventListener("click",function(e){const t=e.target.closest("[data-new],[data-bxnew],[data-lpnew],[data-bxseries]");
  if(!t||S.gateBypass||!S.ws||S.br!=="all"||branchesOf(S.clinic).length<2)return;
  e.preventDefault();e.stopImmediatePropagation();
  S.gate=["new","bxnew","lpnew","bxseries"].find(a=>t.dataset[a]!==undefined);
  openDrawer("Choose a branch","All locations is selected. Pick the branch this content is for.",
    `<div class="ob-list">${branchesOf(S.clinic).map(b=>`<button class="wsc" data-gpick="${b.id}"><span class="wsc-logo">${esc(b.name.slice(0,2).toUpperCase())}</span><span class="wsc-tx"><b>${esc(b.name)}</b><small>${esc(b.addr)}</small></span></button>`).join("")}</div>`,
    `<div style="display:flex;justify-content:flex-end"><button class="btn" data-close>Cancel</button></div>`);
},true);
document.addEventListener("click",function(e){const t=e.target;let b;
  if(b=t.closest("[data-auth]")){authAct(b.dataset.auth,b);return;}
  if(b=t.closest("[data-swt]")){S.swOpen=!S.swOpen;render();return;}
  if(b=t.closest("[data-swb]")){S.clinic=b.dataset.swc;S.br=b.dataset.swb;lsSet("vs_cl",S.clinic);lsSet("vs_br",S.br);S.swOpen=false;render();return;}
  if(b=t.closest("[data-logout]")){signOut();return;}
  if(b=t.closest("[data-gpick]")){S.br=b.dataset.gpick;lsSet("vs_br",S.br);closeAll();render();const attr=S.gate;S.gateBypass=true;const el=attr?document.querySelector("[data-"+attr+"]"):null;if(el)el.click();S.gateBypass=false;return;}
  if(b=t.closest("[data-tm]")){teamAct(b.dataset.tm,b);return;}
});
document.addEventListener("input",function(e){const el=e.target;if(!el.dataset)return;const A=S.auth;
  if(el.dataset.af){const v=el.type==="checkbox"?el.checked:el.value;if(el.dataset.af==="remember")A.remember=v;else A[el.dataset.af]=v;return;}
  if(el.dataset.of){S.onb[el.dataset.of]=el.value;return;}
  if(el.dataset.bf){S.onb.br[+el.dataset.bi][el.dataset.bf]=el.value;return;}
});
document.addEventListener("change",function(e){const el=e.target;if(el.dataset&&el.dataset.af==="remember")S.auth.remember=el.checked;if(el.dataset&&el.dataset.of){S.onb[el.dataset.of]=el.value;}});

/* ---------- One lifecycle for every content type: Type, Plan, Create, Review, Schedule, Done ---------- */
Object.assign(WIZ_LBL,{plan:"Plan",gen:"Create",review:"Review",schedule:"Schedule",done:"Done",xplan:"Plan",xgen:"Create",xrev:"Review",xsched:"Schedule",xdone:"Done",gplan:"Plan",ggen:"Create",grev:"Review",gsched:"Schedule",gdone:"Done",bplan:"Plan",bcreate:"Create",breview:"Review",bpublish:"Schedule"});
const stripHead=h=>h.replace(/<div class="whd">[\s\S]*?<\/p><\/div>/,"");
function videoPlanAll(n){return stepHead(n,"Plan","An MP4 or MOV up to 100 MB. Sample caption generation is simulated in this prototype.")+stripHead(videoUploadBody(n))+fieldBlock("Call to action","",chipRow("cta",CTAS,n.cta,false));}
function blogPlanNew(n){const sb=stripHead(seriesBody(n));const topics=n.s&&n.s.approved?stripHead(topicsBody(n)):`<p class="small" style="margin-top:14px">Approve the series to plan its topics. Each topic then gets its own part number and status.</p>`;
  return stepHead(n,"Plan","Choose a series, approve it, then plan its topics.")+sb+topics;}
const LPPH=["plan","create","review","cms","schedule","done"],LPPHN=["Plan","Create","Review","CMS","Schedule","Done"];
function lpHead(i){const t=["Plan your page","Write the content","Review the page","CMS and status","Schedule and publish","All set"][i],d=["Choose the page details and a template.","Add verified facts, files, notes and the slug.","Check everything, then approve or send it back.","Status, CMS draft, automation notes and requester.","Pick a publish date, then confirm when it is live.","Your landing page is saved."][i];return `<div class="whd"><div class="weye">Step ${i+1} of ${LPPH.length} · ${LPPHN[i]}</div><h2>${t}</h2><p>${d}</p></div>`;}
function lpAutoNotes(r){const fc=(r.facts||"").split(/\n+/).filter(x=>x.trim()).length;
  return `${r.type} for ${r.city||"the area"}, built on Template ${r.tpl||"–"}. Audience: ${r.aud||"not set"}. Goal: ${r.goal||"not set"}. ${fc} verified fact${fc===1?"":"s"} and ${r.files.length} source file${r.files.length===1?"":"s"}. Slug: ${r.slug||"not set"}. Sister links: ${r.related||"none"}. Requested by ${r.by}.`;}
function lpReviewInner(r){const chk=(ok,t)=>`<div class="acct"><span>${t}</span><span class="pill ${ok?"t-ok":"t-warn"}">${ok?"Ready":"Missing"}</span></div>`;
  const approved=["approved","draftready","ready","published"].includes(r.status);
  return `<div style="margin-bottom:12px"><span class="pill ${(LPSTAT[r.status]||BXS.proposed)[1]}">${(LPSTAT[r.status]||BXS.proposed)[0]}</span></div>`+
    chk(!!(r.topic&&r.topic.trim()),"Topic")+chk(!!r.tpl,"Template")+chk(!!(r.facts&&r.facts.trim()),"Verified facts")+chk(!!(r.slug&&r.slug.trim()),"Slug")+
    `<div style="margin:14px 0">${lpPreview(r,false)}</div>`+
    `<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-lpact="changes">Request changes</button><button class="btn" data-lpact="reject">Reject</button><button class="btn p" data-lpact="approve" ${lpCanReview(r)?"":"disabled"}>${approved?"Approved":"Approve page"}</button></div>`;}
function lpCmsInner(r){if(!r.auto)r.auto=lpAutoNotes(r);const made=r.cms==="draft";
  const stl=LPSTAT[r.status]||BXS.proposed;
  return `<div class="cms-sec"><span class="lbl">Status</span><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="pill ${stl[1]}">${stl[0]}</span><small class="small">Same statuses as blogs.</small></div></div>
  <div class="cms-sec"><span class="lbl">CMS draft · prototype</span>${made?`<div class="cmsbox"><div><b>Sample CMS draft</b><small>Simulation only. Nothing was sent or changed on your website.</small></div><button class="btn sm p" data-lpact="preview">Open sample preview ↗</button></div>`:`<div class="cmsbox cmsoff"><div><b>No real CMS is connected</b><small>You can create a local sample draft after approval.</small></div><button class="btn sm p" data-lpact="cms" ${["approved","draftready","ready","published"].includes(r.status)?"":"disabled"}>Create sample CMS draft</button></div>`}
  ${S.lpe&&S.lpe.preview&&made?`<div class="cms-preview"><span class="lbl">Preview from CMS draft</span>${lpPreview(r,false)}</div>`:""}</div>
  <div class="cms-sec"><span class="lbl">Automation notes <span class="at-opt">· sample notes in this prototype</span></span><textarea class="inp ta" data-lpi="auto" rows="4">${esc(r.auto)}</textarea><button class="btn sm" data-lpact="regen" style="margin-top:8px">Refresh sample notes</button></div>
  <div class="cms-sec"><span class="lbl">Requested by</span><input class="inp" value="${esc(r.by)}" readonly></div>`;}
function lpSchedInner(r){return `<div class="bxfld" style="margin-bottom:14px"><span class="lbl">Publish date</span><input class="inp" type="date" id="lp_pub" value="${r.pub||""}"></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px"><button class="btn" data-lpact="ready" ${r.status==="draftready"?"":"disabled"}>Mark ready to publish</button><button class="btn" data-lpact="sched" ${r.status==="ready"||r.status==="published"?"":"disabled"}>Schedule page</button></div>
  <div class="bxfld" style="margin-bottom:10px"><span class="lbl">Live URL</span><input class="inp" id="lp_live" value="${esc(r.live||"")}" placeholder="Paste the URL after the page is live"></div>
  <label class="small" style="display:flex;gap:8px;align-items:center;margin-bottom:12px"><input type="checkbox" id="lp_conf"> I have confirmed this page is live</label>
  <button class="btn p" data-lpact="publish" ${r.status==="ready"?"":"disabled"}>Mark as published</button>
  <p class="small" style="margin-top:10px">Publishing is simulated in this prototype. Nothing goes live.</p>`;}
function lpDoneInner(r){return `<div class="doneb"><div class="tick">✓</div><h2>${r.status==="published"?"Page published":r.pub?"Page scheduled":"Page saved"}</h2><p>${esc(r.topic||"Untitled page")}</p><p class="small">${esc(r.type)} · ${esc(bName(r.br))} · Template ${esc(r.tpl||"–")} · Requested by ${esc(r.by)}</p></div>`;}
function lpBodyFor(r,ph){const strip=stripHead;
  if(ph==="plan")return lpHead(0)+strip(lpDetailsBody(r))+strip(lpTemplateBody(r));
  if(ph==="create")return lpHead(1)+strip(lpContentBody(r));
  if(ph==="review")return lpHead(2)+lpReviewInner(r);
  if(ph==="cms")return lpHead(3)+lpCmsInner(r);
  if(ph==="schedule")return lpHead(4)+lpSchedInner(r);
  return lpHead(5)+lpDoneInner(r);}
function lpGoOK(r,i){return [!!(r.topic&&r.topic.trim()&&r.city&&r.city.trim()&&r.type&&r.tpl),!!(r.facts&&r.facts.trim()),["approved","draftready","ready","published"].includes(r.status),r.cms==="draft",!!(r.pub||r.status==="published"),true][i];}
function renderLP(){const e=S.lpe,r=e.rec,i=LPPH.indexOf(e.step),last=LPPH.length-1,pct=Math.round(i/last*100);
  $("modal").dataset.flow="lp";
  const rail=`<aside class="rail"><div class="rhead"><span class="rdot" style="background:var(--studio-primary)"></span><div><small>${e.edit?"Edit page":"New landing page"}</small><b>${esc(r.pid)}</b></div></div>
    <div class="rprog"><div class="rbar"><i style="width:${pct}%;background:var(--studio-primary)"></i></div><span>${pct}%</span></div>
    <ol class="rsteps">${LPPHN.map((x,k)=>`<li class="${k<i?"done":k===i?"on":""}"><span class="rn">${k<i?"✓":k+1}</span><span>${x}</span></li>`).join("")}</ol></aside>`;
  const left=i>0?`<button class="btn ghost" data-lpgo="-1">← Back</button>`:"<span></span>";
  const right=i<last?`<button class="btn" data-lpsave="draft">Save draft</button><button class="btn p" data-lpgo="1" ${lpGoOK(r,i)?"":"disabled"}>Continue</button>`:`<button class="btn p" data-lpsave="finish">Finish</button>`;
  $("modal").innerHTML=rail+`<section class="wbody"><button class="x wclose" data-close aria-label="Close">×</button>${lpBodyFor(r,e.step)}<div class="wfoot">${left}<div style="display:flex;gap:10px;flex-wrap:wrap">${right}</div></div></section>`;}
function lpPersist(status){const r=S.lpe.rec;if(!r.topic||!r.topic.trim()){toast("Add a topic first");return;}
  if(r.status!=="published"&&r.status!=="ready"&&r.status!=="review")r.status="draft";r.updated="2026-12-09";
  const i=LPG.findIndex(x=>x.pid===r.pid);if(i>=0)LPG[i]=r;else LPG.push(r);toast("Draft saved");}
function lpFinish(){const r=S.lpe.rec;if(!r.topic||!r.topic.trim()){toast("Add a topic first");return;}
  r.updated="2026-12-09";const i=LPG.findIndex(x=>x.pid===r.pid);if(i>=0)LPG[i]=r;else LPG.push(r);
  closeAll();S.lpe=null;render();toast("Landing page saved");}
document.addEventListener("click",function(e){const b=e.target.closest("[data-lpact]");if(!b||!S.lpe)return;const r=S.lpe.rec,a=b.dataset.lpact;
  if(a==="approve"){if(!lpCanReview(r)){toast("Add topic, facts and slug before approving");return;}r.status="approved";toast("Approved");}
  else if(a==="changes"){r.status="changes";toast("Changes requested");}
  else if(a==="reject"){r.status="rejected";toast("Rejected");}
  else if(a==="cms"){if(!["approved","draftready","ready","published"].includes(r.status)){toast("Approve the page first");return;}r.cms="draft";if(r.status==="approved")r.status="draftready";if(!r.auto)r.auto=lpAutoNotes(r);toast("Sample CMS draft created; nothing was sent");}
  else if(a==="preview"){S.lpe.preview=!S.lpe.preview;}
  else if(a==="regen"){r.auto=lpAutoNotes(r);toast("Sample notes regenerated; no AI service is connected");}
  else if(a==="ready"){if(r.status!=="draftready"){toast("Create the CMS draft first");return;}r.status="ready";toast("Ready to publish");}
  else if(a==="sched"){const d=$("lp_pub")?$("lp_pub").value:"";if(!d){toast("Choose a publish date first");return;}r.pub=d;toast("Scheduled");}
  else if(a==="publish"){const u=($("lp_live")||{value:""}).value.trim();if(!/^https?:\/\//.test(u)){toast("Add the live URL first");return;}if(!$("lp_conf")||!$("lp_conf").checked){toast("Confirm the page is live first");return;}r.status="published";r.live=u;toast("Marked as published");}
  renderLP();});
document.addEventListener("input",function(e){const el=e.target;if(el.dataset&&el.dataset.lpi==="auto"&&S.lpe)S.lpe.rec.auto=el.value;});

/* ---------- Side panel: interactive carousel that changes with each screen ---------- */
S.auth.slide=0;S.auth.paused=false;S.auth.group="login";
setInterval(function(){const el=$("auth");if(!el||el.hidden||S.auth.paused||S.auth.stopped||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const set=SLIDE_SETS[slideGroup(S.auth.view)];if(!set||set.length<2)return;S.auth.slide=((S.auth.slide||0)+1)%set.length;renderSide();},6000);
document.addEventListener("mouseover",function(e){S.auth.paused=!!e.target.closest&&!!e.target.closest(".as-left");});
document.addEventListener("click",function(e){const b=e.target.closest("[data-slide]");if(!b)return;S.auth.stopped=true;const set=SLIDE_SETS[slideGroup(S.auth.view)],n=set.length,v=b.dataset.slide;let i=S.auth.slide||0;
  if(v==="next")i=(i+1)%n;else if(v==="prev")i=(i-1+n)%n;else i=+v;S.auth.slide=i;renderSide();});

/* ---------- Quantity step and batches for Social and Google posts ---------- */
Object.assign(WIZ_LBL,{xqty:"Quantity",gqty:"Quantity"});
function addDays(iso,d){const x=new Date(iso+"T12:00:00");x.setDate(x.getDate()+d);return x.toISOString().slice(0,10);}
function capsFor(n,k){const f=NF(n),br=bName(f.branch),t=(f.occasion?f.occasion+": ":"")+(f.topic||"Our services"),tags="#"+br.replace(/\s/g,"")+" #DentalCare";
  const open=[`${t}. ${f.goal} with us at ${br}.`,`${f.goal}: ${t.toLowerCase()} at ${br}.`,`${t} · ${br}.`][k%3];
  if(n.type==="Google"){let txt;if(f.ptype==="Offer")txt=(`${f.otitle}. ${f.oterms||""}`).trim()+` ${f.cta}.`;else if(f.ptype==="Event")txt=`${f.etitle}, ${dateLbl(f.estart)} to ${dateLbl(f.eend)}. ${f.cta}.`;else txt=`${open} ${f.cta}.`;return {Google:{text:txt}};}
  return {Instagram:{text:`${open} ${f.cta}.`,tags},Facebook:{text:`${open} ${f.cta}.`},LinkedIn:{text:`${t}: ${f.goal.toLowerCase()} at ${br}. ${f.cta}.`}};}
function applyInstr(f,cap){if(f.instr)Object.values(cap).forEach(c=>{c.text=c.text+" "+f.instr;});return cap;}
function genCaps(n){const f=NF(n),q=Math.max(1,Math.min(30,f.qty||1));f.items=Array.from({length:q},(_,k)=>({cap:applyInstr(f,capsFor(n,k))}));f.cur=0;f.cap=f.items[0].cap;}
function postsRow(f){if(!f.items||f.items.length<2)return "";return `<div class="posts-row" role="group" aria-label="Choose a post to edit">${f.items.map((_,k)=>`<button class="chip" aria-pressed="${k===(f.cur||0)}" data-nact="pick" data-pi="${k}">Post ${k+1}</button>`).join("")}</div>`;}
function qtyBody(n){if(n.type==="Video")return stepHead(n,"Quantity","Each video is published as one post, so the quantity is fixed at 1.")+`<div class="pcard"><b>1 post</b><p>Your video goes out once on each selected platform.</p></div>`;const f=NF(n),opts=[1,2,3,4,5,6,8,10,12];
  return stepHead(n,"Quantity","How many posts from this plan?")+
  fieldBlock("Number of posts","",`<div class="chipset">${opts.map(v=>`<button class="chip" aria-pressed="${f.qty===v}" data-nchip="qty" data-nval="${v}">${v}</button>`).join("")}</div><input class="inp" type="number" min="1" max="30" data-nf="qty" value="${f.qty}" style="margin-top:10px;max-width:160px" aria-label="Type a number of posts">`)+
  `<p class="small">Choose up to 30. All posts use the same plan, and you approve them together.</p>`;}

/* ---------- KPI info: what each card measures ---------- */
S.kinfo=null;
const KDESC={visits:"Visits from Google: how many people clicked through to your practice from Google Search that week.",impr:"Times shown: how often your pages appeared in Google search results that week.",ctr:"Share who clicked: the share of those appearances that led to a click (clicks divided by times shown).",rank:"Average ranking: your average position in Google results that week. Lower is better, and 1 is the top."};
document.addEventListener("click",function(e){const b=e.target.closest("[data-kinfo]");if(!b)return;const k=b.dataset.kinfo;S.kinfo=S.kinfo===k?null:k;render();});

/* ---------- Notifications, profile, report, brand assets, settings actions ---------- */
S.notes=[{id:1,t:"Two implant pages are hidden from Google",d:"Downtown · needs you",time:"Today, 09:12",read:false},{id:2,t:"Draft ready: How long do implants last?",d:"Blog · Downtown",time:"Yesterday, 16:40",read:false},{id:3,t:"Page list send failed for Oakridge",d:"Failed · retry or ask your developer",time:"26 Nov",read:false},{id:4,t:"CMS draft synced for Invisalign for busy professionals",d:"Landing page",time:"25 Nov",read:true}];
S.prefs={tz:"Pacific Time (PT)",notify:{approvals:true,drafts:true,failures:true,weekly:false},approval:true,branchrule:true};
S.assets=[{n:"Clinic logo.png",k:"image",size:"180 KB",url:""},{n:"Brand guidelines.pdf",k:"file",size:"1.2 MB",url:""}];
S.pop=null;
(document.getElementById("studio-root")||document.body).insertAdjacentHTML("beforeend",'<div id="popPanel" class="pop" hidden></div>');
function unreadNow(){const b=document.querySelector('.ibtn[aria-label="Notifications"]');if(b)b.classList.toggle("unread",S.notes.some(n=>!n.read));}
function notifHTML(){return `<div class="pop-hd"><b>Notifications</b><button class="pop-link" data-nlall="1">Mark all read</button></div>${S.notes.map(n=>`<button class="pop-it ${n.read?"":"unread"}" data-nread="${n.id}"><span class="pop-dot"></span><span><b>${esc(n.t)}</b><small>${esc(n.d)} · ${esc(n.time)}</small></span></button>`).join("")||'<div class="small" style="padding:12px">No notifications.</div>'}`;}
function profHTML(){const ws=WS.find(x=>x.id===S.ws)||WS[0];return `<div class="pop-hd"><div class="prof-av">AM</div><div><b>Alex Morgan</b><small>alex@harbordental.com · Practice manager</small></div></div>
  <div class="pop-sec"><small>Workspace</small><b>${esc(ws.name)}</b></div>
  <button class="pop-it" data-pgo="settings"><span class="pop-ic">⚙</span><span><b>Settings</b><small>Clinics, branches, team and rules</small></span></button>
  <button class="pop-it" data-pgo="notif"><span class="pop-ic">🔔</span><span><b>Notification settings</b><small>Choose what you're told about</small></span></button>
  <button class="pop-it pop-out" data-pgo="out"><span class="pop-ic">⏻</span><span><b>Sign out</b><small>You can sign back in any time</small></span></button>`;}
function openPop(kind,anchor){S.pop=S.pop===kind?null:kind;const el=$("popPanel");if(!el)return;
  if(!S.pop){el.hidden=true;return;}
  const r=anchor?anchor.getBoundingClientRect():{bottom:70,right:window.innerWidth-20};
  el.style.top=(r.bottom+10)+"px";el.style.right=Math.max(12,window.innerWidth-r.right)+"px";
  el.innerHTML=S.pop==="notif"?notifHTML():profHTML();el.hidden=false;}
function closePop(){S.pop=null;const el=$("popPanel");if(el)el.hidden=true;}
unreadNow();
function assetsHTML(){return `<section class="set-card asset-sec" style="margin-top:18px"><div class="set-hd"><div class="bxst">Visual assets</div><span class="small">${S.assets.length} files</span></div><p class="small">Logos, photos and brand files. Everything here is shared with every branch.</p>
  <label class="asset-drop"><input type="file" id="assetIn" multiple accept="image/*,.pdf,.doc,.docx" hidden><span>Drop files here or <u>browse</u></span></label>
  <div class="asset-grid">${S.assets.map((a,i)=>`<div class="asset"><div class="asset-th">${a.url?`<img src="${a.url}" alt="${esc(a.n)}">`:esc(a.k.toUpperCase())}</div><b>${esc(a.n)}</b><small>${esc(a.size)}</small><button class="asset-x" data-asset-rm="${i}" aria-label="Remove ${esc(a.n)}">×</button></div>`).join("")}</div></section>`;}
function seoReportRows(){const f=clinic().k*brShare();const rows=[["Week","Visits from Google","Times shown","Share who clicked %"]];
  if(typeof BASE!=="undefined"&&typeof WK!=="undefined"){reportIndices().forEach(i=>{const c=BASE.clk[i]*f,m=BASE.imp[i]*f;rows.push([REPORT_DATES[i],Math.round(c),Math.round(m),(m?c/m*100:0).toFixed(2)]);});}
  return rows;}
function downloadSEOReport(){const rows=seoReportRows();const csv="\ufeff"+rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="vigorant-seo-report.csv";document.body.appendChild(a);a.click();a.remove();
  toast("Report downloaded (CSV)");}
function teamAct2(a){}
document.addEventListener("click",function(e){const t=e.target;let b;
  if(b=t.closest(".ibtn[aria-label='Notifications']")){openPop("notif",b);return;}
  if(b=t.closest(".uprof")){openPop("prof",b);return;}
  if(b=t.closest("#popPanel [data-nread]")){const n=S.notes.find(x=>String(x.id)===b.dataset.nread);if(n)n.read=true;unreadNow();openPop("notif",document.querySelector(".ibtn[aria-label='Notifications']"));S.pop="notif";return;}
  if(b=t.closest("#popPanel [data-nlall]")){S.notes.forEach(n=>n.read=true);unreadNow();$("popPanel").innerHTML=notifHTML();return;}
  if(b=t.closest("#popPanel [data-pgo]")){const g=b.dataset.pgo;closePop();if(g==="out"){signOut();return;}S.v="settings";render();return;}
  if(!t.closest("#popPanel")&&S.pop){closePop();}
  if(b=t.closest("button")){if(b.textContent.trim()==="Download report"){downloadSEOReport();return;}}
  if(b=t.closest("[data-asset-rm]")){S.assets.splice(+b.dataset.assetRm,1);render();return;}
  if(b=t.closest("[data-pref]")){const k=b.dataset.pref;if(k in S.prefs.notify)S.prefs.notify[k]=!S.prefs.notify[k];else S.prefs[k]=!S.prefs[k];render();return;}
  if(b=t.closest("[data-setb]")){openBranchDrawer(b.dataset.setb);return;}
  if(b=t.closest("[data-brsave]")){saveBranch(b.dataset.brsave);return;}
});
document.addEventListener("change",function(e){const el=e.target;
  if(el.id==="assetIn"){[...el.files].forEach(f=>{const img=f.type.startsWith("image");S.assets.push({n:f.name,k:img?"image":"file",size:(f.size/1024>=1024?(f.size/1048576).toFixed(1)+" MB":Math.max(1,Math.round(f.size/1024))+" KB"),url:img?URL.createObjectURL(f):""});});render();return;}
  if(el.dataset&&el.dataset.prefSel){S.prefs[el.dataset.prefSel]=el.value;render();}
});
function openBranchDrawer(cid){const c=CLINICS.find(x=>x.id===cid);
  openDrawer("Add a branch",`${esc(c?c.name:"")} · each branch has its own address and accounts`,
    `<div class="bxfld" style="margin-bottom:12px"><span class="lbl">Branch name</span><input class="inp" id="br_name" placeholder="For example: Westside"></div>
     <div class="bxfld" style="margin-bottom:12px"><span class="lbl">Street address</span><input class="inp" id="br_addr" placeholder="Street address"></div>
     <div class="bxfld2" style="margin-bottom:12px"><div class="bxfld"><span class="lbl">City</span><input class="inp" id="br_city"></div><div class="bxfld"><span class="lbl">State</span><input class="inp" id="br_state"></div></div>
     <div class="bxfld2" style="margin-bottom:12px"><div class="bxfld"><span class="lbl">ZIP</span><input class="inp" id="br_zip"></div><div class="bxfld"><span class="lbl">Location URL</span><input class="inp" id="br_url" placeholder="Optional"></div></div>`,
    `<div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" data-close>Cancel</button><button class="btn p" data-brsave="${cid}">Add branch</button></div>`);}
function saveBranch(cid){const name=($("br_name")||{value:""}).value.trim();if(!name){toast("Name the branch first");return;}
  const addr=[($("br_addr")||{value:""}).value,($("br_city")||{value:""}).value,($("br_state")||{value:""}).value,($("br_zip")||{value:""}).value].map(x=>x.trim()).filter(Boolean).join(", ")||"Address to add";
  const id=cid+"b"+Date.now().toString(36);BRANCHES.push({id,c:cid,name,addr,phone:"",web:($("br_url")||{value:""}).value.trim(),share:1,health:70,pos:28,pages:0,idx:80,speed:80,acc:{gbp:0,fb:0,ig:0},hours:"",bc:"#8fd4ad"});
  const bl=BRANCHES.filter(b=>b.c===cid);bl.forEach(b=>b.share=1/bl.length);
  closeAll();render();toast("Branch added");}

/* ---------- Interaction: view transitions, press ripple, chart draw-in ---------- */
let __lastViewIn=null;
const __renderPrev=render;
render=function(){__renderPrev();
  const m=document.querySelector("main,.main");
  if(m&&S.v!==__lastViewIn){__lastViewIn=S.v;m.classList.remove("view-in");void m.offsetWidth;m.classList.add("view-in");}
  document.querySelectorAll(".kspark path[fill='none']").forEach(p=>p.setAttribute("pathLength","100"));
};
document.addEventListener("pointerdown",function(e){const b=e.target.closest(".btn,.chip,.nv,.sw-it,.pop-it,.bxviews button,.nq-tabs button");if(!b||b.disabled)return;
  const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement("span");
  s.className="ripple";s.style.width=s.style.height=d+"px";s.style.left=(e.clientX-r.left-d/2)+"px";s.style.top=(e.clientY-r.top-d/2)+"px";
  b.appendChild(s);setTimeout(function(){s.remove();},650);});

/* ---------- Brand Library (per clinic) ---------- */
S.bt="overview";S.bqs="";S.bcat="All";S.bsort="date";S.bview="grid";S.bsel=[];S.bdelArm=null;S.btt="All";S.blbr=null;S.gprev=false;S.blSnaps={};
const BL_TONES=["Professional","Friendly","Warm","Educational","Reassuring","Premium"],BL_STYLES=["Plain, friendly sentences","Short and direct","Warm storytelling","Clinical and precise"],BL_CATS=["Clinic Photos","Doctor & Team Photos","Treatment Images","Before & After Photos","Videos","Other Media"],BL_FONTS=["Fraunces","Inter","DM Sans","Georgia","Montserrat"],BL_TTYPES=["Social Media","Google Business Post","Blog","Landing Page","CTA"],BL_CFIELDS=["web","phone","email","address","city","state","zip","country","about","services","doctors","creds","hours","years"],BL_BFIELDS=["phone","email","address","city","state","zip","hours","web"];
function blData(){const cid=S.clinic;S.bl=S.bl||{};if(!S.bl[cid]){const c=CLINICS.find(x=>x.id===cid)||{name:"Clinic"};
  S.bl[cid]={name:c.name,tagline:"Gentle, modern care for the whole family",logos:{primary:"",secondary:"",icon:""},colors:[{hex:"var(--studio-primary)",role:"Primary"},{hex:"#0F3D2C",role:"Secondary"},{hex:"var(--studio-primary)",role:"Accent"},{hex:"#F4F1EA",role:"Background"}],font:"Fraunces",
    voice:{tones:["Warm","Reassuring"],style:"Plain, friendly sentences",audience:"Local families and adults",prefer:["gentle care","clear options"],avoid:["cheap","guaranteed"],desc:"Calm, clear and reassuring. We explain options in plain language.",example:"Your smile deserves care that feels calm and clear."},
    assets:[{id:cid+"1",n:"Clinic front.jpg",cat:"Clinic Photos",type:"JPG",date:"2026-11-28",use:"In use",url:"",tags:["exterior"],alt:"Front of the clinic",crop:"1:1"},{id:cid+"2",n:"Dr team.jpg",cat:"Doctor & Team Photos",type:"JPG",date:"2026-12-02",use:"In use",url:"",tags:["team"],alt:"Team smiling in reception",crop:"4:5"},{id:cid+"3",n:"Aligner tray.png",cat:"Treatment Images",type:"PNG",date:"2026-12-05",use:"Not used",url:"",tags:["aligners"],alt:"Clear aligner tray",crop:"1:1"},{id:cid+"4",n:"Intro video.mp4",cat:"Videos",type:"MP4",date:"2026-11-15",use:"Archived",url:"",tags:[],alt:"",crop:"16:9"}],
    templates:[{id:cid+"t1",n:"Service spotlight",type:"Social Media",upd:"2026-12-01",status:"Active",def:true},{id:cid+"t2",n:"Local area post",type:"Google Business Post",upd:"2026-11-20",status:"Active",def:false},{id:cid+"t3",n:"Treatment explainer",type:"Blog",upd:"2026-10-12",status:"Active",def:false},{id:cid+"t4",n:"Consultation landing",type:"Landing Page",upd:"2026-11-02",status:"Active",def:true},{id:cid+"t5",n:"Book a visit",type:"CTA",upd:"2026-09-30",status:"Archived",def:false}],
    clinic:{web:"",phone:"",email:"",address:"",city:"",state:"",zip:"",country:"United States",about:"",services:"",doctors:"",creds:"",hours:"",years:""},branchInfo:{},defBr:"",
    guide:[{k:"mission",t:"Brand mission",v:""},{k:"values",t:"Brand values",v:""},{k:"audience",t:"Target audience",v:""},{k:"position",t:"Brand positioning",v:""},{k:"visual",t:"Visual guidelines",v:""},{k:"logo",t:"Logo usage rules",v:""},{k:"color",t:"Color usage rules",v:""},{k:"content",t:"Content guidelines",v:""},{k:"restr",t:"Marketing restrictions",v:""},{k:"compl",t:"Compliance notes",v:""}],docs:[]};}
  return S.bl[cid];}
function blSnapJSON(){return JSON.stringify(blData());}
function blDirty(){const cid=S.clinic;if(!(cid in S.blSnaps))S.blSnaps[cid]=blSnapJSON();return S.blSnaps[cid]!==blSnapJSON();}
function blSave(){S.blSnaps[S.clinic]=blSnapJSON();}
function blDiscard(){if(S.clinic in S.blSnaps){S.bl[S.clinic]=JSON.parse(S.blSnaps[S.clinic]);}}
function blClinicPct(d){const f=BL_CFIELDS.filter(k=>String(d.clinic[k]||"").trim()).length;return Math.round(f/BL_CFIELDS.length*100);}
function blScore(d){const checks=[!!d.name,!!d.tagline,!!d.logos.primary,d.colors.length>=2,d.voice.tones.length>=1,!!d.voice.audience,!!d.voice.desc,blClinicPct(d)>=60,d.templates.some(t=>t.status==="Active"),d.guide.filter(g=>g.v.trim()).length>=3,d.assets.length>=3];return Math.round(checks.filter(Boolean).length/checks.length*100);}
function blBar(){return `<div id="blbar" class="bl-bar" ${blDirty()?"":"hidden"}><span>You have unsaved changes</span><div><button class="btn sm" data-bl="discard">Discard</button><button class="btn sm p" data-bl="save">Save changes</button></div></div>`;}
function blUpdateBar(){const b=$("blbar");if(b)b.hidden=!blDirty();}
function voicePreview(d){const v=d.voice,pref=(v.prefer[0]||"gentle care");const base=v.example||"Your smile deserves care that feels calm and clear.";
  const text=`${base} ${pref.charAt(0).toUpperCase()+pref.slice(1)} with ${d.name}, for ${v.audience||"your family"}.`;const warn=v.avoid.filter(w=>w&&text.toLowerCase().includes(w.toLowerCase()));
  return `<div class="bl-post"><div class="bl-post-hd"><span class="bl-av" style="background:${d.colors[0]?d.colors[0].hex:"var(--studio-primary)"}">${esc(d.name.slice(0,1))}</span><div><b>${esc(d.name)}</b><small>Instagram · ${esc((v.tones[0]||"Warm").toLowerCase())} tone</small></div></div><p>${esc(text)}</p>${warn.length?`<div class="bl-warn">Contains a word to avoid: ${warn.map(esc).join(", ")}</div>`:`<div class="bl-ok">Matches your voice settings</div>`}</div>`;}
function blOverview(d){const pct=blClinicPct(d),gf=d.guide.filter(g=>g.v.trim()).length;
  return `<div class="bl-grid">
   <section class="bl-card bl-span2"><div class="bl-ch"><b>Brand identity</b><button class="btn sm" data-blt="identity">Manage</button></div><div class="bl-idrow"><div class="bl-logo-mini">${d.logos.primary?`<img src="${d.logos.primary}" alt="Primary logo">`:`<span class="bl-ph">No logo yet</span>`}</div><div><b class="bl-name">${esc(d.name)}</b><small>${esc(d.tagline)}</small><div class="bl-sw">${d.colors.map(c=>`<span class="bl-sw-i" style="background:${c.hex}" title="${esc(c.role)} · ${c.hex}"></span>`).join("")}</div></div></div></section>
   <section class="bl-card"><div class="bl-ch"><b>Brand voice</b><button class="btn sm" data-blt="voice">Manage</button></div><div class="bl-tones">${d.voice.tones.map(t=>`<span class="chip static">${esc(t)}</span>`).join("")||"<small>No tone set</small>"}</div><small>${esc(d.voice.audience)}</small></section>
   <section class="bl-card"><div class="bl-ch"><b>Clinic information</b><button class="btn sm" data-blt="clinic">Manage</button></div><div class="bl-meter"><i style="width:${pct}%"></i></div><small>${pct}% complete</small></section>
   <section class="bl-card"><div class="bl-ch"><b>Brand guidelines</b><button class="btn sm" data-blt="guide">Manage</button></div><div class="bl-stat">${gf}</div><small>of ${d.guide.length} sections written</small></section>
  </div>`;}
function blIdentity(d){const slot=(k,label,hint)=>{const src=d.logos[k];return `<section class="bl-card"><div class="bl-ch"><div><b>${label}</b><small>${hint}</small></div>${k!=="primary"&&src?`<button class="btn sm" data-blprim="${k}">Set as primary</button>`:""}</div>
    <div class="bl-canvas">${src?`<img src="${src}" alt="${label}">`:`<span class="bl-ph">Not uploaded</span>`}</div>
    <div class="bl-acts"><label class="btn sm p">${src?"Replace":"Upload"}<input type="file" accept="image/*" hidden data-blup="${k}"></label>${src?`<button class="btn sm" data-blrmlogo="${k}">Remove</button>`:""}</div></section>`;};
  return `<div class="bl-grid">${slot("primary","Primary logo","Used on all content and your website")}${slot("secondary","Secondary logo","For light or small placements")}${slot("icon","Logo icon / favicon","Square mark for small sizes")}
  <section class="bl-card bl-span2"><div class="bl-ch"><b>Name and typography</b></div><div class="bl-2"><div class="bxfld"><span class="lbl">Brand name</span><input class="inp" data-bld="name" value="${esc(d.name)}"></div><div class="bxfld"><span class="lbl">Tagline</span><input class="inp" data-bld="tagline" value="${esc(d.tagline)}"></div></div>
    <div class="bxfld" style="margin-top:10px"><span class="lbl">Font family</span><select class="inp" data-bld="font">${BL_FONTS.map(f=>`<option ${d.font===f?"selected":""}>${f}</option>`).join("")}</select></div>
    <div class="bl-preview-head" style="font-family:${esc(d.font)}">${esc(d.name)}<small>${esc(d.tagline)}</small></div></section>
  <section class="bl-card bl-span2"><div class="bl-ch"><div><b>Brand colors</b><small>Assign a role to each color. Up to 8 colors.</small></div><button class="btn sm p" data-bl="color-add">+ Add color</button></div>
    ${d.colors.map((c,i)=>`<div class="bl-color"><input type="color" value="${c.hex}" data-blc="${i}" aria-label="Pick color ${i+1}"><input class="inp bl-hex" value="${c.hex}" data-blchex="${i}" maxlength="7" aria-label="HEX value"><select class="inp" data-blrole="${i}">${["Primary","Secondary","Accent","Background"].map(r=>`<option ${c.role===r?"selected":""}>${r}</option>`).join("")}</select><button class="bl-x" data-blcrm="${i}" aria-label="Remove color">×</button></div>`).join("")}</section></div>`;}
function blMedia(d){let list=d.assets.filter(a=>(S.bcat==="All"||a.cat===S.bcat)&&(!S.bqs||(a.n+" "+a.tags.join(" ")).toLowerCase().includes(S.bqs.toLowerCase())));
  list.sort((x,y)=>S.bsort==="name"?x.n.localeCompare(y.n):S.bsort==="type"?x.type.localeCompare(y.type):y.date.localeCompare(x.date));
  const useCls=u=>u==="In use"?"t-ok":u==="Archived"?"t-mut":"t-info";
  const thumb=a=>a.url?`<img src="${a.url}" alt="${esc(a.alt||a.n)}">`:`<span class="bl-tt">${esc(a.type)}</span>`;
  return `<label class="bl-drop"><input type="file" multiple accept="image/*,video/*,.pdf" hidden data-blupl="1"><span>Drag and drop files here, or <u>browse</u></span></label>
  <div class="bl-tools"><div class="bl-cats">${["All",...BL_CATS].map(c=>`<button class="chip" aria-pressed="${S.bcat===c}" data-blcat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
   <div class="bl-tools-r"><select class="inp" data-blsort style="height:38px;width:auto">${[["date","Newest"],["name","Name"],["type","Type"]].map(x=>`<option value="${x[0]}" ${S.bsort===x[0]?"selected":""}>${x[1]}</option>`).join("")}</select><div class="bxviews" style="margin:0"><button aria-selected="${S.bview==="grid"}" data-blview="grid">Grid</button><button aria-selected="${S.bview==="list"}" data-blview="list">List</button></div></div></div>
  ${S.bsel.length?`<div class="bl-bulk"><b>${S.bsel.length} selected</b><button class="btn sm" data-blbulk="archive">Archive</button><select class="inp" data-blbulkcat style="height:34px;width:auto"><option value="">Change category</option>${BL_CATS.map(c=>`<option>${c}</option>`).join("")}</select><button class="btn sm" data-blbulk="delete">${S.bdelArm==="bulk"?"Confirm delete":"Delete"}</button><button class="at-link" data-blbulk="clear">Clear</button></div>`:""}
  ${list.length?(S.bview==="grid"?`<div class="bl-agrid">${list.map(a=>`<div class="bl-acard" data-blopen="${a.id}" tabindex="0"><label class="bl-chk" data-stop><input type="checkbox" data-blsel="${a.id}" ${S.bsel.includes(a.id)?"checked":""}></label><div class="bl-ath" style="aspect-ratio:${(a.crop||"1:1").replace(":"," / ")}">${thumb(a)}</div><b>${esc(a.n)}</b><small>${esc(a.cat)} · ${esc(a.type)} · ${esc(a.date)}</small><span class="pill ${useCls(a.use)}">${esc(a.use)}</span></div>`).join("")}</div>`
    :`<div class="bl-table">${list.map(a=>`<div class="bl-trow" data-blopen="${a.id}" tabindex="0"><input type="checkbox" data-blsel="${a.id}" ${S.bsel.includes(a.id)?"checked":""} data-stop><span class="bl-type">${esc(a.type)}</span><span><b>${esc(a.n)}</b><small>${esc(a.cat)}</small></span><span class="small">${esc(a.date)}</span><span class="pill ${useCls(a.use)}">${esc(a.use)}</span></div>`).join("")}</div>`)
   :`<div class="bl-empty"><b>No assets match these filters</b><p class="small">Upload clinic photos, team pictures, treatment images or videos to use across your content.</p><label class="btn p">Upload files<input type="file" multiple accept="image/*,video/*,.pdf" hidden data-blupl="1"></label></div>`}`;}
function blVoice(d){const v=d.voice,all=[...new Set([...BL_TONES,...v.tones])];
  const chips=(arr,kind)=>arr.map((w,i)=>`<span class="bl-tag">${esc(w)}<button data-blrm="${kind}" data-i="${i}" aria-label="Remove ${esc(w)}">×</button></span>`).join("")||'<small class="small">None added yet</small>';
  return `<div class="bl-split"><div class="bl-card"><div class="bl-ch"><b>Voice settings</b></div>
    <span class="lbl">Brand tone</span><div class="chipset" style="margin-bottom:12px">${all.map(t=>`<button class="chip" aria-pressed="${v.tones.includes(t)}" data-bltone="${esc(t)}">${esc(t)}</button>`).join("")}</div>
    <div class="bl-add"><input class="inp" id="blTone" placeholder="Add a custom tone, for example Playful"><button class="btn sm" data-bl="tone-add">Add tone</button></div>
    <div class="bxfld" style="margin-top:14px"><span class="lbl">Writing style</span><select class="inp" data-bldv="style">${BL_STYLES.map(x=>`<option ${v.style===x?"selected":""}>${esc(x)}</option>`).join("")}</select></div>
    <div class="bxfld"><span class="lbl">Target audience</span><input class="inp" data-bldv="audience" value="${esc(v.audience)}"></div>
    <div class="bxfld"><span class="lbl">Preferred terminology</span><div class="bl-tags">${chips(v.prefer,"prefer")}</div><div class="bl-add"><input class="inp" id="blPref" placeholder="Add a preferred word or phrase"><button class="btn sm" data-bl="pref-add">Add</button></div></div>
    <div class="bxfld"><span class="lbl">Words or phrases to avoid</span><div class="bl-tags">${chips(v.avoid,"avoid")}</div><div class="bl-add"><input class="inp" id="blAvoid" placeholder="Add a word to avoid"><button class="btn sm" data-bl="avoid-add">Add</button></div></div>
    <div class="bxfld"><span class="lbl">Brand voice description</span><textarea class="inp ta" data-bldv="desc" rows="3">${esc(v.desc)}</textarea></div>
    <div class="bxfld"><span class="lbl">Example content</span><textarea class="inp ta" data-bldv="example" rows="3">${esc(v.example)}</textarea></div></div>
  <div class="bl-card bl-sticky"><div class="bl-ch"><div><b>Preview</b><small>Updates as you edit. Shows an example Instagram post.</small></div></div><div id="blVprev">${voicePreview(d)}</div></div></div>`;}
function blTemplates(d){const types=["All",...BL_TTYPES],list=d.templates.filter(t=>S.btt==="All"||t.type===S.btt);
  const thClass=t=>"tpl-"+t.type.toLowerCase().replace(/[^a-z]+/g,"");
  return `<div class="bl-tools"><div class="bl-cats">${types.map(t=>`<button class="chip" aria-pressed="${S.btt===t}" data-bltt="${esc(t)}">${esc(t)}</button>`).join("")}</div><button class="btn p" data-bl="tpl-new">+ New template</button></div>
  <div class="bl-tgrid">${list.map(t=>`<article class="bl-tcard ${t.status==="Archived"?"is-arch":""}"><div class="bl-tth ${thClass(t)}"><span></span><i></i><b></b></div>
    <div class="bl-tbody"><div class="bl-tt2"><b>${esc(t.n)}</b>${t.def?'<span class="pill t-ok">Default</span>':""}</div><small>${esc(t.type)} · Updated ${esc(t.upd)}</small><span class="pill ${t.status==="Active"?"t-info":"t-mut"}">${t.status}</span></div>
    <div class="bl-tacts"><button class="btn sm" data-bltact="edit" data-id="${t.id}">Edit</button><button class="btn sm" data-bltact="dup" data-id="${t.id}">Duplicate</button>${t.def?"":`<button class="btn sm" data-bltact="def" data-id="${t.id}">Set default</button>`}<button class="btn sm" data-bltact="arch" data-id="${t.id}">${t.status==="Archived"?"Restore":"Archive"}</button></div></article>`).join("")||'<div class="bl-empty"><b>No templates here</b><p class="small">Create a template to reuse layouts and calls to action.</p></div>'}</div>`;}
function blClinic(d){const bl=branchesOf(S.clinic);if(!S.blbr||!bl.some(b=>b.id===S.blbr))S.blbr=bl[0]?bl[0].id:null;const br=bl.find(b=>b.id===S.blbr)||{};const bi=d.branchInfo[S.blbr]||{};
  const cf=(k,label,type)=>`<div class="bxfld"><span class="lbl">${label}</span>${type==="ta"?`<textarea class="inp ta" data-blcf="${k}" rows="2">${esc(d.clinic[k])}</textarea>`:`<input class="inp" data-blcf="${k}" value="${esc(d.clinic[k])}">`}</div>`;
  const bf=(k,label)=>`<div class="bxfld"><span class="lbl">${label}</span><input class="inp" data-blbf="${k}" value="${esc(bi[k]!==undefined?bi[k]:(k==="address"?br.addr||"":(k==="web"?br.web||"":"")))}"></div>`;
  return `<div class="bl-split"><div class="bl-card"><div class="bl-ch"><div><b>Shared across all branches</b><small>Applies to every location of ${esc(d.name)}.</small></div></div>
    <div class="bl-2">${cf("web","Website URL")}${cf("country","Country")}${cf("years","Years of experience")}${cf("creds","Doctor credentials")}</div>
    ${cf("about","About the clinic","ta")}${cf("services","Services offered","ta")}${cf("doctors","Doctor names","ta")}</div>
  <div class="bl-card"><div class="bl-ch"><div><b>Branch details</b><small>Only applies to the selected branch.</small></div><button class="btn sm" data-bl="br-add">+ Add branch</button></div>
    <div class="bxfld"><span class="lbl">Branch</span><select class="inp" data-blbr>${bl.map(b=>`<option value="${b.id}" ${S.blbr===b.id?"selected":""}>${esc(b.name)}${d.defBr===b.id?" · default":""}</option>`).join("")}</select></div>
    <div class="bl-acts" style="margin:8px 0 12px">${d.defBr===S.blbr?'<span class="pill t-ok">Default branch</span>':`<button class="btn sm" data-bl="br-default">Set as default branch</button>`}</div>
    <div class="bl-2">${bf("phone","Phone number")}${bf("email","Email address")}${bf("address","Street address")}${bf("city","City")}${bf("state","State")}${bf("zip","ZIP code")}${bf("hours","Business hours")}${bf("web","Location URL")}</div></div></div>`;}
function blGuide(d){const filled=d.guide.filter(g=>g.v.trim()).length;
  if(S.gprev)return `<div class="bl-card bl-doc"><div class="bl-ch"><b>Preview of your guidelines</b><button class="btn sm" data-bl="g-prev">Back to editing</button></div>${d.guide.filter(g=>g.v.trim()).map(g=>`<h3>${esc(g.t)}</h3><p>${esc(g.v)}</p>`).join("")||'<p class="small">Nothing written yet.</p>'}</div>`;
  return `<div class="bl-ch" style="margin-bottom:8px"><small>${filled} of ${d.guide.length} sections written</small><button class="btn sm" data-bl="g-prev">Preview guidelines</button></div>
  <div class="bl-grid">${d.guide.map((g,i)=>`<section class="bl-card"><div class="bl-ch"><b>${esc(g.t)}</b>${g.k.startsWith("c")?`<button class="at-link" data-blgrm="${i}">Remove</button>`:""}</div><textarea class="inp ta" data-blg="${i}" rows="3" placeholder="Write guidance for your team">${esc(g.v)}</textarea></section>`).join("")}</div>
  <section class="bl-card" style="margin-top:14px"><div class="bl-ch"><b>Add a custom section</b></div><div class="bl-add"><input class="inp" id="blGName" placeholder="For example: Patient photo consent"><button class="btn sm" data-bl="g-add">Add section</button></div></section>
  <section class="bl-card" style="margin-top:14px"><div class="bl-ch"><b>Guideline documents</b></div><label class="bl-drop"><input type="file" accept=".pdf,.doc,.docx" hidden data-blgdoc="1"><span>Upload a PDF or Word document</span></label>${d.docs.map((x,i)=>`<div class="bl-row"><span><b>${esc(x)}</b></span><button class="at-link" data-blgdocrm="${i}">Remove</button></div>`).join("")}</section>`;}
function vBrand(){const d=blData(),c=clinic(),pct=blScore(d);
  const tabs=[["overview","Overview"],["identity","Brand Identity"],["voice","Brand Voice"],["clinic","Clinic Information"],["guide","Brand Guidelines"]];
  const body={overview:blOverview,identity:blIdentity,media:blMedia,voice:blVoice,templates:blTemplates,clinic:blClinic,guide:blGuide}[S.bt](d);
  return `<div class="ph bl-head"><div><div class="eyebrow">Brand library · ${esc(c.name)}</div><h1>Brand Library</h1><p>Manage your clinic's brand assets and guidelines in one place.</p></div>
  <div class="end bl-end"><div class="bl-score"><div class="bl-ring" style="--p:${pct}"><b>${pct}%</b></div><small>Brand complete</small></div></div></div>
  <div class="bl-ai"><span class="bl-ai-ic">✦</span><span>AI generation is simulated here. Preview how your brand settings would shape a draft.</span><button class="btn sm" data-bl="ai-preview">Preview sample application</button></div>
  <div class="bxviews bl-tabs">${tabs.map(t=>`<button aria-selected="${S.bt===t[0]}" data-blt="${t[0]}">${t[1]}</button>`).join("")}</div>
  ${blBar()}${body}`;}
document.addEventListener("click",function(e){const t=e.target;let b;
  if(b=t.closest("[data-blt]")){S.bt=b.dataset.blt;render();return;}
  if(b=t.closest("[data-bl]")){const a=b.dataset.bl,d=blData();
    if(a==="add-asset"){S.bt="media";render();toast("Drop files into the upload area");return;}
    if(a==="save"){blSave();render();toast("Brand library saved");return;}
    if(a==="discard"){blDiscard();render();toast("Changes discarded");return;}
    if(a==="ai-preview"){openDrawer("How your brand would apply","This is a local sample preview; no AI service is connected.",`${voicePreview(d)}<div class="bl-sw" style="margin:12px 0">${d.colors.map(c=>`<span class="bl-sw-i" style="background:${c.hex}"></span>`).join("")}</div><small class="small">Sample colors, tone and terminology only. Nothing is sent to an AI service or published.</small>`,`<div style="display:flex;justify-content:flex-end"><button class="btn" data-close>Close</button></div>`);return;}
    if(a==="color-add"){if(d.colors.length<8){d.colors.push({hex:"var(--studio-primary)",role:"Accent"});render();}else toast("Up to 8 colors");return;}
    if(a==="tone-add"){const v=($("blTone")||{value:""}).value.trim();if(v&&!d.voice.tones.includes(v))d.voice.tones.push(v);render();return;}
    if(a==="pref-add"){const v=($("blPref")||{value:""}).value.trim();if(v)d.voice.prefer.push(v);render();return;}
    if(a==="avoid-add"){const v=($("blAvoid")||{value:""}).value.trim();if(v)d.voice.avoid.push(v);render();return;}
    if(a==="tpl-new"){d.templates.unshift({id:S.clinic+"n"+Date.now().toString(36),n:"Untitled template",type:S.btt==="All"?"Social Media":S.btt,upd:"2026-12-11",status:"Active",def:false});render();toast("Template created");return;}
    if(a==="br-default"){d.defBr=S.blbr;render();toast("Default branch set");return;}
    if(a==="br-add"){openBranchDrawer(S.clinic);return;}
    if(a==="g-add"){const v=($("blGName")||{value:""}).value.trim();if(v){d.guide.push({k:"c"+Date.now().toString(36),t:v,v:""});render();}return;}
    if(a==="g-prev"){S.gprev=!S.gprev;render();return;}
    return;}
  if(b=t.closest("[data-bltone]")){const d=blData(),v=b.dataset.bltone,i=d.voice.tones.indexOf(v);if(i>=0)d.voice.tones.splice(i,1);else d.voice.tones.push(v);render();return;}
  if(b=t.closest("[data-blrm]")){const d=blData(),k=b.dataset.blrm==="prefer"?d.voice.prefer:d.voice.avoid;k.splice(+b.dataset.i,1);render();return;}
  if(b=t.closest("[data-blcrm]")){const d=blData();d.colors.splice(+b.dataset.blcrm,1);render();return;}
  if(b=t.closest("[data-blrmlogo]")){blData().logos[b.dataset.blrmlogo]="";render();return;}
  if(b=t.closest("[data-blprim]")){const d=blData(),k=b.dataset.blprim;const tmp=d.logos.primary;d.logos.primary=d.logos[k];d.logos[k]=tmp;render();return;}
  if(b=t.closest("[data-blgrm]")){const d=blData();d.guide.splice(+b.dataset.blgrm,1);render();return;}
  if(b=t.closest("[data-blgdocrm]")){blData().docs.splice(+b.dataset.blgdocrm,1);render();return;}
  if(b=t.closest("[data-blcat]")){S.bcat=b.dataset.blcat;render();return;}
  if(b=t.closest("[data-blview]")){S.bview=b.dataset.blview;render();return;}
  if(b=t.closest("[data-bltt]")){S.btt=b.dataset.bltt;render();return;}
  if(b=t.closest("[data-bltact]")){const d=blData(),a=b.dataset.bltact,id=b.dataset.id,i=d.templates.findIndex(x=>x.id===id),tp=d.templates[i];if(!tp)return;
    if(a==="dup"){d.templates.splice(i+1,0,Object.assign({},tp,{id:id+"d"+Date.now().toString(36),n:tp.n+" copy",def:false}));render();toast("Template duplicated");}
    else if(a==="def"){d.templates.forEach(x=>{x.def=x.type===tp.type&&x.id===id;});render();toast("Default for "+tp.type+" set");}
    else if(a==="arch"){tp.status=tp.status==="Archived"?"Active":"Archived";render();}
    else if(a==="edit"){openBlTpl(id);}
    return;}
  if(b=t.closest("[data-blopen]")){if(t.closest("[data-stop]"))return;openBlAsset(b.dataset.blopen);return;}
  if(b=t.closest("[data-blbulk]")){const d=blData(),a=b.dataset.blbulk;
    if(a==="clear"){S.bsel=[];render();return;}
    if(a==="archive"){d.assets.forEach(x=>{if(S.bsel.includes(x.id))x.use="Archived";});S.bsel=[];render();toast("Assets archived");return;}
    if(a==="delete"){if(S.bdelArm!=="bulk"){S.bdelArm="bulk";render();return;}d.assets=d.assets.filter(x=>!S.bsel.includes(x.id));S.bsel=[];S.bdelArm=null;render();toast("Assets deleted");return;}}
  if(b=t.closest("[data-blasave]")){blSaveAsset();return;}
  if(b=t.closest("[data-blarch]")){const d=blData(),x=d.assets.find(y=>y.id===b.dataset.blarch);if(x){x.use=x.use==="Archived"?"Not used":"Archived";}closeAll();render();return;}
  if(b=t.closest("[data-bldel]")){const d=blData(),id=b.dataset.bldel;if(S.bdelArm!==id){S.bdelArm=id;openBlAsset(id);return;}d.assets=d.assets.filter(x=>x.id!==id);S.bdelArm=null;closeAll();render();toast("Asset deleted");return;}
  if(b=t.closest("[data-blrm-asset-tag]")){return;}
});
function openBlAsset(id){const d=blData(),a=d.assets.find(x=>x.id===id);if(!a)return;S.bopen=id;
  const prev=a.url?`<img src="${a.url}" alt="${esc(a.alt||a.n)}">`:`<span class="bl-tt">${esc(a.type)}</span>`;
  openDrawer(esc(a.n),`${esc(a.cat)} · ${esc(a.type)} · uploaded ${esc(a.date)}`,
   `<div class="bl-dprev" style="aspect-ratio:${(a.crop||"1:1").replace(":"," / ")}">${prev}</div>
    <div class="bxfld" style="margin-top:12px"><span class="lbl">Name</span><input class="inp" data-blafld="n" value="${esc(a.n)}"></div>
    <div class="bxfld"><span class="lbl">Category</span><select class="inp" data-blafld="cat">${BL_CATS.map(c=>`<option ${a.cat===c?"selected":""}>${c}</option>`).join("")}</select></div>
    <div class="bxfld"><span class="lbl">Crop</span><select class="inp" data-blafld="crop">${["1:1","4:5","16:9","9:16"].map(c=>`<option ${(a.crop||"1:1")===c?"selected":""}>${c}</option>`).join("")}</select></div>
    <div class="bxfld"><span class="lbl">Alt text</span><input class="inp" data-blafld="alt" value="${esc(a.alt)}" placeholder="Describe the image for screen readers"></div>
    <div class="bxfld"><span class="lbl">Tags</span><input class="inp" data-blafld="tags" value="${esc(a.tags.join(", "))}" placeholder="Comma separated"></div>
    <div class="bl-usage"><b>Usage</b><span class="pill ${a.use==="In use"?"t-ok":a.use==="Archived"?"t-mut":"t-info"}">${esc(a.use)}</span><small>${a.use==="In use"?"Used in published content":"Not used in published content yet"}</small></div>
    <label class="btn sm">Replace file<input type="file" hidden data-blrep="${id}"></label>`,
   `<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap"><button class="btn sm" data-blarch="${id}">${a.use==="Archived"?"Restore":"Archive"}</button><button class="btn sm" data-bldel="${id}">${S.bdelArm===id?"Confirm delete":"Delete"}</button><button class="btn p" data-blasave="1">Done</button></div>`);}
function blSaveAsset(){closeAll();render();toast("Asset updated");}
function openBlTpl(id){const d=blData(),t=d.templates.find(x=>x.id===id);if(!t)return;
  openDrawer("Edit template","Rename it or change its type",`<div class="bxfld"><span class="lbl">Template name</span><input class="inp" id="blTn" value="${esc(t.n)}"></div><div class="bxfld"><span class="lbl">Template type</span><select class="inp" id="blTt">${BL_TTYPES.map(x=>`<option ${t.type===x?"selected":""}>${x}</option>`).join("")}</select></div>`,
   `<div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" data-close>Cancel</button><button class="btn p" data-bltsave="${id}">Save template</button></div>`);}
document.addEventListener("click",function(e){const b=e.target.closest("[data-bltsave]");if(!b)return;const d=blData(),t=d.templates.find(x=>x.id===b.dataset.bltsave);if(t){t.n=($("blTn").value||t.n).trim();t.type=$("blTt").value;t.upd="2026-12-11";}closeAll();render();toast("Template saved");});
document.addEventListener("input",function(e){const el=e.target;if(!el.dataset&&el.id!=="blq")return;
  if(el.id==="blq"){S.bqs=el.value;render();const q=$("blq");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length);}return;}
  const d=blData();let changed=true;
  if(el.dataset.bld){d[el.dataset.bld==="name"?"name":el.dataset.bld==="tagline"?"tagline":"font"]=el.value;}
  else if(el.dataset.blc!==undefined&&el.dataset.blc!==""){d.colors[+el.dataset.blc].hex=el.value.toUpperCase();}
  else if(el.dataset.blchex!==undefined){const v=el.value.trim();if(/^#[0-9a-fA-F]{6}$/.test(v))d.colors[+el.dataset.blchex].hex=v.toUpperCase();}
  else if(el.dataset.bldv){d.voice[el.dataset.bldv]=el.value;const pv=$("blVprev");if(pv)pv.innerHTML=voicePreview(d);}
  else if(el.dataset.blcf){d.clinic[el.dataset.blcf]=el.value;}
  else if(el.dataset.blbf){(d.branchInfo[S.blbr]=d.branchInfo[S.blbr]||{})[el.dataset.blbf]=el.value;}
  else if(el.dataset.blg!==undefined&&el.dataset.blg!==""){d.guide[+el.dataset.blg].v=el.value;}
  else if(el.dataset.blafld){const a=d.assets.find(x=>x.id===S.bopen);if(a){const f=el.dataset.blafld;a[f]=f==="tags"?el.value.split(",").map(x=>x.trim()).filter(Boolean):el.value;if(f==="n"){const h=document.querySelector(".drawer h2,.drawer .dh h2");}}}
  else changed=false;
  if(changed)blUpdateBar();
});
document.addEventListener("change",function(e){const el=e.target;const d=blData();
  if(el.dataset&&el.dataset.blc!==undefined&&el.dataset.blc!==""&&el.type==="color"){d.colors[+el.dataset.blc].hex=el.value.toUpperCase();render();return;}
  if(el.dataset&&el.dataset.blrole!==undefined){d.colors[+el.dataset.blrole].role=el.value;render();return;}
  if(el.dataset&&el.dataset.blup){const f=el.files[0];if(f){d.logos[el.dataset.blup]=URL.createObjectURL(f);render();toast("Logo uploaded");}return;}
  if(el.dataset&&el.dataset.blupl!==undefined){[...el.files].forEach(f=>{const img=f.type.startsWith("image");d.assets.unshift({id:S.clinic+"u"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),n:f.name,cat:"Other Media",type:(f.name.split(".").pop()||"FILE").toUpperCase(),date:"2026-12-11",use:"Not used",url:img?URL.createObjectURL(f):"",tags:[],alt:"",crop:"1:1"});});render();toast("Uploaded "+el.files.length+" file(s)");return;}
  if(el.dataset&&el.dataset.blsel!==undefined){const id=el.dataset.blsel;S.bsel=el.checked?S.bsel.concat(id):S.bsel.filter(x=>x!==id);render();return;}
  if(el.dataset&&el.dataset.blsort!==undefined){S.bsort=el.value;render();return;}
  if(el.dataset&&el.dataset.blbr!==undefined){S.blbr=el.value;render();return;}
  if(el.dataset&&el.dataset.blbulkcat!==undefined){if(el.value){d.assets.forEach(x=>{if(S.bsel.includes(x.id))x.cat=el.value;});S.bsel=[];render();toast("Category updated");}return;}
  if(el.dataset&&el.dataset.blafld&&el.tagName==="SELECT"){const a=d.assets.find(x=>x.id===S.bopen);if(a){a[el.dataset.blafld]=el.value;blUpdateBar();}return;}
  if(el.dataset&&el.dataset.blrep){const f=el.files[0];const a=d.assets.find(x=>x.id===el.dataset.blrep);if(f&&a){a.url=f.type.startsWith("image")?URL.createObjectURL(f):a.url;a.n=f.name;a.type=(f.name.split(".").pop()||"FILE").toUpperCase();a.date="2026-12-11";render();toast("File replaced");}return;}
  if(el.dataset&&el.dataset.blgdoc){[...el.files].forEach(f=>d.docs.push(f.name));render();toast("Document added");return;}
  if(el.dataset&&el.dataset.bldv&&el.tagName==="SELECT"){d.voice[el.dataset.bldv]=el.value;const pv=$("blVprev");if(pv)pv.innerHTML=voicePreview(d);blUpdateBar();return;}
  if(el.dataset&&el.dataset.bld&&el.tagName==="SELECT"){d.font=el.value;render();return;}
});

/* ---------- Same steps for Social, Google and Video: Type, CTA, Plan, Quantity, Create, Review, Schedule, Done ---------- */
Object.assign(WIZ_LBL,{xcta:"CTA",gcta:"CTA",vcta:"CTA",vplan:"Plan",vqty:"Quantity"});
const PLAT_ICON={Instagram:"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",Facebook:"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",LinkedIn:"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",YouTube:"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",TikTok:"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",Google:"M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"};
function platKey(n){const m=/Instagram|Facebook|LinkedIn|YouTube|TikTok|Google/.exec(String(n));return m?m[0]:"";}
function platIcon(n){const k=platKey(n);return k?`<span class="plat-ic" data-p="${k}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="${PLAT_ICON[k]}"/></svg></span>`:"";}
function platIcons(str){const seen=[];String(str).replace(/Instagram|Facebook|LinkedIn|YouTube|TikTok|Google/g,k=>{if(!seen.includes(k))seen.push(k);return k;});return seen.map(platIcon).join("");}
function ctaBody(n){const T=n.type==="Video"?n:NF(n);
  return stepHead(n,"Call to action","Pick the goal, tone and call to action.")+
  fieldBlock("Call to action","",chipRow("cta",CTAS,T.cta,false));}
document.addEventListener("click",function(e){const b=e.target.closest("[data-nchip]");if(!b||!S.np)return;
  const k=b.dataset.nchip,v=b.dataset.nval;if(!(k==="goal"||k==="tone"||k==="cta"))return;
  const T=S.np.type==="Video"?S.np:NF(S.np);T[k]=v;renderNew();e.stopImmediatePropagation();},true);

/* ---------- Icons for every content type (tabs, type cards, planner) ---------- */
const CT_PATH={
  all:'<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  Social:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/>',
  Google:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  Landing:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/>',
  Blog:'<path d="M2 5h7a3 3 0 013 3v12a2 2 0 00-2-2H2z"/><path d="M22 5h-7a3 3 0 00-3 3v12a2 2 0 012-2h8z"/>',
  Video:'<rect x="2" y="5" width="14" height="14" rx="3"/><path d="M16 10l6-3v10l-6-3"/>'
};
function ctSVG(k,size){size=size||22;return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CT_PATH[k]||CT_PATH.all}</svg>`;}
function ctIcon(k){return `<span class="ct-ic" aria-hidden="true">${ctSVG(k,16)}</span>`;}
Object.keys(TYPE).forEach(k=>{TYPE[k].ic=ctSVG(k,22);});

/* ---------- Post topics and easier creation ---------- */
TOPIC_SETS.Social=["Next services in rotation","Call-to-action post","Healthcare SEO","Local SEO","AI Search / AIO / GEO","Google Business Profile Optimization","Paid Advertising","Landing Pages & CRO","UI/UX & Graphic Design","Reputation Management","Social Media Marketing","Marketing Automation"];
TOPIC_SETS.Google=TOPIC_SETS.Social;

/* ---------- Topic dropdown, occasion, look ---------- */
const LOOKS2=[["Rotate","A different look for each draft","lk-rotate"],["Pastel shapes","Soft colours and rounded shapes","lk-pastel"],["Centre frame","Picture framed in the middle","lk-centre"],["Bold colour","Brand colour fills the post","lk-bold"],["Black and white","B&W photo, one brand accent","lk-bw"],["Geometric","Clean blocks and angles","lk-geo"],["Minimal","Photo, logo and a short phrase","lk-min"],["Minimal black and white","B&W photo, bold black headline","lk-minbw"],["Classic","Headline, picture, call-to-action bar","lk-classic"]];
const OCCASIONS=["Christmas","Holidays","New Year","Valentine's Day","Easter","Mother's Day","Father's Day","Fourth of July","Back to school","Labor Day","Halloween","Thanksgiving","Dental Hygiene Month"];
function topicSelect(f){const list=TOPIC_SETS.Social,inList=list.includes(f.topic);
  return `<select class="inp" data-nf="topic" aria-label="Topic">${list.map(t=>`<option ${f.topic===t?"selected":""}>${esc(t)}</option>`).join("")}<option value="" ${inList?"":"selected"}>Type your own topic</option></select>${inList?"":`<input class="inp" data-nf="topic" value="${esc(f.topic)}" placeholder="Type your topic" style="margin-top:10px">`}`;}
function occasionChips(f){const on=f.occasion||"";return `<div class="chipset">${OCCASIONS.map(o=>`<button class="chip" aria-pressed="${on===o}" data-nchip="occasion" data-nval="${esc(o)}">${esc(o)}</button>`).join("")}<button class="chip" aria-pressed="${!on}" data-nchip="occasion" data-nval="">None</button></div>`;}
function lookGrid(f){return `<div class="look-grid" role="group" aria-label="Look">${LOOKS2.map(l=>`<button class="look-card" aria-pressed="${f.look===l[0]}" data-nchip="look" data-nval="${esc(l[0])}"><span class="look-th ${l[2]}" aria-hidden="true"></span><b>${esc(l[0])}</b><small>${esc(l[1])}</small></button>`).join("")}</div>`;}

/* ---------- Merged post flow: Plan (with CTA and quantity) -> Create (captions written automatically, then approval) -> Schedule -> Done ---------- */
Object.assign(WIZ_LBL,{xcreate:"Create",gcreate:"Create",xplan:"Plan",gplan:"Plan",vplan:"Plan"});
function qtyChips(f){const opts=[1,2,3,4,5,6,8,10,12];return `<div class="chipset">${opts.map(v=>`<button class="chip" aria-pressed="${f.qty===v}" data-nchip="qty" data-nval="${v}">${v}</button>`).join("")}</div><input class="inp" type="number" min="1" max="30" data-nf="qty" value="${f.qty}" style="margin-top:10px;max-width:160px" aria-label="Type a number of posts">`;}
function xcreateBody(n){const f=NF(n);if(!f.cap)genCaps(n);
  return stepHead(n,"Create","Captions are written for you. Edit them, then approve.")+stripHead(xeditBody(n))+stripHead(revBody(n));}
function gcreateBody(n){const f=NF(n);if(!f.cap)genCaps(n);
  return stepHead(n,"Create","Your post text is written for you. Edit it, then approve.")+stripHead(ggenBody(n))+stripHead(revBody(n));}
Object.assign(WIZ_LBL,{xcontent:"Content",gcontent:"Content",xreview:"Review",greview:"Review",gplan:"Plan",xplan:"Plan"});
renderNav();
render();

/* ==========================================================================
   Studio UI layer
   One line-icon set (24px grid, 1.8 stroke), tooltips, toasts with status,
   mobile navigation and the global search. Sits on top of the views above and
   never changes their data or rules.
   ========================================================================== */
(function(){
  const root=document.getElementById("studio-root")||document.body;
  const P={
    plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    chevd:'<path d="M6 9l6 6 6-6"/>',chevu:'<path d="M6 15l6-6 6 6"/>',chevl:'<path d="M15 6l-6 6 6 6"/>',chevr:'<path d="M9 6l6 6-6 6"/>',
    up:'<path d="M7 17L17 7M9 7h8v8"/>',down:'<path d="M7 7l10 10M17 9v8H9"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
    phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7.5l8.5 6 8.5-6"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
    edit:'<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',play:'<path d="M7 5l12 7-12 7V5z"/>',
    gear:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    bell:'<path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/>',
    out:'<path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 16l4-4-4-4M14 12H4"/>',
    spark:'<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',circle:'<circle cx="12" cy="12" r="8"/>',
    dot:'<circle cx="12" cy="12" r="4.5" fill="currentColor"/>',
    checkc:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>',alert:'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    upload:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    refresh:'<path d="M20 11a8 8 0 00-14.5-4M4 5v4h4M4 13a8 8 0 0014.5 4M20 19v-4h-4"/>',
    send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z"/>',cal:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>',
    link:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    file:'<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5"/>',
    layers:'<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',pulse:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M16 4.6a3.5 3.5 0 010 6.8M18 14.5a6.5 6.5 0 013.5 5.5"/>'
  };
  const ic=(n,s)=>`<svg class="gi" viewBox="0 0 24 24" width="${s||16}" height="${s||16}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||""}</svg>`;
  window.StudioIcon=ic;

  /* ---- 1. Text symbols become icons from the one set ---- */
  const G={"✓":"check","×":"x","▾":"chevd","▴":"chevu","▲":"up","▼":"down","←":"back","☎":"phone","⏱":"clock","↗":"globe","‹":"chevl","›":"chevr","✎":"edit","✉":"mail","⌖":"pin","▶":"play","⚙":"gear","🔔":"bell","⏻":"out","✦":"spark","○":"circle","●":"dot"};
  const HAS=/[✓×▾▴▲▼←☎⏱↗‹›✎✉⌖▶⚙⏻✦○●]|🔔/u, SPLIT=/([✓×▾▴▲▼←☎⏱↗‹›✎✉⌖▶⚙⏻✦○●]|🔔)/u, PLUS=/^\s*\+(\s+|$)/;
  const SKIP="textarea,option,title,script,style,input,select,[contenteditable],.gi,#toast span";
  function swap(node){
    const par=node.parentElement;if(!par||par.closest(SKIP))return;
    let txt=node.nodeValue,html="";
    const plus=PLUS.test(txt)&&par.closest("button,.btn,a,label,.add-card");
    if(!plus&&!HAS.test(txt))return;
    if(plus){txt=txt.replace(PLUS," ");html+=ic("plus");}
    txt.split(SPLIT).forEach(part=>{if(G[part])html+=ic(G[part]);else if(part)html+=esc(part);});
    const t=document.createElement("template");t.innerHTML=html;node.replaceWith(t.content);
  }
  function decorate(el){
    if(el.nodeType===3){swap(el);return;}
    if(el.nodeType!==1)return;
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),list=[];let n;
    while((n=w.nextNode()))if(HAS.test(n.nodeValue)||PLUS.test(n.nodeValue))list.push(n);
    list.forEach(swap);
    /* native titles become styled tooltips; keep the accessible name */
    (el.matches&&el.matches("[title]")?[el]:[]).concat([...el.querySelectorAll("[title]")]).forEach(x=>{
      if(x.namespaceURI!=="http://www.w3.org/1999/xhtml")return;
      const v=x.getAttribute("title");x.removeAttribute("title");if(!v)return;x.dataset.tip=v;
      if(!x.getAttribute("aria-label")&&!x.textContent.trim())x.setAttribute("aria-label",v);});
  }
  new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(decorate));}).observe(root,{childList:true,subtree:true});

  /* ---- 2. Tooltips (hover and keyboard focus) ---- */
  const tip=document.createElement("div");tip.className="ui-tip";tip.setAttribute("role","tooltip");tip.hidden=true;root.appendChild(tip);
  let tipFor=null;
  function tipText(el){if(el.dataset.tip)return el.dataset.tip;const a=el.getAttribute("aria-label");return a&&!el.textContent.trim()?a:"";}
  function showTip(el){const txt=tipText(el);if(!txt){hideTip();return;}tipFor=el;tip.textContent=txt;tip.hidden=false;
    const r=el.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;
    let top=r.top-th-8,below=false;if(top<8){top=r.bottom+8;below=true;}
    const left=Math.max(8,Math.min(window.innerWidth-tw-8,r.left+r.width/2-tw/2));
    tip.style.top=top+"px";tip.style.left=left+"px";tip.classList.toggle("below",below);}
  function hideTip(){tipFor=null;tip.hidden=true;}
  const TIPSEL="[data-tip],button[aria-label],[role=button][aria-label],a[aria-label]";
  document.addEventListener("mouseover",e=>{const el=e.target.closest&&e.target.closest(TIPSEL);if(el===tipFor)return;if(el&&root.contains(el))showTip(el);else hideTip();});
  document.addEventListener("focusin",e=>{const el=e.target.closest&&e.target.closest(TIPSEL);if(el&&el.matches(":focus-visible"))showTip(el);});
  document.addEventListener("focusout",hideTip);
  document.addEventListener("pointerdown",hideTip,true);
  window.addEventListener("scroll",hideTip,true);

  /* ---- 3. Toasts say what kind of message they are ---- */
  toast=function(m){const t=$("toast");
    const good=/saved|sent|scheduled|added|approved|downloaded|updated|removed|created|copied|marked|resolved|restored|deleted|archived|invited/i.test(m);
    const bad=!good&&/fail|error|invalid|incorrect|can.t|cannot|couldn|could not|too large|not supported|unsupported|is required|first\b/i.test(m);
    const kind=bad?"bad":good?"ok":"info";
    t.className="toast on is-"+kind;t.setAttribute("role",bad?"alert":"status");
    t.innerHTML=ic(bad?"alert":good?"checkc":"info",18)+"<span></span>";t.lastChild.textContent=m;
    clearTimeout(window._t);window._t=setTimeout(()=>t.classList.remove("on"),bad?4200:3000);};

  /* ---- 4. Mobile and tablet navigation ---- */
  const top=root.querySelector(".top"),app=root.querySelector(".app");
  if(top&&app){
    top.insertAdjacentHTML("afterbegin",`<button class="mnav-btn" type="button" aria-label="Open menu" aria-expanded="false">${ic("menu",20)}</button>`);
    app.insertAdjacentHTML("beforeend",'<div class="side-scrim" data-navclose="1"></div>');
    const setNav=on=>{app.classList.toggle("nav-open",on);const b=top.querySelector(".mnav-btn");b.setAttribute("aria-expanded",String(on));b.setAttribute("aria-label",on?"Close menu":"Open menu");};
    document.addEventListener("click",e=>{
      if(e.target.closest(".mnav-btn")){setNav(!app.classList.contains("nav-open"));return;}
      if(e.target.closest("[data-navclose],.side .nv,.side [data-swb]"))setNav(false);});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")setNav(false);});
  }

  /* ---- 5. Global search: posts, pages, blogs, SEO issues and screens ---- */
  const box=root.querySelector(".sbox"),inp=box&&box.querySelector("input");
  if(inp){
    const panel=document.createElement("div");panel.id="uiSearch";panel.className="pop ui-search";panel.hidden=true;panel.setAttribute("role","listbox");panel.setAttribute("aria-label","Search results");root.appendChild(panel);
    inp.setAttribute("role","combobox");inp.setAttribute("aria-controls","uiSearch");inp.setAttribute("aria-expanded","false");inp.setAttribute("autocomplete","off");
    let hits=[],at=0;
    const go=v=>{S.v=v;S.ctab="all";};
    function index(){
      const B=cur(),inB=id=>B.some(b=>b.id===id),out=[];
      NAV.forEach(n=>out.push({g:"Screens",ic:"layers",t:n[1],s:"Open "+n[1],run(){go(n[0]);if(n[0]==="content")S.cty="all";render();}}));
      CON.filter(c=>inB(c.b)).forEach(c=>out.push({g:"Content",ic:"file",t:c.t,s:`${TYPE[c.type].label} · ${bName(c.b)} · ${c.date}`,run(){go("content");S.cty="all";render();openItem(c.id);}}));
      if(typeof LPG!=="undefined")LPG.filter(l=>l.cl===S.clinic).forEach(l=>out.push({g:"Landing pages",ic:"globe",t:l.topic,s:`${l.type} · ${l.city}`,run(){go("content");S.cty="Landing";render();openLPDetail(l.pid);}}));
      if(typeof BPOST!=="undefined")BPOST.filter(p=>p.cl===S.clinic).forEach(p=>out.push({g:"Blogs",ic:"edit",t:p.title,s:`Blog · ${bName(p.br)}`,run(){go("content");S.cty="Blog";render();openBxDetail(p.pid);}}));
      ISS.filter(i=>inB(i.b)).forEach(i=>out.push({g:"SEO issues",ic:"pulse",t:i.t,s:`${bName(i.b)} · ${i.st==="done"?"Resolved":i.st==="progress"?"In progress":"Needs you"}`,run(){go("seo");S.itab=i.st==="new"?"need":i.st==="progress"?"prog":"done";S.iopen=i.id;render();const el=document.querySelector(".nq");if(el)el.scrollIntoView({block:"center"});}}));
      return out;
    }
    function close(){panel.hidden=true;inp.setAttribute("aria-expanded","false");}
    function draw(){
      const q=inp.value.trim().toLowerCase();
      if(!q){close();return;}
      hits=index().filter(h=>(h.t+" "+h.s).toLowerCase().includes(q)).slice(0,8);at=Math.min(at,Math.max(hits.length-1,0));
      const r=box.getBoundingClientRect();panel.style.top=(r.bottom+10)+"px";panel.style.left=Math.max(12,Math.min(r.left,window.innerWidth-Math.max(r.width,340)-12))+"px";panel.style.right="auto";panel.style.width=Math.max(r.width,Math.min(340,window.innerWidth-24))+"px";
      let g="";
      panel.innerHTML=hits.length?hits.map((h,i)=>{const hd=h.g!==g?`<div class="us-grp">${esc(g=h.g)}</div>`:"";return `${hd}<button class="pop-it us-it ${i===at?"at":""}" role="option" aria-selected="${i===at}" data-us="${i}"><span class="pop-ic">${ic(h.ic,16)}</span><span><b>${esc(h.t)}</b><small>${esc(h.s)}</small></span></button>`;}).join("")
        :`<div class="us-empty">${ic("search",20)}<b>No matches for “${esc(inp.value.trim())}”</b><small>Try a post title, a page topic or an SEO issue.</small></div>`;
      panel.hidden=false;inp.setAttribute("aria-expanded","true");
    }
    function pick(i){const h=hits[i];if(!h)return;inp.value="";close();inp.blur();h.run();window.scrollTo({top:0});}
    inp.addEventListener("input",()=>{at=0;draw();});
    inp.addEventListener("focus",draw);
    inp.addEventListener("keydown",e=>{
      if(e.key==="Escape"){inp.value="";close();inp.blur();return;}
      if(panel.hidden||!hits.length)return;
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();at=(at+(e.key==="ArrowDown"?1:-1)+hits.length)%hits.length;draw();}
      else if(e.key==="Enter"){e.preventDefault();pick(at);}});
    panel.addEventListener("click",e=>{const b=e.target.closest("[data-us]");if(b)pick(+b.dataset.us);});
    document.addEventListener("click",e=>{if(!e.target.closest("#uiSearch,.sbox"))close();});
    document.addEventListener("keydown",e=>{if(e.key==="/"&&!e.target.closest("input,textarea,select,[contenteditable]")&&!document.querySelector("#auth:not([hidden])")){e.preventDefault();inp.focus();}});
    window.addEventListener("resize",close);
  }

  /* first paint */
  NAV[0][2]=ICO(P.pulse);renderNav();render();decorate(root);
})();

document.addEventListener("click",function(e){if(e.target.closest("[data-slidepause]")){S.auth.stopped=!S.auth.stopped;renderSide();}});

window.addEventListener("studio-date-range",e=>{const {from,to}=e.detail||{};if(!/^\d{4}-\d{2}-\d{2}$/.test(from)||!/^\d{4}-\d{2}-\d{2}$/.test(to)||from>to)return;S.dateFrom=from;S.dateTo=to;S.kpi={};render();});
