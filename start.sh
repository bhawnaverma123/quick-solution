#!/bin/bash

# Build and run the application locally
echo "Building and starting Quick-Response Tool..."

# Build frontend
cd frontend
npm install
npm run build

# Build backend
cd ../backend
npm install

# Start with docker-compose
cd ..
docker-compose up --build