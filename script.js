const scale5={A:5,B:4,C:3,D:2,E:1,F:0};
const rows=[["Course 1",3,"A"],["Course 2",2,"B"],["Course 3",3,"C"]];
const demo=document.getElementById("demo"),out=document.getElementById("demoGpa");
rows.forEach((r,i)=>{
  const d=document.createElement("div");d.className="row";
  d.innerHTML='<span>'+r[0]+'</span><input type="number" min="0" max="12" step="1" value="'+r[1]+'" aria-label="Credits for '+r[0]+'"><select aria-label="Grade for '+r[0]+'">'+Object.keys(scale5).map(g=>'<option'+(g===r[2]?' selected':'')+'>'+g+'</option>').join("")+'</select>';
  demo.appendChild(d);
});
function calc(){
  const list=[...demo.querySelectorAll(".row")].map(r=>({credits:parseFloat(r.querySelector("input").value),point:scale5[r.querySelector("select").value]}));
  out.textContent=Engine.gpa(list).gpa.toFixed(2);
}
demo.addEventListener("input",calc);calc();

const feats=[["GPA Calculator","Add courses and see semester GPA with a full breakdown.","M4 6h16M4 12h16M4 18h10"],["CGPA Calculator","Combine semesters into one cumulative result.","M3 20V10m6 10V4m6 16v-7m6 7V8"],["What-If Calculator","Find the GPA you need to reach your target.","M12 3v3m0 12v3M3 12h3m12 0h3M12 8a4 4 0 100 8 4 4 0 000-8z"],["Academic Analytics","Charts that show how your grades are trending.","M3 17l6-6 4 4 8-8"],["Academic History","Every semester and course in one searchable list.","M12 7v5l3 2M21 12a9 9 0 11-3-6.7"],["Cloud Synchronization","Pick up on any device with your saved records.","M7 18a4 4 0 010-8 5 5 0 019.5-1A4.5 4.5 0 0117 18z"]];
document.getElementById("featgrid").innerHTML=feats.map(f=>'<div class="card"><div class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+f[2]+'"/></svg></div><h3>'+f[0]+'</h3><p>'+f[1]+'</p></div>').join("");