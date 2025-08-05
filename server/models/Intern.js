const mongoose = require('mongoose');

const internSchema = new mongoose.Schema({
  name: String,
  referralCode: String,
  donations: Number
});

module.exports = mongoose.model('Intern', internSchema);
