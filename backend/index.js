require('dotenv').config();
const express  = require('express');
const mongoose = require('mongoose');
const multer   = require('multer');
const cors     = require('cors');

const { handleUpload } = require('./controllers/uploadController');
const { handleQuery  } = require('./controllers/queryController');
const { verifyApiKey } = require('./middleware/authMiddleware');

const app    = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(express.json());

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected ✅'))
  .catch(err => console.log('DB Error ❌:', err));

// ─── Routes ───────────────────────────────
// POST → File upload karo, API key lo
app.post('/api/upload', upload.single('file'), handleUpload);

// GET  → API key se data access karo
app.get('/api/query', verifyApiKey, handleQuery);

// Health check
app.get('/', (req, res) => res.json({ status: 'API Generator chal raha hai 🚀' }));

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server port ${process.env.PORT || 3000} pe chal raha hai 🚀`);
});
