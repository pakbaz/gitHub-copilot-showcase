-- Database Setup Script
-- This script runs automatically when PostgreSQL container starts for the first time
-- It sets up the database user permissions and schema

-- Grant privileges to the admin user
GRANT ALL ON SCHEMA public TO admin;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO admin;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO admin;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO admin;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO admin;

-- Ensure the admin user can create tables and sequences
ALTER USER admin CREATEDB;
