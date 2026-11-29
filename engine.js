// Gradexis calculation engine: no DOM access, reusable in React Native
const Engine={
  gpa(courses){let c=0,q=0;for(const x of courses){if(!(x.credits>0))continue;c+=x.credits;q+=x.credits*x.point}return c?{credits:c,quality:q,gpa:q/c}:{credits:0,quality:0,gpa:0}}
,
  validateScale(entries){
    const errs=[],seen=new Set();
    entries.forEach(([g,p],i)=>{
      const k=String(g).trim();
      if(!k)errs.push("Grade letter "+(i+1)+" is empty.");
      else if(seen.has(k.toUpperCase()))errs.push('Duplicate grade "'+k+'".');
      seen.add(k.toUpperCase());
      if(p===""||!Number.isFinite(Number(p))||Number(p)<0)errs.push('Grade point for "'+(k||i+1)+'" must be 0 or more.');
    });
    return errs;
  },
  // scale: { letter: gradePoint }. Blank rows are ignored; partly filled rows are errors.
  calculate(courses,scale){
    const errors=[],rows=[];let c=0,q=0;
    courses.forEach((x,i)=>{
      const blank=!String(x.code||"").trim()&&!String(x.title||"").trim()&&x.credits===""&&!x.grade;
      if(blank)return;
      const cr=Number(x.credits);
      if(x.credits===""||!Number.isFinite(cr)||cr<=0||cr>30){errors.push({index:i,message:"Enter credit units above 0 and up to 30."});return}
      if(!x.grade||!Object.prototype.hasOwnProperty.call(scale,x.grade)){errors.push({index:i,message:"Select a grade."});return}
      const p=scale[x.grade],qp=cr*p;c+=cr;q+=qp;
      rows.push({index:i,code:x.code,title:x.title,credits:cr,grade:x.grade,point:p,quality:qp});
    });
    if(!errors.length&&!rows.length)errors.push({index:-1,message:"Add at least one course."});
    return{ok:!errors.length,errors,rows,totalCredits:c,totalQuality:q,gpa:c?q/c:0};
  },
  // Cumulative: total quality points over total credits across semesters (never an average of GPAs).
  cgpa(semesters,scale){
    const errors=[],out=[];let cc=0,cq=0;
    semesters.forEach((s,si)=>{
      const r=Engine.calculate(s.courses,scale);
      if(!r.ok){r.errors.forEach(x=>errors.push({semester:si,index:x.index,message:x.message}));return}
      cc+=r.totalCredits;cq+=r.totalQuality;
      out.push({semester:si,name:s.name,gpa:r.gpa,credits:r.totalCredits,quality:r.totalQuality,cumCredits:cc,cumQuality:cq,cgpa:cq/cc,rows:r.rows});
    });
    if(!semesters.length)errors.push({semester:-1,index:-1,message:"Add at least one semester."});
    let best=-1;out.forEach((s,i)=>{if(best<0||s.gpa>out[best].gpa)best=i});
    return{ok:!errors.length,errors,semesters:out,totalCredits:cc,totalQuality:cq,cgpa:cc?cq/cc:0,bestIndex:best};
  }
};
if(typeof module!=="undefined")module.exports=Engine;