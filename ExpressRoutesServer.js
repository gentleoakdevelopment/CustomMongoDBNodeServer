 let express = require('express');
 // let connect = require('connect');
let twig = require('twig');
 let bodyParser = require('body-parser');
 let path = require('path');
 let http = require('http')
 
 let multer = require('multer');
 let session = require('express-session');
 // let redirect = require('./utility/redirect-with-params.js');

 let auth = require('./utility/auth.js');

 let usersModel = require('./model/users');

 let ensureCredentials = require('connect-ensure-login');

 const req = require('express/lib/request');
 const res = require('express/lib/response');
 const { application } = require('express');

 var indexRouter = require('./routes/index');
 var signinRouter = require('./routes/signin')
 var dashBoardRouter = require('./routes/dashboard')

 let app = express();
 let port = 3000;
 
 app.set('views', path.join(__dirname, 'views'));
 app.set('view engine', 'twig');

 app.use(bodyParser.raw()); //access to raw request parameters
 app.use(bodyParser.json()); //access to json-formatted request parameters
 app.use(bodyParser.urlencoded({ extended: true})); //access to x-www-form-urlencoded parameter

 let sessionIDs = {};

//  function checkAuthorization(req, res, next) {
//     let thisSession = "";

//     console.log(req.body.sessionID);
//     console.log(req.sessionID);

//     try {
//         if(req.body.sessionID) {
//             for (var session in sessionIDs) {
//                 if(req.body.sessionID ==  sessionIDs[session]) {
//                     thisSession = sessionIDs[session];
//                     return thisSession;
//                 }
//             }
//         } else {
//             console.log("Not Authorized: Redirecting to Login Page.");
//             console.log(success);
//             res.redirect('/');
//         }
//     } catch(error) {
//         console.log("Error: You are not logged-in.  Please login.");
//         res.redirect('/');
//     }
// }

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
 
 app.use('/', indexRouter);
 app.use('/signin', signinRouter);
 app.use('/dashboard', dashBoardRouter);

 let server = http.createServer(app);

 server.listen(port, () => {
     console.log("Hello Word Express App listening at http://localhost:" +  port);
 })