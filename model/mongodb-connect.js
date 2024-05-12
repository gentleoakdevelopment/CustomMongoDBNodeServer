let mongoClient = require('mongodb').MongoClient;
let bcrypt = require('bcrypt');
let f = require('util').format;
let assert = require('assert');

let user = encodeURIComponent('restApiAdmin');
let password = encodeURIComponent('warreng');
var authDB = "secure-rest-api";

let mongodbConnectURL = f('mongodb://%s:%s@localhost:27017/%s', user, password, authDB);
let mongoConnection = new mongoClient(mongodbConnectURL);

let saltRounds = 10;

async function dbConnect() {
    try{ 
        await mongoConnection.connect();
        
        let dbConnection = null;
        dbConnection = mongoConnection.db('secure-rest-api');
        
        return dbConnection;
        
        // let collection = dbConnection.collection('users');
    
        // let users =  await collection.find({});

        // console.log("Registers Users");
        // console.log(users);
        // users.forEach(user => console.log(user.username + ": " + user.password));

    } catch (err) {
        console.error(err);
        throw(err);
    } 
}

async function getAllUsers(databaseConnection) {
    try{
        let collection = databaseConnection.collection('users');

        let users = await collection.find({});

        console.log("REGISTERED USERS");
        //prod
        users.forEach(user => console.log(user.username));
        //dev and test
        //users.forEach(user => console.log(user.username + ": " + user.password));

        return users;
        //console.log(users);
    } catch (err) {
        console.log(err);
        throw(err);
    } 
}

async function getUser(databaseConnection, name) {
    try{
        let collection = databaseConnection.collection('users');

        let user = await collection.findOne({username: name});

        // console.log("REGISTER USER");
        if(user != null && user.username != null && user.username == name) {
            // //console.log(user.username + " found.\n");
            return user.username;
        } else { 
            // //console.log(name + " not found.\n");
            return 0;
        }

    } catch (err) {
        console.log(err);
        throw(err);
    } 
}

async function getAtomicUser(databaseConnection, table, name) {
    try{
        let collection = databaseConnection.collection(table);

        let user = await collection.findOne({username: name});

        // console.log("REGISTERD USER");
        if(user != null && user.username != null && user.username == name) {
            console.log(user.username + " found.\n");
            return user.username;
        } else { 
            console.log(name + " not found.\n");
            return 0;
        }

    } catch (err) {
        console.log(err);
        throw(err);
    } 
}

async function checkPass(databaseConnection, name, enteredPass) {
    try{
        let collection = databaseConnection.collection('users');

        let user = await collection.findOne({username: name});
        let pass = null;

        // console.log("Registers User");
        if(user != null && user.username != null && user.username == name) {
            //dev
            // //console.log("\n" + user.username + " found.");
            //dev and test
            //console.log(user.username + " found. " + "password is: " + user.password + "\n");
            let hashes = databaseConnection.collection('hashes');
            let salt = await hashes.findOne({username: name});

            if(salt !== null && salt.username !== null && salt.username == name) {
                //dev and test
                //console.log("salt is : " + salt.hash);
                let hash = await bcrypt.hash(enteredPass, salt.hash);
                if (hash) {
                    //dev and test
                    //console.log("hash is: " + hash + ", savedHash is : " + user.password);
                    if (hash == user.password) {
                        // //console.log("Valid Password");
                        return {valid: true, username: user.username};
                    } else { //entered password invalid
                        // //console.log("Invalid Password");
                        return {valid: false, username: "blank"};
                    }
                }
            }
        } else { 
            console.log(name + " not found.\n");
            return false;
        }

    } catch (err) {
        console.log(err);
        //dev
        throw(err);
        //prod
        //return false;
    } 
}


async function getPass(databaseConnection, name) {
    try{
        let collection = databaseConnection.collection('users');

        let user = await collection.findOne({username: name});
        // console.log("Registers User");
        if(user != null && user.username != null && user.username == name) {
            //prod
            // //console.log(user.username + " found.\n");
            //dev and test
            //console.log(user.username + " found. " + "password is: " + user.password + "\n");
            return user.password;
        } else { 
            // //console.log(name + " not found.\n");
            return 0;
        }

    } catch (err) {
        console.log(err);
        throw(err);
    } 
}

