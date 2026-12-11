(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* появление */
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
    },{rootMargin:"0px 0px -8% 0px",threshold:.08});
    $$(".rv").forEach(function(el){io.observe(el)});
  } else { $$(".rv").forEach(function(el){el.classList.add("in")}); }

  /* меню */
  var bg=$(".bg"), mn=$(".mnav"), mc=$(".mclose");
  if(bg&&mn) bg.addEventListener("click",function(){mn.classList.add("on");document.body.style.overflow="hidden"});
  if(mc&&mn) mc.addEventListener("click",function(){mn.classList.remove("on");document.body.style.overflow=""});

  /* год */
  var y=$("#yr"); if(y) y.textContent=new Date().getFullYear();

  /* конфигуратор фасада */
  var cfg=$("#cfg");
  if(cfg){
    var M={vinyl:["Виниловый сайдинг","лёгкий, не ржавеет"],metal:["Металлический сайдинг","прочный, для сложных фасадов"],panels:["Фасадные панели","под камень и кирпич"]};
    var st={mat:"vinyl",area:120,extras:[]};
    var set=function(id,txt){var el=document.getElementById(id); if(el) el.textContent=txt;};
    var draw=function(){
      var m=M[st.mat];
      set("cfgMat",m[0]);
      set("cfgSum",m[0]+" · "+st.area+" м²");
      set("cfgEx","Дополнительно: "+(st.extras.length?st.extras.join(", "):"только монтаж сайдинга"));
      $$("#cfg .sw button").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-m")===st.mat); });
    };
    $$("#cfg .sw button").forEach(function(b){
      b.addEventListener("click",function(){ st.mat=b.getAttribute("data-m"); draw(); });
    });
    var rg=$("#cfgRange");
    if(rg) rg.addEventListener("input",function(){ st.area=parseInt(rg.value,10); draw(); });
    $$("#cfg input[type=checkbox]").forEach(function(c){
      c.addEventListener("change",function(){
        var v=c.getAttribute("data-x");
        if(c.checked){ if(st.extras.indexOf(v)<0) st.extras.push(v); }
        else { st.extras=st.extras.filter(function(x){return x!==v}); }
        draw();
      });
    });
    draw();
    var go=$("#cfgGo");
    if(go) go.addEventListener("click",function(){
      var t=["Заявка с сайта — Кровля Сервис, монтаж сайдинга.",
        "Материал: "+M[st.mat][0],
        "Площадь фасада: "+st.area+" м²",
        "Дополнительно: "+(st.extras.length?st.extras.join(", "):"нет"),
        "Адрес объекта: ",
        "Нужен выезд замерщика."].join("\n");
      window.open("https://wa.me/375296341326?text="+encodeURIComponent(t),"_blank");
    });
  }

  /* форма */
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.querySelector("[name="+n+"]");return el?el.value.trim():""};
      var lines=["Заявка с сайта — Кровля Сервис, монтаж сайдинга.",
        "Имя: "+(g("name")||"—"),
        "Телефон: "+(g("phone")||"—")];
      if(g("service")) lines.push("Что нужно: "+g("service"));
      if(g("area")) lines.push("Площадь: "+g("area"));
      if(g("place")) lines.push("Адрес объекта: "+g("place"));
      if(g("msg")) lines.push("Комментарий: "+g("msg"));
      window.open("https://wa.me/375296341326?text="+encodeURIComponent(lines.join("\n")),"_blank");
      var ok=f.querySelector(".form__ok");
      if(ok) ok.style.display="block";
    });
  });
})();
