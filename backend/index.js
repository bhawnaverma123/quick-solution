const express = require('express');
const multer = require('multer');
const xlsx = require('xlsx');
const csv = require('csv-parser');
const fs = require('fs');
const Groq = require('groq-sdk');
const nodemailer = require('nodemailer');
const cors = require('cors');
const helmet = require('helmet');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
const port = 3001;

app.use(cors());
app.use(helmet());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY, // Set your Groq API key
});

const transporter = nodemailer.createTransporter({
  service: 'gmail', // or your email service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const upload = multer({ dest: 'uploads/' });

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Quick-Response Tool API',
      version: '1.0.0',
    },
  },
  apis: ['./index.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * /upload:
 *   post:
 *     summary: Upload a file and send summary to email
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *       - in: formData
 *         name: file
 *         type: file
 *         required: true
 *       - in: formData
 *         name: email
 *         type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Summary sent successfully
 */
app.post('/upload', upload.single('file'), async (req, res) => {
  const { email } = req.body;
  const file = req.file;

  if (!file || !email) {
    return res.status(400).json({ error: 'File and email are required' });
  }

  try {
    let data = [];
    if (file.mimetype === 'text/csv') {
      fs.createReadStream(file.path)
        .pipe(csv())
        .on('data', (row) => data.push(row))
        .on('end', async () => {
          const summary = await generateSummary(data);
          await sendEmail(email, summary);
          res.json({ message: 'Summary sent successfully' });
        });
    } else if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
      const workbook = xlsx.readFile(file.path);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      data = xlsx.utils.sheet_to_json(worksheet);
      const summary = await generateSummary(data);
      await sendEmail(email, summary);
      res.json({ message: 'Summary sent successfully' });
    } else {
      res.status(400).json({ error: 'Invalid file type' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  } finally {
    fs.unlinkSync(file.path); // Clean up
  }
});

async function generateSummary(data) {
  const prompt = `Summarize the following sales data into a professional narrative: ${JSON.stringify(data.slice(0, 100))}`; // Limit data for API
  const response = await groq.chat.completions.create({
    messages: [{ role: 'user', content: prompt }],
    model: 'llama3-8b-8192',
  });
  return response.choices[0].message.content;
}

async function sendEmail(to, summary) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: 'Sales Data Summary',
    text: summary,
  };
  await transporter.sendMail(mailOptions);
}

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});