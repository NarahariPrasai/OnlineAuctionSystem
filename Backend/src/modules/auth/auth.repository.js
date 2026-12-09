import pool from '../../config/db.js';

export async function createUser({ name, email, passwordHash}){
    const [result] = await pool.query(
        'INSERT INTO users(name, email, password_hash) VALUES (?, ?, ?)',[name, email, passwordHash]
    );
    return result.insertId;
}