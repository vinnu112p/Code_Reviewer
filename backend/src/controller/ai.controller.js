const aiService = require('../services/ai.services');

module.exports.getResponse = async (req, res) => {
  try {
    const prompt = req.query.prompt;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt query parameter is required' });
    }

    const aiResponse = await aiService(prompt);

    res.send(aiResponse);
  } catch (error) {
    console.error('Error in AI controller:', error);
    res.status(500).json({ error: 'Failed to generate AI response', details: error.message });
  }
};
