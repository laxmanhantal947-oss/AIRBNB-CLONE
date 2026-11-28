const express = require('express') ;
const app = express();
const cookieparser = require('cookie-parser');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');

const sessionOption = {
    secret : 'radomCode101',
    resave : false ,
    saveUninitialized : true 
};

app.use(cookieparser('sectercode'));
app.use(session(sessionOption));
app.use(flash());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use((req,res,next) => {
    res.locals.successMsg = req.flash('msg');
    res.locals.errMsg = req.flash('errMsg');
    next();
})

app.get('/register',(req,res) => {
    let {name = "randomName"} = req.query ;
    req.session.name = name ;
    if (name === "randomName"){
        req.flash("errMsg","name requires for registration.")
    } else {
        req.flash('msg','user regigstered successfully.');
    }
    res.redirect('/hello');
}) ;
app.get('/hello',(req,res) => {
     res.render('index.ejs', { 
        name: req.session.name
    });
    
})

app.listen(3000,() => {
    console.log('app is listening on port 3000' );
});