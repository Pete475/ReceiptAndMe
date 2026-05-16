import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import { OpenAI } from 'openai';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

app.post(
  '/api/scan-receipt',
  upload.single('receipt'),
  async (req, res): Promise<any> => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No receipt file uploaded' });
      }

      const base64Image = req.file.buffer.toString('base64');
      const mimeType = req.file.mimetype;

      const prompt = `
      Analyze this receipt image closely. Extract the exact transaction date, 
      determine the full month name (e.g., 'January', 'February'), extract the vendor/store name, 
      the total dollar amount paid, and categorize it into a standard business tax deduction category 
      (e.g., Meals & Entertainment, Office Supplies, Travel, Utilities, Software/Subscriptions, Rent).
    `;
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              {
                type: 'image_url',
                image_url: {
                  url: `data:${mimeType};base64,${base64Image}`,
                },
              },
            ],
          },
        ],
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'receipt_extraction',
            strict: true,
            schema: {
              type: 'object',
              properties: {
                date: { type: 'string', description: 'YYYY-MM-DD format' },
                month: {
                  type: 'string',
                  description: 'Full month name capitalized',
                },
                vendor: { type: 'string' },
                total: { type: 'number' },
                taxCategory: { type: 'string' },
              },
              required: ['date', 'month', 'vendor', 'total', 'taxCategory'],
              additionalProperties: false,
            },
          },
        },
      });
      const rawData = completion.choices[0].message.content;

      if (!rawData) {
        throw new Error('Failed to parse data from OpenAI');
      }

      const structuredReceiptData = JSON.parse(rawData);

      // Send the structured data cleanly back to the React client
      return res.status(200).json(structuredReceiptData);
    } catch (error: any) {
      console.error('Processing Error:', error.message || error);
      return res
        .status(500)
        .json({ error: 'Internal server error processing the receipt.' });
    }
  },
);

app.listen(port, () => {
  console.log(`Secure backend listening at http://localhost:${port}`);
});
