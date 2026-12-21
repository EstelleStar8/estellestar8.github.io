'use strict'
const $ = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => [...root.querySelectorAll(selector)]
const icon = name => '<svg class="ic" aria-hidden="true"><use href="#i-' + name + '"/></svg>'
let cn = false
const t = value => Array.isArray(value) ? value[cn ? 1 : 0] : value
const number = n => String(n + 1).padStart(2, '0')
const dialog = $('#case')
const cards = $('#cards')
const tags = p => '<div class="tags">' + p.tags.map(x=>'<span>'+x+'</span>').join('')+'</div>'
function repo(p) {
  return `<a class="repo" target="_blank" rel="noopener" href="${p.repo}" aria-label="${t(p.name)} · GitHub">${icon('github')} GitHub ${icon('arrow')}</a>`
}
function render() {
  document.documentElement.lang = cn ? 'zh-CN' : 'en'
  document.title = t(['Estelle Sun — Robotics & Embedded Systems','Estelle Sun — 机器人与嵌入式系统'])
  all('[data-zh]').forEach(el=>{
    el.dataset.en ??= el.textContent
    el.textContent = cn ? el.dataset.zh : el.dataset.en
  })
  all('[data-alt]').forEach(el=>{
    el.dataset.enAlt ??= el.alt
    el.alt = cn ? el.dataset.alt : el.dataset.enAlt
  })
  cards.innerHTML = projects.map((p,i)=>{
    const cover=p.media.find(m=>m.type==='image')
    const film=p.media.findIndex(m=>m.type==='video')
    return `<article id="project-${p.id}">
      <div class="cover">
        <button type="button" class="open" data-media="${p.media.indexOf(cover)}" aria-label="${t(p.name)}"><img src="${cover.src}" width="1536" height="1024" alt="${t(cover.caption)}"></button>
        ${film<0?'':`<button class="play" data-media="${film}" aria-label="${t(['Play video','播放演示'])} · ${t(p.name)}">${icon('play')}</button>`}
      </div>
      <div class="card-copy">
        <div class="field mono"><span>${number(i)} /</span> ${t(p.field)}${cover.concept?'<small>'+t(['AI concept','AI 概念图'])+'</small>':''}</div>
        <h3><button data-media="0">${t(p.name)} ${icon('arrow')}</button></h3>
        <p>${t(p.summary)}</p>
        <div class="card-end">${tags(p)} ${repo(p)}</div>
      </div>
    </article>`
  }).join('')
  $('#history').innerHTML = experience.map(e=>`<div class="job">
      <div><h3>${t(e.org)}</h3><span class="mono">${t(e.dates)}</span></div>
      <strong>${t(e.role)}</strong><p>${t(e.result)}</p>
    </div>`).join('')
}
function media(p,index,play) {
  const m=p.media[index]
  const stage=$('.media',dialog)
  all('.media-nav button',dialog).forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
  stage.replaceChildren()
  const item=document.createElement(m.type==='video'?'video':'img')
  if(m.type==='video') {
    item.controls=true
    item.playsInline=true
    item.preload='metadata'
    item.setAttribute('aria-label',t(m.caption))
    if(m.poster) item.poster=m.poster
    if(m.captions) {
      const track = document.createElement('track')
      track.kind='captions'
      track.srclang=cn?'zh':'en'
      track.src=t(m.captions)
      item.append(track)
    }
  } else item.alt=t(m.caption)
  item.src=m.src
  item.addEventListener('error',()=>{
    if(item.isConnected) stage.textContent=t(['Media unavailable. Please check the project repository.', '素材暂时无法加载，请查看项目仓库。'])
  })
  stage.append(item)
  $('.caption',dialog).textContent=t(m.caption)
  if(play && m.type==='video') item.play().catch(()=>{})
}
function openProject(i,index) {
  const p=projects[i]
  $('#case-label').textContent=number(i)+' / '+t(p.field)
  $('.case-body').innerHTML=`<div class="gallery">
      <div class="media"></div>
      <div class="media-nav">${p.media.map((m,j)=>`<button data-index="${j}">${icon(m.type==='video'?'play':'photo')}${m.type==='video'?t(['Video','视频']):t(['Image','图片'])} ${p.media.filter(x=>x.type===m.type).length>1?p.media.slice(0,j+1).filter(x=>x.type===m.type).length:''}</button>`).join('')}</div>
      <p class="caption" aria-live="polite"></p>
    </div>
    <div class="detail"><h2 id="case-title">${t(p.name)}</h2>${tags(p)}
      <h3>${t(p.focus)}</h3>${p.details.map(d=>'<p>'+t(d)+'</p>').join('')}
      ${repo(p)}
    </div>`
  all('.media-nav button',dialog).forEach((b,j)=>b.addEventListener('click',()=>media(p,j,true)))
  dialog.showModal()
  dialog.scrollTop=0
  media(p,index,true)
}
cards.addEventListener('click',e=>{
  const b=e.target.closest('[data-media]')
  if(b) openProject(all('article',cards).indexOf(b.closest('article')),Number(b.dataset.media))
})
$('#dismiss').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{
  const rect=dialog.getBoundingClientRect()
  if(e.target===dialog && (e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)) dialog.close()
})
dialog.addEventListener('close',()=>$('.case-body',dialog).replaceChildren())
all('[data-view]').forEach(b=>b.onclick=()=>{
  cards.classList.toggle('list',b.dataset.view==='list')
  all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el===b))
})
const menu=$('.menu')
function showMenu(open) {
  menu.setAttribute('aria-expanded',open)
  $('use',menu).setAttribute('href',open?'#i-close':'#i-menu')
  $('#navigation').classList.toggle('active',open)
}
menu.onclick=()=>showMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{
  if(!menu.contains(e.target)&&$('#navigation').classList.contains('active'))showMenu(false)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('#navigation').classList.contains('active')){ showMenu(false);menu.focus() }
})
let timer
$('#copy').onclick=async()=>{
  const email=$('.email a')
  try{
    await navigator.clipboard.writeText(email.textContent)
    $('#notice').textContent=t(['Email copied','已复制邮箱'])
  } catch {
    const selection=window.getSelection(), range=document.createRange()
    range.selectNodeContents(email)
    selection.removeAllRanges()
    selection.addRange(range)
    $('#notice').textContent=t(['Email selected. Copy to clipboard.','已选中邮箱，请复制。'])
  }
  clearTimeout(timer)
  timer=setTimeout(()=>$('#notice').textContent='',2500)
}
$('#language').onclick=()=>{
  cn=!cn
  try{localStorage.setItem('estelle-language',cn?'zh':'en')}catch{}
  render()
}
try{cn=localStorage.getItem('estelle-language')==='zh'}catch{}
render()
