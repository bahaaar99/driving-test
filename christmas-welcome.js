(function(){
  "use strict";
  var now=new Date(),month=now.getMonth()+1,day=now.getDate();
  if(!((month===12 && day>=20)||(month===1 && day<=5)))return;
  if(document.getElementById("santa-christmas"))return;
  var previousFocus=document.activeElement;
  var root=document.createElement("div");
  root.id="santa-christmas";
  root.setAttribute("role","dialog");
  root.setAttribute("aria-modal","true");
  root.setAttribute("aria-label","Christmas surprise from Bahar");
  root.innerHTML="<div class=\"stage\" aria-label=\"Santa flies over a Christmas tree in falling snow, drops presents, and reveals Bahar's greeting\">\n<div class=\"moon\" aria-hidden=\"true\"></div>\n<div class=\"flight\" aria-hidden=\"true\"><div class=\"trail\"></div><span class=\"santa\">🛷<b>🎅</b></span><i class=\"reins\"></i><span class=\"deer\">🦌</span><span class=\"deer\">🦌</span></div>\n<div class=\"parcel\" style=\"--left:14%;--size:47px;--delay:1.35s;--landing:83%;--tilt:-8deg;--color:#bc365b\"><div class=\"box\"></div><div class=\"lid\"></div><div class=\"bow\"></div></div>\n<div class=\"parcel\" style=\"--left:33%;--size:51px;--delay:2s;--landing:86%;--tilt:6deg;--color:#159579\"><div class=\"box\"></div><div class=\"lid\"></div><div class=\"bow\"></div></div>\n<div class=\"parcel\" style=\"--left:67%;--size:55px;--delay:2.55s;--landing:82%;--tilt:8deg;--color:#7940b9\"><div class=\"box\"></div><div class=\"lid\"></div><div class=\"bow\"></div></div>\n<div class=\"parcel\" style=\"--left:81%;--size:44px;--delay:3.1s;--landing:86%;--tilt:10deg;--color:#d58b23\"><div class=\"box\"></div><div class=\"lid\"></div><div class=\"bow\"></div></div>\n<div class=\"parcel special\" style=\"--left:46%;--size:72px;--delay:3.55s;--landing:81%;--tilt:0deg;--color:#cc3158\"><div class=\"box\"></div><div class=\"lid\"></div><div class=\"bow\"></div></div>\n<div class=\"burst\" aria-hidden=\"true\"></div>\n<div class=\"greeting\" aria-live=\"polite\">\n<div class=\"star\">✦ ✧ ✦</div>\n<div class=\"intro\">Santa has a special delivery for you!</div>\n<h2>Merry Christmas!</h2>\n<p class=\"wish\">Wishing you a Christmas full of joy and a road ahead full of happiness and success.</p>\n<div class=\"signature\">With love, Bahar ❤️</div>\n</div>\n</div>\n<div class=\"controls\"><button type=\"button\">Continue to Driving-t →</button></div>";
  document.body.appendChild(root);
  var stage=root.querySelector(".stage"), closeButton=root.querySelector("button");
  var oldOverflow=document.body.style.overflow;
  document.body.style.overflow="hidden";
  for(var i=0;i<42;i++){
    var flake=document.createElement("span");
    flake.className="snow";
    flake.textContent=i%4?"•":"❄";
    flake.setAttribute("aria-hidden","true");
    flake.style.left=((i*43.91)%100)+"%";
    flake.style.fontSize=(6+(i*7)%15)+"px";
    flake.style.opacity=.43+(i%6)*.1;
    flake.style.animationDuration=(4.5+(i%7)*.7)+"s";
    flake.style.animationDelay=-(i%13)*.6+"s";
    stage.appendChild(flake);
  }
  var timer,closed=false;
  function onKey(e){if(e.key==="Escape")dismiss();else if(e.key==="Tab"){e.preventDefault();closeButton.focus();}}
  function dismiss(){
    if(closed)return;
    closed=true;
    clearTimeout(timer);
    root.classList.add("sc-closing");
    document.removeEventListener("keydown",onKey);
    document.body.style.overflow=oldOverflow;
    setTimeout(function(){root.remove();if(previousFocus&&previousFocus!==document.body&&previousFocus.focus)previousFocus.focus()},420);
  }
  closeButton.addEventListener("click",dismiss);
  document.addEventListener("keydown",onKey);
  closeButton.focus({preventScroll:true});
  timer=setTimeout(dismiss,11000);
})();
