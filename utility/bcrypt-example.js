let bcrypt = require('bcrypt');

let saltRounds = 10;

let savedSalt = "";
let savedHash = "";
let storedHash = "";
let hashOnTheFly = "";

async function getSalt(password) {
    bcrypt.genSalt(10, function (err, salt) {
        if (err) { console.log(err); }
        // console.log(salt);
        if (salt) {
            return salt;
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
        }
    })
}

async function getSaltedHash(password, savedSalt){
    bcrypt.hash(password, savedSalt, function (err, hash) {
        if (hash) {
            // storedHash = hash;
            // console.log(storedHash);
            return hash;
        } else {
            console.log("Error creating password.");
            return "no-hash";
        }
    })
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
    //await getSalt("Well,HiThere");
    await getSaltedHash("Well,HiThere", savedSalt);
    await getOnTheFlyHash("jwleafj", savedSalt);
    await getOnTheFlyHash("whatabout", savedSalt);
    await getOnTheFlyHash("fewljfalwjf", savedSalt);
    await getOnTheFlyHash("Well,HiThere", savedSalt);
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