const express = require('express');
const app = express();
app.use(express.json());

const pendingInvites = new Map(); // Stores pending invites

// Send an invite
app.post('/api/invite', (req, res) => {
    const { from, to } = req.body;
    if (!from || !to) return res.status(400).json({ error: 'Missing data' });
    pendingInvites.set(to, from);
    res.json({ success: true });
});

// Check for incoming invites
app.get('/api/invites/:username', (req, res) => {
    const invite = pendingInvites.get(req.params.username);
    if (invite) {
        pendingInvites.delete(req.params.username);
        return res.json({ hasInvite: true, from: invite });
    }
    res.json({ hasInvite: false });
});

app.listen(3000, () => console.log('Backend running on port 3000'));