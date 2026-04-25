import { config } from "dotenv"
import path from "path"
import { fileURLToPath } from "url"
import { PrismaClient } from "@prisma/client"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
config({ path: path.join(__dirname, "..", ".env") })

const prisma = new PrismaClient()

function startOfToday() {
  const n = new Date()
  return new Date(n.getFullYear(), n.getMonth(), n.getDate())
}

function hoursOnDay(dayStart, h) {
  return new Date(dayStart.getTime() + h * 60 * 60 * 1000)
}

async function main() {
  const today = startOfToday()
  const followDueToday = hoursOnDay(today, 14)
  const followOverdue = new Date(today)
  followOverdue.setDate(followOverdue.getDate() - 4)
  const followThisWeek = new Date(today)
  followThisWeek.setDate(followThisWeek.getDate() + 3)

  const removed = await prisma.lead.deleteMany({
    where: { email: { startsWith: "demo-seed-" } },
  })
  if (removed.count > 0) {
    console.log(`Removed ${removed.count} previous demo-seed leads`)
  }

  const rows = [
    {
      name: "Ananya Sharma",
      phone: "9811020304",
      email: "demo-seed-01@example.com",
      budget: 1.25e7,
      location: "Sector 62, Noida",
      propertyType: "BHK3",
      source: "WEBSITE",
      status: "NEW",
      priority: "NORMAL",
      followUpAt: followDueToday,
    },
    {
      name: "Rohit Verma",
      phone: "9822030405",
      email: "demo-seed-02@example.com",
      budget: 8.5e6,
      location: "Indirapuram, Ghaziabad",
      propertyType: "BHK2",
      source: "FACEBOOK",
      status: "CONTACTED",
      priority: "HIGH",
      followUpAt: followOverdue,
      notes: [{ content: "Asked for brochure; prefers east-facing.", createdBy: "crm-user" }],
      logs: [{ fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "crm-user", daysAgo: 2 }],
    },
    {
      name: "Meera Iyer",
      phone: "9833040506",
      email: "demo-seed-03@example.com",
      budget: 2.1e7,
      location: "Greater Noida West",
      propertyType: "VILLA",
      source: "REFERRAL",
      status: "SITE_VISIT",
      priority: "URGENT",
      followUpAt: followDueToday,
      notes: [{ content: "Site visit scheduled this Saturday 11am.", createdBy: "crm-user" }],
      logs: [
        { fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "crm-user", daysAgo: 5 },
        { fromStatus: "CONTACTED", toStatus: "SITE_VISIT", changedBy: "crm-user", daysAgo: 1 },
      ],
    },
    {
      name: "Karan Malhotra",
      phone: "9844050607",
      email: "demo-seed-04@example.com",
      budget: 6.2e6,
      location: "Crossings Republik",
      propertyType: "BHK2",
      source: "GOOGLE",
      status: "NEW",
      priority: "NORMAL",
      followUpAt: null,
    },
    {
      name: "Priya Nair",
      phone: "9855060708",
      email: "demo-seed-05@example.com",
      budget: 9.9e6,
      location: "Vaishali, Ghaziabad",
      propertyType: "BHK3",
      source: "INSTAGRAM",
      status: "CONTACTED",
      priority: "NORMAL",
      followUpAt: followThisWeek,
      logs: [{ fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "system", daysAgo: 3 }],
    },
    {
      name: "Vikram Singh",
      phone: "9866070809",
      email: "demo-seed-06@example.com",
      budget: 1.45e7,
      location: "Sector 137, Noida",
      propertyType: "BHK3",
      source: "WALKIN",
      status: "SITE_VISIT",
      priority: "HIGH",
      followUpAt: followOverdue,
      logs: [
        { fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "front-desk", daysAgo: 7 },
        { fromStatus: "CONTACTED", toStatus: "SITE_VISIT", changedBy: "crm-user", daysAgo: 2 },
      ],
    },
    {
      name: "Neha Gupta",
      phone: "9877080910",
      email: "demo-seed-07@example.com",
      budget: 5.5e6,
      location: "Raj Nagar Extension",
      propertyType: "BHK1",
      source: "OTHER",
      status: "CLOSED",
      priority: "NORMAL",
      followUpAt: null,
      logs: [
        { fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "crm-user", daysAgo: 20 },
        { fromStatus: "CONTACTED", toStatus: "SITE_VISIT", changedBy: "crm-user", daysAgo: 14 },
        { fromStatus: "SITE_VISIT", toStatus: "CLOSED", changedBy: "crm-user", daysAgo: 3 },
      ],
    },
    {
      name: "Arjun Desai",
      phone: "9888091011",
      email: "demo-seed-08@example.com",
      budget: 3.2e7,
      location: "Golf Course Road, Noida",
      propertyType: "BHK4",
      source: "WEBSITE",
      status: "CONTACTED",
      priority: "URGENT",
      followUpAt: followDueToday,
      notes: [{ content: "NRI; callback 7pm IST.", createdBy: "crm-user" }],
      logs: [{ fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "crm-user", daysAgo: 1 }],
    },
    {
      name: "Sana Khan",
      phone: "9899101112",
      email: "demo-seed-09@example.com",
      budget: 7.8e6,
      location: "Kaushambi",
      propertyType: "BHK2",
      source: "FACEBOOK",
      status: "NEW",
      priority: "HIGH",
      followUpAt: followOverdue,
    },
    {
      name: "Deepak Rao",
      phone: "9900111213",
      email: "demo-seed-10@example.com",
      budget: 4.4e6,
      location: "Mohammadabad",
      propertyType: "PLOT",
      source: "GOOGLE",
      status: "CONTACTED",
      priority: "NORMAL",
      followUpAt: followThisWeek,
      logs: [{ fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "crm-user", daysAgo: 4 }],
    },
    {
      name: "Ishita Bose",
      phone: "9911121314",
      email: "demo-seed-11@example.com",
      budget: 1.1e7,
      location: "Sector 76, Noida",
      propertyType: "BHK3",
      source: "REFERRAL",
      status: "SITE_VISIT",
      priority: "NORMAL",
      followUpAt: followDueToday,
      logs: [
        { fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "crm-user", daysAgo: 6 },
        { fromStatus: "CONTACTED", toStatus: "SITE_VISIT", changedBy: "crm-user", daysAgo: 2 },
      ],
    },
    {
      name: "Manish Tiwari",
      phone: "9922131415",
      email: "demo-seed-12@example.com",
      budget: 1.8e7,
      location: "Sector 150, Noida",
      propertyType: "COMMERCIAL",
      source: "WALKIN",
      status: "NEW",
      priority: "NORMAL",
      followUpAt: null,
    },
    {
      name: "Kavita Menon",
      phone: "9933141516",
      email: "demo-seed-13@example.com",
      budget: 6.9e6,
      location: "Shipra Sun City",
      propertyType: "BHK2",
      source: "INSTAGRAM",
      status: "CLOSED",
      priority: "NORMAL",
      followUpAt: null,
      logs: [
        { fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "crm-user", daysAgo: 30 },
        { fromStatus: "CONTACTED", toStatus: "CLOSED", changedBy: "crm-user", daysAgo: 5 },
      ],
    },
    {
      name: "Harsh Patel",
      phone: "9944151617",
      email: "demo-seed-14@example.com",
      budget: 5.1e6,
      location: "NH-24 corridor",
      propertyType: "BHK2",
      source: "WEBSITE",
      status: "CONTACTED",
      priority: "URGENT",
      followUpAt: followOverdue,
      logs: [{ fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "crm-user", daysAgo: 1 }],
    },
    {
      name: "Ritu Saxena",
      phone: "9955161718",
      email: "demo-seed-15@example.com",
      budget: 9.2e6,
      location: "Sector 45, Noida",
      propertyType: "BHK3",
      source: "OTHER",
      status: "NEW",
      priority: "NORMAL",
      followUpAt: followThisWeek,
    },
    {
      name: "Aditya Khanna",
      phone: "9966171819",
      email: "demo-seed-16@example.com",
      budget: 2.4e7,
      location: "Jaypee Greens",
      propertyType: "VILLA",
      source: "GOOGLE",
      status: "SITE_VISIT",
      priority: "HIGH",
      followUpAt: followDueToday,
      notes: [{ content: "Comparing with two other projects.", createdBy: "crm-user" }],
      logs: [
        { fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "crm-user", daysAgo: 8 },
        { fromStatus: "CONTACTED", toStatus: "SITE_VISIT", changedBy: "crm-user", daysAgo: 3 },
      ],
    },
    {
      name: "Pooja Reddy",
      phone: "9977181920",
      email: "demo-seed-17@example.com",
      budget: 7.2e6,
      location: "Sector 51, Noida",
      propertyType: "BHK2",
      source: "FACEBOOK",
      status: "CONTACTED",
      priority: "NORMAL",
      followUpAt: followDueToday,
      logs: [{ fromStatus: "NEW", toStatus: "CONTACTED", changedBy: "crm-user", daysAgo: 2 }],
    },
    {
      name: "Suresh Pillai",
      phone: "9988192021",
      email: "demo-seed-18@example.com",
      budget: 3.5e6,
      location: "Loni border area",
      propertyType: "BHK1",
      source: "WEBSITE",
      status: "NEW",
      priority: "NORMAL",
      followUpAt: followOverdue,
    },
  ]

  let created = 0
  for (const row of rows) {
    const { notes: noteList, logs, ...leadData } = row
    const createdAt = new Date(today)
    createdAt.setDate(createdAt.getDate() - (12 - (created % 8)))

    const lead = await prisma.lead.create({
      data: {
        ...leadData,
        createdAt,
        ...(noteList?.length
          ? {
              notes: {
                create: noteList.map((n) => ({
                  content: n.content,
                  createdBy: n.createdBy,
                })),
              },
            }
          : {}),
      },
    })

    if (logs?.length) {
      for (const log of logs) {
        const changedAt = new Date(today)
        changedAt.setDate(changedAt.getDate() - log.daysAgo)
        await prisma.statusLog.create({
          data: {
            leadId: lead.id,
            fromStatus: log.fromStatus,
            toStatus: log.toStatus,
            changedBy: log.changedBy,
            changedAt,
          },
        })
      }
    }
    created++
  }

  console.log(`Seeded ${created} demo leads (emails demo-seed-XX@example.com). Run again to reset this batch.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
