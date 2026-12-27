"use strict";

// 章节编号使用 archive.js 中的顺序。插画、短片和原作均复用本地目录。
const chapterArt=[
  "genesis","honor","blackwatch","profiles/soldier-76","cover","invasion",
  "profiles/vendetta","profiles/dmon","profiles/doomfist","profiles/tracer",
  "dragons","profiles/ramattra","profiles/cassidy","profiles/baptiste",
  "profiles/juno","profiles/winston","profiles/junker-queen","profiles/orisa",
  "profiles/symmetra","profiles/ana","profiles/sombra","profiles/anran","profiles/venture"
];
const storyFilms={0:["genesis"],1:["honor"],4:["recall","zero"],5:["ramattra"],10:["dragons"],11:["ramattra"]};
const storyNumbers=arcs.map((a,k)=>arcs.slice(0,k+1).filter(b=>b[0]===a[0]).length);
const sidePeople=[...new Set(arcs.flatMap(a=>a[4].split("/").filter(Boolean).map(s=>s.split("：")[0])))];
function appearances(name) {
  return arcs.flatMap((a,k)=>a[4].split("/").some(s=>s.startsWith(name+"："))?[k]:[]);
}
function sideStoryFor(name,id) {
  const matches=appearances(name);
  const k=matches.find(k=>arcs[k][3].split(" ").includes(id))??matches[0];
  if(k!==undefined)return `<button data-story="${k}" title="${arcs[k][1]}">${icon("read")}${name}</button>`;
  const org=Object.keys(factionData).find(key=>factionData[key].title===name);
  if(org)return `<button data-org="${org}">${name} ›</button>`;
  return `<span>${name}</span>`;
}
const parallel=u=>/dokiwatch|starwatch|junkenstein|halloween-terror|yeti-hunt|cursebreaker/.test(u);
// 连载按卷号升序，其他作品保持原有的官方目录顺序。
const catalog=works.slice();
for(const prefix of ["tracer-london-calling-","new-blood-"]){
  const ids=catalog.flatMap((w,i)=>w[3].includes("/"+prefix)?[i]:[]);
  const series=ids.map(i=>catalog[i]).sort((a,b)=>a[3].localeCompare(b[3],undefined,{numeric:true}));
  ids.forEach((i,n)=>catalog[i]=series[n]);
}
const storyWorks=arcs.map(a=>catalog.filter(w=>a[5].split(" ").filter(Boolean).some(x=>w[3].includes("/"+x))));
function workTitle(w){
  const suffix=w[1].match(/#(\d+) of (\d+)/);
  return suffix && w[0].includes("》") ? w[0].split("》")[0]+"》 第 "+suffix[1]+" 卷" : w[0];
}
function storyKeywords(a,k){
  return [a[1],a[2],a[4],...cast(a).map(heroNames),...storyWorks[k].map(workTitle)].join(" ");
}
function pubLink(w){
  return `<a href="${w[3]}" target="_blank" rel="noopener noreferrer" class="edition">
    <span>${workTitle(w)}${parallel(w[3])?' · 特别篇':''}</span>
    ${w[1]?'<small>'+w[1]+'</small>':''}${icon("external")}</a>`;
}
function sideCard(name) {
  const ids=appearances(name);
  const entry=arcs[ids[0]][4].split("/").find(s=>s.startsWith(name+"："));
  return `<article class="side-entry"><h3>${name}</h3><p>${entry.slice(name.length+1)}</p>
    ${ids.map(k=>`<button data-story="${k}">${arcs[k][1]} ${icon("arrow")}</button>`).join("")}</article>`;
}
let activeArc=0;
const tabs=["主线","支线","配角","漫画","短篇"];
$("tabs").innerHTML=tabs.map(t=>`<button class="filter-btn" data-tab="${t}">${t}</button>`).join("");
function readerBody(k,ids){
  const a=arcs[k],n=ids.indexOf(k);
  const links=storyWorks[k].map(w=>sourceLink(w[3],workTitle(w)));
  const films=(storyFilms[k]||[]).map(id=>byId(videos,id));
  const jump=(index,prev)=>index===undefined?"":`<button data-read="${index}" class="${prev?'before':'after'}" title="${arcs[index][1]}">${prev?icon('arrow')+' 上一篇':'下一篇 '+icon('arrow')}</button>`;
  return `<article class="reader-page" aria-labelledby="storyTitle">
    <div class="chapter-scene">
      <img src="${path(chapterArt[k])}" alt="">
      <div><span class="kicker">${a[0]}　/　${twoDigits(storyNumbers[k])}</span><h3 id="storyTitle" tabindex="-1">${a[1]}</h3></div>
    </div>
    <div class="chapter-copy">
      <p>${a[2]}</p>
      ${peopleButtons(a)}
      ${a[4]?'<div class="cameos">'+a[4].split('/').map(s=>'<p><strong>'+s.split('：')[0]+'</strong>'+s.slice(s.indexOf('：')+1)+'</p>').join('')+'</div>':''}
      <div class="chapter-links">
        ${films.map(v=>`<a class="film-link" target="_blank" rel="noopener noreferrer" href="${videoLink(v)}">${icon('play')}观看《${v.title}》</a>`).join("")}
        ${links.join("")||sourceLink(cast(a)[0].source,"官方英雄传记")}
      </div>
    </div>
    ${ids.length>1?`<div class="chapter-pager">${jump(ids[n-1],true)}${jump(ids[n+1],false)}</div>`:""}
  </article>`;
}
function renderReader(ids){
  const k=activeArc, label=i=>twoDigits(storyNumbers[i])+"　"+arcs[i][1];
  const options=ids.map(i=>`<option value="${i}" ${k===i?'selected':''}>${label(i)}</option>`).join("");
  const buttons=ids.map(i=>`<button data-read="${i}" ${i===k?'aria-current="true"':''}><span>${twoDigits(storyNumbers[i])}</span>${arcs[i][1]}${icon("chev")}</button>`).join("");
  $("slist").innerHTML=`<div class="reader">
    <div class="chapter-index" aria-label="章节目录">${buttons}</div>
    <select aria-label="章节目录" id="chooseChapter">${options}</select>
    ${readerBody(k,ids)}</div>`;
  const current=$("slist").querySelector("[aria-current]");
  const rail=current.parentElement;
  rail.scrollTop=current.offsetTop-(rail.clientHeight-current.offsetHeight)/2;
  $("chooseChapter").onchange=e=>readChapter(+e.target.value);
}
function library(requested=-1) {
  const q=clean($("findStory").value);
  for(const b of $("tabs").children){
    b.classList.toggle("active",b.dataset.tab===tab);
    b.setAttribute("aria-pressed",b.dataset.tab===tab);
  }
  const books=tab==="漫画"||tab==="短篇";
  let matches;
  if(books) {
    matches=catalog.filter(w=>w[2]===tab && clean(w.join(" ")+workTitle(w)).includes(q));
    $("slist").innerHTML='<div class="editions">'+matches.map(pubLink).join("")+'</div>';
  } else if(tab==="配角"){
    matches=sidePeople.filter(n=>appearances(n).some(k=>clean(arcs[k][4].split("/").find(s=>s.startsWith(n+"："))+arcs[k][1]).includes(q)));
    $("slist").innerHTML='<div class="side-list">'+matches.map(sideCard).join("")+'</div>';
  } else {
    matches=arcs.flatMap((a,k)=>a[0]===tab && clean(storyKeywords(a,k)).includes(q)?[k]:[]);
    if(matches.length){
      activeArc=matches.includes(requested)?requested:matches[0];
      renderReader(matches);
    }
  }
  $("scount").textContent=tab+' · '+matches.length+' 项'+(books?'　选择作品前往暴雪官网，含特别篇。':'');
  if(!matches.length)$("slist").innerHTML='<div class="no-stories">这个分类下没有匹配内容。<button id="clearStory">清空搜索</button></div>';
}
function setCategory(category,term=""){
  tab=category;
  $("findStory").value=term;
  library();
}
function gotoStories() {
  $("stories").scrollIntoView({block:"start"});
}
function readChapter(k) {
  library(k);
  $("slist").scrollIntoView({block:"start"});
  $("storyTitle").focus({preventScroll:true});
}
function openStory(k){
  if(dossier.open)exitProfile("#stories");
  $("findStory").value="";
  tab=arcs[k][0];
  library(k);
  gotoStories();
}
function visitGroup(id){
  if(dossier.open)exitProfile("#factions");
  state.faction=id;renderFaction();$("factions").scrollIntoView();
}
document.querySelector("#timeline .more-link").addEventListener("click",()=>setCategory("主线"));
$("findStory").oninput=()=>library();
document.addEventListener("click",e=>{
  const b=e.target.closest("button");
  if(!b)return;
  const d=b.dataset;
  if(d.story!==undefined)openStory(+d.story);
  else if(d.tab)setCategory(d.tab);
  else if(d.read!==undefined)readChapter(+d.read);
  else if(d.org)visitGroup(d.org);
  else if(b.id==="clearStory"){setCategory(tab);$("findStory").focus({preventScroll:true})}
});
library();
syncProfile();
