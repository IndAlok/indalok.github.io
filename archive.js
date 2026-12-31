const root = document.documentElement;
const mode = document.querySelector("#archive-theme");
const motion = document.querySelector("#archive-motion");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const scene = document.querySelector(".archive-art");
function save(key, value) {
  try { localStorage.setItem("indalok-"+key, value) } catch { /* storage disabled */ }
}
function sync() {
  mode.textContent = root.dataset.theme === "light" ? "night" : "day";
  motion.textContent = root.hasAttribute("data-paused") ? "play" : "pause";
  motion.hidden = reduced.matches;
}
mode.hidden=false;
mode.onclick = () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  save("theme",root.dataset.theme);
  sync();
};
motion.onclick = () => {
  save("paused",String(root.toggleAttribute("data-paused")));
  sync();
};
reduced.addEventListener("change",sync);
sync();
scene.hidden=false;
scene.onclick=()=>scene.setAttribute("aria-pressed",String(scene.getAttribute("aria-pressed") !== "true"));
scene.onpointermove=e=>{
  if(reduced.matches||root.hasAttribute("data-paused"))return;
  const box=scene.getBoundingClientRect();
  scene.style.setProperty("--pan",((e.clientX-box.left)/box.width-.5)*20+"px");
};
scene.onpointerleave=()=>scene.style.setProperty("--pan","0px");
const bar=document.querySelector("#archive-progress");
function progress(){
  bar.style.transform="scaleX("+scrollY/Math.max(1,root.scrollHeight-innerHeight)+")";
}
addEventListener("scroll",progress,{passive:true});
progress();
