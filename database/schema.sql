DROP TABLE IF EXISTS destinations, messages;
CREATE TABLE destinations (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(30) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(1000) NOT NULL DEFAULT 'images/placeholder.svg'
);
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  topic VARCHAR(60) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
