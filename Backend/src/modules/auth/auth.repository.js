import pool from '../../config/db.js';

export async function createUser({ name, email, passwordHash }) {
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
    [name, email, passwordHash]
  );
  return result.insertId;
}

export async function findUserByEmail(email){
  const [rows] = await pool.query(
    'SELECT id, name, email, password_hash, role, status FROM users WHERE email = ?', [email]
  );

  return rows[0];
}

export async function findUserById(id) {
  const [rows] = await pool.query(
    'SELECT id, name, email, role, status FROM users WHERE id = ?', [id]
  );

  return rows[0];
}