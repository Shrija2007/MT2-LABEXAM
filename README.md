
# College Event Registration Application

## Project Description
A College Event Registration Application developed using Node.js, Express.js and MongoDB.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- JavaScript

## Project Structure
- expressApp.js - Express server and REST API
- events.mongodb.js - MongoDB queries
- package.json - Project configuration
- .gitignore - Ignored files
- screenshots - Output screenshots

## Installation

1. Install Node.js.
2. Install project dependencies:

   npm install

3. Start the Express server:

   node expressApp.js

4. Open the browser at:

   http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Welcome page |
| GET | /rules | Display event rules |
| GET | /events | Get all events |
| GET | /events/:id | Get event by ID |
| POST | /events | Add a new event |
| PUT | /events/:id | Update an event |
| DELETE | /events/:id | Delete an event |
| POST | /events/:id/register | Register for an event |

## MongoDB
Database Name: eventsDB

Collection Name: events

MongoDB queries are available in events.mongodb.js.

## Author
College Event Registration Application
