const extensions=[
{id:"whatsapp-tools",name:"WhatsApp Extension",category:"productivity",categoryName:"Productividad",version:"15.0.0 BETA",status:"beta",description:"Extensión experimental para WhatsApp Web con panel DCPI, estadísticas, contactos, estados, stickers, editor, biblioteca y personalización.",longDescription:"Versión beta independiente. Incluye un panel lateral de herramientas para WhatsApp Web. Algunas funciones dependen de interfaces internas no oficiales de WhatsApp y todavía requieren pruebas reales. No está afiliada a WhatsApp ni a Meta.",icon:"W",iconClass:"whatsapp",updated:"14 dic 2026",compatibility:"Chrome 116 o superior y navegadores Chromium compatibles",developer:"DCPI Studio",downloadUrl:"https://github.com/maykelpp/Tienda-Extensiones-DCPI/raw/refs/heads/main/DCPI-WA-PRO.zip",permissions:"storage, unlimitedStorage, scripting y acceso a WhatsApp Web; consulta el manifiesto antes de instalar",changelog:["Versión beta 15.0.0 añadida al catálogo.","Panel con resumen, estadísticas, contactos y herramientas multimedia.","Incluye módulos de IA, biblioteca, editor y temas."]},
{id:"spotify-tools",name:"Spotify Extension",category:"music",categoryName:"Música",version:"Próximamente",status:"soon",description:"Una futura extensión enfocada en añadir herramientas y accesos útiles para Spotify en el navegador.",longDescription:"Spotify Extension está planificada como el siguiente proyecto del catálogo. Sus características, permisos, compatibilidad y archivo se publicarán cuando estén listos.",icon:"♫",iconClass:"spotify",updated:"Próximamente",compatibility:"Por determinar",developer:"DCPI Studio",downloadUrl:"",permissions:"Pendiente de definir",changelog:["Proyecto anunciado."]}
];
const $=s=>document.querySelector(s),grid=$("#extensionGrid"),search=$("#searchInput"),dialog=$("#detailDialog");
let category="all",query="",sort="featured",saved=[];
const KEY="kristy-saved-extensions";
try{saved=JSON.parse(localStorage.getItem(KEY)||"[]");if(!Array.isArray(saved))saved=[]}catch{saved=[]}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function card(x){
 const yes=saved.includes(x.id);
 return '<article class="extension-card" data-id="'+x.id+'" tabindex="0" role="button" aria-label="Ver detalles de '+esc(x.name)+'"><div class="card-top"><div class="app-icon '+x.iconClass+'">'+esc(x.icon)+'</div><div><h3 class="card-title">'+esc(x.name)+'</h3><div class="card-category">'+esc(x.categoryName)+' · Chrome</div></div><button class="bookmark '+(yes?"is-saved":"")+'" data-bookmark="'+x.id+'" aria-label="'+(yes?"Quitar de favoritos":"Guardar en favoritos")+'" aria-pressed="'+yes+'">'+(yes?"♥":"♡")+'</button></div><p class="card-description">'+esc(x.description)+'</p><div class="card-footer"><span>Versión: <b>'+esc(x.version)+'</b></span><span class="status-pill '+(x.status==="soon"?"soon":x.status==="beta"?"beta":"")+'">'+(x.status==="soon"?"PRÓXIMAMENTE":x.status==="beta"?"BETA":"EN DESARROLLO")+'</span></div><span class="card-open">Ver detalles →</span></article>';
}
function filtered(){
 let a=extensions.filter(x=>(category==="all"||x.category===category)&&[x.name,x.description,x.categoryName,x.version].join(" ").toLowerCase().includes(query.toLowerCase()));
 if(sort==="name")a.sort((x,y)=>x.name.localeCompare(y.name));
 if(sort==="newest")a.sort((x,y)=>(y.status==="beta")-(x.status==="beta"));
 return a;
}
function updateCounts(){
 const countFor=c=>extensions.filter(x=>c==="all"||x.category===c).length;
 $("#allCount").textContent=countFor("all");
 ["productivity","music","utilities","privacy"].forEach(c=>{const el=document.querySelector('[data-category="'+c+'"] span');if(el)el.textContent=countFor(c)});
 $("#heroCount").textContent=extensions.length+" extensiones listadas";
 $("#statExtensions").textContent=String(extensions.length).padStart(2,"0");
}
function syncSaved(){
 document.querySelectorAll("[data-bookmark]").forEach(b=>{const yes=saved.includes(b.dataset.bookmark);b.classList.toggle("is-saved",yes);b.textContent=yes?"♥":"♡";b.setAttribute("aria-label",yes?"Quitar de favoritos":"Guardar en favoritos");b.setAttribute("aria-pressed",String(yes))});
 const items=extensions.filter(x=>saved.includes(x.id));
 $("#savedCount").textContent=items.length+" guardadas";
 $("#favoritesGrid").innerHTML=items.length?items.map(card).join(""):'<p class="favorites-empty">Todavía no guardas extensiones. Pulsa el corazón de una tarjeta para añadirla aquí.</p>';
}
function render(){
 const a=filtered();grid.innerHTML=a.map(card).join("");
 $("#resultCount").textContent=a.length+" "+(a.length===1?"extensión":"extensiones");
 $("#emptyState").classList.toggle("hidden",a.length>0);grid.classList.toggle("hidden",a.length===0);
 updateCounts();syncSaved();
}
function detail(id){
 const x=extensions.find(y=>y.id===id);if(!x)return;
 let preview=x.id==="whatsapp-tools"?'<section class="menu-preview"><div class="preview-heading"><b>Vista previa del menú</b><span>BETA</span></div><img src="assets/dcpi-wa-menu-preview.svg" alt="Vista previa ilustrativa del panel DCPI WA PRO"><small>Diseño de referencia del panel; no es una captura de una sesión activa.</small></section>':"";
 let action=x.downloadUrl?'<a class="detail-action" href="'+esc(x.downloadUrl)+'" target="_blank" rel="noopener" download>Descargar versión beta (.zip)</a>':'<a class="detail-action disabled" aria-disabled="true">Descarga no disponible todavía</a>';
 $("#detailContent").innerHTML='<div class="detail-head"><div class="app-icon '+x.iconClass+'">'+esc(x.icon)+'</div><div><h2>'+esc(x.name)+'</h2><p>'+esc(x.categoryName)+' · '+esc(x.developer)+'</p></div></div><p class="detail-description">'+esc(x.longDescription)+'</p>'+preview+'<div class="detail-meta"><div class="meta-box"><small>VERSIÓN</small><strong>'+esc(x.version)+'</strong></div><div class="meta-box"><small>ACTUALIZACIÓN</small><strong>'+esc(x.updated)+'</strong></div><div class="meta-box"><small>COMPATIBILIDAD</small><strong>'+esc(x.compatibility)+'</strong></div><div class="meta-box"><small>PERMISOS</small><strong>'+esc(x.permissions)+'</strong></div></div><div class="detail-notice"><b>Historial de cambios</b><br>'+x.changelog.map(esc).join("<br>")+'<br><br>'+(x.downloadUrl?"Paquete beta disponible. Revisa los permisos y prueba la extensión con precaución.":"La descarga todavía no está disponible.")+'</div>'+action;
 dialog.showModal();
}
function notify(message){
 let toast=$("#kristyToast");if(!toast){toast=document.createElement("div");toast.id="kristyToast";toast.className="toast";toast.setAttribute("role","status");document.body.appendChild(toast)}
 toast.textContent=message;toast.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),2200);
}
function toggleSaved(id){saved=saved.includes(id)?saved.filter(x=>x!==id):saved.concat(id);localStorage.setItem(KEY,JSON.stringify(saved));render();notify(saved.includes(id)?"Añadida a tu colección":"Quitada de tu colección")}
function handleCardClick(e){const b=e.target.closest("[data-bookmark]");if(b){e.preventDefault();e.stopPropagation();toggleSaved(b.dataset.bookmark);return}const c=e.target.closest("[data-id]");if(c)detail(c.dataset.id)}
grid.addEventListener("click",handleCardClick);$("#favoritesGrid").addEventListener("click",handleCardClick);
[grid,$("#favoritesGrid")].forEach(el=>el.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-id]")){e.preventDefault();detail(e.target.dataset.id)}}));
search.addEventListener("input",()=>{query=search.value.trim();render()});
document.querySelectorAll(".category").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("selected",x===b));render()}));
$("#sortSelect").addEventListener("change",e=>{sort=e.target.value;render()});
$("#clearFilters").addEventListener("click",()=>{category="all";query="";search.value="";document.querySelectorAll(".category").forEach(b=>b.classList.toggle("selected",b.dataset.category==="all"));render()});
$("#dialogClose").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
const theme=$("#themeToggle");
function setTheme(t){document.documentElement.dataset.theme=t;localStorage.setItem("te-theme",t);theme.setAttribute("aria-label",t==="dark"?"Cambiar a tema claro":"Cambiar a tema oscuro")}
setTheme(localStorage.getItem("te-theme")||"dark");theme.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
const nav=document.querySelector(".header nav");
$("#mobileMenu").addEventListener("click",()=>{const open=nav.classList.toggle("open");$("#mobileMenu").setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");$("#mobileMenu").setAttribute("aria-expanded","false")}));
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus()}if(e.key==="Escape")nav.classList.remove("open")});
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduce&&matchMedia("(hover:hover) and (pointer:fine)").matches){
 document.addEventListener("pointermove",e=>{const c=e.target.closest(".extension-card");document.querySelectorAll(".extension-card.is-tilting").forEach(x=>{if(x!==c){x.classList.remove("is-tilting");x.style.transform=""}});if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.classList.add("is-tilting");c.style.transform="perspective(850px) rotateY("+(x*5)+"deg) rotateX("+(-y*5)+"deg) translateY(-3px)"});
 document.addEventListener("pointerout",e=>{const c=e.target.closest(".extension-card");if(c&&!c.contains(e.relatedTarget)){c.classList.remove("is-tilting");c.style.transform=""}});
}
render();
if(!sessionStorage.getItem("kristy-welcome-seen")){setTimeout(()=>notify("Bienvenido a Kristy Extensiones ✧"),900);sessionStorage.setItem("kristy-welcome-seen","1")}
