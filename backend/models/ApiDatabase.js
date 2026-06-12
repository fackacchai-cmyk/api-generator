const mongoose = require('mongoose');

// Kaam: MongoDB mein data ka structure define karta hai
const ApiDatabaseSchema = new mongoose.Schema({
  apiKey:    { type: String, required: true, unique: true },
  label:     { type: String, default: 'My API' },
  data:      { type: mongoose.Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ApiDatabase', ApiDatabaseSchema);
