const mongodb = require('../model/mongodb-connect');
const testUsers = require('../test/test-users');

async function seedTestUsers() {
    let dbConnection;

    try {
        dbConnection = await mongodb.dbConnect();

        for (const [username, password] of testUsers) {
            const existingUser = await dbConnection.collection('users').findOne({username});
            if (existingUser) {
                const result = await mongodb.checkPassword(dbConnection, username, password);
                if (!result || result.valid !== true) {
                    throw new Error(`Jest user "${username}" already exists with different credentials.`);
                }
                console.log(`Jest user "${username}" already seeded.`);
                continue;
            }

            const added = await mongodb.addUser(dbConnection, username, password);
            if (!added) {
                throw new Error(`Could not seed Jest user "${username}".`);
            }
            console.log(`Seeded Jest user "${username}".`);
        }
    } finally {
        if (dbConnection) {
            await mongodb.closeDb();
        }
    }
}

seedTestUsers().catch((error) => {
    console.error('Failed to seed Jest users:', error);
    process.exitCode = 1;
});
