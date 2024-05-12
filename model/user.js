let mongoose = require('mongoose');
let passportLocalMongoose = require('passport-local-mongoose');

mongoose.connect('mongodb://localhost/users', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const Schema = mongoose.Schema;

const User = new Schema({
    username: String,
    password: String
})

User.plugin(passportLocalMongoose);

module.export = mongoose.model('userData', User, 'userData');

