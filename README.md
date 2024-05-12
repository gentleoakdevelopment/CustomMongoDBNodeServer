Clone the Git Repository

-----------------------------------------------

Then NPM install needed node modules as follows:

'npm install express'

'npm install multer'

'npm install express-session'

'npm install passport'

'npm install passport-local'

'npm install bcrypt'

'npm install mongodb'

'npm install connect-ensure-login'

'npm install jshashes'

------------------------------------------------

Install MongoDB Community Edition

After install and MongoDB service start, enter "mongosh" on the command line

Type "use secure-rest-api" to create the secure-rest-api database

Then create a db admin user by typing the following:

"use admin"

" db.createUser({user: 'restApiAdmin', pwd: 'EFIOljefl3784', roles: [{role: 'dbAdmin', db: 'secure-rest-api'}]}) "

Then type "use secure-rest-api"

Then type "db.createCollection('users')"

Then type "db.createCollection('hashes')"


--------------------------------------------------

Exit Mongosh

And Type "node HelloWorld-ExpressServer.js" from the command line from the root directory of this GIT repository
