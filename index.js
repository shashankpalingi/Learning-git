const express=require('express');
const app=express();


// function isOfAgeMiddleware(req,res,next){
//     const age=req.query.age;
//     if(age>=14){
//         next();
//     }else{
//         res.json({
//             msg:"sry ur not of age yet"
//         })
//     }
// }
// app.use(isOfAgeMiddleware)

let cntReq=0;
app.use(function(req,res,next){
    cntReq=cntReq+1;
    next();
})

app.get('/ride1',function(req,res){
        res.json({
            msg: "ride1",
        })    
})

app.get('/ride2',function(req,res){
        res.json({
            msg: "ride2",
        })        
})

app.get('/response',function(req,res){
    res.json({cntReq});
})
app.listen(3000);