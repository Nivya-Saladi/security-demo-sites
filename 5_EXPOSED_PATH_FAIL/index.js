const express=require("express");
const path=require("path");
const app=express();
app.use((req,res,next)=>{
res.setHeader("Content-Security-Policy","default-src 'self'");res.setHeader("Strict-Transport-Security","max-age=31536000; includeSubDomains");res.setHeader("X-Frame-Options","DENY");res.setHeader("X-Content-Type-Options","nosniff");
next();
});app.use(express.static(path.join(__dirname), {
    dotfiles: "allow"
}));
app.listen(process.env.PORT||3000,()=>console.log("Running"));
