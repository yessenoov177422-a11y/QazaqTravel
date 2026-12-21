# QazaqTravel
A travel website about Kazakhstan: visitors browse destinations and send questions.

## Team
| Name | What they did |
|---|---|
| Есенов Бакдаулет | Whole project: website, server, database, admin page, documentation |

## Fixes
| Feedback (what was wrong) | What we changed | File(s) |
|---|---|---|
| (fill in) | | |

## How to run
1. Install Node.js (LTS) and PostgreSQL.
2. `npm install`
3. `createdb -U postgres qazaqtravel`
4. `psql -U postgres -d qazaqtravel -f database/schema.sql`
5. `psql -U postgres -d qazaqtravel -f database/seed.sql`
6. Copy `.env.example` to `.env` and put in your password.
7. `npm start`, then open http://localhost:3000 (admin: /admin.html)

## API
| Method | Route | What it does |
|---|---|---|
| GET | /api/destinations | returns all cards |
| POST | /api/destinations | adds a card |
| DELETE | /api/destinations/:id | deletes a card |
| POST | /api/messages | saves a form message |
| GET | /api/messages | returns all messages |

## Tables
- destinations: id, name, category, description, image
- messages: id, name, email, topic, message, created_at
