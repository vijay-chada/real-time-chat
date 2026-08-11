import db from '../config/database.js';

class Message {
  static findAll() {
    const stmt = db.prepare('SELECT id, username, message, created_at FROM messages ORDER BY created_at ASC, id ASC');
    return stmt.all();
  }

  static create({ username, message }) {
    const stmt = db.prepare('INSERT INTO messages (username, message) VALUES (?, ?)');
    const result = stmt.run(username, message);
    const selectStmt = db.prepare('SELECT id, username, message, created_at FROM messages WHERE id = ?');
    return selectStmt.get(result.lastInsertRowid);
  }
}

export default Message;

