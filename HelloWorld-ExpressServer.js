 //Barebones implemenation of a Created, Read, Update/Retrieve, and Delete REST API

let express = require('express');
// let connect = require('connect');
let bodyParser = require('body-parser');
let router = express.Router();

let multer = require('multer');
let session = require('express-session');
// let redirect = require('./utility/redirect-with-params.js');
// let passport = require('passport');
let auth = require('./utility/auth.js');
// let LocalStrategy = require('passport-local');
// let custom = require('passport-custom');
let usersModel = require('./model/users');
//should be separated from this file when functionality is tested and functional
// let mongoClient = require('mongodb').MongoClient;
// let f = require('util').format;
// const CustomStrategy = custom.Strategy;
let user = "";


let ensureCredentials = require('connect-ensure-login');
// let User = require('./model/user.js'); //user data model
const req = require('express/lib/request');
const res = require('express/lib/response');
const { request } = require('http');
// // const sha256 = require('sha256');
var Hashes = require('jshashes');
// const res = require('express/lib/response');

//let upload = multer({ dest: 'uploads/'}); //not needed for Regular REST API development
let app = express();
let port = 3000;

// var server = app.listen(port);

app.use(bodyParser.raw()); //access to raw request parameters
app.use(bodyParser.json()); //access to json-formatted request parameters
app.use(bodyParser.urlencoded({ extended: true})); //access to x-www-form-urlencoded parameter

// app.set('view engine', 'ejs');

let sessionIDs = {};
// let lastRequestedURLs = {};
let guestCount = 0;
// app.use(redirect({
//     params: ['sessionID'],
//     utm: true,
//     key: 'smartRedirect'
//   }));

// app.use((req, res, next) => {
//     getUser(req.username, req.password).then(user => {
//         if (user) {
//             res.user = user;
//             next();
//         } else {
//             res.redirect('/');
//         }
//     }).catch(error => {
//         console.log("Error: Incorrect Username or Password.");
//         res.redirect('/');
//     });
// })
// app.use(express.bodyParser());
// app.use(passport.initialize());
// app.use(passport.session());
// app.use(passport.use(auth.useStrategy('local-mongo')));

function callBack(err, success) {
    if (err) {
        console.log("callback error: " + err);
        throw err;
    } else if(success) {
        console.log("callback success: " + success);
        console.log(success);
        return success;
    } else {
        console.log("There was neither err or success.");
    }
}

//invalidate expired session on auth check
function invalidatExpiredSessions(sessionIDs) {
    for(var key in sessionIDs) {
       if( (Date.now() - sessionIDs[key]) > (10 * 60 *1000) ) { //invalidate all sessions older than 30 minutes
            delete sessionIDs[key.toString()];
            // //console.log("Removed sessionID: " + key); 
       }
    }

    if (sessionIDs == undefined || sessionIDs == null) {
        sessionIDs = {};
    }
}

//TODO: add setTimeout to run invalidateExpiredSessions every minute

function checkAuthorization(req, res, next) {
    // console.log("Request Body:" + req.body);
    // console.log(req.body);
    // console.log(req.query);
    // console.log(req.body.valid);
    // console.log(req.body.username);
    // console.log(app.get("sessionID"));
    // console.log(app.get("sessionID"));
    // console.log(app.get("loggedin.username"));
    // console.log(app.get("loggedin.password"));
    let thisSession = "";

    console.log(res.locals.sessionID);
    // console.log(req.locals.sessionID);
    console.log("check authorization middle ware request: ");
    console.log("req.locals :")
    console.log(req.locals);
    console.log("check authorization middle ware request: ");
    console.log("req.body : ")
    console.log(req.body);
    console.log("check authorization middle ware response locals: ");
    console.log("res.locals : ")
    console.log(res.locals);
    console.log("res.body : ")
    console.log(res.body);
    console.log(res);

    try {
        if(res.locals.sessionID) {
            for (var session in sessionIDs) {
                if(req.body.sessionID ==  sessionIDs[session]) {
                    thisSession = sessionIDs[session];
                    return thisSession;
                }
            }
        } else {
            console.log("Not Authorized: Redirecting to Login Page.");
            console.log(success);
            res.redirect('/');
        }
    } catch(error) {
        console.log("Error: You are not logged-in.  Please login.");
        res.redirect('/');
    }
    
    // {
    //         usersModel.checkPassword(req.body.username, req.body.username).then(success => {
    //         console.log(success);
    //         if (success !== null && success !== undefined && success.valid) {
    //             sessionIDs["sessionID"] = usersModel.setSessionID(success.username);
    //             console.log("Authorized");
    //             console.log(success);
    //             // next();
    //             res.smartRedirect(302, path)
    //         } else {
    //             console.log("Not Authorized: ");
    //             console.log(success);
    //             res.redirect('/');
    //         }
    //     }).catch(err => {
    //         console.log("Error: Incorrect Username or Password.");
    //         res.redirect('/');
    //     });
    // }
}

