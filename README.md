# Spam Email Detection Web Application

This is a full-stack web application designed to detect whether a given email text is spam or not.

## Tech Stack
- **Frontend**: React (Vite)
- **Backend**: Node.js + Express
- **ML Service**: Python (FastAPI) + scikit-learn
- **Database**: MongoDB
- **Containerization**: Docker + Docker Compose

## Quick Start

Make sure you have Docker and Docker Compose installed.

To start the application:
```sh
docker compose up -d --build
```

### Accessing the application
- **Frontend App**: http://localhost:3004
- **Backend API**: http://localhost:5004
- **ML Service API**: http://localhost:8001
- **MongoDB**: localhost:27021

## CI/CD
This project includes a `Jenkinsfile` ready for a Windows environment using `bat` commands.
