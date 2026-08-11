import { fetchMessages, saveMessage } from '../services/messageService.js';

export const getMessages = async (req, res, next) => {
  try {
    const messages = await fetchMessages();
    res.status(200).json(messages);
  } catch (error) {
    next(error);
  }
};

export const postMessage = async (req, res, next) => {
  try {
    const { username, message } = req.body;
    if (!username || !message || !message.trim()) {
      return res.status(400).json({ error: 'Username and message are required.' });
    }

    const savedMessage = await saveMessage({ username, message: message.trim() });
    res.status(201).json(savedMessage);
  } catch (error) {
    next(error);
  }
};