function checkAuth(req, res, next) {
    let validSessionID = req.body.sessionID;
    // //console.log(req.body);
    // //console.log("Valid Session ID: ");
    // //console.log(validSessionID);
    let requestedRoute = "";
    if (req.body.requestedURL !== null && req.body.requestedURL !== undefined && req.body.requestedURL !== "") {
        requestedRoute = req.body.requestedURL;
    } else {
        requestedRoute = req.route.path;
    }

    if (validSessionID !== null && validSessionID !== undefined) {
        if(sessionIDs[validSessionID] !== null && sessionIDs[validSessionID] !== undefined && sessionIDs[validSessionID] !== "" ) {
            // console.log(sessionIDs);
            console.log("Valid Session");
            console.log("User is authenticated");
            // req.body.append({"path": requestedRoute});
            // lastRequestedURLs[validSessionID] = requestedRoute;
            next();
        } else {
            console.log("Not Logged-In.  Please Login.");
            redirect("/login");
        }
    }
}

function requireAuth(req, res, next) {
    //prev usersModel.getUser
    // /console.log("In Require Auth");
    // /console.log(req.body.username);
    // /console.log(req.body.password);
    // console.log(req);
    // /console.log(req.route.path);
    // /console.log(req.body);
    // //let validSessionID = req.body.sessionID;
    let validSessionID = req.query.id;
    // //console.log("Valid Session ID: ");
    // //console.log(validSessionID);
    // //console.log(req.body);
    // console.log(res.locals.sessionID);
    // console.log(res.locals.requestedURL);
    // console.log(req.sessionID);
    // console.log(req.body);
    // // //console.log(validSessionID);
    let requestedRoute = "";
    invalidatExpiredSessions(sessionIDs);
    if (req.body.requestedURL !== null && req.body.requestedURL !== undefined && req.body.requestedURL !== "") {
        requestedRoute = req.body.requestedURL;
    } else {
        requestedRoute = req.route.path;
    }

    if (validSessionID !== null && validSessionID !== undefined && 
        sessionIDs[validSessionID] !== null && sessionIDs[validSessionID] !== undefined && sessionIDs[validSessionID] !== "" && //Session Exists
        (Date.now() - sessionIDs[validSessionID]) <= (30 * 60 * 1000) ) { //Session valid for 30 minutes
            // //console.log("SessionIDs: ");
            // //console.log(sessionIDs);
            console.log("Valid Session");
            console.log("User is authenticated");
            // req.body.append({"path": requestedRoute});
            // lastRequestedURLs[validSessionID] = requestedRoute;
            next();
    } else {
        // if (validSessionID !== null && validSessionID !== undefined && 
        //     sessionIDs[validSessionID] !== null && sessionIDs[validSessionID] !== undefined && sessionIDs[validSessionID]) {// if Session Exists
        //         //invalidate the session because the session has expired
        //         delete sessionIDs[validSessionID];
        // }
        usersModel.checkPassword(req.body.username, req.body.password).then(success => {
            // //console.log(success);
            if (success !== null && success !== undefined && success.valid) {
            //     app.set("sessionID", usersModel.setSessionID(success.username));
                let startOfSession = Date.now();
                var sessionID = new Hashes.SHA512().hex(success.username + startOfSession.toString());

                // / console.log(sessionID);
                sessionIDs[sessionID.toString()] = startOfSession;
                // lastRequestedURLs[sessionID] = requestedRoute;
                // //console.log("SessionIDs: ");
                // //console.log(sessionIDs);
                req.body = {"sessionID": sessionID, "url": requestedRoute};
                res.locals.sessionID = sessionID;
                res.locals.url = requestedRoute;
                // res.append("sessionID", sessionID);
                // res.set("auth", sessionID);
                console.log("Authenticated");
                // /console.log(success);
                // //console.log("Require Auth Middle-ware response: ")
                // console.log(res.locals);
                // console.log(res.body);
                // //console.log(req.body);
                next();
                // console.log(sessionID);
                // sessionIDs[sessionID] = success.username;
                // res.locals.sessionID = sessionID;
                // res.body.sessionID = sessionID;
                // app.set("loggedin.username", success.username);
                // app.set("loggedin.password", req.body.password);
                // console.log(res);
                // console.log("Authenticated");
                // console.log(success);
                // next();
            } else {
                console.log("Not Authenticated: ");
                // /console.log(success);
                // req.body = {"path": requestedRoute};
                // lastRequestedURLs[guestCount++] = requestedRoute;
                // console.log(req);
                let loginURL = new URLSearchParams({ error: "invalid" });
                if (requestedRoute) {
                    loginURL.set("url", requestedRoute);
                }
                res.redirect(303, '/login?' + loginURL.toString());
            }
        }).catch(err => {
            console.log("Error: Incorrect Username or Password.");
            console.log(err);
            let loginURL = new URLSearchParams({ error: "invalid" });
            if (requestedRoute) {
                loginURL.set("url", requestedRoute);
            }
            res.redirect(303, '/login?' + loginURL.toString());
        });
    }

    // } else {
    //     res.render('login', {
    //         message: 'Please login to continue',
    //         messageClass: 'alert-danger'
    //     });
    // }
};

