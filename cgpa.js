(function(){
const E=Engine,$=id=>document.getElementById(id);
let nid=0,sid=0;
const mk=()=>({id:++nid,code:"",title:"",credits:"",grade:""});
const mkSem=()=>({name:"Semester "+(++sid),courses:[mk(),mk(),mk()]});
let sems=[mkSem()];
function render(){
  $("semesters").innerHTML=sems.map((s,si)=>'<div class="card sem" data-s="'+si+'"><div class="semhead"><input data-sname aria-label="Semester name" value="'+esc(s.name)+'"><button class="btn btn-s btn-sm" type="button" data-delsem>Remove semester</button></div><p class="err" id="serr'+si+'" role="alert"></p>'
   +s.courses.map((c,i)=>'<div class="crow" data-i="'+i+'">'+Scale.courseRow(c,"err"+si+"_"+i)+'</div>').join("")
   +'<button class="btn btn-s btn-sm" type="button" data-addc>+ Add course</button></div>').join("");
}
function clear(msg){$("result").innerHTML='<p class="note">'+esc(msg||"Add your semesters and press Calculate CGPA.")+'</p>'}
Scale.onChange(()=>{render();clear()});
$("semesters").addEventListener("input",e=>{
  const sem=e.target.closest(".sem");if(!sem)return;const si=+sem.dataset.s;
  if(e.target.dataset.sname!==undefined){sems[si].name=e.target.value;return}
  const row=e.target.closest(".crow"),f=e.target.dataset.f;
  if(row&&f)sems[si].courses[+row.dataset.i][f]=e.target.value;
});
$("semesters").addEventListener("click",e=>{
  const sem=e.target.closest(".sem");if(!sem)return;const si=+sem.dataset.s,t=e.target;
  if(t.closest("[data-del]")){const s=sems[si];s.courses.splice(+t.closest(".crow").dataset.i,1);if(!s.courses.length)s.courses.push(mk())}
  else if(t.closest("[data-addc]"))sems[si].courses.push(mk());
  else if(t.closest("[data-delsem]"))sems.splice(si,1);
  else return;
  render();
});
$("addSem").onclick=()=>{sems.push(mkSem());render()};
$("resetBtn").onclick=()=>{sid=0;sems=[mkSem()];render();clear()};
$("calcBtn").onclick=()=>{
  document.querySelectorAll(".err").forEach(x=>x.textContent="");
  if(Scale.validate().length){clear("Fix the grading scale first.");return}
  const sc=Scale.obj(),r=E.cgpa(sems,sc);
  if(!r.ok){
    r.errors.forEach(x=>{const el=x.index>=0?$("err"+x.semester+"_"+x.index):$("serr"+x.semester);if(el)el.textContent=x.message});
    clear(r.errors.some(x=>x.semester<0)?r.errors[0].message:"Fix the highlighted fields.");return;
  }
  const max=Math.max(1e-9,...Object.values(sc)),best=r.semesters[r.bestIndex];
  $("result").innerHTML='<div class="stats"><div><span>CGPA</span><strong>'+r.cgpa.toFixed(2)+'</strong></div><div><span>Credit units</span><strong>'+fmt(r.totalCredits)+'</strong></div><div><span>Semesters</span><strong>'+r.semesters.length+'</strong></div><div><span>Best semester</span><strong>'+esc(best.name)+' ('+best.gpa.toFixed(2)+')</strong></div></div>'
   +'<p class="note">CGPA = '+fmt(r.totalQuality)+' quality points ÷ '+fmt(r.totalCredits)+' credit units: total points over total credits, not an average of semester GPAs.</p>'
   +'<div class="tw"><table><thead><tr><th>Semester</th><th>GPA</th><th>Units</th><th>Cumulative units</th><th>CGPA after</th><th>Progression</th></tr></thead><tbody>'
   +r.semesters.map(s=>'<tr><td>'+esc(s.name)+'</td><td>'+s.gpa.toFixed(2)+'</td><td>'+fmt(s.credits)+'</td><td>'+fmt(s.cumCredits)+'</td><td>'+s.cgpa.toFixed(2)+'</td><td><div class="bar" role="img" aria-label="CGPA '+s.cgpa.toFixed(2)+'"><i style="width:'+Math.min(100,s.cgpa/max*100).toFixed(1)+'%"></i></div></td></tr>').join("")
   +'</tbody></table></div>';
};
render();clear();
})();