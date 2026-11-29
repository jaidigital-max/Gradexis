(function(){
const E=Engine,$=id=>document.getElementById(id);
let nid=0;
const mk=()=>({id:++nid,code:"",title:"",credits:"",grade:""});
let courses=[mk(),mk(),mk()];
function renderCourses(){$("courses").innerHTML=courses.map((c,i)=>'<div class="crow" data-i="'+i+'">'+Scale.courseRow(c,"err"+i)+'</div>').join("")}
function clearResult(msg){$("result").innerHTML='<p class="note">'+esc(msg||"Enter your courses and press Calculate GPA.")+'</p>'}
Scale.onChange(()=>{renderCourses();clearResult()});
$("courses").addEventListener("input",e=>{
  const f=e.target.dataset.f,i=e.target.closest(".crow")?.dataset.i;
  if(f&&i!==undefined)courses[i][f]=e.target.value;
});
$("courses").addEventListener("click",e=>{
  if(!e.target.closest("[data-del]"))return;
  courses.splice(+e.target.closest(".crow").dataset.i,1);
  if(!courses.length)courses.push(mk());
  renderCourses();
});
$("addCourse").onclick=()=>{courses.push(mk());renderCourses()};
$("resetBtn").onclick=()=>{courses=[mk(),mk(),mk()];renderCourses();clearResult()};
$("calcBtn").onclick=()=>{
  document.querySelectorAll(".err").forEach(x=>x.textContent="");
  if(Scale.validate().length){clearResult("Fix the grading scale first.");return}
  const r=E.calculate(courses,Scale.obj());
  if(!r.ok){
    r.errors.forEach(x=>{if(x.index>=0)$("err"+x.index).textContent=x.message});
    clearResult(r.errors.some(x=>x.index<0)?r.errors[0].message:"Fix the highlighted courses.");return;
  }
  $("result").innerHTML='<div class="out"><span>Semester GPA</span><strong>'+r.gpa.toFixed(2)+'</strong></div>'
   +'<p class="note">GPA = '+fmt(r.totalQuality)+' quality points ÷ '+fmt(r.totalCredits)+' credit units</p>'
   +'<div class="tw"><table><thead><tr><th>Course</th><th>Units</th><th>Grade</th><th>Point</th><th>Quality points</th></tr></thead><tbody>'
   +r.rows.map(x=>'<tr><td>'+esc(x.code||("Course "+(x.index+1)))+(x.title?'<br><small>'+esc(x.title)+'</small>':'')+'</td><td>'+fmt(x.credits)+'</td><td>'+esc(x.grade)+'</td><td>'+fmt(x.point)+'</td><td>'+fmt(x.credits)+' × '+fmt(x.point)+' = '+fmt(x.quality)+'</td></tr>').join("")
   +'</tbody><tfoot><tr><td>Total</td><td>'+fmt(r.totalCredits)+'</td><td></td><td></td><td>'+fmt(r.totalQuality)+'</td></tr></tfoot></table></div>';
};
renderCourses();clearResult();
})();