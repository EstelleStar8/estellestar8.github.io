/* The selected Burgundy hero. The gripper stays still as three elliptical paths move behind it. */
;(()=>{
 const canvas=document.querySelector('.artfield canvas'),img=document.querySelector('.specimen'),button=document.querySelector('#motion')
 const c=canvas.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const wire=getComputedStyle(document.documentElement).getPropertyValue('--wire')
 let t=0,paused=reduced.matches,visible=true,raf=0,last=0,ox=0,oy=0,zoom=1
 function draw(){
  if(!zoom)return
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height)
  c.setTransform(zoom,0,0,zoom,ox,oy)
  for(let i=0;i<3;i++){
    const a=-.32+i*.21+.12*Math.sin(t*.23+i),r=361+59*i,h=140+46*i,q=t*.31+2.25*i
    c.save();c.translate(334,332);c.rotate(a)
    c.beginPath();c.ellipse(0,0,r,h,0,0,Math.PI*2);c.globalAlpha=.62-.1*i;c.strokeStyle=wire;c.lineWidth=1.15;c.stroke()
    const x=r*Math.cos(q),y=h*Math.sin(q)
    for(const [radius,alpha,color] of [[11,.095,wire],[4,.96,'#ffce9c']]){
      c.globalAlpha=alpha;c.fillStyle=color;c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.fill()
    }
    c.restore()
  }
 }
 function size(){
  const rect=canvas.getBoundingClientRect(),art=img.getBoundingClientRect(),pixel=Math.min(2,devicePixelRatio||1)
  zoom=pixel*art.width/900;ox=pixel*(art.left-rect.left);oy=pixel*(art.top-rect.top)
  canvas.width=Math.round(rect.width*pixel);canvas.height=Math.round(rect.height*pixel);draw()
 }
 function loop(now){
  if(!last||now-last>=32){t+=last?Math.min(.08,(now-last)/1000):0;last=now;draw()}
  raf=requestAnimationFrame(loop)
 }
 function run(){
  cancelAnimationFrame(raf);last=0
  if(!paused&&visible&&!document.hidden&&!document.querySelector('dialog[open]'))raf=requestAnimationFrame(loop)
 }
 function state(){
  button.setAttribute('aria-label',paused?'Play background animation / 播放背景动效':'Pause background animation / 暂停背景动效')
  button.querySelector('path').setAttribute('d',paused?'M7 4v16l12-8z':'M8 5v14M16 5v14')
  run()
 }
 button.onclick=()=>{paused=!paused;state()}
 reduced.addEventListener('change',e=>{paused=e.matches;state()})
 new ResizeObserver(size).observe(canvas)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe(canvas)
 new MutationObserver(run).observe(document.querySelector('#case'),{attributes:true,attributeFilter:['open']})
 document.addEventListener('visibilitychange',run)
 window.addEventListener('resize',size);size();state()
})()
