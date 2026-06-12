const ApiDatabase = require('../models/ApiDatabase');

// Kaam: Har request mein API key verify karta hai
async function verifyApiKey(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey) {
    return res.status(401).json({ error: 'API key dalo! Header: x-api-key' });
  }

  const record = await ApiDatabase.findOne({ apiKey });

  if (!record) {
    return res.status(403).json({ error: 'Invalid API key' });
  }

  req.dbRecord = record;
  next();
}

module.exports = { verifyApiKey };
