// 首页画面由读者手动切换，避免在阅读时自动跳转。
const scenes=["zero","dragons","recall","genesis"].map(id=>byId(videos,id));
let sceneIndex=0;
function setScene(pos) {
  sceneIndex=(pos+scenes.length)%scenes.length;
  const item=scenes[sceneIndex];
  $("featureArt").src=path(item.image);
  $("featureArt").alt=item.title+" · 官方动画画面";
  $("featureLink").href=videoLink(item);
  $("featureLink").innerHTML='<span>'+item.title+'</span><small>'+item.en+'</small><svg><use href="#play"/></svg>';
  [...$("sceneDots").children].forEach((btn,n)=>btn.setAttribute("aria-pressed",String(n===sceneIndex)));
}
scenes.forEach((v,n)=>{
  const btn=document.createElement("button");
  btn.setAttribute("aria-label","切换至"+v.title);
  btn.title=v.title;
  btn.innerHTML='<img alt="" src="'+path(v.image)+'">';
  btn.onclick=()=>setScene(n);
  $("sceneDots").append(btn);
});
$("previousScene").onclick=()=>setScene(sceneIndex-1);
$("nextScene").onclick=()=>setScene(sceneIndex+1);
setScene(0);
$("randomHero").onclick=()=>showHero(heroes[Math.floor(Math.random()*heroes.length)].id);
const mainLinks=[...$("nav").querySelectorAll("a")];
function locateSection(){
  $("toTop").hidden=window.scrollY<window.innerHeight;
  const marker=document.querySelector(".site-header").offsetHeight+80;
  mainLinks.forEach(a=>{
    const box=document.querySelector(a.hash).getBoundingClientRect();
    if(box.top<=marker && box.bottom>marker)a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll",locateSection,{passive:true});
window.addEventListener("resize",locateSection);
window.addEventListener("load",locateSection);
locateSection();

// 拖动时保留浏览器原有的纵向滚动，只有明显的横向滑动才换图。
let startPoint;
$("home").addEventListener("touchstart",e=>{
  startPoint=e.touches.length===1?e.touches[0]:null;
},{passive:true});
$("home").addEventListener("touchend",e=>{
  if(!startPoint)return;
  const dx=e.changedTouches[0].clientX-startPoint.clientX;
  const dy=e.changedTouches[0].clientY-startPoint.clientY;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6)setScene(sceneIndex-Math.sign(dx));
  startPoint=null;
},{passive:true});

// 同一索引支持中文名、别名、技能和作品，输入内容不写入 HTML。
const finder=$("quickFind");
function findEntry(name,type,img,words,open,alias=""){
  return {name,type,img,open,title:clean(name),alias:clean(alias),text:clean(words)};
}
const indexItems=[
  ...heroes.map(h=>findEntry(h.name,"英雄",thumb(h),
    [h.theme,h.label,h.detail,profiles[h.id].role].join(" "),()=>showHero(h.id),heroNames(h))),
  ...chapters.map((c,i)=>findEntry(c.name,"历史",path(c.image),c.title+c.en,()=>goChapter(i,true))),
  ...Object.entries(factionData).map(([id,f])=>findEntry(f.title,"阵营",path(f.image),f.en,()=>visitGroup(id))),
  ...videos.map((v,i)=>findEntry(v.title,"影像",path(v.image),v.en+v.desc,()=>{
    const card=$("videoGrid").children[i];
    card.scrollIntoView({block:"center"});
    card.querySelector("a").focus({preventScroll:true});
  })),
  ...arcs.map((a,k)=>findEntry(a[1],a[0],path(chapterArt[k]),storyKeywords(a,k),()=>openStory(k))),
  ...heroes.flatMap(h=>profiles[h.id].skills.map(([name,,alias],i)=>
    findEntry(name,"技能 · "+h.name,profileArt(h.id+"-"+i+".png"),"",()=>showHero(h.id,i),alias))),
  ...sidePeople.map(name=>findEntry(name,"配角",path(chapterArt[appearances(name)[0]]),"",()=>{
    setCategory("配角",name);gotoStories();
  })),
  ...catalog.map(w=>findEntry(workTitle(w),w[2],"",w[0]+" "+w[1]+" "+w[3].split("/").at(-2),()=>{
    setCategory(w[2],workTitle(w));gotoStories();
  }))
];
function rank(entry,q){
  if(entry.title===q || entry.alias===q)return 0;
  if(entry.title.startsWith(q))return 1;
  if(entry.title.includes(q)||entry.alias.includes(q))return 2;
  if(entry.text.includes(q))return 3;
  return 4;
}
function findMatches(){
  const q=clean($("quickInput").value);
  const hits=q?indexItems.filter(a=>rank(a,q)<4).sort((a,b)=>rank(a,q)-rank(b,q)):indexItems.slice(0,5);
  const list=$("matches");
  list.replaceChildren();
  const label=document.createElement("p");
  label.setAttribute("role","status");
  label.textContent=q?(hits.length?"找到 "+hits.length+" 项":"没有匹配内容，请换一个关键词。"):"推荐英雄";
  list.append(label);
  for(const entry of hits){
    const row=document.createElement("button");
    const image=entry.img?'<img alt="" loading="lazy" src="'+entry.img+'">':icon('read');
    row.innerHTML=image+'<b></b><small></small>'+icon('chev');
    row.querySelector("b").textContent=entry.name;
    row.querySelector("small").textContent=entry.type;
    row.onclick=()=>{finder.close();entry.open()};
    list.append(row);
  }
  list.scrollTop=0;
}
$("openSearch").onclick=()=>{ $("quickInput").value="";findMatches();finder.showModal();$("quickInput").focus() };
$("closeSearch").onclick=()=>finder.close();
$("quickInput").oninput=findMatches;
finder.addEventListener("keydown",e=>{
  if(e.isComposing)return;
  const results=[...$("matches").querySelectorAll("button")];
  if(e.key==="Enter" && e.target===$("quickInput")) results[0]?.click();
  if(["ArrowUp","ArrowDown"].includes(e.key)){
    e.preventDefault();
    const n=results.indexOf(e.target)+(e.key==="ArrowDown"?1:-1);
    (results[n]||$("quickInput")).focus();
  }
});
finder.onclick=e=>{if(e.target===finder)finder.close()};
document.addEventListener("keydown",e=>{
  if(e.key!=="/" || e.metaKey || e.ctrlKey || e.altKey || e.isComposing ||
    e.target.matches("input,textarea,select,[contenteditable]") || document.querySelector("dialog[open]"))return;
  e.preventDefault();$("openSearch").click();
});
