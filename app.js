"use strict";
// 数据层：故事概括为自行撰写，来源与原图出处单独记录。
const chapters=[
 {id:"crisis",name:"智械危机",en:"THE OMNIC CRISIS",tag:"危机的起点",title:"当人类创造的未来失去控制",image:"genesis",caption:"《起源》动画画面",lead:"人工智能与自动化技术曾让世界期待一个繁荣的未来。然而，以阿努比斯为代表的失控人工智能控制了大批战斗智械，并引发席卷全球的危机。",body:"科学家米娜·廖与智械奥罗拉的故事提醒人们，智能生命的意义远不止工具与武器。面对危机，国际社会必须寻找新的合作方式。守望先锋的历史便从这里开始。",facts:[["关键矛盾","人工智能失控与人类生存"],["关键线索","阿努比斯、米娜·廖、奥罗拉"]],video:"genesis",source:"https://overwatch.blizzard.com/en-us/news/23977044/"},
 {id:"golden",name:"英雄集结",en:"FORMATION & GOLDEN AGE",tag:"组织的诞生",title:"从联合行动到全球和平组织",image:"founding",caption:"《起源：重生》动画画面",lead:"为应对智械危机，一支由不同国家的精英组成的特别行动队走到一起。杰克·莫里森、加布里尔·莱耶斯、安娜等人的合作，使危机出现转机。",body:"战争结束之后，守望先锋不断扩展使命，成为活跃于全球的和平与科研组织。但组织越庞大，权力、责任及公众监督等问题也越复杂。辉煌时期并不意味着所有矛盾已经消失。",facts:[["使命变化","抵御危机 → 维护国际和平"],["代表人物","士兵：76、死神（彼时为莱耶斯）、安娜"]],video:"honor",source:"https://overwatch.blizzard.com/en-us/news/23977044/"},
 {id:"fall",name:"荣光与陨落",en:"THE FALL",tag:"信任的裂痕",title:"暗影守望与组织的解散",image:"blackwatch",caption:"暗影守望 · 原作任务宣传图",lead:"暗影守望是守望先锋历史上的秘密行动部门。其行动方式以及威尼斯事件之后的曝光，使组织面临巨大的政治与舆论压力。",body:"在长期内部争议、公众信任下降及瑞士总部爆炸之后，守望先锋遭到解散。《佩特拉斯法案》限制原组织的活动。曾经并肩作战的英雄们各自走上不同道路。",facts:[["关键组织","暗影守望、黑爪"],["历史转折","瑞士总部爆炸、佩特拉斯法案"]],video:"dragons",source:"https://overwatch.blizzard.com/en-us/news/23369557/"},
 {id:"recall",name:"英雄重召",en:"THE RECALL",tag:"希望的回归",title:"温斯顿重新发出召集信号",image:"recall",caption:"《归来》动画画面",lead:"组织解散多年后，温斯顿仍在直布罗陀监测世界局势。在黑爪威胁及不断增加的新危机面前，他决定联系昔日的伙伴。",body:"这次重召并非政府重新成立守望先锋，而是曾经的英雄主动响应危机。猎空等人选择回到温斯顿身边，旧有组织的理想在新的成员与新的挑战中延续。",facts:[["重召发起者","温斯顿"],["标志事件","直布罗陀遭到黑爪侵扰"]],video:"recall",source:"https://overwatch.blizzard.com/en-us/news/20063490/"},
 {id:"dawn",name:"新的黎明",en:"ZERO HOUR & INVASION",tag:"重新并肩",title:"巴黎危机之后，世界仍需团结",image:"invasion",caption:"《入侵》故事任务画面",lead:"在《零点危机》的故事中，归零者出现在巴黎。温斯顿带领小队展开救援，更多旧日伙伴随后加入。守望先锋重新集结，但危机并未结束。",body:"拉玛刹领导的归零者推动着更大的冲突。它以保护智械为目标，却选择了强制与暴力的手段。2023 年《入侵》篇章继续展开这场危机，也使人类与智械如何共存成为重要主题。",facts:[["主要威胁","归零者（Null Sector）"],["核心主题","重建、合作与人类—智械共存"]],video:"zero",source:"https://overwatch.blizzard.com/en-us/news/23185587/"}
];
const factionData={
 overwatch:{title:"守望先锋",en:"OVERWATCH",image:"cover",desc:"在智械危机中成立的跨国特别行动组织，后来扩展为维护和平的全球性组织。解散后，温斯顿发起重召，部分前成员及新伙伴再次合作。",relation:"与暗影守望存在历史隶属关系，与黑爪、归零者存在冲突。",people:["winston","tracer","soldier-76","ana"],source:"https://overwatch.blizzard.com/en-us/news/23977044/"},
 blackwatch:{title:"暗影守望",en:"BLACKWATCH",image:"blackwatch",desc:"守望先锋历史上的秘密行动部门，由莱耶斯领导。其行动曝光使整个组织遭到质疑。它是历史组织，而不是当前独立的同类英雄阵营。",relation:"过去隶属于守望先锋；其成员莱耶斯后来成为死神。",people:["reaper","genji","cassidy","moira"],source:"https://overwatch.blizzard.com/en-us/news/23369557/"},
 talon:{title:"黑爪",en:"TALON",image:"profiles/reaper",desc:"与守望先锋长期存在对立的地下势力，其成员通过各种行动追求自己的利益与目标。昔日守望先锋成员死神与该组织有密切联系。",relation:"与守望先锋长期对立；冲突影响温斯顿的重召。",people:["reaper","vendetta","doomfist","sigma","sombra","doctrine"],source:"https://overwatch.blizzard.com/en-us/heroes/reaper/"},
 null:{title:"归零者",en:"NULL SECTOR",image:"profiles/ramattra",desc:"拉玛刹领导的智械组织，以改变智械所处境地为目标，却以强制和暴力推动计划。其行动引发巴黎等地的新危机，也促使守望先锋再度集结。",relation:"与重召后的守望先锋发生冲突。智械作为一个生命群体并不等同于归零者。",people:["ramattra"],source:"https://overwatch.blizzard.com/en-us/heroes/ramattra/"}
};
const videos=[
 {id:"genesis",title:"起源：第一集 破晓",en:"GENESIS: DAWN",meta:"2023 · 起源篇",image:"genesis",desc:"回到智械危机之前，了解技术发展的期望，以及人类对智能生命的认知如何改变。",cn:"https://www.bilibili.com/video/BV1AQoXYMENw/",original:"https://www.youtube.com/watch?v=PIYMn8eDskg",source:"官方 B 站 / PlayOverwatch YouTube"},
 {id:"honor",title:"荣耀",en:"HONOR AND GLORY",meta:"2017 · 人物回忆",image:"honor",desc:"莱因哈特的早年经历与责任意识，为理解初代英雄何以选择挺身而出提供背景。",cn:"",original:"https://www.youtube.com/watch?v=sQfk5HykiEk",source:"PlayOverwatch YouTube"},
 {id:"recall",title:"归来",en:"RECALL",meta:"2016 · 重召篇",image:"recall",desc:"温斯顿面对黑爪的威胁，重新思考自己的使命，并决定联络昔日的伙伴。",cn:"https://www.bilibili.com/video/BV1MB4y1P7gf/",original:"https://www.youtube.com/watch?v=sB5zlHMsM7k",source:"官方 B 站 / PlayOverwatch YouTube"},
 {id:"zero",title:"零点危机",en:"ZERO HOUR",meta:"2019 · 英雄重聚",image:"cover",desc:"巴黎遭到归零者袭击。温斯顿的小队在危难之际重新汇聚，故事迎来新的阶段。",cn:"https://www.bilibili.com/video/BV1Qt4y1F79V/",original:"https://www.youtube.com/watch?v=GKXS_YA9s7E",source:"官方 B 站 / PlayOverwatch YouTube"},
 {id:"dragons",title:"双龙",en:"DRAGONS",meta:"2016 · 人物故事",image:"dragons",desc:"半藏与源氏重新相遇，呈现家族过去、责任、救赎以及兄弟之间的复杂关系。",cn:"https://www.bilibili.com/video/BV1es411B7G9/",original:"https://overwatch.blizzard.com/en-us/media/video/dragons-animated-short/",source:"暴雪官方账号（B站）/ 官方媒体页"},
 {id:"ramattra",title:"拉玛刹：英雄起源",en:"RAMATTRA ORIGIN STORY",meta:"2022 · 阵营故事",image:"ramattra",desc:"了解拉玛刹曾经的和平理想、对智械处境的关注与归零者的形成背景。",cn:"",original:"https://news.blizzard.com/en-us/article/23876523/ramattra-reveal-overwatch-league-grand-finals",source:"暴雪官方新闻及视频"}
];
const textSources=[
 ["世界观概述（暴雪官方）","https://overwatch.blizzard.com/en-us/news/23977044/"],
 ["守望先锋档案剧情回顾","https://overwatch.blizzard.com/en-us/news/23369557/"],
 ["《归来》官方介绍","https://overwatch.blizzard.com/en-us/news/20063490/"],
 ["故事任务与重召背景","https://overwatch.blizzard.com/en-us/news/23185587/"],
 ["国王大道 / 智械冲突","https://overwatch.blizzard.com/en-us/news/20586180/"],
 ["英雄技能 · 守望先锋国服官网","https://ow.blizzard.cn/heroes/"],
 ["安燃被动技能「焚身焰」· 国服公告","https://ow.blizzard.cn/news/24246206/index.html"],
 ["卡西迪「闪光弹」· 国服补丁说明","https://ow.blizzard.cn/news/patch-notes/live/2025/12/"],
 ["拉玛刹官方人物介绍","https://overwatch.blizzard.com/en-us/heroes/ramattra/"]
];
const imageSources=[
 ["英雄原画与技能图标 · 暴雪官网","https://overwatch.blizzard.com/zh-tw/heroes/"],
["黑爪徽标 · 暴雪官网", "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt4d7c0ba04932c451/698294b5f2d21820ec8ef828/talon_lore.png"],["暗影守望徽标 · PNGKey 收录版", "https://www.pngkey.com/png/full/200-2006277_talon-blqckwatch-overwatch-gabrielreyes-reaper-mccree-blackwatch-logo.png"],["归零者徽标 · Yoshinoyoshie 玩家图标版（DeviantArt）", "https://pre00.deviantart.net/c1af/th/pre/i/2017/105/b/b/overwatch___null_sector__player_icon__by_yoshinoyoshie-db5x73p.png"],

 ["英雄头像与人物传记（暴雪）","https://overwatch.blizzard.com/zh-tw/heroes/"],["漫画与短篇目录（暴雪）","https://overwatch.blizzard.com/zh-tw/media/"],
  ["守望先锋圆形标志 · Blizzard / Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Overwatch_circle_logo.webp"],
 ["首页、零点危机：Blizzard 动画画面（80 Level）","https://80.lv/articles/overwatch-zero-hour-storyboards"],
 ["起源：Blizzard 动画画面（esports.gg）","https://esports.gg/news/overwatch/blizzard-announces-overwatch-2-genesis-mini-series/"],
 ["组织成立：起源重生动画画面（esports.gg）","https://esports.gg/news/overwatch/overwatch-2-anime-genesis-part-3-rebirth-recap/"],
 ["暗影守望：任务宣传图（TechRaptor）","https://techraptor.net/gaming/news/updated-overwatch-retribution-new-mission-set-in-italy-rialto-map-revealed"],
 ["归来：动画画面（1v9 文章）","https://1v9.gg/blog/overwatch-2-best-heroes-to-pair-with-vendetta"],
 ["入侵：原作任务画面（PC Gamer）","https://www.pcgamer.com/overwatch-2s-long-awaited-story-missions-are-delicious-junk-food-for-diehard-fans-and-unsatisfying-crumbs-for-everyone-else/"],
 ["归零者：原作宣传图（Justin Rote 作品页）","https://justinrote.com/projects/ow2-2kd7f-a6kt9"],
 ["温斯顿：原作动画画面（GeekAlerts）","https://www.geekalerts.com/overwatch-2-announce-cinematic-trailer-zero-hour/"],
 ["猎空：原作宣传图（PC Gamer）","https://www.pcgamer.com/games/fps/overwatch-2-ranks-competitive-rewards-explained/"],
 ["士兵：76：角色原画（Overwatch Fandom）","https://overwatch.fandom.com/fr/wiki/Soldat_76"],
 ["死神：守望先锋中国官网角色图","https://ow.blizzard.cn/heroes/reaper/"],
 ["拉玛刹：守望先锋中国官网角色图","https://ow.blizzard.cn/heroes/ramattra/"],
 ["安娜：角色原画（Alienware Arena）","https://www.alienwarearena.com/ucf/show/1503459/boards/gaming-news/News/ana-could-be-the-next-overwatch-hero-to-be-nerfed-updated-1"],
 ["荣耀：Blizzard 动画画面（VidaExtra）","https://www.vidaextra.com/videos/overwatch-presenta-honor-y-gloria-el-espectacular-corto-animado-protagonizado-por-un-reinhardt-muy-revoltoso"],
 ["双龙：Blizzard 动画画面（UnGeek）","https://www.ungeek.ph/2016/05/hanzo-vs-genji-in-new-overwatch-animated-short/"]
];
// 使用与国服技能页一致的人名，同时保留原索引中的名字供搜索。
for(const hero of heroes){
  const localName=profiles[hero.id].cnName;
  if(localName){hero.previousName=hero.name;hero.name=localName}
}
const $=id=>document.getElementById(id);
let state={chapter:0,filter:"all",role:"",query:"",faction:"overwatch"};
const path=id=>"assets/"+id+(id.startsWith("profiles/")?".webp":".jpg");
const sourceLink=(url,label="官方资料")=>'<a class="source-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const byId=(arr,id)=>arr.find(x=>x.id===id);
const videoLink=v=>v.cn||v.original;
const chapterStories=[0,1,2,4,5];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
function renderTimeline(){const c=chapters[state.chapter],v=byId(videos,c.video);
 $("timelineNav").innerHTML=chapters.map((x,i)=>`
   <button class="timeline-step ${i===state.chapter?'active':''}" data-chapter="${i}" aria-pressed="${i===state.chapter}">
    <img alt="" src="${path(x.image)}">
    <span class="step-index">${String(i+1).padStart(2,"0")}</span>
    <strong>${x.name}</strong>
   </button>`).join("");
 $("timelineArticle").innerHTML='<a aria-label="观看《'+v.title+'》" class="event-image" href="'+videoLink(v)+'" target="_blank" rel="noopener noreferrer"><span class="video-play"><svg><use href="#play"/></svg></span><img src="'+path(c.image)+'" alt="'+c.caption+'"><span class="image-caption">'+c.caption+'</span></a><div class="article-body"><p class="kicker">'+c.en+'</p><h3>'+c.title+'</h3><p class="lead">'+c.lead+'</p><p>'+c.body+'</p><div class="facts">'+c.facts.map(f=>'<div class="fact"><strong>'+f[0]+'</strong>'+f[1]+'</div>').join("")+'</div><p>'+sourceLink(c.source,"查看官方背景资料")+'</p><div class="article-actions"><button class="button secondary small" data-story="'+chapterStories[state.chapter]+'">'+icon("read")+'阅读主线</button>'+(state.chapter===chapters.length-1?'':'<button class="advance" id="nextChapter">下一阶段 '+icon("arrow")+'</button>')+'<a class="btn-link" href="'+videoLink(v)+'" target="_blank" rel="noopener noreferrer">▶ 观看《'+v.title+'》</a></div></div>';
}
function goChapter(i,scroll=false){if(i<0||i>=chapters.length)return;state.chapter=i;renderTimeline();if(scroll)$("timeline").scrollIntoView({behavior:"auto"})}
let limit=12,tab="主线";
const groups=["全部","守望先锋","前守望先锋","黑爪","归零者","渣客镇","其他"];
const clean=x=>String(x).normalize("NFKC").toLowerCase().replace(/[.：:·《》\s–-]/g,"");
const related=i=>arcs.map((a,k)=>a[3].split(" ").includes(i)?k:-1).filter(k=>k>=0);
const thumb=h=>'assets/portraits/'+h.id+'.png';
// 国服单字技能很多，完整名称优先于模糊匹配，旧译只用于查找。
function skillMatch(id,q){
  if(!q)return -1;
  const skills=profiles[id].skills;
  const exact=skills.findIndex(([name,,alias])=>clean(name)===q || (alias && clean(alias)===q));
  return exact>=0?exact:skills.findIndex(([name,,alias])=>clean(name).includes(q) || (alias && clean(alias).includes(q)));
}
const heroNames=h=>[h.name,h.en,h.alias,h.id,h.previousName].join(" ");
let filteredHeroes=[];
const roleIcon={"重装":"shield","输出":"damage","支援":"support"};
function card(h){
  const role=profiles[h.id].role;
  const skill=skillMatch(h.id,clean(state.query));
  return `<button class="person-card" style="--tint:${profiles[h.id].color}" data-hero="${h.id}">
    <div class="person-img"><img src="${thumb(h)}" loading="lazy" alt=""><span class="role">${h.label}</span></div>
    <div class="person-body">
      <div class="person-heading"><h3>${h.name}</h3><span>${icon(roleIcon[role])}${role}</span></div>
      <span class="person-en">${h.en}</span>
      <p>${h.theme} · ${h.detail.split("。")[0]}。</p>
      <span class="card-cta">${skill<0?'查看档案':'查看技能 · '+profiles[h.id].skills[skill][0]} ${icon("arrow")}</span>
    </div>
  </button>`;
}
function renderHeroes(){
  if(!$("filters").children.length) {
    $("filters").innerHTML=groups.map((label,i)=>`<button class="filter-btn" data-filter="${i?label:'all'}">${label}</button>`).join("");
  }
  for(const b of $("filters").children){
    const active=b.dataset.filter===state.filter;
    b.setAttribute("aria-pressed",active);b.classList.toggle("active",active);
  }
  const q=clean(state.query);
  const arr=heroes.filter(h=>{
    const faction=state.filter==="all" || h.label===state.filter ||
      (state.filter==="其他" && !groups.includes(h.label));
    const role=!state.role || profiles[h.id].role===state.role;
    const match=clean([heroNames(h),h.label,h.theme,h.detail].join(" ")).includes(q)
      || skillMatch(h.id,q)>=0;
    return faction && role && match;
  });
  filteredHeroes=arr;
  $("filterStatus").hidden=!(state.role||state.filter!=="all"||state.query);
  $("heroCountText").textContent=arr.length?"符合条件的英雄 · "+arr.length+" 位":"没有找到匹配的英雄，请更换关键词或筛选条件。";
  $("roster").innerHTML=arr.slice(0,limit).map(card).join("");
  $("more").hidden=arr.length<=limit;
}
$("more").onclick=()=>{limit=heroes.length;renderHeroes()};
$("roleFilter").onchange=e=>{state.role=e.target.value;limit=12;renderHeroes()};
$("clearFilter").onclick=()=>{
  $("heroSearch").value=state.query="";
  $("roleFilter").value=state.role="";
  state.filter="all";limit=12;renderHeroes();$("heroSearch").focus({preventScroll:true});
};
const cast=a=>a[3].split(" ").map(id=>byId(heroes,id));
const crewChip=h=>'<button class="crew-chip" data-hero="'+h.id+'"><img src="'+thumb(h)+'" alt="" loading="lazy">'+h.name+'</button>';
const peopleButtons=a=>'<div class="related">'+cast(a).map(crewChip).join("")+'</div>';
function renderFaction(){const f=factionData[state.faction];document.querySelectorAll("[data-faction]").forEach(b=>{const active=b.dataset.faction===state.faction;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});$("factionInfo").innerHTML='<img class="faction-photo" src="'+path(f.image)+'" alt="'+f.title+'相关原作图像"><div class="faction-content"><p class="kicker">'+f.en+'</p><h3>'+f.title+'</h3><p>'+f.desc+'</p><p><strong>历史关系：</strong>'+f.relation+'</p><strong>关联人物</strong><div class="related">'+f.people.map(id=>crewChip(byId(heroes,id))).join("")+'</div>'+sourceLink(f.source,"查看官方组织／人物背景")+'</div>'}
function renderVideos(){$("videoGrid").innerHTML=videos.map(v=>'<article class="video-card"><a class="video-thumb" href="'+videoLink(v)+'" target="_blank" rel="noopener noreferrer" aria-label="观看官方短片 '+v.title+'"><img src="'+path(v.image)+'" alt="'+v.title+'相关原作画面" loading="lazy"><span class="video-play" aria-hidden="true"><svg><use href="#play"/></svg></span></a><div class="video-info"><div class="video-meta">'+v.meta+'</div><h3>'+v.title+'</h3><p>'+v.desc+'</p><div class="video-links">'+(v.cn?'<a href="'+v.cn+'" target="_blank" rel="noopener noreferrer">B站官方原片</a>':'')+'<a href="'+v.original+'" target="_blank" rel="noopener noreferrer">'+(v.original.includes("youtube")?"官方英文原版":"官方视频页面")+'</a></div></div></article>').join("")}
function renderSources(){$("textSources").innerHTML=textSources.map(s=>'<li>'+sourceLink(s[1],s[0])+'</li>').join("");$("imageSources").innerHTML=imageSources.map(s=>'<li>'+sourceLink(s[1],s[0])+'</li>').join("")}
$("heroSearch").addEventListener("input",e=>{limit=12;state.query=e.target.value.trim();renderHeroes()});
// 事件委托支持所有动态生成的按钮。
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const d=b.dataset;
 if(d.chapter!==undefined)goChapter(Number(d.chapter));
 else if(b.id==="nextChapter")goChapter(state.chapter+1,true);
 else if(d.filter!==undefined){limit=12;state.filter=d.filter;renderHeroes()}
 else if(d.hero!==undefined){
   const fromGrid=!!b.closest("#roster");
   const choice=fromGrid?skillMatch(d.hero,clean(state.query)):-1;
   showHero(d.hero,choice,fromGrid?filteredHeroes:heroes);
 }
 else if(d.faction!==undefined&&factionData[d.faction]){state.faction=d.faction;renderFaction()}
 else if(d.jump!==undefined){if(dossier.open)exitProfile("#timeline");goChapter(Number(d.jump),true)}
});
renderTimeline();renderHeroes();renderFaction();renderVideos();renderSources();

