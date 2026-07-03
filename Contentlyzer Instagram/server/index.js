import express from 'express';
import cors from 'cors';
import { scrapeInstagramProfile } from './scraper.js';
import { analyzeProfile } from './analyzer.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/audit', async (req, res) => {
  try {
    const { username } = req.body;
    
    if (!username) {
      return res.status(400).json({ error: 'Username is required' });
    }

    // Scrape Instagram profile
    const profileData = await scrapeInstagramProfile(username);
    
    if (!profileData) {
      return res.status(404).json({ error: 'Profile not found or private' });
    }

    // Analyze the profile data
    const analysis = await analyzeProfile(profileData);
    
    res.json({
      profile: profileData,
      analysis
    });
  } catch (error) {
    console.error('Audit error:', error);
    res.status(500).json({ error: 'Failed to audit profile' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});