async function insertSecureUser(databaseConnection, name, pass) {
    try{
        let collection = databaseConnection.collection('users');
        let insert = "No Result";
        let salt = "No Salt";
        let hash = "No Hash";

        let doesUserExist = await getUser(databaseConnection, name);

        // //console.log("User exists? " +  doesUserExist);
        if(doesUserExist === 0 || doesUserExist === '0') { //force uniqueness in this way, this doesn't stop a user with direct db access from adding duplicate usernames though; need a db constraint somehow
            salt = await bcrypt.genSalt(saltRounds);
                //if(err) { console.log("ERROR 73616: There was an error saving your username/password, please try again."); return; }
            if (salt) {
                //dev and test
                //console.log("Salt is: " + salt);
                let hashes = databaseConnection.collection('hashes');
                insert = await hashes.insertOne({username: name, hash: salt});
                if (insert != "No Result" && insert != null && insert.acknowledged) {
                    //Dev and Test
                    //console.log("Salt was added.");
                    //console.log("Inserted =>", insert.acknowledged);
                    // return true;
                } else {
                    // console.log("Inserted =>", insert.acknowledged, insert.writeErrors.errmsg);
                    console.log("Username already exists, please choose a different user name, and try again.")
                }
                //dev and test
                //console.log(insert);
                    
                hash = await bcrypt.hash(pass, salt);
                    //if(err) { console.log("ERROR 68617: There was an error saving your username/password, please try again."); return; }
                if(hash) {
                    let users = databaseConnection.collection('users');
                    //dev and test
                    //console.log(hash);
                    insert = await users.insertOne({username: name, password: hash});
                        if (insert != "No Result" && insert != null && insert.acknowledged) {
                            console.log("Username and Password was added.");
                            // console.log("Inserted =>", insert.acknowledged);
                            return true;
                        } else {
                            // console.log("Inserted =>", insert.acknowledged, insert.writeErrors.errmsg);
                            console.log("Username already exists, please choose a different user name, and try again.")
                            return false;
                        }
                        console.log(insert);
                }
            }
        }
    } catch (err) {
        console.log(err);
        console.log(salt);
        console.log(hash);
        throw(err);
    } 
}

async function insertAtomicUser(databaseConnection, table, name, pass) {
    try{
        let collection = databaseConnection.collection(table);
        let insert = "No Result";

        let doesUserExist = await getAtomicUser(databaseConnection, table, name);

        console.log(doesUserExist);
        if(doesUserExist == 0) {
            if(table == 'users') {
                insert = await collection.insertOne({username: name, password: pass});
            } else if (table == 'hashes') {
                insert = await collection.insertOne({username: name, hash: pass});
            }
            if (insert != "No Result" && insert != null && insert.acknowledged) {
                console.log("Username was added.");
                console.log("Inserted =>", insert.acknowledged);
            } else {
                console.log("Inserted =>", insert.acknowledged, insert.writeErrors.errmsg);
                console.log("Username already exists, please choose a different user name, and try again.")
            }
            console.log(insert);

            const insertedName = await getAtomicUser(databaseConnection, table, name);
            assert.equal(insertedName, name);
        }
        
        //let user = await getUser(databaseConnection, name);

        //console.log(user);
        console.log(insert);

        // if (insertResult != null && insertResult.ok != null && insertResult.ok == 1){
        //     console.log("New user added.");
        // } else {
        //     console.log("There was a problem adding the user, please try again.");
        // }
        //insertResult.forEach(item => {assert.equal(item.username, name); assert.equal.password, pass});

        // console.log("Registers User");
        // if(user != null && user.username != null && user.username == name) {
        //     //prod
        //     console.log(user.username + " found.\n");
        //     //dev and test
        //     //console.log(user.username + " found. " + "password is: " + user.password + "\n");
        //     return user.password;
        // } else { 
        //     console.log(name + " not found.\n");
        // }

    } catch (err) {
        console.log(err);
        throw(err);
    } 
}

function getSalt(password, saltRounds) {
    bcrypt.genSalt(saltRounds, function(err, salt) {
        bcrypt.hash(password, salt, function(err, hash) {
            
        })
    })
}

