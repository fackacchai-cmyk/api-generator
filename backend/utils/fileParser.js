const csv = require('csvtojson');

// Kaam: JSON ya CSV file buffer ko JavaScript object mein convert karta hai
async function parseFile(fileBuffer, fileType) {
  if (fileType === 'application/json') {
    return JSON.parse(fileBuffer.toString());
  }
  if (fileType === 'text/csv') {
    return await csv().fromString(fileBuffer.toString());
  }
  throw new Error('Sirf JSON aur CSV supported hai');
}

module.exports = { parseFile };
