# Blogging REST API

A simple blogging REST API built with Node.js, Express, and MongoDB using Mongoose.

## Features

- Create a post
- List all posts
- Filter posts by category
- Get a single post by ID
- Update a post
- Delete a post
- Pagination support for list endpoints
- Separate `Post` and `Category` models

## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose

## Project Structure

```bash
src/
  app.js
  config/
    db.js
  controllers/
    blogController.js
  models/
    blogModel.js
  routes/
    blogRoutes.js
server.js
package.json
```

## Installation

1. Clone the project and navigate to the folder.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file from the example:

```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB connection string:

```env
MONGO_URI=mongodb://127.0.0.1:27017/blog-api
PORT=5000
```

## Run the server

```bash
npm start
```

The server will start on:

```bash
http://localhost:5000
```

## API Endpoints

### Create a post

- Method: `POST`
- URL: `/posts`

Request body:

```json
{
  "title": "My First Post",
  "body": "This is the body of the post",
  "category": "Tech"
}
```

### Get all posts

- Method: `GET`
- URL: `/posts`

Optional query params:

- `category`: filter posts by category name
- `page`: page number
- `limit`: number of posts per page

Example:

```bash
GET /posts?category=Tech&page=1&limit=5
```

### Get a single post

- Method: `GET`
- URL: `/posts/:id`

### Update a post

- Method: `PUT`
- URL: `/posts/:id`

Example body:

```json
{
  "title": "Updated title",
  "body": "Updated content"
}
```

### Delete a post

- Method: `DELETE`
- URL: `/posts/:id`

## Example cURL Commands

### Create post

```bash
curl -X POST http://localhost:5000/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Post",
    "body": "This is the body of the post",
    "category": "Tech"
  }'
```

### Get all posts

```bash
curl http://localhost:5000/posts
```

### Get a single post

```bash
curl http://localhost:5000/posts/64abc123
```

### Update a post

```bash
curl -X PUT http://localhost:5000/posts/64abc123 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated title"
  }'
```

### Delete a post

```bash
curl -X DELETE http://localhost:5000/posts/64abc123
```

## Notes

- Categories are created automatically if they do not already exist.
- The API returns paginated results when listing posts.
