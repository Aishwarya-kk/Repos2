const express=require("express");
const app=express();
const port=8080;
const path=require("path");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));


app.listen(port,()=>{
    console.log(`port is listining ${port}`);
});

app.get("/resume",(req,res)=>{
    res.render("frontpage.ejs");
});

app.get("/resume/second",(req,res)=>{
    res.render("second.ejs");
})

app.get("/resume/third", (req,res)=>{
   let{name,email,password}=req.query;
  res.render("third.ejs",{name,email,password});
});


app.post("resume/third",(req,res)=>{
let{name,email,password}=req.body;
res.render("third.ejs",{name,email,password});
});



app.get("/resume/from",(req,res)=>{
    res.render("build.ejs");
});



app.post("/resume/from",(req,res)=>{
let{firstname,lastname,email,number,link,professional,degree,passing,cgpa,project,desc,tech,git,skill,course,location,lang,soft,tool,db,flt,area,cer,de,cre,cd,a,b,c,d,e,f,h,g,l,i,j,k}=req.body;
res.send("sent");
});

app.get("/resume/next",(req,res)=>{
    let{firstname,lastname,email,number,link,professional,degree,passing,cgpa,project,desc,tech,git,skill,course,location,lang,soft,tool,db,flt,area,cer,de,cre,cd,a,b,c,d,e,h,f,g,k,l,i,j}=req.query;
    res.render("generate.ejs",{firstname,lastname,email,number,link,professional,degree,passing,cgpa,project,desc,tech,git,skill,course,location,lang,soft,tool,db,flt,area,cer,de,cre,cd,a,b,c,d,h,e,f,g,k,l,j,i});
});

app.get("/download", (req, res) => {
  res.render("generate", {}, (err, html) => {
    if (err) return res.send(err);

    pdf.create(html).toStream((err, stream) => {
      if (err) return res.send(err);
      res.setHeader('Content-type', 'application/pdf');
      stream.pipe(res);
    });
  });
});