function endSession(req, res, next) {
    let validSessionID = req.query.id;
    console.log(validSessionID);

    if (validSessionID !== null && validSessionID !== undefined) {
        if(sessionIDs[validSessionID] !== null && sessionIDs[validSessionID] !== undefined && sessionIDs[validSessionID] !== "" ) {
            console.log("Invalidating Session...");
            delete sessionIDs[validSessionID]
            console.log("Session Ended");
            console.log(sessionIDs);
            next();
        }
    }
}

function useStrategy(username, password) {
    passport.use("local", new LocalStrategy(usersModel.checkPasswordCallBak(username, password, auth.callBack)));

    passport.serializeUser(auth.serializeUser(user, auth.callBack));

    passport.deserializeUser(auth.deserializeUser(user, auth.callBack))
}

function verify(username, password) {
    return auth.checkPassword(username, password);
}

function getUser(username, password) {
    return auth.checkPassword(username, password);
}

// passport.use(new LocalStrategy(usersModel.checkPassword(username, password, callBack)));
// passport.use("local", new LocalStrategy(usersModel.checkPasswordCallBack(username, password, auth.callBack)));

// passport.serializeUser(serializeUser(user, callBack));

// passport.deserializeUser(deserializeUser(user, callBack))

// auth.useStrategy();

//To initialize Local Strategy
// passport.use(new LocalStrategy ({
//     usernameField: user,
//     passwordField: password,
//     session: false
//     },
//     function(username, password, done) {
//         let dbConnection = null;

//         dbConnection = dbConnect((err, databaseConnection) => {
//             if (err) { return done(err) };
//             databaseConnection.collection('users').findOne({ username: username }, function(err, user) {
//                 if (err)    { return done(err); }
//                 if (!user)  { return done(null, false, {message: "User not found."}); }
//                 if (!user.verifyPassword(password)) { return done(null, false, {message: "Invalid Password." }); }
                
//                 return done(null, user);
//             })
//         });
//     }
// ))

//passport.serializeUser(User.serializeUser());
//passport.deserializeUser(User.deserializeUser());

app.param('id', function (req, res, next, id) {
// app.use(function(req, res, next) {
    let idValue = null;
    if (req.id) {
        console.log("URL Format: /users/:id");
        idKnown = id;
    }
    // if(req.body.id) {
    //     console.log("URL format: /users/")
    //     console.log("JSON or X-WWW-FORM-URLENCODED data");
    //     console.log("req.body.id: " + req.body.id);
    //     idValue = req.body.id;
    // } else 
    if (req.query.id) { //app.param will not be called when there is a query string in URL
        console.log("This may never be reached.")
        idValue = req.query.id;
    }
    else if(req.method !== "GET" && req.body) {
        console.log("Data submitted in RAW format");
        console.log("req.body: " + req.body);
        console.log("req.body is: ");
        for(var key in req.body) {
            console.log("   " + key + ": " + req.body[key]);
            idValue = req.body[key];
        }
    } else if(req.method !== "POST" && req.body) {
        console.log("Data submitted in X-WWW-FORM-URLENCODED data format");
        console.log("req.body: " + req.body);
        console.log("req.body is: ");
        
        for(var key in req.body) {
            console.log("param: " + key + "=> value: " + req.body[key]);
        }

        // getUser(req.body.username, req.body.password).then( user => {
        //     if (user) {
        //         res.user = user;
        //         next();
        //     }
        // }).catch(error => {
        //     console.log("Error: Incorrect Username or Password.")
        //     res.redirect('/');
        // });
        
        // passport.use(new CustomStrategy(verify(username, password, auth.callBack)));
        // passport.use(new LocalStrategy(verify(username, password, auth.callBack)));
        // useStrategy(req.body.username, req.body.password);
    }
    if (idValue !== null && idValue !== undefined) {
        console.log('CALLED ONLY ONCE with', idKnown, idValue);
    } else {
        console.log('CALLED ONLY ONCE with', idKnown);
    }    
    next();
})

