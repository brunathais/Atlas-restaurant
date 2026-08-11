# Atlas Restaurant

Sistema full stack para restaurante premium, com frontend React/Vite e backend Node.js/Express em TypeScript.

## Stack
- Frontend: React, Vite, TypeScript, React Router, Axios, TanStack Query, React Hook Form, Zod, Zustand, Tailwind CSS, shadcn/ui-style components, Lucide React e Framer Motion.
- Backend: Express, Prisma, PostgreSQL, JWT/Refresh Token, bcrypt, Multer, Cloudinary-ready env, Nodemailer-ready env, Helmet, Cors, Morgan, dotenv e Swagger.

## Arquitetura
Backend em camadas: Controller → Service → Repository → Prisma → PostgreSQL.

## Comandos
```bash
npm install && npm --prefix client install && npm --prefix server install
npm run dev
npm run build
npm run lint
docker compose up --build
```

## API
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- Swagger: `http://localhost:3333/docs`
