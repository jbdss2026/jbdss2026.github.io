'use strict';

const rootEntry = document.documentElement.hasAttribute('data-home');
const siteBase = rootEntry ? './' : '../';
const tech = document.documentElement.dataset.role === 'technical';
const $ = q=>document.querySelector(q);
const $$ = q=>Array.from(document.querySelectorAll(q));
const src = name=>siteBase+'media/'+name;
const num = i=>String(i).padStart(2,'0');
const mail = 'jbdss2@163.com';
const role = tech?'AI 影视技术导演':'AI 影视导演';
const other = tech?'导演作品版':'技术导演版';
const home = siteBase+(location.protocol==='file:'?'index.html':'');
const sibling = home+(tech?'':'?view=technical');
const resume = (rootEntry ? (tech?'./technical/':'./director/') : './')+'zheng-shangruo.pdf'+(location.protocol==='file:'?'':'?v=270102e');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const vectors = {
  pause:'<path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" stroke-width="1"/>',
  replay:'<path d="M4 11a8.2 8.2 0 1 1 2 6M4 5v6h6"/>',
  backward:'<path d="m15 5-7 7 7 7"/>',
  forward:'<path d="m9 5 7 7-7 7"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 3.6a1 1 0 0 1 1.5-.85l14 8.4a1 1 0 0 1 0 1.7l-14 8.4a1 1 0 0 1-1.5-.85Z"/>',
  right:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
  left:'<path d="M21 12H3m7 7-7-7 7-7"/>',
  arrow:'<path d="M5 19 19 5M6 5h13v13"/>',
  down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',
  plus:'<path d="M3 12h18M12 3v18"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  save:'<path d="M12 2v13m-5-5 5 5 5-5M3 14v6h18v-6"/>',
  menu:'<path d="M2 8h20M2 16h20"/>',
  expand:'<path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v13h1"/>',
  swap:'<path d="M2 7h19m-5-5 5 5-5 5M22 17H3m5-5-5 5 5 5"/>',
  shift:'<path d="M8 8l-4 4 4 4m8-8 4 4-4 4"/>',
};
const icon=(s,w=20)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${vectors[s]}</svg>`;
const logo=`<svg class="mark" viewBox="0 0 117 40" fill="currentColor" aria-hidden="true"><g transform="translate(9,2) skewX(-14)"><path d="M1 0H34V7.7L13.3 28H33V36H0V28.5L20.5 8H1Z"/><path d="M38 8 46 0H72V8H48V14H66L72 20V28L64 36H37V28H62V22H44L38 16Z"/><path fill-rule="evenodd" d="M76 0H104L111 7V18L104 24H101L111 36H98L87 21V36H76ZM87 8V16H101V8Z"/></g></svg>`;
const tagline = (en,title)=>`<div class="label"><i></i>${en}</div><h2>${title}</h2>`;
const localPDF=location.protocol==='file:';
const pdf=`<a class="solid" href="${resume}" ${localPDF?'':'download="郑尚若_'+role+'_简历.pdf"'}>${icon(localPDF?'arrow':'save',18)}${localPDF?'查看':'下载'}简历 <small>PDF</small></a>`;
const quickPdf=`<a class="quickPdf" href="${resume}" ${localPDF?'':'download="郑尚若_'+role+'_简历.pdf"'}>${icon(localPDF?'arrow':'save',15)}简历</a>`;
const sectionLinks = tech ? [['screen','放映'],['layout','文戏'],['battle','动作'],['scenes','场景'],['jianke','带组'],['tools','工具'],['works','选映'],['tiangong','剧集'],['about','履历']] :
  [['screen','首页'],['process','导演手记'],['works','更多作品'],['jianke','制作现场'],['about','履历']];
const header=`<header id="topbar">
  <a class="brand" href="#screen" aria-label="郑尚若 · ${role}，回到首页">${logo}<span class="author">郑尚若<small>${role}</small></span></a>
  <nav id="nav">${sectionLinks.map(([id,l])=>`<a href="#${id}">${l}</a>`).join('')}${quickPdf}<a class="mobileContact" href="#contact">联系我</a></nav>
  <div class="actions"><a class="switch" href="${sibling}">${icon('swap',16)}${other}</a>${quickPdf}<a class="contact" href="#contact">联系我 ${icon('arrow',16)}</a>${tech?'':`<button class="headPortrait" data-portrait aria-label="郑尚若 · 自我介绍" aria-haspopup="dialog"><img src="${src('portrait-mono.webp')}" alt=""></button>`}<button class="menu" aria-label="打开导航" aria-controls="nav" aria-expanded="false">${icon('menu',24)}</button></div>