app.get('/', (req, res) => {
    let requestedURL = req.query.url;
    let urlRoute = "";
    if (requestedURL !== undefined && requestedURL !== "") {
        res.redirect(307, '/login?url=' + req.query.url);
    } else {
        // /console.log(req.query.url);
        console.log("Login Page");
        // /console.log(urlRoute);
        // /console.log(req.body);
        res.redirect(307, '/login');
    }
})

app.post('/login', (req, res, next) => {
    // res.send("GET Request for HomePage: Heya, Hiya!");
    let requestedURL = req.query.url;
    if (requestedURL !== undefined && requestedURL !== "") {
        let urlRoute = "url=" + requestedURL;
    }
    // /console.log(req.query.url);
    // /console.log(req.body);
    res.sendFile(__dirname + "/login/index.html");
})    

app.get('/login', (req, res, next) => {
    // res.send("GET Request for HomePage: Heya, Hiya!");
    // TODO: send original requested URL/Path - DONE
    // /console.log(req.query.url);
    // /console.log(req.body);
    res.sendFile(__dirname + "/login/index.html");
    // next();
})

app.get('/dashboard', requireAuth, function(req, res) {
    // //console.log(req.body);
    // res.redirect(307, '/dashboard');
    res.sendFile(__dirname + "/login/views/dashboard.html");
})

app.post('/dashboard', requireAuth, (req, res) => {
    // req.redirect('/loggedin');
    // //console.log("Dashboard req.body: ");
    // //console.log(req.body);
    // console.log("Dashboard res.locals: ");
    // console.log(res.locals);
    res.sendFile(__dirname + "/login/views/dashboard.html")
    // TODO: res.render(__dirname + "/login/views/dashboard.html", {'logoutURL': 'logout/' + res.locals.sessionID});
    //res.send("Hello, you are authorized to view this page.<a href='/logout'>Log Out</a><a href='/logged-in'>Members Only</a>")
    //res.send('Hello ${req.user.username}. Your session ID is ${req.sessionID} and your session expires in ${req.session.cookie.maxAge} milliseconds.<br><br><a href="/logout">Log Out</a><a href="/logged-in">Members Only</a>');
})

app.get('/myaccount', requireAuth, function(req, res) {
    // //console.log(req.body);
    res.sendFile(__dirname + "/login/views/myaccount.html");
})

app.post('/myaccount', requireAuth, function(req, res) {
    // //console.log("MyAccount req.body: ");
    // //console.log(req.body);
    res.sendFile(__dirname + "/login/views/myaccount.html");
})

app.get('/loggedin', function (req, res) {
        res.sendFile(__dirname + '/login/views/logged-in.html');
    })

app.get('/logout', (req, res) => {
    // console.log(req.body);
    // console.log(res.locals);
    // app.set("req.sessionID", "");
    // app.set("loggedin.username", "");
    // app.set("loggedin.password", "");
    res.redirect('/');
})

app.post('/signin', requireAuth, function (req, res) {
        // //console.log("Successfully Signed-In.")
        // /console.log("All Form Values: ")
        // //console.log(req.body);
        // //console.log("Signin res.locals: ");
        // //console.log(res.locals);
        // /console.log(req.body.sessionID);
        req.sessionID = req.body.sessionID;
        let requestedURL = req.body.url;
        // //console.log(requestedURL);
        if (requestedURL !== undefined && requestedURL !== "") {
            if (requestedURL == "/signin") {
                res.redirect(307, '/dashboard?id=' + res.locals.sessionID );
            } else {
                res.redirect(307, requestedURL + '?id=' + res.locals.sessionID);
            }
        } else {
            res.redirect(307, '/dashboard?id=' + res.locals.sessionID);
        }
    })
