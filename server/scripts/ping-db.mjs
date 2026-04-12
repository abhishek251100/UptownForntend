import "../src/loadEnv.js"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()
const n = await prisma.lead.count()
console.log("lead_count", n)
await prisma.$disconnect()
