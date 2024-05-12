//const createReadStream = require('fs');
const crypto = require('crypto');
const bcrypt = require('bcrypt');
//const { argv } = require('process');
  
let password = "FEFIU$&#*($)";
  
let key = "ipoergaeroifj";
// let salt = crypto.randomBytes(16);
let generatedHash = "";
let keylength = 64;

function getSalt(numBytes) {
    if (!numBytes) {
        numBytes = 16; //default to 16 bytes
    }

    // return salt = crypto.randomBytes(numBytes, (err, saltBuffer) => {
    //     if(err) {
    //         console.log("Error generating salt.");
    //         throw(err);
    //     } else if (saltBuffer) {
    //         console.log("Salt generated.");
    //         return saltBuffer.toString('hex');
    //     }
    // })

    salt = crypto.randomBytes(numBytes);

    return salt.toString('hex');
}

function compare(enteredPassword) {
    crypto.scrypt(password, salt, keylength, (err, newKey) => {
        if (err) {console.log(err); return;}
        let newHash = newKey.toString('hex');
        console.log("savedSalt: " + salt);
        console.log("New Hash: " + newHash);
        if (hash == newHash){
            console.log("Password valid.");
        } else {
            console.log("Invalid Password.");
        }
    })
}

async function hash(enteredPassword, salt) {
    return new Promise( (resolve, reject) => {
        crypto.pbkdf2(enteredPassword, salt, 20, 64, 'sha512', (err, derivedKey) => {
            if (err) {
                console.log(err)
                throw(reject(err));
            } else if (derivedKey) {
                console.log("Pass was: " + enteredPassword.charAt(1) + enteredPassword.charAt(1) +
                        enteredPassword.charAt(enteredPassword.length-2) + enteredPassword.charAt(enteredPassword.length-1) + 
                        derivedKey.toString('hex') + '/rn');  
                return resolve(derivedKey.toString('hex'));
            }
        })
    })
}

function main() {
    // console.log(crypto.createSecretKey(key));

    // crypto.generateKey('aes', {length: 256}, (err, key) => {
    //     if(err) {console.log(err);}
    //     if(key) {console.log(key.export().toString('hex'));}
    // })

    // console.log(key);

    // console.log(crypto.getCiphers());
    // console.log(crypto.getHashes());

    // salt = bcrypt.genSalt(10)
    //     .then(generatedSalt => { console.log(generatedSalt); return generatedSalt;})
    //     .catch(err => {console.log(err); return "no-salt"});

    // crypto.scrypt(password, salt, keylength, (err, derivedKey) => {
    //     if (err) {console.log(err); return; }
    //     console.log("Salt: " + salt);
    //     console.log(derivedKey.toString('hex'));
    //     hash = derivedKey.toString('hex');
    //     console.log("Original: " + hash);

    // })

    // crypto.pbkdf2('mypasswordstealth', 'salt', 100000, 512, 'sha512', (err, derivedKey) => {
    //     if (err) throw err;
    //     console.log(derivedKey);  // '3745e48...aa39b34'
    //   });
    //console.log(crypto.createSecretKey(key));

    // crypto.generateKey('aes', {length: 256}, (err, key) => {
    //     if(err) {console.log(err);}
    //     if(key) {console.log(key.export().toString('hex'));}
    // })

    //console.log(key);

    // console.log(crypto.getCiphers());
    // console.log(crypto.getHashes());

    // compare("iowefowjaifie");
    // compare("lkefjaowefji");
    // compare("efoijajefoji");
    // compare("EFIU$&#*($)");
    // compare("FEFIU$&#*($");
    // compare("FEFIU$&#*($)");

    //async get salt
    // let salt = getSalt(16).then( result => {
    //     console.log(result);
    //     return result;
    // }).catch(err => console.log("There was an error: " + err));
    // console.log(salt);

    //synchronous get salt
    let salt = getSalt(16);
    console.log(salt);

    // hash(password, salt).then( result => {
    //     console.log("hash is: " + result);
    // }).catch(err => console.log("There was an error: " + err));

    // hash("lkefjaowefji", salt).then( result => {
    //     console.log("hash is: " + result);
    // }).catch(err => console.log("There was an error: " + err));
    // hash("efoijajefoji", salt).then( result => {
    //     console.log("hash is: " + result);
    // }).catch(err => console.log("There was an error: " + err));
    // hash("EFIU$&#*($)", salt).then( result => {
    //     console.log("hash is: " + result);
    // }).catch(err => console.log("There was an error: " + err));
    // hash("FEFIU$&#*($", salt).then( result => {
    //     console.log("hash is: " + result)
    // }).catch(err => console.log("There was an error: " + err));
    // hash("FEFIU$&#*($)", salt).then( result => {
    //     console.log("hash is: " + result)
    // }).catch(err => console.log("There was an error: " + err));
    let data = "bondyield";

    hash(data, '2fe9e08bf8ed0c838919c90023ff6f31').then( result => {
        console.log("hash is: " + result);
    }).catch(err => console.log("There was an error: " + err));

    hash("bond", '2fe9e08bf8ed0c838919c90023ff6f31').then( result => {
        console.log("hash is: " + result);
    }).catch(err => console.log("There was an error: " + err));

    hash("bondyield", '2fe9e08bf8ed0c838919c90023ff6f31').then( result => {
        console.log("hash is: " + result);
    }).catch(err => console.log("There was an error: " + err));
}

main();

//   const input = createReadStream(filename);
//   input.on('readable', () => {
//     // Only one element is going to be produced by the
//     // hash stream.
//     const data = input.read();
//     if (data)
//       hash.update(data);
//     else {
//       console.log(`${hash.digest('hex')} ${filename}`);
//     }
//   });

