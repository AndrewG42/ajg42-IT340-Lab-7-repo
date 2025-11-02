const mongoose = require('mongoose');

const MySchema = new mongoose.Schema({
	name: { type: String, required: true, maxlength: 50 },
	createdAt: { type: Date, default: Date.now },
});

const MyModel = mongoose.model('MyModel', MySchema);
module.exports = MyModel;
