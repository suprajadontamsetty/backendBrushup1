const express=require('express');
const app=express();

const path=require('path');

//app.use():
//it is middleware.Middleware runs before your route handlers.It prepares the request (req) so you can use it easily

app.use(express.json());     //“If the client sends JSON data, convert it into a JavaScript object.”
app.use(express.urlencoded({extended:true})); //these two lines help us to use form data and all

app.use(express.static(path.join(__dirname,'public'))); //all static files(images, videos,etc.)to get them got public folder is what this line means
app.set('view engine','ejs'); //this is setting up ejs. we can render ejs pages

app.get("/", function(req,res){
    res.render("index");
});     //basic route, this index page is found in views folder (index.ejs) and everything written in index.ejs will be visible in frontend

//creating dynamic routing,(:) makes the route dynamic.in place of username the dynamic names come when we search for particular thing 
app.get("/profile/:username", function(req,res){
     //req.params is whatever thing which has colon before it.
    res.send(`welcome, ${req.params.username}`); // this will give welcome supraja or whatever
});

//two dynamic things in a route
app.get("/author/:username/:age", function(req,res){
    res.send(`welcome,${req.params.username} of age ${req.params.age}`);
})


app.listen(3000,function(){
    console.log("its running")
})          //app.listen() starts your server and tells it to listen for incoming requests.