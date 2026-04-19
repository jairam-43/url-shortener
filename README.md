# URL Shortener API

A REST API to shorten long URLs built with Node.js, Express and MongoDB.

## Features
- Shorten any long URL
- Redirect using short code
- Track click count per URL

## Tech Stack
- Node.js
- Express.js
- MongoDB + Mongoose

## API Routes
| Method | Route | Description |
|--------|-------|-------------|
| POST | /shorten | Shorten a URL |
| GET | /:code | Redirect to original URL |
| GET | /stats/:code | Get click stats |

## Setup
1. Clone the repo
2. Run `npm install`
3. Create `.env` file with `MONGO_URI` and `PORT`
4. Run `nodemon app.js`