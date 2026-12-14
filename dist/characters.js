/* One shared scheduler keeps editorial animations from competing. */
(() => {
const sprite=name=>`<span class="character-sprite sprite-${name}"></span>`;
const scene=(classes,html)=>{const el=document.createElement('span');el.className='character-scene '+classes;el.setAttribute('aria-hidden','true');el.innerHTML=html;return el;};
const intro=document.querySelector('#introduction');
const arrival=scene('arrival-lane',`<span class="character-walker"><span class="walker-scale">${sprite('portfolio')}</span></span>`);intro.append(arrival);
const contents=intro.querySelector('.contents');const sizeLane=()=>intro.style.setProperty('--contents-height',contents.getBoundingClientRect().height+'px');sizeLane();if('ResizeObserver' in window)new ResizeObserver(sizeLane).observe(contents);
const cameraScenes=[];
document.querySelectorAll('.photo-stack').forEach(stack=>{const camera=scene('camera-scene',sprite('camera')+'<span class="camera-flash"></span>');stack.append(camera);cameraScenes.push(camera);const placeholder=stack.querySelector('.asset-placeholder');if(placeholder){placeholder.tabIndex=0;placeholder.setAttribute('aria-label',placeholder.getAttribute('aria-label')+'; event photography pending');}let last=-Infinity;const snap=()=>{if(performance.now()-last<4000)return;last=performance.now();enqueue(camera,850);};stack.addEventListener('pointerenter',snap);stack.addEventListener('pointerdown',snap);stack.addEventListener('focusin',snap);});
const paper=scene('poster-scene','<span class="mini-board"><span class="mini-poster">Professional<br>Practice</span></span>'+sprite('paper'));
document.querySelector('.reflection-3 .reflection-mark').replaceWith(paper);
const departure=scene('departure-lane',`<span class="character-walker"><span class="walker-scale">${sprite('backpack')}</span></span>`);document.querySelector('#ahead').append(departure);
const rest=scene('rest-scene',sprite('sleep')+'<span class="sleep-z">z</span><span class="sleep-z sleep-z-two">z</span><span class="sleep-z sleep-z-three">Z</span>');document.querySelector('footer').append(rest);
const motion=matchMedia('(prefers-reduced-motion: reduce)');let queue=[],active=null,finishTimer=null,repeatTimer=null;
function visible(el){const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight;}
function enqueue(el,duration,once=false){if(motion.matches||document.hidden||el.dataset.played==='true'&&once||active===el||queue.some(job=>job.el===el))return;queue.push({el,duration,once});pump();}
function pump(){if(active||motion.matches||document.hidden)return;while(queue.length){const job=queue.shift();if(!visible(job.el))continue;active=job.el;if(job.once)active.dataset.played='true';if(active.classList.contains('character-walker'))active.style.setProperty('--travel',active.parentElement.clientWidth+90+'px');active.classList.add('is-animating');finishTimer=setTimeout(()=>{active.classList.remove('is-animating');active.classList.add('is-complete');active=null;finishTimer=null;pump();},job.duration);break;}}
function cancel(){queue=[];clearTimeout(finishTimer);finishTimer=null;if(active){active.classList.remove('is-animating');active=null;}}
function onceWhenVisible(el,duration){if(!('IntersectionObserver' in window))return;const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){enqueue(el,duration,true);}else{queue=queue.filter(job=>job.el!==el);}}},{threshold:.5});observer.observe(el);}
onceWhenVisible(paper,2400);
// Observe the lane, since the walker starts outside the clipped section.
const departureWalker=departure.querySelector('.character-walker');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting)enqueue(departureWalker,6000,true);},{threshold:.5});observer.observe(departure);}
const arrivalWalker=arrival.querySelector('.character-walker');
function arrive(){if(visible(arrival)){enqueue(arrivalWalker,8000,true);}else if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){enqueue(arrivalWalker,8000,true);observer.disconnect();}},{threshold:.5});observer.observe(arrival);}}
// Start on load when visible; on short/mobile screens, start when its lane first appears.
Promise.all([document.fonts.ready,new Promise(resolve=>{const img=new Image();img.onload=resolve;img.onerror=resolve;img.src='assets/illustrations/original-character-sheet.png';})]).then(arrive);
function sleep(){if(visible(rest))enqueue(rest,3600);repeatTimer=setTimeout(sleep,4400);}
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{clearTimeout(repeatTimer);if(entries[0].isIntersecting&&!motion.matches&&!document.hidden)sleep();},{threshold:.7});observer.observe(rest);}
motion.addEventListener('change',()=>{cancel();clearTimeout(repeatTimer);if(!motion.matches&&visible(rest))sleep();});
document.addEventListener('visibilitychange',()=>{cancel();clearTimeout(repeatTimer);if(!document.hidden&&!motion.matches&&visible(rest))sleep();});
// If the reader moves on, stop rather than animate out of sight.
window.addEventListener('scroll',()=>{if(active&&!visible(active)){active.classList.remove('is-animating');active.classList.add('is-complete');active=null;clearTimeout(finishTimer);pump();}},{passive:true});
})();
