import { PrismaClient } from "@/generated/prisma/client";

// Stub to prevent Next.js type check / compile errors until driver adapter packages are installed.
// When you're ready to integrate the database, run:
//   npm install @prisma/adapter-better-sqlite3 better-sqlite3
// And restore this setup:
//
// import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
// const adapter = new PrismaBetterSqlite3({ url: "file:./todo.db" });
// export const prisma = new PrismaClient({ adapter });

export const prisma = {} as PrismaClient;


