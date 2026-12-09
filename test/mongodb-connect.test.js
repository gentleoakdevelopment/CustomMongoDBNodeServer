const mongodb = require('../model/mongodb-connect');
const testUsers = require('./test-users');

let dbConnection;
const usersCreatedByTest = [];

beforeAll(async () => {
    dbConnection = await mongodb.dbConnect();

    for (const [username, password] of testUsers) {
        const existingUser = await dbConnection.collection('users').findOne({username});
        if (existingUser) {
            const result = await mongodb.checkPassword(dbConnection, username, password);
            if (!result || result.valid !== true) {
                throw new Error(`Jest user "${username}" already exists with different credentials.`);
            }
        } else {
            await mongodb.addUser(dbConnection, username, password);
            usersCreatedByTest.push([username, password]);
        }
    }
});

afterAll(async () => {
    if (dbConnection) {
        for (const [username, password] of usersCreatedByTest) {
            await mongodb.removeUser(dbConnection, username, password);
        }
        await mongodb.closeDb();
    }
});

describe('MongoDB login checks', () => {
    test.each([
        ['gilesj', 'costcoiswonderful', true],
        ['jy', 'ginandjuice', true],
        ['gp', 'soldierboydenglass', true],
        ['lp', 'recordsarenicelikesugarandspice', true],
        ['nl', 'thefaultinourstars', true],
        ['va', 'guiltyornotguilty', true],
        ['ca', 'thereisnotlifewithoutfood', true],
        ['kg', 'mlbpitcher', true],
        ['gilesj', '-costcoiswonderful', false],
        ['gp', '-soldierboydenglass', false],
        ['nl', '-thefaultinourstars', false],
        ['va', '-guiltyornotguilty', false],
        ['missing-user', 'missing-password', false],
    ])('checks login for %s', async (username, password, valid) => {
        const result = await mongodb.checkPassword(dbConnection, username, password);

        if (valid) {
            expect(result).toEqual({valid: true, username});
        } else {
            expect(result).not.toEqual({valid: true, username});
        }
    });
});
