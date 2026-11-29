const menu=document.getElementById("menu"),links=document.getElementById("links");
menu.onclick=()=>{const o=links.classList.toggle("open");menu.setAttribute("aria-expanded",o)};
links.addEventListener("click",e=>{if(e.target.closest("a"))links.classList.remove("open")});
document.getElementById("theme").onclick=()=>{
  const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
  r.dataset.theme=dark?"light":"dark";
};