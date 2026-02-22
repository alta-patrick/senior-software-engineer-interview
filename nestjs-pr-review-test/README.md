# PR Review Exercise

Our stack:
- NestJS
- TypeORM
- MySQL 8.4
- GCP Cloud Run

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up MySQL database and update environment variables in `.env`:
```
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=password
DB_DATABASE=trading_db
```

3. Run the application:
```bash
npm run start:dev
```

## Please review this codebase as if this is a Pull Request from a team member.

We are looking for feedback on:
- Security issues
- Database query performance
- Scalability
- Code quality
- Architecture concerns
- Production readiness
- Best practices for NestJS + TypeORM

## API Endpoints

- `GET /traders/search?keyword=searchTerm` - Search traders by name
- `GET /orders/summary` - Get orders summary with trader order counts

## Database Schema

### Traders Table (`trd_trader`)
- `id` (UUID, Primary Key)
- `name` (VARCHAR)
- `email` (VARCHAR)
- `status` (VARCHAR, default: 'active')

### Orders Table (`orders`)
- `id` (UUID, Primary Key)
- `traderId` (VARCHAR, Foreign Key)
- `amount` (DECIMAL)
- `status` (VARCHAR)
- `createdAt` (TIMESTAMP)