// 档案保留在原页面之上，返回时不需要重建筛选列表。
const dossier = $("heroDialog");
const archiveTitle = document.title;
let currentHero = null;
let browsing = heroes;
const twoDigits = n => String(n).padStart(2,"0");
const profileArt = id => "assets/profiles/" + id;
const insignia = {"守望先锋":"overwatch-logo.webp","黑爪":"talon-emblem.png","归零者":"null-emblem.png","暗影守望":"blackwatch-emblem.png"};
function selectSkill(index) {
  const hero = profiles[currentHero];
  const [name,description] = hero.skills[index];
  dossier.querySelectorAll("[data-skill]").forEach(btn =>
    btn.setAttribute("aria-pressed",String(+btn.dataset.skill === index)));
  $("skillName").textContent = name;
  $("skillInfo").textContent = description;
  $("skillArt").src = profileArt(currentHero + "-" + index + ".png");
}
function profileRelations(h) {
  return h.relation.split("、").map(name => {
    const person=heroes.find(x=>x.name===name || x.previousName===name || x.alias===name || (name==="哈蒙德" && x.id==="wrecking-ball"));
    return person && person.id!==h.id
      ? '<button data-hero="'+person.id+'"><img alt="" src="'+thumb(person)+'">'+person.name+'</button>'
      : sideStoryFor(name,h.id);
  }).join("");
}
function displayProfile(h,skill=-1) {
  const id = currentHero = h.id;
  const data = profiles[id];
  const number = browsing.indexOf(h)+1;
  const emblem = insignia[h.label];
  const chapters = related(id);
  document.title = h.name + " · 英雄档案 | 守望档案";
  dossier.style.setProperty("--tint",data.color);
  $("heroCount").textContent = twoDigits(number)+" / "+twoDigits(browsing.length);
  $("heroPrev").disabled=$("heroNext").disabled=browsing.length===1;
  $("heroCount").title=browsing.length<heroes.length?"在筛选结果中切换":"全部英雄";
  $("dialogBody").innerHTML = `
    <div class="dossier-cover">
      <img class="dossier-art" src="${profileArt(id)}.webp" alt="${h.name}官方英雄原画" fetchpriority="high">
      <div class="dossier-width bio">
        <div class="dossier-en">${h.en}</div>
        <h2 id="dossierName">${h.name}</h2>
        <div class="hero-meta">
          <b>${data.role}</b>
          <span>${emblem?'<img alt="" src="assets/'+emblem+'">':''}${h.label}</span>
          <span>生日　${data.birth}</span>
        </div>
        <h3>${h.theme}</h3>
        <p>${h.detail}</p>
      </div>
    </div>
    <div class="dossier-width dossier-grid">
      <section class="abilities">
        <h3>英雄技能 <small>ABILITIES</small><a class="skill-source" href="${data.cnUrl}" target="_blank" rel="noopener noreferrer">国服官网 ${icon("external")}</a></h3>
        <div class="skill-list">${data.skills.map(([title],n)=>`
          <button type="button" aria-label="${title}" title="${title}" data-skill="${n}" aria-controls="skillCopy">
            <img alt="" src="${profileArt(id)}-${n}.png">
          </button>`).join("")}
        </div>
        <div id="skillCopy" aria-live="polite" aria-atomic="true">
          <img alt="" id="skillArt">
          <strong id="skillName"></strong>
          <p id="skillInfo"></p>
        </div>
      </section>
      <section class="connections">
        <h3>人物关系 <small>CONNECTIONS</small></h3>
        <div class="contacts">${profileRelations(h)}</div>
        ${chapters.length ? '<h3>关联剧情 <small>STORIES</small></h3>' : ''}
        <div class="story-links">${chapters.map(k=>`<button data-story="${k}"><span>${arcs[k][0]}</span>${arcs[k][1]}<i aria-hidden="true">›</i></button>`).join("")}</div>
      </section>
    </div>
    <div class="dossier-width dossier-foot">${sourceLink(data.cnUrl,"查看"+h.name+"的国服官网档案 ↗")}<span>技能名称采用国服译名，效果说明据官网整理。</span></div>`;
  selectSkill(skill>=0?skill:data.signature);
  if(!dossier.open) dossier.showModal();
  else if(!dossier.contains(document.activeElement)) $("closeDialog").focus({preventScroll:true});
  dossier.scrollTop=0;
}
// 使用片段地址，在线访问和解压后打开 HTML 均可定位英雄。
function showHero(id,skill=-1,collection=heroes) {
  const h=byId(heroes,id);
  if(!h) return;
  browsing=collection;
  const url="#hero/"+id;
  if(!dossier.open) history.pushState({fromArchive:true},"",url);
  else history.replaceState(history.state,"",url);
  displayProfile(h,skill);
}
function hideProfile() {
  dossier.close();
  currentHero=null;
  browsing=heroes;
  document.title=archiveTitle;
}
function exitProfile(target) {
  if(!target && history.state?.fromArchive) {
    history.back();
    return;
  }
  hideProfile();
  history.replaceState(null,"",target||"#heroes");
  if(!target) $("heroes").scrollIntoView();
}
function syncProfile() {
  const h=byId(heroes,location.hash.replace(/^#hero\//,""));
  if(h && h.id!==currentHero){browsing=heroes;displayProfile(h)}
  else if(!h && dossier.open) hideProfile();
}
function stepHero(delta) {
  if(browsing.length<2)return;
  const pos=browsing.findIndex(h=>h.id===currentHero);
  showHero(browsing[(pos+browsing.length+delta)%browsing.length].id,-1,browsing);
}
$("heroPrev").onclick=()=>stepHero(-1);
$("heroNext").onclick=()=>stepHero(1);
$("closeDialog").onclick=()=>exitProfile();
dossier.addEventListener("cancel",event=>{event.preventDefault();exitProfile()});
dossier.addEventListener("click",event=>{
  const button=event.target.closest("[data-skill]");
  if(button) selectSkill(+button.dataset.skill);
});
window.addEventListener("hashchange",syncProfile);
window.addEventListener("popstate",syncProfile);
dossier.addEventListener("keydown",e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==="ArrowLeft" || e.key==="ArrowRight"){
    e.preventDefault();stepHero(e.key==="ArrowLeft"?-1:1);
  }
});
