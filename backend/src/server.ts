import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize Gemini
// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
let aiClient: GoogleGenAI | null = null;
if (apiKey && apiKey !== 'YOUR_API_KEY_HERE') {
    aiClient = new GoogleGenAI({ apiKey });
} else {
    console.warn("GEMINI_API_KEY or API_KEY not provided or is placeholder.");
}

// Routes

// Chat Route
// Chat Route
app.post('/api/chat', async (req, res) => {
    try {
        const { message, history } = req.body;

        // Mock Response if AI is not configured
        if (!aiClient) {
            console.log("Serving mock response for:", message);
            const mockResponses = [
                "That's a great question! At Zynocs, we specialize in scalable web architectures using React and Node.js.",
                "We recommend a cloud-native approach for that, utilizing AWS or Google Cloud for maximum reliability.",
                "Absolutely. Security is our top priority. We implement OAuth2 and JWT by default.",
                "Yes, we can definitely help with that. Our team has extensive experience in AI integration.",
                "I'd suggest scheduling a consultation with our lead architect to discuss your specific requirements."
            ];
            // Simple deterministic mock based on message length
            const mockReply = mockResponses[message.length % mockResponses.length];

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            return res.json({ text: `[DEMO MODE] ${mockReply}` });
        }

        const systemInstruction = `You are "Zynocs AI", a senior technical consultant for the IT company Zynocs. 
        Your goal is to help potential clients understand what technologies they might need for their projects.
        Be professional, concise, and enthusiastic about technology.
        Zynocs specializes in: Web Development, Mobile Apps (React Native), Cloud Infrastructure (AWS/GCP), and AI Integration.
        If asked about pricing, suggest they fill out the contact form for a quote.
        Keep responses under 100 words unless technical details are requested.`;

        const conversationContext = history && Array.isArray(history)
            ? history.map((msg: any) => `${msg.role === 'user' ? 'Client' : 'Zynocs AI'}: ${msg.text}`).join('\n')
            : '';

        const fullPrompt = `${conversationContext}\nClient: ${message}\nZynocs AI:`;

        const response = await aiClient.models.generateContent({
            model: 'gemini-1.5-flash',
            contents: fullPrompt,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.7,
            }
        });

        res.json({ text: response.text });
    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({ error: 'Failed to process AI request' });
    }
});