function getHash(password, salt) {};

async function updateUsername(databaseConnection, name, newName) {
    try{
        let collection = databaseConnection.collection('users');
        //let update = "No Result";

        //let doesUserExist = await getUser(databaseConnection, name);

        let update = await collection.updateOne({username: name}, { $set: {username: newName}});

        //can username be update without entering password?

        if(update != null && update.matchedCount == 1 && update.modifiedCount == 1) {
            console.log("Username: " + name + " update to: " + newName);
        } else {
            console.log("Username was not updated.");
        }
        console.log("Update document: ", update);

    } catch (err) {
        console.log(err);
        throw(err);
    } 
}

async function updatePassword(databaseConnection, name, pass, newPass) {
    try{
        let collection = databaseConnection.collection('users');
        let update = "No Result";

        //can password be updated without entering old password?

        update = await collection.updateOne({username: name, password: pass}, { $set: {password: newPass}});
        if(update != null && update.matchedCount == 1 && update.modifiedCount == 1) {
            console.log("Password changed successfully.");
        } else {
            console.log("There was an error. Please check your username and old password, and try again.");
        }

        //if no, update and use code below

        // let oldPass = await getPass(databaseConnection, name);
        // console.log("oldpassword: " + oldPass);
        // console.log("password: " + pass);
        // let allowedToUpdatePassword = (pass == oldPass) ? true : false;

        // if(allowedToUpdatePassword) {
        //     update = await collection.updateOne({username: name}, { $set: {password: newPass}});
        //     if(update != null && update.matchedCount == 1 && update.modifiedCount == 1) {
        //         console.log("Password for changed.");
        //     } else {
        //         console.log("There was an error. Password was not changed.");
        //     }
        // } else {
        //     console.log("Your old password was wrong.");
        // }
    

        console.log("Update document: ", update);

    } catch (err) {
        console.log(err);
        throw(err);
    } 
}

async function removeUser(databaseConnection, name, pass) {
    try{
        let collection = databaseConnection.collection('users');
        let remove = "No Result";

        if(checkPass(databaseConnection, name, pass)) {

            remove = await collection.deleteMany({username: name}); //this should be deleteOne, as usernames should be unique
            if(remove != null && remove.acknowledged && remove.deletedCount >= 1) { //should just be == 1, but if usernames are not unique, the db has a consistency problem
                let hashes = databaseConnection.collection('hashes');
                let hashUser = await hashes.findOne({username: name});
                if(hashUser !== null && hashUser.username !== null && hashUser.username == name) {
                    let removeHash = await hashes.deleteMany({username: hashUser.username });
                    if(removeHash !== null && removeHash.acknowledged && removeHash.deletedCount >= 1) {
                        console.log("Message D1: User Deleted!.");
                    } else {
                        console.log("Message D2: User Deleted");
                    }
                    //dev and test
                    console.log("Update document: ", removeHash);
                } else {
                    console.log("Message D3: User Deleted"); 
                }
                //dev and test
                console.log("Update document: ", hashUser);
            } else {
                console.log("That username doesn't exist or you entered the wrong password, please try again.");
            }
            //dev and test
            console.log("Update document: ", remove);

        } else {
            console.log("Invalid Password.  Please try again.");
        }

    } catch (err) {
        console.log(err);
        throw(err);
    } 
}

module.exports.dbConnect = dbConnect;
// module.exports.getUsers = getAllUsers;
//module.exports.getUser = getUser; // may not need to be exposed as an exported function
module.exports.addUser = insertSecureUser;
module.exports.checkPassword = checkPass;
module.exports.updateUsername = updateUsername;
module.exports.updatePassword = updatePassword;
module.exports.removeUser = removeUser;

