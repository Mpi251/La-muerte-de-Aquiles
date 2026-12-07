var _tw=0;
function escribir(root){
  var id=++_tw;
  var els=[].slice.call(root.querySelectorAll(".texto p,.texto blockquote,.pregunta,p.fin")).filter(function(e){return !e.closest("[hidden]")});
  var ops=[].slice.call(root.querySelectorAll(".opciones"));
  function mostrar(){ops.forEach(function(o){o.classList.remove("oculto")})}
  // ocultar sin transición: así nada parpadea al volver a una página
  root.classList.add("rapido"); root.classList.remove("ver");
  var rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(rm||!els.length){root.classList.remove("rapido");root.classList.add("ver");mostrar();return}
  ops.forEach(function(o){o.style.transition="none";o.classList.add("oculto")});
  var words=[];
  els.forEach(function(el){
    if(!el.dataset.sp){
      [].slice.call(el.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var frag=document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(p){
            if(!p)return;
            if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(p))}
            else{var s=document.createElement("span");s.className="w";s.textContent=p;frag.appendChild(s)}
          });
          el.replaceChild(frag,n);
        }else if(n.nodeType===1&&n.classList.contains("cap")){n.classList.add("w")}
      });
      el.dataset.sp="1";
    }
    [].slice.call(el.querySelectorAll(".w")).forEach(function(w){words.push(w)});
  });
  var g=-1,lastTop=null,lastEl=null;
  words.forEach(function(w){
    var el=w.parentNode,top=Math.round(w.getBoundingClientRect().top);
    if(lastEl!==el){g++;lastEl=el;lastTop=w.classList.contains("cap")?null:top}
    else if(lastTop===null){lastTop=top}
    else if(Math.abs(top-lastTop)>6){g++;lastTop=top}
    w.dataset.l=g;
  });
  words.forEach(function(w){w.style.transitionDelay=(w.dataset.l*230)+"ms"});
  void root.offsetWidth;
  root.classList.remove("rapido");
  ops.forEach(function(o){o.style.transition=""});
  void root.offsetWidth;
  root.classList.add("ver");
  var T=setTimeout(function(){if(id===_tw)mostrar()},(g+1)*230+900);
  document.addEventListener("click",function(){if(id===_tw){clearTimeout(T);root.classList.add("rapido");mostrar()}},{once:true});
}