// Dashboard Data (Mock)
app.get('/api/dashboard/metrics', (req, res) => {
    res.json([
        { label: 'System Uptime', value: '99.99%', trend: '+0.01%', icon: 'Activity', color: 'text-green-400', bg: 'bg-green-500/10' },
        { label: 'API Latency', value: '24ms', trend: '-12ms', icon: 'Zap', color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
        { label: 'Database Load', value: '34%', trend: 'Stable', icon: 'Database', color: 'text-blue-400', bg: 'bg-blue-500/10' },
        { label: 'Security Threats', value: '0', trend: 'Protected', icon: 'Shield', color: 'text-brand-400', bg: 'bg-brand-500/10' },
    ]);
});

app.get('/api/dashboard/activities', (req, res) => {
    res.json([
        { time: '10:42 AM', title: 'Deployment Successful', desc: 'v2.4.0 deployed to production', type: 'success' },
        { time: '09:15 AM', title: 'Automated Backup', desc: 'Database snapshot #8821 created', type: 'info' },
        { time: 'Yesterday', title: 'Security Scan', desc: 'Vulnerability audit completed (Clean)', type: 'neutral' },
    ]);
});

// Admin Data (Mock)
app.get('/api/admin/stats', (req, res) => {
    res.json([
        { label: 'Total Revenue (YTD)', value: '$2.4M', trend: '+12%', color: 'text-green-400', bg: 'bg-green-500/10', icon: 'DollarSign' },
        { label: 'Active Projects', value: '14', trend: '+2', color: 'text-blue-400', bg: 'bg-blue-500/10', icon: 'Server' },
        { label: 'Pending Invoices', value: '$145k', trend: '3 Inv', color: 'text-yellow-400', bg: 'bg-yellow-500/10', icon: 'Clock' },
        { label: 'System Load', value: '42%', trend: 'Optimal', color: 'text-brand-400', bg: 'bg-brand-500/10', icon: 'Activity' },
    ]);
});

app.get('/api/admin/sales', (req, res) => {
    res.json([
        { client: 'FinTech Nova', project: 'Core Migration', amount: '$45,000', date: '2 mins ago', status: 'Paid' },
        { client: 'HealthGuard', project: 'AI Module', amount: '$12,500', date: '4 hours ago', status: 'Pending' },
        { client: 'Nexus Stream', project: 'Video CDN', amount: '$28,000', date: '1 day ago', status: 'Paid' },
        { client: 'RetailX', project: 'Security Audit', amount: '$8,000', date: '1 day ago', status: 'Paid' },
        { client: 'LogisticsCo', project: 'ERP Integration', amount: '$55,000', date: '2 days ago', status: 'Overdue' },
    ]);
});

app.get('/api/admin/projects', (req, res) => {
    res.json([
        { name: 'FinTech Core', client: 'FinTech Nova', progress: 85, status: 'On Track', team: 6 },
        { name: 'Medi-AI Beta', client: 'HealthGuard', progress: 32, status: 'At Risk', team: 4 },
        { name: 'Stream V2', client: 'Nexus', progress: 60, status: 'On Track', team: 8 },
        { name: 'CyberShield', client: 'Global Logistics', progress: 95, status: 'Deploying', team: 3 },
    ]);
});

app.get('/api/admin/logs', (req, res) => {
    res.json([
        { type: 'deploy', msg: 'Deployed v2.4.1 to Production (US-East)', time: '10:42:05' },
        { type: 'alert', msg: 'High Latency detected in EU-West-2 DB Cluster', time: '10:40:12' },
        { type: 'user', msg: 'Client Login: Sarah (FinTech Nova)', time: '10:38:00' },
        { type: 'sale', msg: 'Invoice #INV-2099 Paid by Nexus Stream', time: '10:15:22' },
        { type: 'system', msg: 'Automated Backup Completed (42GB)', time: '09:00:00' },
    ]);
});

// Project Details Route (Mock for "Active" project)
app.get('/api/project/details', (req, res) => {
    res.json({
        columns: {
            backlog: [
                { id: 1, title: 'Implement Dark Mode', priority: 'Low', tag: 'UI' },
                { id: 2, title: 'Audit Logs Export', priority: 'Medium', tag: 'Backend' },
            ],
            inProgress: [
                { id: 3, title: 'Stripe Payment Gateway', priority: 'High', tag: 'Integration' },
                { id: 4, title: 'User Profile Settings', priority: 'Medium', tag: 'Frontend' },
            ],
            review: [
                { id: 5, title: 'GraphQL Schema Optimization', priority: 'High', tag: 'Database' },
            ],
            done: [
                { id: 6, title: 'Initial AWS Setup', priority: 'Critical', tag: 'DevOps' },
                { id: 7, title: 'Authentication Flow', priority: 'High', tag: 'Security' },
            ]
        },
        team: [
            { name: 'Alex M.', role: 'Lead Architect', online: true, email: 'alex@zynocs.com' },
            { name: 'Sarah J.', role: 'Frontend Dev', online: true, email: 'sarah@zynocs.com' },
            { name: 'Mike T.', role: 'DevOps', online: false, email: 'mike@zynocs.com' },
            { name: 'Emily R.', role: 'UI/UX Designer', online: true, email: 'emily@zynocs.com' },
        ],
        files: [
            { name: 'system_architecture.pdf', size: '2.4 MB', type: 'PDF', updated: '2 days ago' },
            { name: 'api_documentation.md', size: '142 KB', type: 'Markdown', updated: '4 hours ago' },
            { name: 'main.tsx', size: '12 KB', type: 'React', updated: 'Just now' },
            { name: 'global.css', size: '8 KB', type: 'CSS', updated: '1 day ago' },
            { name: 'schema.graphql', size: '24 KB', type: 'GraphQL', updated: '3 days ago' },
        ],
        invoices: [
            { id: 'INV-2024-001', date: 'Oct 01, 2024', amount: '$12,500.00', status: 'Paid', description: 'Phase 1: Discovery & Architecture' },
            { id: 'INV-2024-002', date: 'Oct 15, 2024', amount: '$15,000.00', status: 'Paid', description: 'Phase 2: Core Development Sprint 1' },
            { id: 'INV-2024-003', date: 'Nov 01, 2024', amount: '$15,000.00', status: 'Pending', description: 'Phase 2: Core Development Sprint 2' },
        ]
    });
});

// Contact Route
app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    console.log("Contact Form Submission:", { name, email, subject, message });

    // Simulate delay
    setTimeout(() => {
        res.json({ success: true, message: 'Message received' });
    }, 1000);
});

// Login Route
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (email === 'admin@zynocs.com' && password === 'admin123') {
        return res.json({ success: true, role: 'client', token: 'mock-client-token' });
    } else if (email === 'owner@zynocs.com' && password === 'admin123') {
        return res.json({ success: true, role: 'admin', token: 'mock-admin-token' });
    } else {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