async function setUp() {
    try{
        let dbConnection = await dbConnect();

        //await removeUser(dbConnection, 'jl', 'ramblinghooligans');
        const user1 = await getUser(dbConnection, 'jl');
        const pass1 = await getPass(dbConnection, 'jl');

        // await removeUser(dbConnection, 'tw', 'buildinggubugens');
        const user2 = await getUser(dbConnection, 'tw');
        const pass2 = await getPass(dbConnection, 'tw');
        
        await insertSecureUser(dbConnection, 'gilesj', 'costcoiswonderful');
        const user2q = await getUser(dbConnection, 'gilesj');
        const pass2q = await getPass(dbConnection, 'gilesj');

        await insertSecureUser(dbConnection, 'jy', 'ginandjuice');
        const user3 = await getUser(dbConnection, 'jy');
        const pass3 = await getPass(dbConnection, 'jy');
        
        await insertSecureUser(dbConnection, 'gp', 'soldierboydenglass');
        const user4 = await getUser(dbConnection, 'gp');
        const pass4 = await getPass(dbConnection, 'gp');

        await insertSecureUser(dbConnection, 'lp', 'recordsarenicelikesugarandspice');
        const user5 = await getUser(dbConnection, 'lp');
        const pass5 = await getPass(dbConnection, 'lp');

        await insertSecureUser(dbConnection, 'nl', 'thefaultinourstars');
        const user6 = await getUser(dbConnection, 'nl');
        const pass6 = await getPass(dbConnection, 'nl');

        await insertSecureUser(dbConnection, 'va', 'guiltyornotguilty');
        const user7 = await getUser(dbConnection, 'va');
        const pass7 = await getPass(dbConnection, 'va');

        await insertSecureUser(dbConnection, 'ca', 'thereisnotlifewithoutfood');
        const user8 = await getUser(dbConnection, 'ca');
        const pass8 = await getPass(dbConnection, 'ca');

        // await updatePassword(dbConnection, 'ca', 'thereisnotlifewithoutfood', 'thereisnowarmtwithoutcompassion');

        await insertSecureUser(dbConnection, 'js', 'turnwatertowine');
        const user9 = await getUser(dbConnection, 'js');
        const pass9 = await getPass(dbConnection, 'js');

        // await updateUsername(dbConnection, '*', 'moviestowatch');
        // const user10 = await getUser(dbConnection, 'moviestowatch');
        // const pass10 = await getPass(dbConnection, 'moviestowatch');

        // await updateUsername(dbConnection, '#R(*&$(#', 'anglee');
        // const user11 = await getUser(dbConnection, 'anglee');
        // const pass11 = await getPass(dbConnection, 'anglee');

        await insertSecureUser(dbConnection, 'catch22', 'yosarian');
        const user12 = await getUser(dbConnection, 'yosarian');
        const pass12 = await getPass(dbConnection, 'yosarian');

        await insertSecureUser(dbConnection, 'kg', 'mlbpitcher');
        const user13 = await getUser(dbConnection, 'kg');
        const pass13 = await getPass(dbConnection, 'kg');

        // await updateUsername(dbConnection, 'yosariansyo', 'catch22');
        // const user13 = await getUser(dbConnection, 'catch22');
        // const pass13 = await getPass(dbConnection, 'catch22');

        // await insertUser(dbConnection, 'paradox', 'dowhatidonowhatisay');
        // const user14 = await getUser(dbConnection, 'paradox');
        // const pass14 = await getPass(dbConnection, 'paradox');

        const users = await getAllUsers(dbConnection);

    } catch (err) {
        console.log(err);
    }
}

