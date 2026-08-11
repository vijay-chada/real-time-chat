import Message from '../models/Message.js';

export const fetchMessages = async () => {
  const rows = Message.findAll();
  return rows.map((row) => ({
    id: row.id,
    _id: row.id,
    username: row.username,
    message: row.message,
    createdAt: row.created_at,
  }));
};

export const saveMessage = async ({ username, message }) => {
  const row = Message.create({ username, message });
  return {
    id: row.id,
    _id: row.id,
    username: row.username,
    message: row.message,
    createdAt: row.created_at,
  };
};