//not needed for Regular REST API development
//Not need for Regular API Development
//Maybe useful for future servers, but the file upload needs to be sanitized
// app.get('/', (req, res, next) => {
// 	//res.send("GET Request for: Hello, World!");
//     res.write("<!DOCTYPE html><html><head><title>File Upload</title></head>");
//     res.write("<body>");
//     res.write("<form action='/upload' method='post' enctype='multipart/form-data'>");
//     res.write("<input type='file' name='fileUpload'/>");
//     res.write("<input type='submit' value='Upload File'>");
//     res.write("</form>");
//     res.write("</body>");
//     res.write ("</html>");
//     next('route');
// })

//app.param(id) ?

// app.connect('/connect/', (req, res, next, value) => {
//     res.send("Socket Connection?? =: " + value);
//     next();
// })

//Needs to be sanitized
//Handle file uploads from form encoding type "multipart/form-data"
// app.post('/upload/', upload.single('fileUpload'), function(req, res, next) {
//     console.log("Uploaded " + req.file);
// }) 

// Functional, Manual Test pass 12/30/2021
app.delete('/user/:id', (req, res, next) => {
    console.log("DELETE Router Pattern: /user/:id, Delete user id: ", req.params);
    res.send("DELETE Request for user: " + req.params.id);
    next();
})

// Functional, Manual Test pass 12/30/2021
app.delete('/user/', (req, res, next) => {
    console.log("Delete user URL Format: /user/, id: ", req.body.id);//
    res.send("DELETE Request for user: " + req.body.id);
    next();
})


// Functional, Manual Test pass 12/30/2021
app.get('/user/', (req, res, next) => {
    console.log("GET URL parameters query string");
    console.log("Get user id: ", req.query.id);
    res.send("GET Request for /user/" + req.query.id);
    next();
})

// Functional, Manual Test pass 12/30/2021
app.get('/user/:id', (req, res, next) => {
    console.log("GET Router Pattern: /user/:id")
    console.log("Get user id: ", req.params.id);
    res.send("GET Request for /user/" + req.params.id);
    next();
})

app.head('/user/:id',  (req, res, next) => {
    res.send("HEAD Request for /user/:" + req.params.id);
    next();
})

app.options('/user/:id', (req, res, next) => {
    res.send("Options Request for /users/ url has value of: " + req.params.id);
    next();
})

// Functional, Manual Test pass 12/30/2021
app.patch('/user/:id', (req, res, next) => {
    console.log("Patch Router pattern: /user/:id");
    res.send("Patch Request used for modifying specific property of this user: " + req.params.id);
    next(); //next('route');
})

// Functional, Manual Test pass 12/30/2021
app.patch('/user/', (req, res, next) => {
    console.log("PATCH URL format: /user/");
    console.log("JSON or X-WWW-FORM-URLENCODED data"); //for JSON, content-type: needs to be "application/json"
    console.log("req.body.id: " + req.body.id);
    idValue = req.body.id;
    res.send("Patch Request used for modifying specific property of this user: " + req.body.id);
    next(); //next('route');
})

// Functional, Manual Test pass 12/30/2021
app.post('/user/:id', (req, res, next) => {
    console.log("POST Router Pattern: /user/:id, req.params.id: " + req.params.id);
    idValue = req.body.id;
    res.send("POST Request to server, POST parameters are posted as: " + idValue);
    next(); //next('route' );
})

// Functional, Manual Test pass 12/30/2021
app.post('/user/', (req, res, next) => {
    console.log("URL query string format: /user/");
    console.log("JSON or X-WWW-FORM-URLENCODED data"); //for JSON, content-type: needs to be "application/json"
    console.log("req.body.id: " + req.body.id);
    idValue = req.body.id;
    res.send("POST Request to server, POST parameters are: " + idValue);
    next(); //next('route' );
})

// app.put('/user/:id', (req, res, next) => {
//     res.send("Use PATCH (recommended) or even POST to accomplish the same thing: " + req.params.id);
//     next();

app.trace('/some-url-to-track', (req, res,) => {
    res.send("Trace this request: ");
    next();
})

app.listen(port, () => {
	console.log("Hello Word Express App listening at http://localhost:" +  port);
})