async function tearDown() {
    try{
        let dbConnection = await dbConnect();

        await removeUser(dbConnection, 'jl', 'ramblinghooligans');
        const user1 = await getUser(dbConnection, 'jl');
        const pass1 = await getPass(dbConnection, 'jl');

        await removeUser(dbConnection, 'tw', 'buildinggubugens');
        const user2 = await getUser(dbConnection, 'tw');
        const pass2 = await getPass(dbConnection, 'tw');

        await removeUser(dbConnection, 'gilesj', 'oneplaceihavebeen');
        const user2q = await getUser(dbConnection, 'gilesj');
        const pass2q = await getPass(dbConnection, 'gilesj');

        await removeUser(dbConnection, 'jy', 'ginandjuice');
        const user3 = await getUser(dbConnection, 'jy');
        const pass3 = await getPass(dbConnection, 'jy');
        
        await removeUser(dbConnection, 'gp', 'soldierboydenglass');
        const user4 = await getUser(dbConnection, 'gp');
        const pass4 = await getPass(dbConnection, 'gp');

        await removeUser(dbConnection, 'lp', 'recordsarenicelikesugarandspice');
        const user5 = await getUser(dbConnection, 'lp');
        const pass5 = await getPass(dbConnection, 'lp');

        await removeUser(dbConnection, 'nl', 'thefaultinourstars');
        const user6 = await getUser(dbConnection, 'nl');
        const pass6 = await getPass(dbConnection, 'nl');

        await removeUser(dbConnection, 'va', 'guiltyornotguilty');
        const user7 = await getUser(dbConnection, 'va');
        const pass7 = await getPass(dbConnection, 'va');

        //await updatePassword(dbConnection, 'va', 'guiltyornotguilty', 'exempt');

        await removeUser(dbConnection, 'ca', 'thereisnotlifewithoutfood');
        const user8 = await getUser(dbConnection, 'ca');
        const pass8 = await getPass(dbConnection, 'ca');

        // await updatePassword(dbConnection, 'ca', 'thereisnotlifewithoutfood', 'thereisnowarmtwithoutcompassion');

        await removeUser(dbConnection, 'js', 'turnwatertowine');
        const user9 = await getUser(dbConnection, 'js');
        const pass9 = await getPass(dbConnection, 'js');

        // await updateUsername(dbConnection, '*', 'moviestowatch');
        // const user10 = await getUser(dbConnection, 'moviestowatch');
        // const pass10 = await getPass(dbConnection, 'moviestowatch');

        // await updateUsername(dbConnection, '#R(*&$(#', 'anglee');
        // const user11 = await getUser(dbConnection, 'anglee');
        // const pass11 = await getPass(dbConnection, 'anglee');

        await removeUser(dbConnection, 'catch22', 'yosarian');
        const user12 = await getUser(dbConnection, 'yosarian');
        const pass12 = await getPass(dbConnection, 'yosarian');

        // await updateUsername(dbConnection, 'yosariansyo', 'catch22');
        // const user13 = await getUser(dbConnection, 'catch22');
        // const pass13 = await getPass(dbConnection, 'catch22');

        // await insertUser(dbConnection, 'paradox', 'dowhatidonowhatisay');
        // const user14 = await getUser(dbConnection, 'paradox');
        // const pass14 = await getPass(dbConnection, 'paradox');
        await removeUser(dbConnection, 'ep', 'recordsarenicelikesugarandspice');
        await removeUser(dbConnection, '', 'guiltyornotguilty');
        await removeUser(dbConnection, 'va', 'exempt');
        await removeUser(dbConnection, 'ca', 'thereisnowarmtwithoutcompassion');
        await removeUser(dbConnection, 'moviestowatch', 'whatisthematrix');
        await removeUser(dbConnection, 'anglee', 'faild$*nyoufail');
        await removeUser(dbConnection, 'yosarian', 'thereisnoendwithoutabeginning');
        await removeUser(dbConnection, 'yosarian', 'jumpyosairanjump');
        await removeUser(dbConnection, 'paradox', 'dowhatidonowhatisay');
        await removeUser(dbConnection, 'yosarians', 'catch22');
        await removeUser(dbConnection, 'jh', 'trifectahattrick');

        const users = await getAllUsers(dbConnection);
    } catch (err) {
        console.log(err);
    }
}

async function loginTest() {
    try{
        let dbConnection = await dbConnect();
        await checkPass(dbConnection, 'gilesj', '-costcoiswonderful');

        await checkPass(dbConnection, 'jy', 'ginandjuice');

        await checkPass(dbConnection, 'gp', '-soldierboydenglass');

        await checkPass(dbConnection, 'lp', 'recordsarenicelikesugarandspice');

        await checkPass(dbConnection, 'nl', '-thefaultinourstars');
        
        await checkPass(dbConnection, 'va', 'guiltyornotguilty');

        await checkPass(dbConnection, 'va', '-guiltyornotguilty');

        await checkPass(dbConnection, 'ca', 'thereisnotlifewithoutfood');

        await checkPass(dbConnection, 'kg', 'mlbpitcher');
    } catch (err) {
        console.log(err);
    }
}

