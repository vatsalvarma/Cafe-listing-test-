# CAFE MARKET ☕ :https://vatsalvarma.github.io/Cafe-listing-test-/
<img width="1919" height="859" alt="image" src="https://github.com/user-attachments/assets/cea1c31c-f975-4978-a92b-48fbcf87e8d6" />

A premium SaaS marketplace where people can BUY and SELL Cafes, Restaurants, Coffee Shops, Cloud Kitchens, Franchises and Commercial Food Businesses.

Built with an enterprise architecture, ready for scale.

## 🚀 Tech Stack

### Frontend
- React 19 + Vite
- TypeScript
- TailwindCSS (Premium Dark Mode + Glassmorphism)
- Framer Motion & GSAP for advanced animations
- Lucide Icons
- React Router

### Backend
- Java 21 + Spring Boot 3.3.x
- Spring Security + JWT
- Spring Data JPA + Hibernate
- MapStruct + Lombok
- MySQL 8

### Infrastructure
- Docker & Docker Compose
- Nginx
- Redis (Caching)

## 📁 Project Structure

```
cafe-market/
├── frontend/             # React application
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── pages/        # Route components
│   │   └── ...
│   ├── Dockerfile
│   └── nginx.conf
├── backend/              # Spring Boot application
│   ├── src/main/java/com/vasavi/cafe/
│   │   ├── config/       # Spring configurations
│   │   ├── controller/   # REST APIs
│   │   ├── dto/          # Data Transfer Objects
│   │   ├── entity/       # JPA Entities
│   │   ├── repository/   # DB Repositories
│   │   ├── security/     # JWT Auth logic
│   │   └── service/      # Business logic
│   └── Dockerfile
├── schema.sql            # Complete MySQL DB Schema
└── docker-compose.yml    # Full stack deployment
```

## 🛠️ Setup & Run

### 1. Run using Docker (Production Ready)

Make sure you have Docker and Docker Compose installed.

```bash
docker-compose up -d --build
```

This will start:
- MySQL 8 on port `3306`
- Redis on port `6379`
- Spring Boot API on port `8080`
- React Frontend (served by Nginx) on port `80`

### 2. Run Locally for Development

#### Database
Run the `schema.sql` file in your MySQL database to create all tables.

#### Backend
```bash
cd backend
mvn clean spring-boot:run
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` to view the application.

## 🎨 Design System
- **Theme**: Premium Dark, Glassmorphism, Luxury, Minimal
- **Primary Color**: `#C89B3C` (Gold)
- **Secondary Color**: `#121212` (Obsidian)
- **Accent Color**: `#F4D03F` (Bright Gold)
- **Typography**: `Outfit` (Headings), `Inter` (Body)

## 🏗️ Architecture
The backend follows strict Enterprise N-Tier Architecture:
- Presentation Layer (Controllers)
- Service Layer (Business Logic)
- Data Access Layer (Repositories)
- DTO/Mapper Layer (Data Hiding)
- Security Layer (JWT Filters & Configs)
- Exception Layer (Global `@ControllerAdvice`)
