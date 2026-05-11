#!/bin/bash

# E-Commerce Platform Setup Script

echo "🚀 Starting E-Commerce Platform Setup..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check Prerequisites
echo -e "${BLUE}Checking prerequisites...${NC}"

if ! command -v node &> /dev/null; then
    echo -e "${RED}Node.js is not installed. Please install Node.js 18+${NC}"
    exit 1
fi

if ! command -v docker &> /dev/null; then
    echo -e "${RED}Docker is not installed. Please install Docker${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Prerequisites checked${NC}"

# Create .env files
echo -e "${BLUE}Creating environment files...${NC}"

# Backend .env
if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo -e "${GREEN}✓ Created backend/.env${NC}"
fi

# Frontend .env
if [ ! -f frontend/.env ]; then
    cp frontend/.env.example frontend/.env
    echo -e "${GREEN}✓ Created frontend/.env${NC}"
fi

# Install dependencies
echo -e "${BLUE}Installing dependencies...${NC}"

echo "Installing backend dependencies..."
cd backend && npm install && cd ..
echo -e "${GREEN}✓ Backend dependencies installed${NC}"

echo "Installing frontend dependencies..."
cd frontend && npm install && cd ..
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"

# Docker Compose
echo -e "${BLUE}Starting Docker containers...${NC}"

docker-compose up -d

echo -e "${GREEN}✓ Docker containers started${NC}"

# Wait for MongoDB to be ready
echo -e "${BLUE}Waiting for MongoDB to be ready...${NC}"
sleep 10

# Show running services
echo -e "${GREEN}Setup complete!${NC}"
echo -e "\n${BLUE}Running services:${NC}"
docker-compose ps

echo -e "\n${BLUE}Access points:${NC}"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:5000"
echo "MongoDB: localhost:27017"

echo -e "\n${BLUE}To view logs:${NC}"
echo "docker-compose logs -f"

echo -e "\n${BLUE}To stop services:${NC}"
echo "docker-compose down"
