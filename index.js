const express=require('express');
const app=express();
const path=require('path');
const fs=require('fs');

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

app.get('/',function(req,res){
    fs.readdir(`./files/`, function(err,files){
         res.render("index",{files:files});
    })
    
})

app.get('/file/:filename',function(req,res){
    fs.readFile(`./files/${req.params.filename}`, "utf-8",function(err,filedata){
          res.render('show',{filename:req.params.filename, filedata:filedata});
    })
    
})


app.get('/edit/:filename',function(req,res){
   res.render('edit',{filename:req.params.filename});
    
})


app.post('/edit/:filename',function(req,res){
    fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new}`, function(err){
        res.redirect("/");
    })
   
    
})


app.post('/create',function(req,res){
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function(err){
         res.redirect("/");
    }) // .split('').join('')=>this will first dplit them into array where ever there are spaces and next .join will join them all and give us a string
    
})

app.listen(3000);