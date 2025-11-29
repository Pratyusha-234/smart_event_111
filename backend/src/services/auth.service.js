import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";

const SELECT_USER = "SELECT * FROM users WHERE email = ? LIMIT 1";
const INSERT_USER =
  "INSERT INTO users (first_name, last_name, email, phone, role, password_hash) VALUES (?,?,?,?,?,?)";

export const registerUser = async (payload) => {
  const { firstName, lastName, email, phone, role, password } = payload;
  try {
    const [existing] = await pool.query(SELECT_USER, [email]);
    if (existing.length) {
      const error = new Error("User already exists");
      error.status = 409;
      throw error;
    }
    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(INSERT_USER, [
      firstName,
      lastName,
      email,
      phone,
      role,
      hash,
    ]);
    return { id: result.insertId, email, role };
  } catch (error) {
    // Re-throw known errors
    if (error.status) throw error;

    // Handle database connection errors
    if (error.code === "ECONNREFUSED") {
      const dbError = new Error(
        "Database connection refused. Make sure MySQL is running."
      );
      dbError.status = 503;
      throw dbError;
    }
    if (
      error.message &&
      (error.message.includes("postgres") || error.message.includes("gssapi"))
    ) {
      const dbError = new Error(
        "Database configuration error: Detected PostgreSQL connection attempt, but MySQL is required. Check your DB_HOST and ensure MySQL is running."
      );
      dbError.status = 503;
      throw dbError;
    }
    // Re-throw other database errors
    throw error;
  }
};

export const loginUser = async ({ email, password }) => {
  const [rows] = await pool.query(SELECT_USER, [email]);
  const user = rows[0];
  if (!user) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }
  const token = jwt.sign(
    { id: user.id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.TOKEN_EXPIRY || "1d" }
  );
  return {
    token,
    user: {
      id: user.id,
      role: user.role,
      firstName: user.first_name,
      lastName: user.last_name,
      email: user.email,
    },
  };
};