</header>`;

// The introduction is readable with no recording. Add a local recording per role when available.
const introduction = tech ? {
  line:'我和导演用 AI 试拍，带团队从分镜做到交片。',
  link:'新模型怎么选',recording:'',
  heading:'带组时，我会讲清楚这一镜为什么要改。',
  intro:'我是郑尚若，从手绘分镜做起。做技术导演，我先和导演确认要保住哪段表演，再用 AI 试拍和三维预演，跟组员一起做最难的镜头。',
  example:'《间客》第一集，我负责 AI 制作的拆镜、分工和审片。每个人拿到自己的镜头，也能看到前后两镜。三镜连放，动作在哪儿断了、视线有没有接上，大家都能判断。',
  next:'返修时，我会说清哪段表演要留下，让同事试自己的改法。如果几个人都在同一处返工，我会先检查自己给的参考和制作流程。',
  action:'看一次改戏',extra:['#jianke','带组经历']
}:{
  line:'我想让观众从一个小动作，看懂人物没说出口的话。',
  link:'看两种剪法',recording:'',
  heading:'做导演，我关心观众在哪一刻读懂一个人。',
  intro:'我是郑尚若，从手绘分镜做起。我想拍有生活气的科幻，也拍喜剧和动作戏。排戏前我会想，观众跟着谁看？什么可以晚一点再告诉他们？',
  example:'《肉与灵》里，凯恩一个人开车，顺手打开了副驾的座椅加热。我让镜头在仪表上多停一拍，等观众发现副驾空着，才切回桥上的车流。',
  next:'我用 AI 试不同的演法，也得跟团队讲清楚为什么选这一条。凯恩按下去的时候不用犹豫，那是他的习惯。多停的那一拍，是留给观众的。',
  action:'看一次剪辑选择',extra:['#dongbei','东北星战']
};
function roleLine(){
  return `<div class="roleLine">
    <strong>${introduction.line.replace('，','，<br class="roleBreak">')}</strong>
    <div><button data-introduce aria-haspopup="dialog">${icon('plus',15)} 自我介绍</button>
    <a href="#decision">${introduction.link} ${icon('down',15)}</a></div>
  </div>`;
}
function introDialog(){
  const a=introduction;
  return `<dialog id="introCard" aria-labelledby="introHeading">
    <div class="interviewArt">
      ${a.recording?`<video src="${src(a.recording)}" poster="${src('portrait-mono.webp')}" playsinline controls preload="none"></video>`:`<img loading="lazy" src="${src('portrait-mono.webp')}" alt="郑尚若的黑白肖像">`}
      <button type="button" data-intro-close aria-label="关闭介绍" autofocus>${icon('close',20)}</button>
    </div>
    <div class="interviewCopy">
      <div class="label"><i></i>郑尚若 &nbsp; / &nbsp; ${role}</div>
      <h2 id="introHeading">${a.heading}</h2>
      <p>${a.intro}</p><p>${a.example}</p><p>${a.next}</p>
      <div class="introLinks"><a href="#decision">${a.action} ${icon('down',16)}</a>
      <a href="${a.extra[0]}">${a.extra[1]} ${icon('down',16)}</a>
      <a href="#about">工作履历 ${icon('down',16)}</a>${quickPdf}</div>
    </div>
  </dialog>`;
}

function decision(){
  return `<section class="choiceStudy" id="decision" aria-labelledby="choiceTitle">
    <div class="choiceHead">
      <div class="label"><i></i>${tech?'制作判断 &nbsp; / &nbsp; 选用 AI 的标准':'创作选择 &nbsp; / &nbsp; 剪辑与表演'}</div>
      <h2 id="choiceTitle">${tech?'她要再犹豫一下，先改哪里？':'多留 0.4 秒，她的心意变了吗？'}</h2>
    </div>
    <div class="choiceLayout">
      <div class="timingStudy">
        <div class="timingPicture">
          <video id="timingPlayer" muted playsinline preload="none" poster="${src('diner-timing.jpg')}" aria-label="汤姆饭店，原剪和试剪，静音对照" src="${src('diner-timing.mp4')}"></video>
          <button data-timing="0" class="watchBoth">${icon('play',22)} 连看两版 <time>00:10</time></button>
          <span id="cutLabel" aria-live="polite" hidden></span>
        </div>
        <div class="timingKeys">
          <button data-timing="0">${icon('play',14)} <b>A</b> 原剪 · 1 秒</button>
          <button data-timing="5">${icon('play',14)} <b>B</b> 试剪 · 1.4 秒</button>
        </div>
        <p class="timingCaption">《凌晨两点的美式餐厅》 &nbsp; / &nbsp; 静音对照。试剪在笔尖特写末尾多停 12 帧，正片保持原剪。</p>
      </div>
      <div class="decisionCopy">
      ${tech?`<h3>先在剪辑台上试一次。</h3>
        <p>如果晚一点切回她的脸，犹豫就能被看见，团队只需要改这个切点。要是导演想让她把手收回去，那就要重新排动作，连着前后两镜一起试。</p>
        <h3>新模型进组前，我会让它改这一镜。</h3>
        <p>只改收手的动作，机位、笔尖起点和纸面位置保持不变。我会请另一位同事拿同一份参考复现，再和现有做法比较接戏效果、返修次数和总工时。</p>
        <p>如果它能给出有意思的演法，却总把道具改掉，我会用它试戏。能稳定复现，改起来也更省时，再让团队用它做成片。</p>
        <a href="#layout">看已有的白模引导 ${icon('down',16)}</a>`:
      `<h3>这份合同，她想签吗？</h3>
        <p>她还靠在他肩上，下一镜却只剩笔尖。切回她的脸早一点，观众可能还在看两个人的亲密。多等一会儿，那支笔就成了一个问题。</p>
        <h3>AI 可以试出几种演法，留哪一种？</h3>
        <p>躲开目光，像在回避他。攥紧笔，像在给自己鼓劲。原剪让笔尖停一秒就切回她的脸，观众还来不及下判断，就看见了她的表情。</p>
        <button data-play="diner-cut.mp4" data-caption="凌晨两点的美式餐厅 · 签字前后" data-clip-start="36">${icon('play',15)} 带声音看前后镜头 · 00:36</button>`}
      </div>
    </div>
  </section>`;
}

function filmHero(){
  return `<section class="cinereel" id="screen" aria-label="导演作品选映">
    <div class="cineWindow">
      <div id="cineStage"></div>
      <button class="previewKey" aria-label="播放静音预览" data-sample>${icon('replay',21)}</button>
    </div>
    <div class="reels">
      <div class="railTop">
        <h2>精选作品</h2>
        <div class="reelNav">
          <span id="reelCount" aria-live="polite"></span>
          <button data-step="-1" aria-label="上一部">${icon('backward',19)}</button>
          <button data-step="1" aria-label="下一部">${icon('forward',19)}</button>
        </div>
      </div>
      <nav class="filmRail" aria-label="选映片单">${films.map((f,i)=>`<button data-film="${i}" aria-label="选择${f.name}" aria-controls="cineStage noteBody">
        <span class="filmCover"><img src="${src(f.cover)}" alt=""><time>${f.time}</time><strong>${f.name}</strong></span>
      </button>`).join('')}</nav>
      ${roleLine()}
    </div>
  </section>
  <section class="treatment" id="process"><div class="treatTop"><div class="label"><i></i>导演手记 &nbsp; / &nbsp; DIRECTOR’S NOTES</div><div class="treatTabs">${films.map((f,i)=>`<button data-note="${i}">${f.name}</button>`).join('')}</div></div>
    <div id="noteBody"></div>
  </section>`;
}

function split(a,b,left,right,id,pos=52){
  const lazy=id==='wipe'||id==='expanded'?'':'loading="lazy"';
  return `<div class="split" style="--pos:${pos}%" id="${id}">
    <img ${lazy} class="second" src="${src(b)}" alt="${right}">
    <img ${lazy} class="first" src="${src(a)}" alt="${left}">
    <div class="divider"><b>${icon('shift',24)}</b></div>
    <div class="splitLabels"><span>${left}</span><span>${right}</span></div>
    <input type="range" value="${pos}" min="0" max="100" aria-label="拖动对比${left}和${right}">
  </div>`
}

const beats=[
  ['04.50','腾空重劈','紫柱从城外跃起，青柱守住门洞。单独的动作参考控制战士起跳、压身和落刀。'],
  ['10.50','转身御剑','道士抬左手引法。圆柱预演里三道白线先排出飞剑的扇面，镜头再跟着剑锋转向战士。'],
  ['13.75','两军合流','摄影机从两人身边升高。蓝方从门洞涌出，红方迎面压上，交手的位置留在两军之间。']
];
let beat=2;
function compareBattle(id){
  return split('battle-'+(beat+1)+'.jpg','battle-guide-'+(beat+1)+'.jpg','成片','V16 圆柱预演',id);
}
function technicalHero(){
  return `<section class="hero ysHome" id="screen" aria-label="技术作品放映"><article class="tg"><div class="opening">${roleLine()}${technicalFilms()}</div></article></section>`;
}
function battleStudy(){
  return `<section class="suite" id="battle" aria-label="城门调度与圆柱预演">
    <div class="suiteHead">
      <div><div class="label"><i></i>动作调度 &nbsp; / &nbsp; 15 秒 · 9 镜</div><h2>决战沙巴克</h2></div>
      <div class="heroActions">
        <button class="solid" data-play="battle.mp4" data-caption="决战沙巴克 · 个人 CG 测试片">${icon('play',16)}播放成片<small>00:15</small></button>
        <button class="linebtn" data-dual="battle" data-caption="决战沙巴克 · 成片与 V16 圆柱预演">${icon('swap',16)}同步对照</button>
      </div>
    </div>
    <div class="battlePlan"><p>我在 Blender 里用 V16 彩色圆柱预演排出攻城路线。紫色战士在城外，青色道士守门。先定两军的进场路线、九个切点和摄影机的升降，再分别给战士的重劈和道士的手势配动作参考。</p>
      <p><b>下一步 · Pose by Pose</b>我计划用 ChatGPT 逐个推敲起势、发力和收势的关键姿势，再把它们连成完整的交手段落。</p></div>
    <div class="projector"><div id="take">${compareBattle('wipe')}</div>
      <button class="zoomTake" data-compare aria-label="放大对比">${icon('expand',18)}</button>
    </div>
    <div class="splice"><div class="beatlist" aria-label="选择动作节点">
      ${beats.map(([t,title],i)=>`<button data-beat="${i}"><img alt="" src="${src('battle-'+(i+1)+'.jpg')}"><span><time>00:${t}</time>${title}</span></button>`).join('')}
    </div><div class="takeNotes"><div>${icon('shift',18)} 拖动分界线对比</div><p id="beatNote" aria-live="polite"></p></div></div>
  </section>`;
}
function changeBeat(i,first=false){
  const pos=[50,32,52][i];
  beat=i;
  activate($$('[data-beat]'),i);
  $('#beatNote').textContent=beats[i][2];
  if(!first)$('#take').innerHTML=compareBattle('wipe');
  const frame=$('#wipe'),input=$('#wipe input');
  const place=v=>{setSplitPosition(frame,v);input.value=v};
  place(pos);
  if(reduce.matches)return;
  if(!first){
    frame.animate([{opacity:.56},{opacity:1}],{duration:380});
    return;
  }
  let start;
  let stopped=false;
  for(const ev of ['pointerdown','keydown','input'])input.addEventListener(ev,()=>stopped=true,{once:true});
  function glide(t){
    if(stopped||!frame.isConnected)return;
    const p=Math.min(1,Math.max(0,(t-start)/1250));
    place(Math.round(pos+(100-pos)*(1-p)**3*(1+3*p)));
    if(p<1)requestAnimationFrame(glide);
  }
  if(!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    observer.disconnect();
    if(stopped||!frame.isConnected)return;
    start=performance.now()+250;
    place(100);requestAnimationFrame(glide);
  },{threshold:.22});
  observer.observe(frame);
}

function visualStudies(){
  return `<section id="scenes" class="section scenes">
    <div class="sectionHead"><div>${tagline('LOOK DEVELOPMENT & STAGING','从场景设计到镜头调度')}</div></div>
    <article class="studioRow" id="look"><div class="studioText">
      <div class="label">01 &nbsp; / &nbsp; 前期设计 · Nano Banana</div>
      <h3>${sceneStudies[2].title}</h3><p>${sceneStudies[2].text}</p>
      <div class="studioDetail">${sceneStudies[2].detail}</div>
      <div class="tabs">${viewTabs(2)}</div>
    </div><div class="stageArt" id="conceptArt"></div></article>
    <article class="gradeProof" id="render">
      <div class="spaceHead"><div class="label">02 &nbsp; / &nbsp; 渲染与美术调整</div>
        <div class="tabs">${['底图与目标稿','目标稿与实机','底图与实机','室内精修'].map((label,i)=>`<button data-proof="${i}">${label}</button>`).join('')}</div>
      </div>
      <div class="gradeFrame" id="renderFrame"></div>
      <div class="gradeText"><h3 id="renderTitle"></h3><p id="renderNote" aria-live="polite"></p></div>
    </article>
    <article class="spaceStudy"><div class="spaceHead"><div class="label">03 &nbsp; / &nbsp; 三维调度与生成引导</div>
      <div class="tabs" aria-label="三维制作软件"><button data-scene="0">UE5 布光与机位</button><button data-scene="1">Blender 动线</button></div>
    </div><div id="studio"></div></article>
  </section>`;
}
function renderProof(i){
  const base=['v41-base.png','UE V41 底图'],target=['v41-target.jpg','美术目标稿'],result=['v41-engine.png','UE 实机终版'];
  const pairs=[
    [base,target,'汤姆饭店 · 从门头定光向','先把外景渲染出来，再用目标稿试右上方的暖光。拖过招牌和门口，能看到紫伞改成了红白伞，门边多出黑板和报箱。'],
    [target,result,'把目标稿里的光放回场景','我在 UE 里重做右侧逆光和树影。拖过屋檐，比较阴影边界，再看伞下的座位和门前的报箱能否辨认。'],
    [base,result,'同一机位，两版 UE 渲染','保持相机视角，直接对照门廊的暗部、窗框上的亮边和地面投影。新机位可以继续沿用这套光。'],
    [['cafe-0-day.webp','UE 原始渲染'],['cafe-ai.webp','AI 精修 · Google AI'],'咖啡厅 · 室内窗光','把分界线从窗户推向桌面。室内的亮部范围变宽了，再看桌椅的边缘和玻璃反光有没有偏移。']
  ];
  const [a,b,title,note]=pairs[i];
  activate($$('[data-proof]'),i);
  $('#renderFrame').innerHTML=split(a[0],b[0],a[1],b[1],'renderPair',44);
  $('#renderFrame').classList.toggle('room',i===3);
  $('#renderTitle').textContent=title;
  $('#renderNote').textContent=note;
}
function viewTabs(n){
  return sceneStudies[n].pictures.map(([,caption],i)=>`<button data-study="${n}" data-view="${i}">${caption}</button>`).join('');
}
function chooseScene(n){
  activate($$('[data-scene]'),n);
  const s=sceneStudies[n];
  $('#studio').innerHTML=`<div class="studioText">
    <div class="label">${s.label}</div>
    <h3>${s.title}</h3><p>${s.text}</p>
    <div class="studioDetail">${s.detail}</div>
    <div class="tabs">${viewTabs(n)}</div>
    </div><div class="stageArt" id="studyArt"></div>`;
  chooseView(n,0);
}
function chooseView(n,i){
  const study=sceneStudies[n];
  const [img,desc,night,ratio]=study.pictures[i];
  activate($$('[data-study="'+n+'"]'),i);
  const art=$(n===2?'#conceptArt':'#studyArt');
  art.style.setProperty('--shot-ratio',ratio||'16/9');
  if(study.notes){
    const diner=i>=2;
    $('#studio .label').textContent=diner?'Tom 饭店  /  Unreal Engine 5':study.label;
    $('#studio h3').textContent=diner?'从门外的霓虹灯走到吧台。':study.title;
    $('#studio p').textContent=diner?'沿人物行走的路线，把门廊灯、玻璃反射和吧台的亮度排出先后。用 UE5 预演机位时，我能在镜头切换前检查人物会被什么挡住，再把选定的视角交给生成环节。':study.text;
    $('#studio .studioDetail').textContent=study.notes[i];
  }
  art.innerHTML=night?split(img,night,'日景布光','夜景布光','dayNight'):largeBtn(img,desc);
}
function stageStudy(){
  return `<article class="stageStudy" id="layout">
    <div>
      <div class="label"><i></i>双人文戏 &nbsp; / &nbsp; 连续性</div>
      <h3>凌晨两点的美式餐厅</h3>
      <div class="workflow">
        <div><b>01</b><div><h4>把整场戏先拍一遍</h4><p>我先用前沿扩散模型试拍四幕戏。两个人从肩靠着肩到有人离席，先看关系在哪一刻变了，再决定什么时候切近景。</p></div></div>
        <div><b>02</b><div><h4>让道具接得上</h4><p>把全场 26 个切点带回三维场景，用白模安排站位和手的落点。他把钱压在杯下，带走手机。等她收桌时，杯下的钱要能抽出来，手机却得从桌面消失。</p></div></div>
        <div><b>03</b><div><h4>把停顿留给演员</h4><p>保留试拍的开场，用白模引导卡座戏。切到特写，笔尖悬住整整一秒。结尾由她自己按下耳机，把开头被他关掉的音乐接回来。</p></div></div>
      </div>
      <div class="screenOptions"><button class="solid" data-play="diner-cut.mp4" data-caption="凌晨两点的美式餐厅 · 白模引导后剪辑版">${icon('play',16)}播放新版<small>02:01</small></button><button class="linebtn" data-dual data-caption="凌晨两点的美式餐厅 · 扩散试拍与白模引导">${icon('play',16)}试拍与白模<small>01:58</small></button></div>
    </div>
    <div class="layoutStudy">
      <div class="tabs">${layoutShots.map((s,i)=>`<button data-layout="${i}"><time>${s[3]}</time> ${s[2]}</button>`).join('')}</div>
      <div id="layoutView"></div>
      <p id="layoutNote" aria-live="polite"></p>
      <div class="propJumps"><span>新版 · 道具衔接</span>${[[67,'01:07','压住纸币'],[88,'01:28','取回纸币'],[107.54,'01:48','戴回耳机']].map(([t,tc,label])=>`<button data-play="diner-cut.mp4" data-clip-start="${t}" data-caption="凌晨两点的美式餐厅 · ${label}">${tc} ${label}</button>`).join('')}</div>
    </div>
  </article>`
}
function changeLayout(i){
  const [picture,model,,,note]=layoutShots[i];
  activate($$('[data-layout]'),i);
  $('#layoutView').innerHTML=split(picture,model,'扩散试拍','白模引导','dinerWipe');
  $('#layoutNote').textContent=note;
}
const scenesYS=[
  [0,'00:00','试探修为',23],
  [130.52,'02:10','识破来意',183],
  [225.2,'03:45','约战离席',321]
];
const plotYS='玄铁真人一行拿五行灵根的下落作筹码，向方寒索要丹药和功法。方寒听出他们想让自己去冒险。一场客客气气的交易，最后变成了约战。';
function technicalFilms(){
  const soul=films.find(f=>f.key==='soul');
  const cases=[
    {name:soul.name,key:'soul',label:'技术旗舰 &nbsp; / &nbsp; 原创科幻',date:soul.english,
     poster:soul.image,movie:soul.movie,action:'播放第一段',time:soul.time,
     subtitle:'十个镜头里，哪一拍要留住？',text:'凯恩在赶路，却伸手给空副驾开了座椅加热。我用 Blender 排好主桥上的车流和机位，给这个动作留出时间，再把十个镜头接起来。',
     jump:[[0,'00:00','雨夜交易','soul-1.jpg'],[49.133,'00:49','主桥改道','soul-bridge.jpg'],[0,'第二段 00:38','童年岸边','soul-kids.jpg','soul-bank.mp4']]},
    {name:'汤姆饭店',key:'diner',label:'双人文戏 &nbsp; / &nbsp; 连续性',date:'2026.12',
     poster:'diner-cut.jpg',movie:'diner-cut.mp4',action:'播放剪辑版',time:'02:01',
     subtitle:'一场戏，怎样让道具接得上？',text:'《凌晨两点的美式餐厅》里，他带走手机，留下杯底的钱。我先用扩散模型拍一遍，再用白模引导演员的手落在哪里，让每次切镜都接得上。',
     jump:films[1].frames.map(([t,tc,title],k)=>[t,tc,title,'diner-cut-'+(k+1)+'.jpg'])}
  ];
  return `<div class="doubleBill">
    ${cases.map((item,n)=>{
      const play=`data-play="${item.movie}" data-caption="${n?'凌晨两点的美式餐厅 · 剪辑版':'肉与灵 · 第一段 · 01:32'}"`;
      return `<div class="billTop slot${n}" id="${item.key}">
        <div class="filmKicker"><div class="label"><span class="slotNo">${num(n+1)}</span>${item.label}</div><small>${item.date}</small></div>
        ${n?'<h2>汤姆饭店</h2>':'<h1>肉与灵</h1>'}
        <button class="playScene ${n?'dinerPlay':'soulPlay'}" ${play} aria-label="播放${item.name} · ${item.time} · 原声">
          <img fetchpriority="high" alt="" src="${src(item.poster)}"><span class="watchMark"><i>${icon('play',19)}</i>${item.action}<time>${item.time}</time></span>
        </button>
      </div>
      <div class="filmNotes slot${n}">
        <span class="filmRef">${item.name}</span><div class="caseLine"><h3>${item.subtitle}</h3>
          ${n?`<a href="#layout">道具与走位 ${icon('down',15)}</a>`:`<button data-dual="soul" data-caption="肉与灵 · 主桥至落潮广场 · 十镜对照">${icon('swap',16)} 白模对照 · 43 秒</button>`}
        </div>
        <p>${item.text}</p>
        <div class="jumpStrip " aria-label="${item.name}分段播放">
        ${item.jump.map(([t,tc,label,img,bank])=>`<button ${bank?'data-play="soul-bank.mp4" data-caption="肉与灵 · 第二段 · 童年岸边 · 00:38"':play} data-clip-start="${t}" aria-label="${bank?'播放肉与灵第二段，童年岸边，38 秒':'从 '+tc+' 播放'+item.name+'，'+label}">
          <img loading="lazy" alt="" src="${src(img)}"><span><time>${tc}</time>${label}</span></button>`).join('')}
        </div>
      </div>`
    }).join('')}
  </div>`;
}
function dramaUI(){

  const launch='data-play="ys-drama.mp4" data-caption="永生 5 · 完整文戏测试 · 团队制作"';
  return `<div class="dramaReel">
    <button class="playScene" ${launch} aria-label="播放完整文戏，5 分 53 秒，有声">
      <img src="${src('ys-drama.jpg')}" loading="lazy" alt="厅中对话，老人望向对席的年轻人">
      <span class="watchMark"><i>${icon('play',20)}</i>播放完整文戏<time>05:53</time></span>
    </button>
    <div class="sceneList">
      <h4>从开口试探到起身约战</h4>
      <p>${plotYS} 我看这场戏，先看座次的变化。谁先起来，谁还坐得住，让观众先从画面里看出谁占了上风。</p>
      <div class="sceneChapters" aria-label="按段播放文戏">
        ${scenesYS.map(([at,tc,title,frame])=>`<button ${launch} data-clip-start="${at}">
          <img loading="lazy" src="${src('ys-chapter-'+frame+'.jpg')}" alt=""><time>${tc}</time><b>${title}</b>${icon('play',13)}</button>`).join('')}
      </div>
    </div>
  </div>
  `;
}

function addDramaControls(video){
  const bar=document.createElement('div');
  const marks=[scenesYS[0],[33.48,'00:33','老人接话'],...scenesYS.slice(1)];
  bar.className='dramaControls';
  bar.innerHTML=`<div>${marks.map(([at,tc,title])=>`<button data-jump="${at}"><time>${tc}</time>${title}</button>`).join('')}</div>
    <label><input type="checkbox" checked>跳过两处静音黑场</label>`;
  const skip=bar.querySelector('input');
  const jumps=Array.from(bar.querySelectorAll('button'));
  for(const button of jumps)button.addEventListener('click',()=>{
    video.currentTime=Number(button.dataset.jump);
    video.play().catch(()=>{});
  });
  let current=-1;
  function update(){
    const t=video.currentTime;
    if(!video.paused&&!video.seeking&&skip.checked){
      // Skip only where picture and sound are both absent. Keep the source timebase.
      if(t>=123.36&&t<130.51){video.currentTime=130.52;return}
      if(t>=216.2&&t<225.19){video.currentTime=225.2;return}
    }
    const index=t>=225.2?3:t>=130.52?2:t>=33.48&&t<38.2?1:0;
    if(current!==index){
      current=index;
      jumps.forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));
    }
  }
  for(const evt of ['loadedmetadata','timeupdate','seeked','playing'])video.addEventListener(evt,update);
  inside.append(bar);
}
function wideStudy(){
  const items=[
    ['ys-60-guide','门口走位','第 60 镜 · 动画预演','03'],
    ['ys-60-sim','衣摆解算','第 60 镜 · 解算版本','03'],
    ['ys-60-film','切回文戏','门口让路 · 完整文戏','05:07',307.0],
    ['ys-68-wide','厅内全景','厅内俯拍 · 空间预演','06'],
    ['ys-68-film','全景落点','厅内俯拍 · 完整文戏','05:45',345.1]
  ];
  return `<section class="wideStudy" id="wide">
    <div class="caseIntro">
      <div><div class="label"><i></i>天工艺彩 &nbsp; / &nbsp; 第 14 集 · 第 3 场</div><h3>客人离席，谁先让路？</h3></div>
      <div><p>在可灵 Omni 早期，我参与了这场 AI 文戏测试。全景先用三维白模排好座次、走位和摄影机，再结合动画与衣料解算引导人物动作。客人要走，门边的人得先让开，衣摆也得跟上这一步。</p>
      <p>第 60 镜可以分三步看，先看走位，再看衣摆，最后看剪进整场戏的效果。等人出了门，再从厅内俯拍看清谁还留在方寒身边。</p></div>
    </div>
    <div class="wideFrames">
      ${items.map(([file,label,cap,tc,start])=>`<button data-play="${start?'ys-drama':file}.mp4" data-caption="永生 5 · ${cap}${start?'':' · 无声'}" ${start?'data-clip-start="'+start+'"':''}>
        <div><img src="${src(file+'.jpg')}" loading="lazy" alt="${cap}"><i>${icon('play',15)}</i></div>
        <b>${label}<time>${start?tc:'00:'+tc}</time></b>
        <small>${start?'从原声文戏看起':'无声制作稿'}</small></button>`).join('')}
    </div>
  </section>`;
}
function bridgeStudy(){
  return `<article class="methodBridge" id="bridge">
    <button class="bridgeShot" data-dual="soul" data-caption="肉与灵 · 主桥至落潮广场 · 十镜对照">
      <img loading="lazy" alt="主桥分流，车流驶向落潮广场" src="${src('soul-bridge.jpg')}">
      <span class="watchMark"><i>${icon('swap',21)}</i>同步看十个镜头<time>00:43</time></span>
    </button>
    <div><div class="label"><i></i>从《永生 5》到《肉与灵》</div>
    <h3>换了模型，排过的戏也要留得住。</h3>
    <p>做完《永生 5》，我更确信 AI 能进入长篇制作。前提是，导演定下的走位、动作和切点能带进下一版。衣摆要改，就改衣摆，别让门边的人又挡了路。</p>
    <p>我把这套做法带到《肉与灵》。先用 Blender 预演主桥改道，抽帧定构图，再用灰片统一角色和道具的明暗。十个镜头里，警车怎么超车、何时切回空副驾，都在生成前排过一遍。</p>
    <button class="textLink" data-play="soul.mp4" data-caption="肉与灵 · 主桥改道" data-clip-start="49.133">${icon('play',15)} 从第一段 00:49 看起</button>
    </div>
  </article>`;
}
function tiangong(){
  const focus=tech?'一处布光，三次检查':'先跟着他的目光走';
  const caption=tech?'我参与了这个近景的布光修订。观众得先看清老人盯着方寒，却暂时猜不透他的态度。我用窗光勾出眉骨和鼻梁，让眼窝留在暗处，再回到整场戏检查抬眼的时机和视线。':'我希望观众先看清老人盯着谁，暂时猜不透他的态度。窗光从左上方擦过眉骨和鼻梁，勾出他转头的方向。眼窝留在暗处，给这句问话留一点悬念。';
  return `<article id="tiangong" class="tg">
    <div class="opening"><div class="tgHead"><div><div class="label"><i></i>天工艺彩 &nbsp; / &nbsp; 2026 年初</div><h3>永生 5</h3><p class="tgRole">参与第 14 集 AI 文戏测试、全景调度与 007 镜布光修订</p></div>
    <span>完整文戏 &nbsp; / &nbsp; 原声 &nbsp; 05:53</span></div>
    ${dramaUI()}</div>
    ${tech?wideStudy():''}
    <div class="shotTitle" id="shot007"><span>${tech?'《永生 5》 &nbsp; / &nbsp; ':''}第 14 集 &nbsp; / &nbsp; 第 3 场 &nbsp; / &nbsp; 镜头 007</span>
    <button data-play="ys-drama.mp4" data-caption="永生 5 · 完整文戏测试 · 团队制作" data-clip-start="30">${icon('play',13)} 从提问看起 <time>00:30</time></button></div>
    <div class="tgBody">
      <div class="tgImage">${split('ys-base.png','ys-key.png','原始画面','布光修订','lighting',36)}
        <div class="lightKeys" aria-label="切换布光画面"><button data-light="100" aria-pressed="false">看原图</button><button data-light="36" aria-pressed="true">滑动对比</button><button data-light="0" aria-pressed="false">看修订稿</button></div></div>
      <div class="tgStory"><h4>${focus}</h4><p>${caption}</p>
        <button class="solid" data-play="ys-shot007.mp4" data-caption="永生 5 · 第 14 集 03 场 007 镜 · 文戏动态测试（无声）">${icon('play',16)}单镜测试 · 无声<small>00:05</small></button>
        <button class="ink" data-play="ys-ink.mp4" data-caption="永生 5 · 第 12 集 · 水墨段落测试（无声）"><span><img loading="lazy" src="${src('ys-ink.jpg')}" alt="">${icon('play',15)}</span><b>第 12 集 · 水墨段落<small>技术指导与镜头跟进</small></b><time>00:26</time></button>
      </div>
    </div>
    <div class="tgFoot"><span>完整文戏与单镜测试为不同制作版本。</span><span>团队制作测试素材 · 非播出版</span></div>
    ${tech?bridgeStudy():''}
  </article>`;
}
function musicVideo(){
  return `<article class="mv" id="mv">
    <div class="mvHead">
      <div><div class="label"><i></i>${mv.series}</div>
        <h3>${mv.name}</h3><p>${mv.role}</p>
      </div>
      <div class="broadcast">
        <div><a class="linebtn" href="${mv.url}" target="_blank" rel="noreferrer">央视网整期 ${icon('arrow',15)}</a><a class="linebtn" href="${mv.performance}" target="_blank" rel="noreferrer">舞台单曲 ${icon('arrow',15)}</a></div>
        <small>2026.09.13 &nbsp; / &nbsp; 第 9 首演唱前</small>
      </div>
    </div>
    <div class="creditLine">
      <button data-large="cctv-credits.jpg" data-caption="《丝路之星》第二期 · 01:46:43 · AIGC 导演组第四行中间 · 郑尚若">
        <span>片尾署名</span><strong>AIGC 导演组 &nbsp; / &nbsp; 郑尚若</strong>
        <span>查看截图 ${icon('expand',15)}</span>
      </button>
      <a href="${mv.replay}" target="_blank" rel="noreferrer">央视频回放 <time>01:46:43</time> ${icon('arrow',15)}</a>
    </div>
    <div class="mvFrames">${mv.frames.map(([img,cap])=>largeBtn(img,'开场动画 · '+cap)).join('')}</div>
    <div class="mvStory"><p>${mv.note}</p><small>制作版画面</small></div>
  </article>`;
}
function zeriStory(){
  const title='择日飞升 · 第 8 集最后一场 · 手绘动态分镜';
  const cuts=[
    [0,'00:00','床边的两个人','bed'],
    [53.96,'00:54','从床边切到战阵','hall'],
    [106.68,'01:47','战场切回床边','return'],
    [150.44,'02:30','最后一眼','eyes']
  ];
  const note=tech?'01:53，面具落下。我在战场和床边之间留了 18 帧黑场，按每秒 25 帧算，正好 0.72 秒。画面回来时，先看老人用手撑起身体，再切到两个人同框，交代谁守在床边。':'我把这场戏的转折留在回到床边的那一刻。战场上，面具从伸出的手上方落下。画面黑了不到一秒。再亮起来，老人正用手撑着床，试着坐起来。';
  return `<article class="zeri" id="zeri">
    <div class="zeriHead">
      <div><div class="label"><i></i>中影年年 &nbsp; / &nbsp; 2024 制作 &nbsp; / &nbsp; 手绘动态分镜</div>
      <h3>择日飞升</h3><p>制作版第 8 集最后一场 &nbsp; · &nbsp; 动画分镜实习</p>
      <a class="zeriRelease" href="https://www.iqiyi.com/v_1e8ld1bq34c.html" target="_blank" rel="noopener noreferrer">爱奇艺 · 第 8 集正片 ${icon('arrow',15)}</a></div>
      <p>${note}</p>
    </div>
    <div class="zeriContent">
      <button class="playScene" data-play="zeri.mp4" data-caption="${title}" aria-label="播放择日飞升第 8 集最后一场动态分镜，2 分 48 秒">
        <img loading="lazy" src="${src('zeri-poster.jpg')}" alt="红色圆形前的黑色人物剪影">
        <span class="watchMark"><i>${icon('play',20)}</i>播放动态分镜<time>02:48</time></span>
      </button>
      <div class="zeriChapters" aria-label="按镜头播放择日飞升">
        ${cuts.map(([time,tc,label,frame])=>`<button data-play="zeri.mp4" data-clip-start="${time}" data-caption="${title} · ${label}">
          <img src="${src('zeri-'+frame+'.jpg')}" alt="" loading="lazy"><span><time>${tc}</time>${label}</span>${icon('play',14)}
        </button>`).join('')}
      </div>
    </div>
  </article>`;
}

function dongbeiFilm(){
  const launch='data-play="dongbei.mp4" data-caption="东北星战 · 个人提案版 · 科幻喜剧预告"';
  const chapters=tech?[
    [6.96,'00:07','货厢开门','door','让两扇门挡住街景，门缝一开，先看见他脸上的反应。'],
    [41,'00:41','台上的视线','aim','从投掷者手里的刀切到台下的观众，再回到靶前闭眼的夯蛋。'],
    [50.8,'00:51','从街巷到屋顶','ride','先从后方交代起飞方向，再切到侧面跟拍，把两个人的对话带上夜空。']
  ]:[
    [0,'00:00','星际贸易','trade','飞船掠过楼顶，外星人到了东北菜市场，手里掂量的却是一颗土豆。'],
    [39.6,'00:40','夯蛋上台','aim','观众等着看飞刀，夯蛋从木箱里探出脸，先挤出一个笑。'],
    [53.8,'00:54','明天咋活？','smile','夯蛋笑着说了句「照活」。我让搭档晚一点才笑，把最后一拍留给她。']
  ];
  return `<article class="northeast" id="dongbei" aria-labelledby="dongbeiName">
    <div class="dbScreen">
      <img src="${src('dongbei-moon.jpg')}" alt="夜色中，两人骑着一只大苍蝇飞过楼顶" loading="lazy">
      <div class="dbBilling">
        <div class="dbType">科幻喜剧预告 &nbsp; / &nbsp; 个人提案版</div>
        <h3 id="dongbeiName">东北星战</h3>
        <button ${launch} aria-label="播放东北星战个人提案版，1 分 11 秒">${icon('play',17)}播放预告<time>01:11</time></button>
      </div>
    </div>
    <div class="dbCredit"><b>2026.09</b><span>剧情与分镜设计、场面调度、表演设计</span></div>
    <div class="dbCues" aria-label="东北星战分段播放">${chapters.map(([at,tc,name,img,note])=>`<button ${launch} data-clip-start="${at}">
      <span class="dbFrame"><img src="${src('dongbei-'+img+'.jpg')}" alt="" loading="lazy">${icon('play',16)}</span>
      <span class="dbMoment"><time>${tc}</time><b>${name}</b></span><span class="dbNote">${note}</span>
    </button>`).join('')}</div>
  </article>`;
}

function repertory(){
  const works=[
    ['超能复刻镜','角色 PV 导演 · 视觉方向、分镜统筹与剪辑','mirror.jpg','01:18','mirror.mp4'],
    ['LUNA','地铁段落视觉与分镜 · 片头 30 秒及部分结尾镜头','luna.jpg','哔哩哔哩','https://www.bilibili.com/video/BV1zAWGzGESe/'],
    ['One Nice Day','校园乐队 MV · 从教室到云端演出','band.webp','01:48','band.mp4'],
    ['幽界之门','奇幻动作 · 竞技场交锋','gate.webp','00:32','gate.mp4']
  ];
  return `<section class="section programme" id="works">
    <div class="sectionHead"><div>${tagline('SELECTED WORKS',tech?'导演作品选映':'更多作品')}</div><nav class="moreLinks"><a class="mvJump" href="#mv">央视开场 MV ${icon('down',17)}</a><a class="mvJump" href="#zeri">择日飞升 · 手绘分镜 ${icon('down',17)}</a></nav></div>
    ${dongbeiFilm()}
    <div class="posters">${works.map(([name,detail,poster,duration,url])=>{
      const ext=url.startsWith('http'),tag=ext?'a':'button';
      const data=ext?`href="${url}" target="_blank" rel="noreferrer"`:`data-play="${url}" data-caption="${name} · ${detail}"`;
      return `<${tag} ${data}><div><img loading="lazy" alt="" src="${src(poster)}"><span>${icon(ext?'arrow':'play',16)} ${duration}</span></div>
      <h3>${name}${icon(ext?'arrow':'right',22)}</h3><small>${detail}</small></${tag}>`;
    }).join('')}</div>
    ${musicVideo()}
    ${zeriStory()}
  </section>`;
}
function production(){
  const pv='https://www.iqiyi.com/v_18q355t9o9o.html';
  return `<section id="jianke" class="section relay">
    <div class="sectionHead"><div>${tagline('TEAM & STORYBOARD','从《间客》到《沸腾》')}</div></div>
    <div class="jkCase">
      <figure><a href="${pv}" target="_blank" rel="noreferrer"><img loading="lazy" src="${src('jk-public.jpg')}" alt="间客官方预告配图"></a>
      <figcaption>官方 CG 配图 &nbsp; / &nbsp; <a href="${pv}" target="_blank" rel="noreferrer">爱奇艺《间客》东林大逃杀预告 ↗</a></figcaption></figure>
      <div><div class="label">天工艺彩 &nbsp; / &nbsp; 动画剧集</div>
        <h3>把前后两镜也交给做这一镜的人</h3>
        <p><b>第 1 集 · AI 制作主导</b>我按场次拆分镜头，给大家同一套角色参照和场景关系，再分配生成、修整和复核工作。交片时连放前后三镜，看上一镜收住的动作，下一镜能不能接起来。</p>
        <p><b>第 7 集 · AI 技术指导</b>我协助制作组把分镜落实到画面。返修时把角色外形、视线和站位分开标注，也说明哪一段表演已经成立，要原样保留。</p>
      </div>
    </div>
    <div class="doorCase">
      <div><div class="label">个人概念短片 &nbsp; / &nbsp; 沸腾</div><h3>门响了，林澈先往哪儿看？</h3>
      <p>我把带组时逐镜拆解、连起来审片的做法带进了《沸腾》。这一段有厨房门和入户门。先标清威胁从哪扇门来，再安排林澈转头找球棍的方向。</p>
      <p>文字分镜的第五镜原本要切球棍特写。剪到这里，我把时间留给林澈寻找球棍的眼神，下一刀直接切野炎破门。</p></div>
      <button class="playScene" data-play="scald-door.mp4" data-caption="沸腾 · 破门段落 · 终剪"><img loading="lazy" src="${src('scald-intruder.jpg')}" alt="野炎站在门口"><span class="watchMark"><i>${icon('play',19)}</i>播放破门段<time>00:17</time></span></button>
    </div>
    <div class="scaldHeader"><h4>破门段 &nbsp; / &nbsp; 六镜文字分镜与终剪帧</h4><button data-large="scald-storyboard.webp" data-caption="沸腾 · 六镜文字分镜与终剪帧">放大查看 ${icon('expand',16)}</button></div>
    <picture class="doorBoard"><source media="(max-width:700px)" srcset="${src('scald-storyboard-mobile.webp')}"><img alt="根据前期文字分镜整理的六个镜头，配以七月三日终剪帧" src="${src('scald-storyboard.webp')}" loading="lazy"></picture>
    <div class="planFrames">
      <figure>${split('scald-blocking.webp','scald-mark.webp','站位参考','门位标注','doorPlan',42)}<figcaption>拖动看入户门和厨房门的位置</figcaption></figure>
      <figure>${largeBtn('scald-board.webp','沸腾 · 反打构图草图')}<figcaption>反打构图草图</figcaption></figure>
      <figure>${largeBtn('scald-reverse.jpg','沸腾 · 反打终剪帧')}<figcaption>同一方向的终剪画面</figcaption></figure>
    </div>
  </section>`;
}
function archives(){
  const more=[
    {name:'联瑞影业',role:'电影项目 · 表演预演与三渲二',desc:'我把真人试拍里的表演拆到具体动作。先移开视线，还是先把重心挪到另一只脚上？我在 Maya 里定站位，再用 Blender 预演换位。把每镜的起止姿态、停顿帧和视线落点记进镜头表，换机位也能接戏。转到三渲二画面，再检查剪影和明暗分区能否保留这些细微的表演。'},
    {name:'剧集前期测试',role:'复杂场次拆解 · 生成与剪辑',desc:'在限定时间内，把多人场次拆成可执行的镜头。用站位、视线和轴线检查空间连续性，再根据审看意见调整生成画面和剪辑节奏。'},
    ...projects
  ];
  return `<section class="section archive" id="projects">
    <div class="sectionHead"><div>${tagline('SELECTED CREDITS','其他项目经历')}</div><p>电影与剧集 · 分镜实习</p></div>
    ${more.map((p,i)=>`<details ${i===0?'open':''}>
      <summary><span class="ordinal">${num(i+1)}</span><strong>${p.name}</strong><span class="cred">${p.role}</span>${icon('plus',22)}</summary>
      <div class="projectbody"><div><p>${p.desc}</p>${p.story?`<a class="zeriJump" href="#zeri">看动态分镜 ${icon('arrow',16)}</a>`:''}</div></div>
    </details>`).join('')}
  </section>`
}
function labTools(){
  return `<section class="section productionTools" id="tools">
    <div class="sectionHead"><div>${tagline('SOFTWARE','制作工具')}</div>
    <nav>${workshops.map((w,n)=>`<a href="#${['butler','livex','hermes'][n]}">${w.name} ${icon('down',15)}</a>`).join('')}</nav></div>
    <p class="demoData">以下界面来自本机应用，使用个人作品和演示数据。对话、分工、评分与连接状态仅作功能演示。</p>
    ${workshops.map((w,n)=>`<article class="workbench" id="${['butler','livex','hermes'][n]}">
      <div class="deskInfo"><div class="label">${w.kicker}</div><h3>${w.name}</h3><h4>${w.title}</h4><p>${w.intro}</p>
      <div class="deskTabs" aria-label="${w.name}功能">${w.steps.map(([,label],i)=>`<button data-workshop="${n}" data-tool="${i}">${label}</button>`).join('')}</div></div>
      <div class="deskPanel">
        <div id="tool${n}" aria-live="polite" class="deskScreen"></div>
        <div class="deskRow"><button aria-label="上一张" data-dir="-1" data-desk="${n}">${icon('left',18)}</button>
        <div class="deskStrip">${w.steps.map(([img,label],i)=>`<button aria-label="${label}" data-preview="${n}" data-tool="${i}"><img src="${src(img)}" alt="" loading="lazy"></button>`).join('')}</div>
        <button aria-label="下一张" data-dir="1" data-desk="${n}">${icon('right',18)}</button></div>
      </div>
    </article>`).join('')}
  </section>`
}

const career = tech ? [
  '在天工艺彩做《间客》时，我按场次拆镜，带组连放前后三镜。两个近景单看都成立，剪到一起，人物却可能没在看对方。到了灌木互娱，我用动线图和白模把多人场面的站位、朝向与遮挡先排清楚。',
  '在联瑞的电影项目里，我把试拍拆成表演节拍，用三维预演核对转身、停顿和视线。交给下一位同事时，我会在镜头表上写清哪一拍必须保留、哪一处还可以换个拍法。'
] : [
  '在天工艺彩做剧集时，我带组拆镜、审片，常把相邻三镜放在一起看。到了灌木互娱，做一场多人对话的分镜，导演让我把说话的人留在画外。镜头停在听的人脸上，观众才看见那句话的分量。',
  '在联瑞参与电影预演，我把转身、停顿和换位拆开排，找出应该切到对方反应的那一拍。在《东北星战》个人提案版里，我让夯蛋先笑，搭档晚一点才跟着笑。那点时间，留给她慢慢放下心来。'
];
const about=`<section class="section about" id="about">
   <div class="bio">
     <div class="identity"><img src="${src('portrait-mono.webp')}" alt="郑尚若" loading="lazy" width="900" height="400">
       <div><div class="label"><i></i>BEIJING &nbsp; / &nbsp; 郑尚若</div><h2>${role}</h2></div>
     </div>
     ${career.map(paragraph=>`<p>${paragraph}</p>`).join('')}
     ${pdf}
   </div>
   <div class="timeline">${historyRows.map(([date,name,job])=>`<div><time>${date}</time><span>${name}<small>${job}</small></span></div>`).join('')}</div>
   <div class="scope">
     <div><strong>导演与演出</strong><span>剧本拆解、分镜、演员调度、剪辑与声音</span></div>
     <div><strong>技术制作</strong><span>UE5 场景布光、Blender 预演、Maya 分镜、AI 概念设计</span></div>
     <div><strong>团队协作</strong><span>分工与交接、审片返修、制作工具开发</span></div>
   </div>
