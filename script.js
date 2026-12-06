const PHONE="917567454408",$=s=>document.querySelector(s),money=n=>"₹"+n.toLocaleString("en-IN");
const boxes=[...document.querySelectorAll('input[type=checkbox]')],go=$("#go"),msg=$("#msg");
function order(){const it=boxes.filter(b=>b.checked),pay=$('input[name=pay]:checked'),name=$("#who").value.trim(),total=it.reduce((s,b)=>s+ +b.dataset.price,0);
$("#lines").innerHTML=it.length?it.map(b=>`<li><span>${b.dataset.name}</span><span>${money(+b.dataset.price)}</span></li>`).join(""):"<li>No service selected yet.</li>";
$("#total").textContent=money(total);msg.textContent="";
const t=["Hello Web Crafts Studio, I want to confirm my order.",...(name?["Name: "+name]:[]),"Services:",...it.map(b=>"- "+b.dataset.name+" (starting "+money(+b.dataset.price)+")"),"Starting total: "+money(total),"Payment method: "+(pay?pay.value:""),"Please confirm the final price and share payment details."].join("\n");
go.href="https://wa.me/"+PHONE+"?text="+encodeURIComponent(t)}
document.querySelector(".store").addEventListener("input",order);
go.addEventListener("click",e=>{const no=!boxes.some(b=>b.checked)?"Please select at least one service.":!$('input[name=pay]:checked')?"Please select a payment method.":"";if(no){e.preventDefault();msg.textContent=no}});
document.addEventListener("click",e=>{const a=e.target.closest("[data-add]");if(a){$("#s-"+a.dataset.add).checked=true;order()}
const c=e.target.closest("[data-copy]");if(c){const sel=()=>getSelection().selectAllChildren(c.closest(".contact").querySelector(".val"));try{navigator.clipboard.writeText(c.dataset.copy).then(()=>c.textContent="Copied",sel)}catch(x){sel()}}});
const menu=$(".menu"),nav=$("#nav");menu.addEventListener("click",()=>menu.setAttribute("aria-expanded",nav.classList.toggle("open")));
function show(){let id=location.hash.slice(1);if(!["home","services","store","about","contact"].includes(id))id="home";
document.querySelectorAll(".page").forEach(p=>p.classList.toggle("on",p.dataset.page===id));
nav.querySelectorAll("a").forEach(a=>a.getAttribute("href")==="#"+id?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
nav.classList.remove("open");menu.setAttribute("aria-expanded","false");scrollTo({top:0,behavior:"instant"})}
addEventListener("hashchange",show);order();show();
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!calm&&"IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){const el=x.target;io.unobserve(el);el.style.animationDelay=([...el.parentNode.children].indexOf(el)%4)*.12+"s";el.classList.add("in");el.addEventListener("animationend",()=>el.classList.remove("in"),{once:true})}}),{threshold:.15});
document.querySelectorAll(".head,.card,.trust>div,.contact,.panel,.list li,.cta .wrap").forEach(e=>io.observe(e))}
if(!calm&&matchMedia("(hover:hover)").matches)document.querySelectorAll(".card").forEach(c=>{c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateX(${-y*5}deg) rotateY(${x*5}deg) translateY(-6px)`});c.addEventListener("pointerleave",()=>c.style.transform="")});