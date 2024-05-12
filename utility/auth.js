let passport = require('passport');
let LocalStrategy = require('passport-local');
let usersModel = require('../model/users.js');
let util = require('util');

// const CustomStrategy = passportCustom.Strategy;

function callBack(err, success) {
    if (success) {
        console.log(success);
        return success;
    } else if(err) {
        console.log(err);
        throw err;
    } else {
        console.log("There was neither err or success.");
    }
}

function serializeUser(user, cb) {
    try{
        process.nextTick(function() {
            cb(null, { id: user.valid, username: user.username });
        })
    } catch(error) {
        console.log(error);
        cb(error);
    }
}

function serialize(user) {
    let serialized = util.promisify(serializeUser(user));

    serialized(user).then( user => {
        console.log(user);
        return user;
    }).catch( error => {
        console.log(error);
        throw error;
    })
}

function deserializeUser(user, cb) {
    try {
        process.nextTick(function() {
            return cb(null, user)
        })
    } catch(error) {
        console.log(error);
        cb(error);
    }
}

function deserialize(user) {
    let deserialized = util.promisify(deserializeUser(user));

    deserialized(user).then( user => {
        console.log(user);
        return user;
    }).catch( error => {
        console.log(error);
        throw error;
    })
}

//unessecary until necessary
function checkPassword(username, password){
    util.promisify(function(username, password, callBack) {
        return usersModel.checkPassword(username, password).then( valid => {
            console.log(valid);
            return resolve(valid);
        }).catch(error =>{
            console.log(error)
            return rejects(error);
        })
    })
    // .then( success => {
    //         console.log(success);
    //         callBack(success);
    //         resolve(success);
    // }).catch(err => {e
    //         console.log(err)
    //         callBack(err);
    //         return rejects(err);
    // })
}

//     // User.authenticate(username, password).then((result) => {
//     //     return user.checkPasswordPromise(username, password, confirmedPassword).then( valid => {
//     //         console.log(valid);
//     //         return resolve(valid.user);
//     //     }).catch(error =>{
//     //         console.log(error)
//     //         return rejects(error);
//     //     })

//     // passport.serializeUser(
//     //     let serializeUser = util.promisify(function(user) {
//     //         process.nextTick(function() {
//     //             cb(null, { id: user.valid, username: user.username });
//     //         }).then( user => )
//     // })

//     // passport.serializeUser(
//     //     let serialize = util.promisify(serialize(user, cb);
//     //     serialize.then( user => {
//     //         console.log(user);
//     //         resolve(user);
//     //     }).catch( error => {
//     //         console.log(error);
//     //         reject(user);
//     //     })
//     // )

//     // passport.deserializeUser(function(user, cb) {
//     //     process.nextTick(function() {
//     //         return cb(null, user)
//     //     })
//     // })
// }

//Simplified Pseudo Code
// passport.use(new LocalStrategy(
//     function(username, password, done) {
//       User.findOne({ username: username }, function (err, user) {
//         if (err) { return done(err); }
//         if (!user) { return done(null, false); }
//         if (!user.verifyPassword(password)) { return done(null, false); }
//         return done(null, user);
//       });
//     }
//   ));

// function checkPassword(request, confirmedPassword){
//     util.promisify(passport.use(new LocalStrategy(function(username, password, cb) {
//         return usersModel.checkPasswordPromise(username, password, confirmedPassword).then( valid => {
//             console.log(valid);
//             return resolve(valid);
//         }).catch(error =>{
//             console.log(error)
//             return rejects(error);
//         })
//     }))).then( success => {
//             console.log(success);
//             cb(success);
//             resolve(success);
//     }).catch(err => {e
//             console.log(err)
//             cb(err);
//             return rejects(err);
//     })
// }

// function useStrategy(username, password) {
//     passport.use(new LocalStrategy(usersModel.checkPassword(username, password, callBack)));

//     passport.serializeUser(serializeUser(user, callBack));

//     passport.deserializeUser(deserializeUser(user, callBack))
// }

//pseudo implementation of verifyPassword is just a suggestion, the verifyPassword method can be implemented in a different way as well
// function pseudoStrategy(username, password, checkPassword){

//     passport.use(new LocalStrategy(function(username, password, cb) {
//         usersModel.getPass(username, (err, userSchema) => {
//             if (err) { return cb(err); }
//             if(!userSchema) {return cb(null, false, err.message);}
//             if(userSchema.verifyPassword(username, password)) {
//                 return true;
//             } else {
//                 return cb(null, false, {message: "Incorrect username or password."});
//             }
//         })
//     }))

//     passport.serializeUser(function(user, cb) {
//         try{
//             process.nextTick(function() {
//                 cb(null, { id: user._id, username: user.username });
//             })
//         } catch(error) {
//             console.log(error);
//             cb(error);
//         }
//     })

//     passport.deserializeUser(function(user, cb) {
//         try {
//             process.nextTick(function() {
//                 return cb(null, user)
//             })
//         } catch(error) {
//             console.log(error);
//             cb(error);
//         }
//     })
// }

// passport.use(new LocalStrategy(usersModel.checkPassword(username, password, callBack)));

// passport.serializeUser(serializeUser(user, callBack));

// passport.deserializeUser(deserializeUser(user, callBack))

module.exports.callBack = callBack;
module.exports.checkPassword = checkPassword;