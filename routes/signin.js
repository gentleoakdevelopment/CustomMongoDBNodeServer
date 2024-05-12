var express = require('express');
var router = express.Router();

function requireAuth(req, res, next) {
    //prev usersModel.getUser
    console.log(req.body.username);
    console.log(req.body.password);
    console.log(req.body);
    usersModel.checkPassword(req.body.username, req.body.password).then(success => {
        console.log(success);
        if (success !== null && success !== undefined && success.valid) {
        //     app.set("sessionID", usersModel.setSessionID(success.username));
            let sessionID = usersModel.setSessionID(success.username)
            sessionIDs[sessionID] = success.username;
            res.locals.sessionID = sessionID;
            // app.set("loggedin.username", success.username);
            // app.set("loggedin.password", req.body.password);
            console.log("Authenticated");
            console.log(success);
            next();
        } else {
            console.log("Not Authenticated: ");
            console.log(success);
            res.redirect('/');
        }
    }).catch(err => {
        console.log("Error: Incorrect Username or Password.");
        res.redirect('/');
    });
};


router.post('/signin', requireAuth, function(req, res, next) {
    res.render('index', { sessionID: res.locals.sessionID});
})

module.exports = router;