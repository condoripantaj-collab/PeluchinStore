var G=[["Free Fire","🔥",1],["Mobile Legends","⚔️"],["Blood Strike","🎯"],["Brawl Stars","⭐"],["Clash Royale","👑"],["Stumble Guys","🏃"],["Blockman GO","🧱"],["Fortnite","🪂"],["Roblox","🧩"],["Call of Duty Mobile","🔫"],["Honor of Kings","🛡️"]];
var IMG110="assets/diamantes-110.png";
var IMG341="assets/diamantes-341.png";
var IMG572="assets/diamantes-572.png";
var IMG1166="assets/diamantes-1166.png";
var IMG2398="assets/diamantes-2398.png";
var IMG6160="assets/diamantes-6160.png";
var D=[["110 💎",2.9,IMG110],["341 💎",8.5,IMG341],["572 💎",13.9,IMG572],["1166 💎",25.5,IMG1166],["2398 💎",49,IMG2398],["6160 💎",123.5,IMG6160]];
var IMGSB="assets/membresia-semanal-basica.png";
var IMGSE="assets/membresia-semanal.png";
var IMGME="assets/membresia-mensual.png";
var IMGBY="assets/pase-booyah.png";
var P=[["Semanal básica",1.4,IMGSB],["Semanal",5.5,IMGSE],["Mensual",25,IMGME],["Pase Booyah",3.5,IMGBY]];
var cart=[];
function el(i){return document.getElementById(i)}
function games(f){el("games").innerHTML=G.filter(function(g){return g[0].toLowerCase().indexOf((f||"").toLowerCase())>-1}).map(function(g){return g[2]?'<a class="g" href="#free-fire"><span class="ic">'+g[1]+'</span><b>'+g[0]+'</b><small>Disponible</small></a>':'<div class="g off"><span class="ic">'+g[1]+'</span><b>'+g[0]+'</b><small>Próximamente</small></div>'}).join("")}
function filt(){games(el("q").value)}
el("q").addEventListener("input",filt);
function pk(id,a,k){el(id).innerHTML=a.map(function(x,i){return '<div class="p">'+(x[2]?'<img class="im" alt="" src="'+x[2]+'">':'')+'<div class="n">'+x[0]+'<small>Free Fire</small></div><div class="pr">S/ '+x[1].toFixed(2)+'</div><button class="btn" onclick="add(\''+k+'\','+i+')">Agregar</button></div>'}).join("")}
function add(k,i){var x=(k=="d"?D:P)[i],f=cart.filter(function(c){return c.n==x[0]})[0];if(f)f.q++;else cart.push({n:x[0],p:x[1],q:1});draw();tg(1)}
function rm(i){cart.splice(i,1);draw()}
function draw(){var t=0,q=0;el("items").innerHTML=cart.length?cart.map(function(c,i){t+=c.p*c.q;q+=c.q;return '<div class="it"><span>'+c.n+' × '+c.q+'</span><span>S/ '+(c.p*c.q).toFixed(2)+' <button onclick="rm('+i+')">Quitar</button></span></div>'}).join(""):'<div style="color:var(--mut);padding:10px 0">Tu carrito está vacío.</div>';el("tot").textContent="S/ "+t.toFixed(2);el("cn").textContent=q}
function tg(o){el("pan").classList.toggle("on",!!o)}
el("cb").onclick=function(){tg(!el("pan").classList.contains("on"))};
function send(){var id=el("pid").value.trim(),e=el("err");if(!cart.length){e.textContent="Agrega al menos un producto.";return}if(!id){e.textContent="Ingresa tu ID de jugador.";return}e.textContent="";var code="PS-"+Date.now().toString(36).toUpperCase().slice(-6),t=cart.reduce(function(s,c){return s+c.p*c.q},0);var m="Hola Peluchin Store 👋\nPedido: "+code+"\nJuego: Free Fire\nPaquetes: "+cart.map(function(c){return c.n+" x"+c.q}).join(", ")+"\nID de jugador: "+id+"\nTotal: S/ "+t.toFixed(2);window.open("https://wa.me/51925754519?text="+encodeURIComponent(m),"_blank")}
function route(){var h=location.hash.slice(1)==="free-fire"?"free-fire":"inicio";el("v-inicio").hidden=h!=="inicio";el("v-free-fire").hidden=h!=="free-fire";document.body.classList.toggle("ff",h==="free-fire");window.scrollTo(0,0)}
addEventListener("hashchange",route);
el("hl").src=document.querySelector(".logo .lg").src;games();pk("pk-d",D,"d");pk("pk-p",P,"p");draw();route();
