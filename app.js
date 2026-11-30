if (process.env.NODE_ENV != 'production') {
      require('dotenv').config() ;
};

const express = require('express');
const mongoose = require('mongoose');
const sharp = require('sharp');
const streamifier = require('streamifier');
const flash = require('connect-flash');
const path = require('path');
const fs = require('fs');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;

const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const app = express();
const listingRouter = require('./routes/listing.js');
const reviewRouter = require('./routes/review.js');
const userRouter = require('./routes/user.js');
const ExpressError = require('./utils/expressError.js');


const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


const dburl = process.env.ATLAS_URL ;
async function main() {
    await mongoose.connect(dburl);
    console.log("MongoDB connected successfully.");

    app.listen(process.env.PORT || 4000, () => {
        console.log("App is listening.");
    });
}

main().catch((err) => {
    console.error("MongoDB connection failed:", err);
});

main().catch((err) => {
    console.error("MongoDB connection failed:", err);
});
const sessionOption = {
    store: MongoStore.create({
        mongoUrl: dburl,
        crypto: {
            secret: process.env.SECRET
        },
        touchAfter: 24 * 3600 
    }),
    secret : process.env.SECRET,
    resave : false ,
    saveUninitialized : true ,
    cookie : {
        maxAge : 3 * 24 * 60 * 60 * 1000,
        httpOnly : true
    }
};

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.json());

app.use(session(sessionOption));
app.use(flash());


passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {

    res.locals.successMsg = req.flash('success');
    res.locals.errMsg = req.flash('errMsg');
    res.locals.currUser = req.user || null;

    next();
});

app.use(express.static(path.join(__dirname, 'public')));

main().then((res) => {
    console.log("connected successfull.");
}).catch((err) => {
    console.log("some error ocuured.");
})

async function main() {
         await mongoose.connect(dburl);
     }
app.get('/', (req, res) => {
    res.redirect('/listings');
});

app.use('/listings',listingRouter);
app.use('/listings/:id/review',reviewRouter);
app.use('/',userRouter);



app.all(/(.*)/, (req, res, next) => {
    next(new ExpressError(404, 'page not found!'));
});
app.use((err,req,res,next) => {
    if (res.headersSent) {
        return next(err);
    }
    let {status=500,message='something went wrong.'} = err ;
    res.status(status).render('err.ejs',{message});
});

app.listen(4000,() => {
   console.log("app is listening to port 4000.");
})