</section>`;
const footer=`<footer id="contact"><div class="label"><i></i>合作联系 &nbsp; / &nbsp; CONTACT</div>
  <div class="mailto"><a href="mailto:${mail}">${mail} ${icon('arrow',48)}</a><button class="circle" data-copy title="复制邮箱" aria-label="复制邮箱">${icon('copy',18)}</button><span role="status" id="copied"></span></div>
  <div class="footline"><span>© 2026 郑尚若 &nbsp; / &nbsp; ZHENG SHANGRUO</span>
  <a href="${sibling}">${other} ${icon('arrow',15)}</a><a href="#screen">返回顶部 ↑</a></div>
</footer>`;
const later=`<section class="section directorDrama">${tiangong()}</section>`;
const mainContent=tech
  ?technicalHero()+decision()+stageStudy()+battleStudy()+visualStudies()+production()+labTools()+repertory()+later
  :filmHero()+decision()+repertory()+production()+later;
$('#app').innerHTML=header+'<main>'+mainContent+about+archives()+'</main>'+footer+introDialog()+`
<dialog id="lightbox" aria-labelledby="mediaName"><div class="overlayTop"><span id="mediaName"></span><button aria-label="关闭" class="circle" data-shut>${icon('close',22)}</button></div><div id="inside"></div></dialog>`;


let filmIndex=0;
const activate = (els, i)=>els.forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)));
function sampleControl(state){
  const control=$('.previewKey');
  const labels={pause:'暂停静音预览',play:'继续静音预览',replay:'播放静音预览'};
  control.setAttribute('aria-label',labels[state]);
  control.title=labels[state];
  control.innerHTML=icon(state,21);
}
function playSample(){
  const box=$('.cineStill');
  let v=box.querySelector('video');
  if(!v){
    v=document.createElement('video');
    v.muted=true;v.defaultMuted=true;v.playsInline=true;
    v.setAttribute('aria-hidden','true');
    v.addEventListener('playing',()=>{if(v.isConnected){v.classList.add('ready');sampleControl('pause')}});
    v.addEventListener('pause',()=>{if(v.isConnected&&!v.ended)sampleControl('play')});
    v.addEventListener('ended',()=>{if(v.isConnected){v.classList.remove('ready');sampleControl('replay')}});
    v.src=src(films[filmIndex].key+'-intro.mp4');
    box.append(v);
  }
  if(!v.paused){v.pause();return}
  if(v.ended)v.currentTime=0;
  v.play().catch(()=>{if(v.isConnected)sampleControl('replay')});
}
function changeFilm(n){
  filmIndex=(n+films.length)%films.length;
  const f=films[filmIndex],init=!$('#cineStage').firstElementChild;
  activate($$('[data-film]'),filmIndex);
  activate($$('[data-note]'),filmIndex);
  const first=filmIndex===0, second=filmIndex===1;
  const start=`data-play="${f.movie}" data-caption="${f.name} · ${f.label}"`;
  const kids='data-play="soul-bank.mp4" data-caption="肉与灵 · 第二段 · 童年岸边"';
  $('.cineStill video')?.pause();
  $('#cineStage').dataset.feature=f.key;
  $('#cineStage').innerHTML=`<div class="cineStill"><img src="${src(f.image)}" fetchpriority="high" alt="${f.name} · ${f.label}"></div>
    <div class="cineTitle" aria-live="polite">
      <div class="filmStamp">导演作品</div>
      <h1 class="${second?'longTitle':''}">${second?'凌晨两点的<wbr>美式餐厅':f.name}</h1>
      <div class="cineTags"><time>${f.english}</time><i></i>${f.type}</div>
      <p class="pitch">${f.synopsis}</p>
      <div class="watchRow">
        <button class="mainWatch" ${start}>${icon('play',23)} ${f.action}<time>${f.time}</time></button>
        ${first?`<button class="watchNext" ${kids}>${icon('play',17)} 第二段 <time>00:38</time></button>
        <button class="watchNext compareSoul" data-dual="soul" data-caption="肉与灵 · 主桥至落潮广场 · 十镜对照" aria-label="同步看白模和成片，43 秒">${icon('swap',18)} 白模对照 <time>00:43</time></button>`:`<a class="watchNext" href="#process">导演手记 ${icon('down',17)}</a>`}
      </div>
    </div>`;
  $('#reelCount').innerHTML=`<b>${num(filmIndex+1)}</b><em>/</em>${num(films.length)}`;
  const rail=$('.filmRail'),picked=rail.children[filmIndex];
  rail.scrollTo({left:picked.offsetLeft+(picked.offsetWidth-rail.clientWidth)/2,behavior:init||reduce.matches?'instant':'smooth'});
  sampleControl('replay');
  if(!reduce.matches && !navigator.connection?.saveData && !document.hidden && (init&&!location.hash||scrollY<innerHeight*.6&&!init))playSample();
  $('#noteBody').innerHTML=`<div class="noteWords"><div><h2>${f.title}</h2><small>《${f.name}》 &nbsp; / &nbsp; ${f.role}</small></div>
      <p>${f.note}</p></div>
    <div class="noteShots">${f.frames.map(([startAt,tc,title,note,frame],k)=>`<button ${start} data-clip-start="${startAt}">
      <span><img src="${src(frame||((f.thumb||f.key)+'-'+(k+1)+'.jpg'))}" loading="lazy" alt=""><i>${icon('play',16)} ${tc}</i></span>
      <strong>${title}</strong><p>${note}</p></button>`).join('')}</div>
    ${first?`<button class="bank" ${kids}><img loading="lazy" src="${src('soul-kids.jpg')}" alt=""><span><small>第二段 &nbsp; / &nbsp; 00:38</small><strong>童年的河岸</strong>宁岚只顾着看对岸。苏苏伸手抓住她的衣角，镜头才退到远处。</span>${icon('play',23)}</button>`:''}`;
}

function largeBtn(path,cap){
  return `<button class="enlarge" data-large="${path}" data-caption="${cap}" aria-label="放大${cap}"><img src="${src(path)}" alt="${cap}" loading="lazy"><span>${icon('expand',17)}</span></button>`;
}

function changeTool(n,index){
  const {steps,name}=workshops[n],i=(index+steps.length)%steps.length;
  activate($$('[data-workshop="'+n+'"]'),i);
  const previews=$$('[data-preview="'+n+'"]');
  activate(previews,i);
  const rail=previews[i].parentElement;
  rail.scrollTo({left:previews[i].offsetLeft-(rail.clientWidth-previews[i].offsetWidth)/2,behavior:reduce.matches?'instant':'smooth'});
  const panel=$('#tool'+n),[img,label,note,pair]=steps[i];
  panel.dataset.index=i;
  panel.innerHTML=`<div>${pair?split(img,pair,'原图','相对深度','depthStudy'):largeBtn(img,name+' · '+label)}</div>
    <div class="deskNote"><span>${num(i+1)} / ${num(steps.length)}</span><p><strong>${label}</strong>${note}</p></div>`;
}

if(tech){renderProof(0);chooseView(2,3);chooseScene(0);changeLayout(0);changeBeat(2,true);changeTool(0,0);changeTool(1,0);changeTool(2,0)}else changeFilm(Math.max(0,films.findIndex(f=>f.key===new URLSearchParams(location.search).get('film'))));

function setSplitPosition(frame,v){
  frame.style.setProperty('--pos',v+'%');
  frame.classList.toggle('allLeft',Number(v)===100);
  frame.classList.toggle('allRight',Number(v)===0);
}
document.addEventListener('input',e=>{
  if(!e.target.matches('.split input'))return;
  setSplitPosition(e.target.parentElement,e.target.value);
  if(e.target.parentElement.id==='lighting'){
    const val=Number(e.target.value);
    activate($$('[data-light]'),val===100?0:val===0?2:1);
  }
});
const modal=$('#lightbox'),inside=$('#inside');
let restoreEl;
function showMedia(btn){
  $('.cineStill video')?.pause();
  timing.pause();
  inside.classList.remove('zoom');
  restoreEl=btn;
  $('#mediaName').textContent=btn.dataset.caption||('决战沙巴克 · '+beats[beat][1]+' · 白模与成片');
  if('dual' in btn.dataset){
    showStudy(btn.dataset.dual);
  } else if(btn.dataset.play){
    const video=document.createElement('video');
    video.setAttribute('playsinline','');
    video.controls=true;
    video.preload='auto';
    video.addEventListener('error',()=>{
      if(!video.isConnected)return;
      inside.innerHTML=`<a class="linebtn" href="${src(btn.dataset.play)}">用本机播放器打开视频 ${icon('arrow')}</a>`
    });
    const startAt=Number(btn.dataset.from||btn.dataset.clipStart||0);
    if(startAt)video.addEventListener('loadedmetadata',()=>video.currentTime=startAt,{once:true});
    inside.replaceChildren(video);
    if(btn.dataset.play==='ys-drama.mp4')addDramaControls(video);
    video.src=src(btn.dataset.play);
    video.play().catch(()=>{});
  } else if(btn.dataset.large) {
    const img=document.createElement('img');img.alt=btn.dataset.caption;img.src=src(btn.dataset.large);
    img.tabIndex=0;img.setAttribute('role','button');
    function zoom(){
      const on=inside.classList.toggle('zoom');
      img.setAttribute('aria-label',on?'缩小图片':'查看原图');
      img.setAttribute('aria-pressed',String(on));
      if(on){
        inside.scrollLeft=(inside.scrollWidth-inside.clientWidth)/2;
        inside.scrollTop=(inside.scrollHeight-inside.clientHeight)/2;
      }
    }
    img.setAttribute('aria-label','查看原图');
    img.addEventListener('click',zoom);
    img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom()}});
    inside.replaceChildren(img);
  } else {
    inside.innerHTML=compareBattle('expanded');
    const v=$('#wipe input').value;$('#expanded input').value=v;setSplitPosition($('#expanded'),v);
  }
  modal.showModal();document.body.classList.add('locked');inside.scrollTop=0;inside.scrollLeft=0;
}
function closeMedia(){
  for(const video of inside.querySelectorAll('video')){video.pause();video.removeAttribute('src');video.load()}
  inside.classList.remove('zoom');inside.replaceChildren();document.body.classList.remove('locked');
  restoreEl?.focus({preventScroll:true});
}
modal.addEventListener('close',closeMedia);
modal.addEventListener('click',e=>{if(e.target===modal||e.target===inside)modal.close()});
const introBox=$('#introCard');
introBox.addEventListener('close',()=>{
  introBox.querySelector('video')?.pause();
  if(!modal.open)document.body.classList.remove('locked');
});
introBox.addEventListener('click',e=>{
  if(e.target===introBox||e.target.closest('[data-intro-close],a'))introBox.close();
});
const timing=$('#timingPlayer'),cutLabel=$('#cutLabel'),both=$('.watchBoth');
let cutIndex=-1;
function cutState(){
  const stage=timing.currentTime>=5?1:0;
  if(stage===cutIndex)return;
  cutIndex=stage;
  cutLabel.textContent=stage?'B   /   试剪  1.4 秒':'A   /   原剪  1 秒';
  activate($$('.timingKeys button'),stage);
}
function startTiming(at){
  timing.muted=true;
  timing.currentTime=at;
  cutState();
  timing.play().catch(()=>{
    if(timing.error){
      both.hidden=true;
      cutLabel.hidden=false;
      cutLabel.innerHTML=`<a href="${src('diner-timing.mp4')}">打开对照短片 ↗</a>`;
    }
  });
}
timing.addEventListener('play',()=>{
  both.hidden=true;cutLabel.hidden=false;timing.controls=true;cutState();
});
for(const evt of ['timeupdate','seeked'])timing.addEventListener(evt,cutState);
timing.addEventListener('ended',()=>{
  timing.controls=false;cutLabel.hidden=true;both.hidden=false;
  both.innerHTML=icon('play',21)+'再看两版';
  cutIndex=-1;activate($$('.timingKeys button'),-1);
});
if('IntersectionObserver' in window){
  const stopOffScreen=new IntersectionObserver(entries=>{
    if(!entries[0].isIntersecting&&!timing.paused)timing.pause();
  });
  stopOffScreen.observe(timing);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){timing.pause();$('.cineStill video')?.pause()}});

function menu(on){
  $('#topbar').classList.toggle('open',on);
  const btn=$('.menu');
  btn.setAttribute('aria-label',on?'关闭导航':'打开导航');btn.setAttribute('aria-expanded',String(on));
  btn.innerHTML=icon(on?'close':'menu',24);
}
let copyTimer;
async function copyMail(){
  let done=false;
  try{await navigator.clipboard.writeText(mail);done=true}catch{
    const t=document.createElement('textarea');t.value=mail;t.style.cssText='position:fixed;left:-100vw;top:0';document.body.appendChild(t);t.select();try{done=document.execCommand('copy')}catch{}t.remove();
  }
  $('#copied').textContent=done?'邮箱已复制':'请选中邮箱地址复制';
  clearTimeout(copyTimer);copyTimer=setTimeout(()=>$('#copied').textContent='',2400)
}

document.addEventListener('click',e=>{
  const el=e.target.closest('button,a');if(!el)return;
  const d=el.dataset;
  if(el.matches('.menu')){menu(!$('#topbar').classList.contains('open'));return}
  if($('#topbar').classList.contains('open'))menu(false);
  if(el.matches('a[href^="#"]') && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey){
    const hash=el.hash,dest=document.getElementById(hash.slice(1));
    if(dest){
      e.preventDefault();
      if(location.hash!==hash)history.pushState(null,'',hash);
      const top=dest.getBoundingClientRect().top+scrollY-$('#topbar').offsetHeight;
      window.scrollTo({top,behavior:!reduce.matches&&Math.abs(scrollY-top)<innerHeight*3?'smooth':'instant'});
      return;
    }
  }
  if('introduce' in d||'portrait' in d){
    $('.cineStill video')?.pause();timing.pause();
    introBox.showModal();
    introBox.scrollTop=0;
    document.body.classList.add('locked');
    return;
  }
  if('timing' in d){startTiming(Number(d.timing));return}
  if('sample' in d){playSample();return}
  if('step' in d||'film' in d){
    changeFilm('film' in d?Number(d.film):filmIndex+Number(d.step));
    if($('.cineTitle').getBoundingClientRect().top<$('#topbar').offsetHeight+15)
      window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'});
  }
  if('note' in d)changeFilm(Number(d.note));
  if('beat' in d)changeBeat(Number(d.beat));
  if('light' in d){
    const slider=$('#lighting input');
    slider.value=d.light;slider.dispatchEvent(new Event('input',{bubbles:true}));
    if(!reduce.matches)$('#lighting').animate([{opacity:.68},{opacity:1}],{duration:280});
  }
  if('proof' in d)renderProof(+d.proof);
  if('scene' in d)chooseScene(Number(d.scene));
  if('view' in d)chooseView(Number(d.study),Number(d.view));
  if('layout' in d)changeLayout(Number(d.layout));
  if('tool' in d)changeTool(Number(d.workshop??d.preview),Number(d.tool));
  if('dir' in d)changeTool(Number(d.desk),Number($('#tool'+d.desk).dataset.index)+Number(d.dir));
  if(d.large?.startsWith('scald-storyboard'))d.large=matchMedia('(max-width:700px)').matches?'scald-storyboard-mobile.webp':'scald-storyboard.webp';
  if('dual' in d||'play' in d||'large' in d||'compare' in d)showMedia(el);
  if('shut' in d)modal.close();
  if('copy' in d)copyMail();
});
document.addEventListener('keydown',e=>{
  if(modal.open||introBox.open)return;
  if(e.key==='Escape')menu(false);
  if(!tech && !e.altKey && !e.ctrlKey && !e.metaKey && !e.target.matches('input') && scrollY<innerHeight*.6){
    if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&!$('#topbar').classList.contains('open')){
      e.preventDefault();
      changeFilm(filmIndex+(e.key==='ArrowRight'?1:-1));
      if(e.target.matches('[data-film]'))$('.filmRail [aria-pressed=true]').focus({preventScroll:true});
    }
  }
});
if(!tech){
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)$('.cineStill video')?.pause();
  }).observe($('.cineWindow'));
  let pt=null;
  $('.cineWindow').addEventListener('touchstart',e=>pt=e.touches[0],{passive:true});
  $('.cineWindow').addEventListener('touchend',e=>{
    if(!pt)return;const t=e.changedTouches[0],x=t.clientX-pt.clientX,y=t.clientY-pt.clientY;
    if(Math.abs(x)>55 && Math.abs(x)>Math.abs(y)*1.75) changeFilm(filmIndex+(x<0?1:-1));pt=null;
  },{passive:true})
}
function updateBar(){
  $('#topbar').classList.toggle('scrolled',scrollY>20);
  const id=sectionLinks.filter(([id])=>$('#'+id).getBoundingClientRect().top<=innerHeight*.36).at(-1)?.[0]||'screen';
  $$('#nav a').forEach(el=>el.classList.toggle('here',el.getAttribute('href')==='#'+id));
}
window.addEventListener('scroll',updateBar,{passive:true});updateBar();
window.addEventListener('pagehide',()=>{timing.pause();if(introBox.open)introBox.close();if(modal.open){modal.close();inside.replaceChildren();document.body.classList.remove('locked')}});
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}));
function showStudy(name){
  const [movie,guide,left,right]=name==='soul'?['soul-bridge.mp4','soul-bridge-guide.mp4','第一段节选','白模预演']:
    name==='battle'?['battle.mp4','battle-guide.mp4','成片','V16 圆柱预演']:['diner.mp4','diner-layout.mp4','扩散试拍','白模引导'];
  inside.innerHTML=`<div class="pair">
    <div><video aria-label="${left}" src="${src(movie)}" controls playsinline></video><span>${left} · 主播放</span></div>
    <div><video aria-label="${right}" src="${src(guide)}" muted playsinline></video><span>${right} · 同步</span></div>
  </div>`;
  const [a,b]=$$('.pair video');
  if(name==='soul'){
    const points=[[6,'00:06','主桥分流'],[14,'00:14','空副驾'],[22,'00:22','转向下桥'],[40,'00:40','警车超车']];
    const panel=document.createElement('div');
    panel.className='comparePoints';
    panel.innerHTML=`<div>${points.map(([t,tc,name])=>`<button data-point="${t}"><time>${tc}</time>${name}</button>`).join('')}</div>
      <p>对应第一段 00:49 至 01:32。白模按试剪切点对齐，点击时码暂停对照。</p>`;
    inside.append(panel);
    a.addEventListener('playing',()=>{for(const el of panel.querySelectorAll('button'))el.removeAttribute('aria-pressed')});
    for(const button of panel.querySelectorAll('button'))button.onclick=()=>{
      for(const el of panel.querySelectorAll('button'))el.setAttribute('aria-pressed',String(el===button));
      a.pause();
      a.currentTime=Number(button.dataset.point);
      b.currentTime=a.currentTime;
    };
  }
  function sync(){if(b.readyState && Math.abs(a.currentTime-b.currentTime)>.085)b.currentTime=Math.min(a.currentTime,b.duration)}
  function play(){if(a.isConnected&&!a.paused){sync();b.play().catch(()=>{})}}
  a.addEventListener('playing',play);
  a.addEventListener('seeked',()=>{sync();play()});
  a.addEventListener('timeupdate',sync);
  a.addEventListener('ratechange',()=>{b.playbackRate=a.playbackRate});
  for(const evt of ['waiting','pause','ended'])a.addEventListener(evt,()=>b.pause());
  b.addEventListener('loadedmetadata',()=>{sync();play()});
  a.play().catch(()=>{});
}

if(!reduce.matches&&'IntersectionObserver' in window){
  const reveal=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting){
      e.target.classList.add('seen');
      reveal.unobserve(e.target);
    }
  },{threshold:0});
  $$('.sectionHead,.tgBody,.layoutStudy,.mvHead,.mvFrames,.workbench,.bio,.timeline,.posters,.doorCase,.noteShots').forEach(el=>reveal.observe(el));
}
