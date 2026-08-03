import express from 'express';
import { pipeline } from '@huggingface/transformers';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from 'public' folder
app.use(express.static('public'));

// Load model ONCE when server starts
console.log('🔄 Loading AI model... (this happens once)');
const generator = await pipeline('text-generation', 'Xenova/gpt2', {
    quantized: true,
});
console.log('✅ Model ready!');

// API endpoint for generation
app.post('/generate', async (req, res) => {
    try {
        const { prompt } = req.body;
        
        if (!prompt || prompt.trim() === '') {
            return res.json({ 
                success: false, 
                error: 'Please provide a prompt' 
            });
        }

        const result = await generator(prompt, {
            max_new_tokens: 100,
            temperature: 0.7,
            do_sample: true,
        });

        res.json({ 
            success: true,
            text: result[0].generated_text 
        });
    } catch (error) {
        console.error('Generation error:', error);
        res.json({ 
            success: false, 
            error: error.message 
        });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'AI Server Running! 🚀',
        model: 'Xenova/gpt2',
        endpoints: {
            generate: 'POST /generate',
            health: 'GET /api/health'
        }
    });
});

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📱 Visit: https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.replit.app`);
});