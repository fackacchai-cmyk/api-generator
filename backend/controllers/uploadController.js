const { generateApiKey } = require('../utils/keyGenerator');
const { parseFile }      = require('../utils/fileParser');
const ApiDatabase        = require('../models/ApiDatabase');

// Kaam: File upload handle karta hai
async function handleUpload(req, res) {
  try {
    const file  = req.file;
    const label = req.body.label || 'My API';

    if (!file) {
      return res.status(400).json({ error: 'Koi file nahi mili!' });
    }

    const parsedData = await parseFile(file.buffer, file.mimetype);
    const apiKey = generateApiKey();

    await new ApiDatabase({ apiKey, label, data: parsedData }).save();

    res.json({
      success:  true,
      apiKey,
      label,
      endpoint: `${process.env.BASE_URL}/api/query`,
      usage: {
        full_data: `GET ${process.env.BASE_URL}/api/query`,
        search:    `GET ${process.env.BASE_URL}/api/query?search=VALUE&field=FIELDNAME`,
        header:    `x-api-key: ${apiKey}`
      },
      message: 'Teri API ready hai!'
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { handleUpload };
