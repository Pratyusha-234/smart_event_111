import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// Validate required environment variables
const requiredEnvVars = ["DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME"];
const missingVars = requiredEnvVars.filter((varName) => !process.env[varName]);

if (missingVars.length > 0) {
  console.error(
    "❌ Missing required environment variables:",
    missingVars.join(", ")
  );
  console.error("Please create a .env file with the following variables:");
  console.error("DB_HOST=localhost");
  console.error("DB_USER=your_mysql_username");
  console.error("DB_PASSWORD=your_mysql_password");
  console.error("DB_NAME=your_database_name");
  process.exit(1);
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test database connection
pool
  .getConnection()
  .then((connection) => {
    console.log("✅ MySQL database connected successfully");
    console.log(`   Host: ${process.env.DB_HOST}`);
    console.log(`   Database: ${process.env.DB_NAME}`);
    connection.release();
  })
  .catch((error) => {
    console.error("❌ MySQL database connection failed:");
    console.error("   Error:", error.message);
    console.error("   Code:", error.code);
    if (error.code === "ECONNREFUSED") {
      console.error(
        "\n💡 Make sure MySQL server is running on",
        process.env.DB_HOST
      );
    } else if (error.code === "ER_ACCESS_DENIED_ERROR") {
      console.error("\n💡 Check your DB_USER and DB_PASSWORD in .env file");
    } else if (error.code === "ER_BAD_DB_ERROR") {
      console.error(
        "\n💡 Database",
        process.env.DB_NAME,
        "does not exist. Please create it first."
      );
    } else if (
      error.message.includes("postgres") ||
      error.message.includes("gssapi")
    ) {
      console.error(
        "\n⚠️  WARNING: This error suggests PostgreSQL, but the code uses MySQL."
      );
      console.error(
        "   Make sure MySQL is running and your DB_HOST points to MySQL, not PostgreSQL."
      );
      console.error(
        "   Check if PostgreSQL is running on the same port and stop it if needed."
      );
    }
    process.exit(1);
  });

export default pool;
