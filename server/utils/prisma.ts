//importa al cliente de Prisma generado por el comando `prisma generate`
import { PrismaClient } from '../../generated/prisma/client'
//voy a conectarme a mariadb usando el adapter de prisma para mariadb, que es un paquete aparte
import { PrismaMariaDb } from '@prisma/adapter-mariadb'

// Usamos un nombre distinto al export (`__prisma`) para que el global del
// caché de HMR no choque con el auto-import `prisma` de Nuxt.
const globalForPrisma = globalThis as unknown as {
  __prisma?: PrismaClient
}

function createPrismaClient() {
  //lee el .env para obtener la URL de conexión a la base de datos
  const url = new URL(process.env.DATABASE_URL!)
  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port) || 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1),
    connectionLimit: 5,
  })

  return new PrismaClient({
    adapter,
    log: ['error', 'warn'],
  })
}
//reutiliza la misma instancia de Prisma Client durante el desarrollo para evitar problemas con conexiones abiertas
export const prisma: PrismaClient =
  globalForPrisma.__prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') {
  //guarda la conexion
  globalForPrisma.__prisma = prisma
}