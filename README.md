# CipherStudio Backend

Complete Node.js + Express backend for CipherStudio React IDE.

## Features

- **Express Server** with CORS and JSON parsing
- **MongoDB** integration with Mongoose
- **AWS S3** file storage
- **REST APIs** for projects and files
- **Error handling** and proper JSON responses

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Update `.env` file with your credentials:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/cipherstudio
   AWS_ACCESS_KEY_ID=your_aws_access_key
   AWS_SECRET_ACCESS_KEY=your_aws_secret_key
   AWS_REGION=us-east-1
   S3_BUCKET_NAME=cipherstudio-files
   ```

3. **Start the server:**
   ```bash
   npm start
   # or for development
   npm run dev
   ```

## API Endpoints

### Projects
- `POST /api/projects` - Create project
- `GET /api/projects/:userId` - Get user projects
- `GET /api/projects/project/:id` - Get single project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Files
- `POST /api/files` - Create file/folder
- `GET /api/files/:id` - Get file details
- `PUT /api/files/:id` - Update file content
- `DELETE /api/files/:id` - Delete file/folder

### Health Check
- `GET /api/health` - Server status

## Usage with Frontend

The backend is ready to connect with your React frontend for:
- Save/load projects
- File CRUD operations
- Live preview functionality

Example frontend API calls:
```javascript
// Create project
const response = await fetch('http://localhost:5000/api/projects', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'My Project', userId: 'user123' })
});

// Save file
const fileResponse = await fetch('http://localhost:5000/api/files', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    projectId: 'project_id',
    name: 'App.js',
    type: 'file',
    content: 'console.log("Hello World");'
  })
});
```