const aiService = require('../services/ai.services');

module.exports.getReview = async (req, res) => {
  try {
    const code = req.body.code;

    if (!code) {
      return res.status(400).json({ error: 'Prompt query parameter is required' });
    }

    const aiResponse = await aiService(code);

    res.send(aiResponse);
  } catch (error) {
    console.error('Error in AI controller:', error);
    res.status(500).json({ error: 'Failed to generate AI response', details: error.message });
  }
};
