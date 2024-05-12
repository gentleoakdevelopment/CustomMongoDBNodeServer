let bcrypt = require('bcrypt');
const { appendFile } = require('fs');
// let mongoClient = require('mongodb').MongoClient;
let f = require('util').format;
// let passport = require('passport');
let mongodbClient = require('./mongodb-connect.js');

let user = encodeURIComponent('restApiAdmin');
let passwd = encodeURIComponent('protectAccess');
let authDB = "secure-rest-api";

// let mongodbConnectURL = f("mongodb://%s:%s@localhost:27017/%s", user, passwd, authDB);

// let mongoDBConnection = new mongoClient(mongodbConnectURL);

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

const saltRounds = 10;

async function setSessionID(username) {
    // console.log("Hash is " + hash);
    bcrypt.hash(username, 10, function (err, hash) {
        if (err) { console.log(err); }
        if (hash) {
            return hash;
        }
    })
}

// module.exports.userSchema = {
//     username: "",
//     password: "",
//     verifyPassword: function(username, password) {
//         try{
//             let salt = findSalt(username);
//             bcrypt.genSalt(saltRounds, function(err, salt) {
//                 bcrypt.hash(password, salt, function(err, hash) {
//                     let justEnteredHash = hash;
//                     let storedPass = getPass(username);
//                     if(justEnteredHash == storedPass) {
//                         //valid password for existing user
//                         return true;
//                     } else {
//                         //invalid password entered
//                         return false;
//                     }
//                 })
//             })
//         } catch (err) {
//             console.log(err.message);
//         }
//     }
// }


async function checkPassword(username, password) {
    try {
        // if (password != confirmedPassword) {
        //     return {message: "Your passwords do not match."};
        // } else 
        // add regex to make sure password meets password strength requirements
            let dbConnection = await mongodbClient.dbConnect();
            let inserted = await mongodbClient.checkPassword(dbConnection, username, password); 
            return inserted;
        // }
    } catch (error) {
        console.log("Error: " + error);
    }
}

async function checkPasswordCallBack(username, password, cb) {
    try {
        let dbConnection = await mongodbClient.dbConnect();
        if (dbConnection != null && dbConnection != undefined) {
            let inserted = await mongodbClient.checkPassword(dbConnection, username, password); 
            console.log(inserted.username);
            cb(null, inserted);
        }
    } catch (error) {
        console.log("Error: " + error);
        cb(error, null);
    }
}

// async function checkPasswordPromise(username, password){ //, confirmedPassword) {
//     return new Promise( (resolve, reject) => {
//         try {
//             // if (password !== confirmedPassword) {
//             //     let error = {valid: false, message: "Your passwords do not match."};
//             //     return reject(error);
//             // } else { // add regex to make sure password meets password strength requirements
//                 let dbConnection = await mongodbClient.dbConnect();
//                 let inserted = await mongodbClient.checkPassword(dbConnection, username, password);
//                 resolve(inserted); 
//             // }
//         } catch (error) {
//             console.log("Error: " + error);
//             return reject(error);
//         }
//     })
// }

async function getUser(username, password) { //, confirmedPassword) {
    try {
        // if (password != confirmedPassword) {
        //     return {message: "Your passwords do not match."};
        // } else { // add regex to make sure password meets password strength requirements
            let dbConneciton = await mongodbClient.dbConnect();
            let inserted = await mongodbClient.checkPassword(dbConneciton, username, password); 
            if(inserted) {
                let user = await mongodbClient.getUser(dbConneciton, username);
                return user;
            // }
        }
    } catch (error) {
        console.log("Error: " + error);
        return error;
    }
}

async function getUserPromise(username, password, confirmedPassword) {
    let getUser = util.promisify(getUser(username, password, confirmedPassword));

    return new Promise( (resolve, reject) => {
        getUser.then( user => {
            console.log(user);
            resolve(user.username);
        }).catch(error => {
            console.log(error);
            return reject(error);
        })
    })
    
    // return new Promise( (resolve, reject) => {
    //     try {
    //         if (password !== confirmedPassword) {
    //             let error = {valid: false, message: "Your passwords do not match."};
    //             return reject(error);
    //         } else { // add regex to make sure password meets password strength requirements
    //             let dbConnection = await mongodbClient.dbConnect();
    //             let inserted = await mongodbClient.checkPassword(dbConnection, username, password);
    //             resolve({valid: true, inserted: inserted}); 
    //         }
    //     } catch (error) {
    //         console.log("Error: " + error);
    //         return reject(error);
    //     }
    // })
}


// module.exports.getPass =  function(username) {
//     mongoDBConnection.connect( (err, connection) => {
//         let db = connection.db(authDB);
//         const collection = db.collection('users');
//         // result = table.find({username: username});
//         const users = collection.find({username: username});
//         // console.log(findResult);
//         users.forEach(user => console.log(user.username));
//         //users.toArray().forEach(user => console.log($(user.username)));
//         //console.log(result);


//         //  collection.find({username: username}), (err, result) => {
//         //     if(err) { console.log(err) };
//         //     if(result) { console.log(result) };
//         //     // if (userSchema == null || userSchema.username == "") {
//         //     //     err = {message: "Incorrect username or password."}
//         //     //     return err;
//         //     // }
//         //     // if (userSchema.username != null && userSchema.username != "" && userSchema.username == username) {
//         //     //     return userSchema.password;
//         //     // }
//         // }
//     })
// }

async function registerUser(username, password, confirmedPassword) {
    try {
        if (password != confirmedPassword) {
            return {message: "Your passwords do not match."};
        } // add regex to make sure password meets password strength requirements
        let dbConneciton = await mongodbClient.dbConnect();
        let inserted = await mongodbClient.addUser(dbConneciton, username, password); 
    } catch (error) {
        console.log("Error: " + error);
    }
}

module.exports.getUser = getUserPromise;
module.exports.checkPasswordCallBack = checkPasswordCallBack;
module.exports.checkPassword = checkPassword;
module.exports.callBack = callBack;
module.exports.setSessionID = setSessionID;
// module.exports.checkPasswordPromise = checkPasswordPromise