async function main() {
    await setUp();
    await loginTest();
    
    // await tearDown();

    // try{
    //     let dbConnection = await dbConnect();
    
    //     await insertSecureUser(dbConnection, 'frontiers', 'watchoutforthevoodoo');
    //     await checkPass(dbConnection, 'frontiers', "watchoutforthevoodoo");
    // } catch (err) {
    //     console.log(err);
    // }
}

main();

// async function previousMain() {
//     try{
//         let dbConnection = await dbConnect();

//         //await removeUser(dbConnection, 'jl', 'ramblinghooligans');
//         const user1 = await getUser(dbConnection, 'jl');
//         const pass1 = await getPass(dbConnection, 'jl');

//         // await removeUser(dbConnection, 'tw', 'buildinggubugens');

//         const user2 = await getUser(dbConnection, 'tw');
//         const pass2 = await getPass(dbConnection, 'tw');
//         await insertSecureUser(dbConnection, 'gilesj', 'oneplaceihavebeen');
//         //await insertAtomicUser(dbConnection, 'users', 'jh', 'trifectahattrick');
//         //await insertAtomicUser(dbConnection, 'hashes', 'jh', 'hashed(trifectahattrick)');
//         const user2q = await getUser(dbConnection, 'gilesj');
//         const pass2q = await getPass(dbConnection, 'gilesj');

//         //await insertUser(dbConnection, 'jy', 'ginandjuice');
//         const user3 = await getUser(dbConnection, 'jy');
//         const pass3 = await getPass(dbConnection, 'jy');
        
//         //await insertUser(dbConnection, 'gp', 'soldierboydenglass');
//         const user4 = await getUser(dbConnection, 'gp');
//         const pass4 = await getPass(dbConnection, 'gp');

//         //await insertUser(dbConnection, 'lp', 'recordsarenicelikesugarandspice');
//         const user5 = await getUser(dbConnection, 'lp');
//         const pass5 = await getPass(dbConnection, 'lp');

//         //await insertUser(dbConnection, 'nl', 'thefaultinourstars');
//         const user6 = await getUser(dbConnection, 'nl');
//         const pass6 = await getPass(dbConnection, 'nl');

//         //await insertUser(dbConnection, 'va', 'guiltyornotguilty');
//         const user7 = await getUser(dbConnection, 'va');
//         const pass7 = await getPass(dbConnection, 'va');

//         await updatePassword(dbConnection, 'va', 'guiltyornotguilty', 'exempt');

//         //await insertUser(dbConnection, 'ca', 'thereisnotlifewithoutfood');
//         const user8 = await getUser(dbConnection, 'ca');
//         const pass8 = await getPass(dbConnection, 'ca');

//         await updatePassword(dbConnection, 'ca', 'thereisnotlifewithoutfood', 'thereisnowarmtwithoutcompassion');

//         //await insertUser(dbConnection, 'js', 'turnwatertowine');
//         const user9 = await getUser(dbConnection, 'js');
//         const pass9 = await getPass(dbConnection, 'js');

//         // await updateUsername(dbConnection, '*', 'moviestowatch');
//         // const user10 = await getUser(dbConnection, 'moviestowatch');
//         // const pass10 = await getPass(dbConnection, 'moviestowatch');

//         // await updateUsername(dbConnection, '#R(*&$(#', 'anglee');
//         // const user11 = await getUser(dbConnection, 'anglee');
//         // const pass11 = await getPass(dbConnection, 'anglee');

//         // await updateUsername(dbConnection, 'catch22', 'yosarian');
//         // const user12 = await getUser(dbConnection, 'yosarian');
//         // const pass12 = await getPass(dbConnection, 'yosarian');

//         // await updateUsername(dbConnection, 'yosariansyo', 'catch22');
//         // const user13 = await getUser(dbConnection, 'catch22');
//         // const pass13 = await getPass(dbConnection, 'catch22');

//         // await insertUser(dbConnection, 'paradox', 'dowhatidonowhatisay');
//         // const user14 = await getUser(dbConnection, 'paradox');
//         // const pass14 = await getPass(dbConnection, 'paradox');

//         const users = await getAllUsers(dbConnection);

//     } catch (err) {
//         console.log(err);
//     } finally {
//         // if(dbConnection !== null) {
//         //     await dbConnection.close();
//         // }`
//     }
// }
//dbConnect();