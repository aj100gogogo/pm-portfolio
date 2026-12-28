(()=>{
const host=document.querySelector('#mail-examples');
if(!host)return;
const root=host.attachShadow({mode:'open'});
const questions=[
['哪些候選化合物符合初篩條件？','初步篩選','研究報告分散在各組，化合物代號也不一致。','核對代號後，A 和 C 都符合團隊訂的初篩條件。'],
['A 和 C 的研究資料都齊了嗎？','交叉比對','同一份報告有多個版本，很容易漏看更新。','最新版已補齊 C 的資料，A 還缺一份複核紀錄。'],
['明天的評估會議，先討論哪一個？','準備會議','團隊需要知道篩選依據，也要能回查原始報告。','可先討論 C。我已附上報告頁碼，另列 A 的待補項目。']];
const issues=[
`<div class="brand">Product AI</div>
<div class="hero"><strong>研究報告這麼多，<br>先看哪個候選化合物？</strong>
明天就要開評估會議，手上卻有好幾版報告。<br>哪些符合初篩條件？還缺哪些資料？<br>
<span class="pill">▶ 60 秒，看它怎麼比對報告</span></div>
<div class="label">— Product AI 怎麼做 —</div>
${questions.map(([q,t,p,a])=>`<div class="q">「${q}」</div><div class="a"><b>${t}</b><div><em>痛點</em> ${p}</div><div><em>Product AI</em> ${a}</div></div>`).join('')}
<div class="tags"><b>代號對得上</b><b>缺漏看得見</b><b>來源可追溯</b></div>
<div class="cta"><strong>下次評估會議，先談哪一案？</strong>從一個問題開始，<br>把散落的研究報告整理成有依據的候選清單。<br><span class="pill">預約線上 Demo</span></div>`,
`<div class="brand">Product AI</div>
<div class="sub">Product AI ・ DRUG DEVELOPMENT</div>
<b>「同一個適應症，還有誰在做？」</b>
<strong>新藥研發進度有變，<br>哪些競品值得追蹤？</strong>
<span class="pill">▶ 60 秒，看完整過程</span>
<div class="query">這個適應症，本季有哪些競品進入新階段？<span class="cursor"></span>
<div class="tools"><span>附加</span><span>知識庫</span><b>Product AI ▾</b> ─ 試試看<i>▶</i></div></div>
<div class="fork"></div>
<div class="split"><div class="manual"><b>自己翻</b><div>逐筆查公告，<br>還得核對新舊代號。</div></div>
<div class="auto"><b>問 Product AI</b><div>✓ 只有甲案進入新階段</div>本季競品動態
<ol><li>甲案進入第三期<em>新進展</em></li><li>乙案仍在第二期<em>未變動</em></li><li>丙案僅更換代號<em>已核對</em></li></ol>
<div class="refs"><em>試驗登錄</em><em>公司公告</em>查看來源</div></div></div>
<div class="next"><b>NEXT ・ 研發策略會議</b>
<div class="meet"><img src="pharma-meeting.webp" alt="製藥研發團隊討論競品進度表"><div><strong>釐清進度變化，<br>決定優先追蹤誰</strong>團隊將甲案列為下季追蹤重點。</div></div>
<div class="out"><div><small>PRIORITY</small><strong>鎖定甲案</strong>優先追蹤第三期試驗</div><div><small>FOLLOW-UP</small><strong>排定複查</strong>下季首週核對招募進度</div></div></div>
<div class="note">競品代號、試驗進度與會議結論均為虛構。</div>
<div class="cta"><strong>同一個問題，換一種方式回答</strong>從核對試驗登錄到排定追蹤計畫，<br>看看 Product AI 如何幫團隊掌握競品動態。<br><span class="pill">預約 Product AI Demo</span></div>`];
const mail=i=>`<div class="sheet"><article class="m${i}">${issues[i]}<footer><b>Product AI ・ Pharma Research</b><br>AI for Drug Development<br>虛構研發案例 ｜ 作品集示意設計</footer></article></div>`;
root.innerHTML=`<style>
:host{display:block;grid-column:1/-1;min-width:0;margin:16px 0;color:#233d56;font:inherit}
*{box-sizing:border-box}
h3{margin:0;font-size:1.08rem}
p{margin:6px 0 18px;font-size:.92rem;line-height:1.75;color:#596d7c}
button,button *{-webkit-tap-highlight-color:transparent}
button{appearance:none;background:transparent;border:none;padding:0;cursor:pointer;color:inherit;font:inherit;touch-action:manipulation;user-select:none}
button:active{background:transparent;box-shadow:none}
button:focus:not(:focus-visible),.read:focus:not(:focus-visible){outline:none}
button:focus-visible,.read:focus-visible{outline:2px solid #125fa2;outline-offset:-2px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(12px,3vw,28px)}
.preview{overflow:hidden;aspect-ratio:1.22;position:relative;border-radius:12px;background:#edf2f7}
.preview:after{content:"";position:absolute;inset:70% 0 0;background:linear-gradient(transparent,#edf2f7)}
.caption{display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:clamp(13px,2vw,16px);font-weight:600;gap:2px}
.caption svg{width:1.2em;flex:none}
@media(hover:hover) and (pointer:fine){.grid button:hover{color:#215f98}}
dialog{border:0;padding:0;background:#edf2f7;color:inherit;width:min(100%,740px);max-width:100%;max-height:94dvh;border-radius:16px;overflow:hidden}
dialog::backdrop{background:#10243bb5}
nav{--tab:3.3em;--gap:14px;display:flex;position:relative;align-items:center;padding:0 14px;background:white;gap:var(--gap);height:54px;font-size:15px}
nav button{height:100%;width:var(--tab);transition:color .24s}
nav button[aria-pressed]{font-weight:600}
nav button[aria-pressed=true]{color:#125fa2}
nav button:last-child{margin-left:auto;font-size:28px;width:44px}
nav::after{content:"";position:absolute;bottom:0;left:14px;width:var(--tab);height:2px;background:#125fa2;pointer-events:none;transition:transform .36s cubic-bezier(.22,.68,.25,1)}
nav[data-issue="1"]::after{transform:translateX(calc(100% + var(--gap)))}
.pages{display:grid;isolation:isolate}
.read{grid-area:1/1;min-width:0;max-height:calc(94dvh - 54px);overflow:auto;overscroll-behavior:contain;background:#edf2f7;opacity:1}
.read[inert]{visibility:hidden;opacity:0;pointer-events:none;transition:visibility 0s .27s,opacity 0s .27s}
.read:not([inert]){z-index:1;transition:opacity .26s ease}
@media(prefers-reduced-motion:reduce){nav::after,nav button,.pages .read[inert],.pages .read:not([inert]){transition:none}}
.sheet{container-type:inline-size;display:block}
article{--blue:#173f87;--ink:#101e31;--muted:#526174;background:#edf2f7;text-align:center;padding:5cqw 4.7cqw;color:var(--blue);font:2.45cqw/1.65 Arial,"Noto Sans CJK TC","Microsoft JhengHei",sans-serif;letter-spacing:0}
.brand{font:bold 4cqw/1.2 Arial;margin-bottom:4cqw}
.hero,.cta{background:#fff;border-radius:4cqw;padding:5cqw 2cqw;color:var(--muted)}
strong{display:block;font-size:4.55cqw;line-height:1.43;color:var(--ink);margin-bottom:2cqw}
.pill{display:inline-block;color:white;background:var(--blue);border-radius:10cqw;padding:1.5cqw 4cqw;margin-top:3cqw;font-weight:bold}
.label,footer{color:var(--muted);font-size:2.06cqw;margin-top:4cqw}
.q,.a{width:fit-content;text-align:left;padding:1.55cqw 2.6cqw;margin:3cqw 0 1.3cqw auto;background:var(--blue);color:white;border-radius:4cqw 4cqw .65cqw 4cqw}
.a{position:relative;margin:0 0 0 6.6cqw;background:white;color:var(--ink);border-radius:3.5cqw 3.5cqw 3.5cqw .5cqw;font-size:2.26cqw;line-height:1.9}
.a:before{content:'AI';position:absolute;left:-6.6cqw;top:0;background:white;color:var(--blue);font-weight:bold;border-radius:50%;width:5cqw;line-height:5cqw;text-align:center}
.a b{color:#095db3}
em{font: bold .9em Arial,sans-serif;color:var(--blue);background:#e6f0ff;border-radius:.5cqw;padding:.25cqw .65cqw}
.a div:first-of-type em{color:#a43c0b;background:#ffebdc}
.tags{margin:5cqw 0;display:flex;justify-content:center;gap:1cqw}
.tags b{background:white;border:1px solid #d8e1ef;border-radius:5cqw;padding:.75cqw 2cqw;font-size:2.2cqw}
.cta{background:#102b4b;color:#eef4ff}
.cta strong{color:white;font-size:3.7cqw}
.cta .pill{background:white;color:#102b4b}
.m1{font-size:2.35cqw}
.m1 .brand{font-size:5cqw;color:#424955;margin-bottom:2.5cqw}
.sub{color:var(--muted);letter-spacing:.28cqw;font-size:1.95cqw;border-bottom:1px solid #d5dfea;padding-bottom:3cqw;margin-bottom:4cqw}
.m1 strong{font-family:"Noto Serif CJK TC","Songti TC",serif;line-height:1.55;margin:1.6cqw 0 0;font-size:4.65cqw}
.query,.auto,.next{background:white;padding:2.5cqw;border-radius:2.6cqw;box-shadow:0 2cqw 4cqw #22365410;border:1px solid #d3dff2}
.query{margin-top:4cqw;text-align:left;font-size:2.8cqw;font-weight:bold;color:var(--ink)}
.cursor{border-left:.32cqw solid var(--blue);margin-left:1cqw}
.tools,.refs,li{display:flex;align-items:center;gap:1cqw}
.tools{margin-top:2.6cqw;color:#a93e0c;font-size:2cqw}
.tools span{padding:.25cqw .7cqw;border:1px solid #e2e9ef;font-size:1.85cqw;color:var(--muted);border-radius:.7cqw;font-weight:400}
.tools b,.tools i{background:var(--blue);color:white;padding:.5cqw 1.45cqw;border-radius:1cqw;font-size:2.4cqw;font-style:normal}
.tools b{box-shadow:0 0 0 .55cqw #dae6ff}
.tools i{margin-left:auto;background:#344cdb}
.fork{height:5.5cqw;width:45cqw;margin-left:17.4cqw;padding-top:2.75cqw;background:linear-gradient(#a8b9d4,#a8b9d4) 62% top/1px 55% no-repeat}
.fork:after{content:'';display:block;height:100%;border:1px solid #a8b9d4;border-bottom:none;border-right-color:var(--blue)}
.split,.meet,.out{display:grid;grid-template-columns:38fr 59fr;gap:2.5cqw}
.manual{background:#e3e9f1;border-radius:2.5cqw;padding:2cqw;display:flex;flex-direction:column;color:#ad4316}
.manual div{margin-top:2cqw;border-radius:1.6cqw;flex:1;background:linear-gradient(transparent 36%,#27272d 63%),url(reader.webp) center top/100% auto no-repeat,#35353b;color:white;text-align:left;display:flex;align-items:end;padding:1.7cqw;font-size:2cqw}
.auto,.next{color:var(--muted);font-size:2.05cqw}
.auto{text-align:left;padding:2cqw}
.auto b,.next b{display:block;text-align:center;color:var(--blue);font-size:2.25cqw;margin-bottom:2cqw}
.auto>div:first-of-type{color:#107745;margin-bottom:1cqw}
ol{padding:0;margin:0;counter-reset:item}
li{counter-increment:item;color:var(--ink);font-weight:bold;padding:1.2cqw 0;border-bottom:1px solid #edf1f5}
li:before{content:counter(item);text-align:center;background:var(--blue);color:white;width:3.35cqw;line-height:3.35cqw;border-radius:50%}
li em{margin-left:auto}
li:not(:last-child) em{color:#08713c;background:#e5faed}
.refs{margin-top:1.8cqw;font-size:1.9cqw}
.refs em:last-of-type{margin-right:auto}
.next{margin-top:4cqw;border:0}
.meet,.out{grid-template-columns:1fr 1fr;text-align:left;align-items:center}
.meet img{width:100%;border-radius:1.5cqw}
.meet div{border-left:.4cqw solid var(--blue);padding-left:2.4cqw}
.meet strong{font-size:3.3cqw;margin:0 0 1.6cqw}
.out{margin-top:2.5cqw}
.out div{background:#f3f6fb;border-radius:1.5cqw;padding:2.3cqw}
.out strong{color:var(--blue);margin:0}
small{letter-spacing:.25cqw}
.note{text-align:left;font-size:1.75cqw;color:var(--muted);margin:1.25cqw 0 4cqw}
.m1 .cta strong{font-size:3.7cqw;margin:0 0 1.5cqw}
.m1 footer{border-top:1px solid #d5dfea;padding-top:3cqw}
@media(max-width:600px){
dialog{border-radius:0;max-height:100dvh}
.read{max-height:calc(100dvh - 54px)}
.read article{font-size:3.55cqw;padding:5cqw 3cqw}
.read .a,.read .auto,.read .manual div,.read .next,.read .label,.read .query,.read .tools b{font-size:3.2cqw}
.read .auto b,.read .next b,.read .tags b,.read footer,.read .refs,.read .tools,.read .tools span,.read .note{font-size:2.85cqw}
.read .sub{font-size:2.5cqw}
.read li{flex-wrap:wrap}
.read .fork{width:47cqw}
.read .manual div{background:linear-gradient(transparent 32%,#222 67%),url(reader.webp) center top/auto 68% no-repeat,#b1b1b1}
.read .meet img{height:100%;object-fit:cover}
.read .meet strong,.read .cta strong{font-size:4.1cqw}
.read .m1>strong,.read .hero strong{font-size:5.7cqw}
.read .brand{font-size:6cqw}
.read .a{line-height:1.75}
.read .a div{margin-top:1cqw}
.read .q{margin-top:5cqw}
}
</style>
<h3>兩期電子報設計</h3>
<p>沿用兩期電子報的版型與閱讀順序，以虛構的製藥研發情境重製。產品名稱、圖片與研究資料均為示意。</p>
<div class="grid">${['對話引導','情境對照'].map((title,i)=>`<button type="button" aria-haspopup="dialog" aria-label="放大閱讀第${i+1}期電子報，${title}"><div class="preview" aria-hidden="true">${mail(i)}</div><div class="caption">第 ${i+1} 期 · ${title}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M6 10h8M10 6v8"/></svg></div></button>`).join('')}</div>
<dialog aria-label="電子報設計示意"><nav><button type="button">第 1 期</button><button type="button">第 2 期</button><button type="button" aria-label="關閉電子報">×</button></nav><div class="pages">${issues.map((_,i)=>`<div class="read" tabindex="0" inert>${mail(i)}</div>`).join('')}</div></dialog>`;
const d=root.querySelector('dialog'),pages=d.querySelectorAll('.read'),nav=d.querySelector('nav'),buttons=d.querySelectorAll('button');
function show(i){
 if(d.open && nav.dataset.issue===String(i))return;
 nav.dataset.issue=String(i);
 pages.forEach((page,j)=>{page.inert=j!==i});
 buttons.forEach((b,j)=>{if(j<2)b.setAttribute('aria-pressed',String(j===i))});
 if(!d.open){d.showModal();buttons[i].focus()}
 pages[i].scrollTop=0;
}
root.querySelectorAll('.grid button').forEach((b,i)=>b.onclick=()=>show(i));
buttons.forEach((b,i)=>b.onclick=()=>i===2?d.close():show(i));
d.onclick=e=>{if(e.target===d)d.close()};
window.addEventListener('hashchange',()=>d.close());
})();
