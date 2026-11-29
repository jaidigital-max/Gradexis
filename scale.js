// Shared by the calculator pages: helpers, grading-scale editor state/UI, course row markup.
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const fmt=n=>String(+Number(n).toFixed(2));
const Scale=(function(){
  const $=id=>document.getElementById(id);
  const PRESETS={"4.0":[["A",4],["B",3],["C",2],["D",1],["F",0]],"5.0":[["A",5],["B",4],["C",3],["D",2],["E",1],["F",0]]};
  const clone=a=>a.map(x=>x.slice());
  let scale=clone(PRESETS["4.0"]);const subs=[];
  const notify=()=>subs.forEach(f=>f());
  function obj(){const o={};scale.forEach(([g,p])=>{const k=String(g).trim();if(k&&p!==""&&Number.isFinite(Number(p)))o[k]=Number(p)});return o}
  function render(){
    $("scaleRows").innerHTML=scale.map((s,i)=>'<div class="srow" data-i="'+i+'"><input data-s="0" maxlength="4" value="'+esc(s[0])+'" aria-label="Grade letter"><input data-s="1" type="number" min="0" step="0.01" value="'+esc(s[1])+'" aria-label="Grade point"><button class="x" type="button" data-sdel aria-label="Remove grade">✕</button></div>').join("");
  }
  $("scaleRows").addEventListener("input",e=>{
    const j=e.target.dataset.s,i=e.target.closest(".srow")?.dataset.i;
    if(j===undefined)return;
    scale[i][j]=e.target.value;$("preset").value="custom";
  });
  $("scaleRows").addEventListener("change",notify);
  $("scaleRows").addEventListener("click",e=>{
    if(!e.target.closest("[data-sdel]"))return;
    scale.splice(+e.target.closest(".srow").dataset.i,1);$("preset").value="custom";render();notify();
  });
  $("addGrade").onclick=()=>{scale.push(["",0]);$("preset").value="custom";render()};
  $("preset").onchange=e=>{if(e.target.value!=="custom"){scale=clone(PRESETS[e.target.value]);render()}notify()};
  render();
  return{
    obj,onChange:f=>subs.push(f),
    validate(){const e=Engine.validateScale(scale);$("scaleErr").textContent=e.join(" ");if(e.length)$("scaleBox").open=true;return e},
    courseRow(c,errId){
      const opts='<option value="">Grade</option>'+scale.filter(s=>String(s[0]).trim()).map(s=>'<option'+(s[0]===c.grade?' selected':'')+'>'+esc(s[0])+'</option>').join("");
      return '<input data-f="code" placeholder="Code" aria-label="Course code" value="'+esc(c.code)+'"><input data-f="title" class="ct" placeholder="Course title" aria-label="Course title" value="'+esc(c.title)+'"><input data-f="credits" type="number" min="0" max="30" step="0.5" inputmode="decimal" placeholder="Units" aria-label="Credit units" value="'+esc(c.credits)+'"><select data-f="grade" aria-label="Grade">'+opts+'</select><button class="x" type="button" data-del aria-label="Remove course">✕</button><p class="err" id="'+errId+'" role="alert"></p>';
    }
  };
})();