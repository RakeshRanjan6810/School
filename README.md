# School Management APIs

This project provides Node.js APIs to manage school data. It uses Express.js and a MySQL database to store and retrieve school records based on geolocation.

## Features

- **Add School**: Add a new school with its name, address, latitude, and longitude.
- **List Schools**: Retrieve a list of all schools sorted by their proximity to a user-specified latitude and longitude.

## Tech Stack

- **Node.js**
- **Express.js**
- **MySQL2** (for database interaction)
- **Joi** (for input validation)
- **Dotenv** (for environment variable management)
- **Cors** (for Cross-Origin Resource Sharing)

## Prerequisites

- **Node.js** (v14 or above)
- **MySQL** Server installed and running locally, or access to a remote MySQL database.

## Setup Instructions

1. **Clone or Download the Repository:**
   Make sure you are in the project folder:
   ```bash
   cd c:\Users\Rakesh_Ranjan\Desktop\Intern
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Database:**
   - Ensure your MySQL server is running.
   - Create a database in MySQL for this project (e.g., `CREATE DATABASE school_db;`).
   - Edit the `.env` file in the root directory to match your database credentials. (You can leave the default values if you use `root` with no password and `school_db` as the database name).

4. **Initialize Table:**
   The `schools` table will be automatically created when the application runs if it doesn't already exist.

5. **Start the Server:**
   ```bash
   npm run start
   ```
   Or for development mode (with nodemon):
   ```bash
   npm run dev
   ```

## APIs

### 1. Add School
- **Endpoint**: `/api/addSchool`
- **Method**: `POST`
- **Payload**:
  ```json
  {
      "name": "Greenwood High",
      "address": "123 Education Lane",
      "latitude": 12.9716,
      "longitude": 77.5946
  }
  ```

### 2. List Schools
- **Endpoint**: `/api/listSchools`
- **Method**: `GET`
- **Parameters**: `latitude`, `longitude`
- **Example URL**: `/api/listSchools?latitude=12.9352&longitude=77.6245`

## Postman Collection

A Postman collection is included in the root of the project:
`School_Management_APIs_Postman_Collection.json`

You can import this directly into Postman to test the APIs quickly.
