let bcrypt = require('bcrypt');

let saltRounds = 10;

module.exports.getSalt = async function(password) {
    let salt = await getSalt(password);
    //console.log(salt);
    return salt;
}

async function getSaltExplicit(password, cb) {
            bcrypt.genSalt(10).then( result =>  {
                //dev and test
                //console.log('bcrypt-atomic:14 -success:' + result);
                return cb(null, result);
            }).catch( err => {
                //dev and test
                //console.log('bcrypt-atomic:17 -error: ' + err);
                return cb(err);
            })
    // saltPromise.then( generatedSalt => {
    //     return Promise.resolve(generatedSalt); 
    // }).catch( err => { console.log(err); return Promise.reject(err); })
}


async function getSaltImplicit(password) {
        bcrypt.genSalt(10).then( result  =>  {
            //get salt
            console.log("Generated salt is: " + result);
        })
// saltPromise.then( generatedSalt => {
//     return Promise.resolve(generatedSalt); 
// }).catch( err => { console.log(err); return Promise.reject(err); })
}

async function storeSalt(err, salt) {
    // let storedSaltKV = {username: name, saltValue: salt};
    if(err) {
        console.log(err);
        return err;
    }
    if(salt) {
        console.log(salt);
        return salt;
    }
    // console.log(storedSaltKV);
    // return storedSaltKV;
}

async function getSaltAsync(password) {
    return new Promise( (resolve, reject) => {
        bcrypt.genSalt(10, (resolve, reject) => {
            // console.log(salt);
            if(err !== null) { console.log(err); reject(); }
            else if (salt) {
                // savedSalt = salt;
                savedSalt = salt;
                resolve();
                // savedSalt = salt;
                // console.log("Saved Salt is " + savedSalt);
                // bcrypt.hash(password, salt, function (err, hash) {
                //     if (err) { console.log(err); }
                //     // console.log(hash);
                //     if (hash) {
                //         savedHash = hash;
                //         console.log("Saved Hash is " + savedHash);
                //     }
                // });
            // }).catch( err => {
            //     console.log(err);
        }})
    })
}

module.exports.getSaltedHash = async function(password, salt) {
    let hash = await getSaltedHash(password, salt);
    return hash;
}

async function getSaltedHash(name, password, salt, storeHash) {
    bcrypt.hash(password, salt, function (err, hash) {
        if (hash) {
            // storedHash = hash;
            // console.log(storedHash);
            return hash;
        } else {
            console.log("Error creating password.");
            return "no-hash";
        }
    }).then(storeHash(name, hashValue));
}

async function storeHash(name, hashValue) {
    let storedHashKV = await {username: name, hash: hashValue};
    console.log(storedHashKV);
    return storedHashKV;
}

async function getOnTheFlyHash(password, savedSalt) {
    bcrypt.hash(password, savedSalt, function(err, hash) {
        if(hash) {
            hashOnTheFly = hash;
            console.log(hashOnTheFly);
        } else {
            console.log("Invalid Password, please try again.");
        }
    })
}

function compare(enteredPassword, storedHash) {
    bcrypt.compare(enteredPassword, storedHash, function(err, matched) {
        if (matched) {
            console.log("Password is valid!");
        } else {
            console.log("Invalid Password!");
        }
    })
}

function checkPasswordValidity(enteredPassword) {
    bcrypt.compare(enteredPassword, storedHash, function(err, matched) {
        if (matched) {
            console.log("Password is valid;");
        } else {
            console.log("Invalid Password!");
        }
    })
}

function getHash(password, storedHash) {
    console.log("Stored Hash is " + storedHash);
    bcrypt.hash(password, 10, function(err, hash) {
        if(err) { console.log(err); }
        if(hash) {
            if (hash == storedHash) {
                console.log("Valid Password");
            } else {
                console.log("Invalid Password");
            }
        }
    })
}

async function main() {
    let savedSalt = "";
    let savedHash = "";
    let storedHash = "";
    let hashOnTheFly = "";

    // getSaltAsync("jaweokvnleri", function(err, salt) {
    //     if(err) {console.log(err); }
    //     if(salt) {console.log(salt); } ;
    // });

    // getSalt("WelHEYHiThere", storeSalt());

    await getSaltImplicit("jeofienbeo");

    // getSaltExplicit("jeofienbeo", (err, result) => {
    //     // get result, which is salt
    //     console.log("Result is: " + result);
    // }).catch(err => console.log("There was an error: " + err));

    // console.log(savedSalt);
    // console.log(generatedSalt);
    // savedHash = await getSaltedHash("giles", "Well,HiThere", savedSalt.saltValue, storedHash);
    // console.log(savedHash);
    //await getOnTheFlyHash("jwleafj", savedSalt);
    //await getOnTheFlyHash("whatabout", savedSalt);
    //await getOnTheFlyHash("fewljfalwjf", savedSalt);
    //await getOnTheFlyHash("Well,HiThere", savedSalt);
}
// getOnTheFlyHash("Howaboutthis", saltRounds);
// compare(storedHash, hashOnTheFly, saltRounds);
// getOnTheFlyHash("falewjaw", saltRounds);
// compare(storedHash, hashOnTheFly, saltRounds);
// getOnTheFlyHash("fewljfalwjf", saltRounds);
// compare(storedHash, hashOnTheFly, saltRounds);

main();

// checkPasswordValidity("TryThat");
// checkPasswordValidity("TryThis");
// checkPasswordValidity("fewljfalwjf");

// getHash("Howaboutthis", savedSalt);
// getHash("OryThis", savedSalt);
// getHash("TryThisInstead", savedSalt);
// getHash("TryThis", savedSalt);