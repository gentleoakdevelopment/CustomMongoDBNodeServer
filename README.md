# Custom MongoDB Node Server

This project is an Express server that connects to a local MongoDB database.

## Prerequisites

Install Git and a current Node.js LTS release (npm is included with Node.js):

- [Node.js downloads](https://nodejs.org/en/download)
- [Git downloads](https://git-scm.com/downloads)

Verify the installations:

```sh
node --version
npm --version
git --version
```

## Install MongoDB Community Edition

Install MongoDB Community Edition for your operating system by following the
[official MongoDB installation instructions](https://www.mongodb.com/docs/manual/administration/install-community/).
Start the MongoDB service and leave it running while using this application. The
server expects MongoDB at `localhost:27017`.

## Install mongosh

`mongosh` is the MongoDB command-line shell and is installed separately from
MongoDB Community Edition. Follow the [official mongosh installation
instructions](https://www.mongodb.com/docs/mongodb-shell/install/), then verify
it is available:

```sh
mongosh --version
```

## Download and install the server

Clone this repository and install the dependencies recorded in the lockfile:

```sh
git clone https://github.com/gentleoakdevelopment/CustomMongoDBNodeServer.git
cd CustomMongoDBNodeServer
npm ci
```

## Create the application database and user

Open `mongosh` while MongoDB is running. Create a MongoDB user in the `admin`
authentication database with read/write access to the application's database:

```javascript
use admin
db.createUser({
  user: "restApiAdmin",
  pwd: passwordPrompt(),
  roles: [{ role: "readWrite", db: "secure-rest-api" }]
})
```

Use the same username and password in `model/mongodb-connect.js`, which contains
the connection settings used by the server. Do not commit real passwords to the
repository.

Create the collections used by the application:

```javascript
use secure-rest-api
db.createCollection("users")
db.createCollection("hashes")
```

## Seed the Jest test users

With MongoDB running and the application database configured, seed the login
credentials used by the Jest tests:

```sh
npm run seed:test-users
```

The command is safe to rerun when the existing Jest user credentials match. It
will stop with an error if a fixture username already exists with different
credentials. These are test-only accounts; do not use them in production.

## Run the Express server

From the repository root, start the example server:

```sh
node HelloWorld-ExpressServer.js
```

It listens on [http://localhost:3000](http://localhost:3000). Keep MongoDB
running in the background while the Express server is running.
