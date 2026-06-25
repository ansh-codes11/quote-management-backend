# Quote Management Backend

## Overview

This project is a backend service developed as part of a Backend Developer Internship assignment.

It provides REST APIs to create, manage, update, and analyze quote requests. The project follows a layered architecture using Controllers, Services, and Repositories with Prisma ORM and SQLite.

---

## Tech Stack

* Node.js
* TypeScript
* Express.js
* Prisma ORM
* SQLite
* Zod
* Swagger
* Postman

---

## Project Structure

```
src/
├── controllers
├── services
├── repositories
├── routes
├── middleware
├── validators
├── config
├── docs
└── utils
```

---

## Features

* Create Quote
* Get All Quotes
* Get Quote by ID
* Update Quote Status
* Analyze Quote (Mock FastAPI)
* Global Error Handling
* Input Validation
* Swagger Documentation

---

## API Endpoints

| Method | Endpoint            | Description         |
| ------ | ------------------- | ------------------- |
| POST   | /quotes             | Create Quote        |
| GET    | /quotes             | Get All Quotes      |
| GET    | /quotes/:id         | Get Quote By ID     |
| PATCH  | /quotes/:id/status  | Update Quote Status |
| POST   | /quotes/:id/analyze | Analyze Quote       |

---

## Installation

```bash
npm install
```

Generate Prisma Client

```bash
npx prisma generate
```

Run Database Migration

```bash
npx prisma migrate dev
```

Run Server

```bash
npm run dev
```

---

## Swagger

```
http://localhost:3000/api-docs
```

---

## Validation

Request validation is implemented using **Zod**.

---

## Error Handling

Global error handling middleware returns consistent JSON error responses.

---

## Database

SQLite with Prisma ORM.

---

## Future Improvements

* Real FastAPI integration
* Authentication & Authorization
* Unit & Integration Tests
* Docker Support
* Background Job Processing
* Redis Caching
