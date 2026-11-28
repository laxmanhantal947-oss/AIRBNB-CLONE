const express = require('express') ;
const router = express.Router();
const User = require('../models/user.js');
const wrapAsync = require('../utils/wrapAsync.js');
const passport = require('passport');
const {isLoggedIn} = require('../middleware.js');
const passportLocalMongoose = require('passport-local-mongoose');
const {saveRedirectUrl} = require('../middleware.js');

const usersControllers = require('../controllers/users.js');

router.route('/signUp')
.get(usersControllers.getSignUpForm)
.post(wrapAsync(usersControllers.signUp));


router.route('/login')
.get(usersControllers.logInForm)
.post(
    saveRedirectUrl,
    passport.authenticate('local', {
        failureRedirect: '/login',
        failureFlash: true
    }),
    usersControllers.logIn
);

router.get('/logout',usersControllers.logOut);

module.exports = router ;