const User = require('../models/user');

module.exports.getSignUpForm = async (req,res) => {
    res.render('users/signUp.ejs') ;
};

module.exports.signUp = async(req,res) => {
    try {
    let {username,email,password} = req.body;
    let newUser = new User({username,email});
    let registeredUser = await User.register(newUser,password);
    req.logIn(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect('/listings');
        });
    } catch(e) {
        req.flash('errMsg',e.message);
        res.redirect("/signUp");
    }
   

};

module.exports.logInForm = (req,res) => {
    res.render('users/login.ejs');
};

module.exports.logIn = (req, res, next) => {
        req.flash('success', 'Welcome back to Wanderlust!');

        const redirectUrl = res.locals.redirectUrl || '/listings';

        delete req.session.redirectUrl;

        req.session.save((err) => {
            if (err) {
                return next(err);
            }

            res.redirect(redirectUrl);
        });
    };

    module.exports.logOut = (req,res,next) => {
    req.logout((err) => {
        if (err) {
            next(err)
        } else {
            res.redirect('/listings');
        }
})
};