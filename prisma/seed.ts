import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log(`Start seeding ...`)

  // Create sample agency
  const agency = await prisma.agency.create({
    data: {
      name: 'ContentOps Agency',
      description: 'Sample agency for ContentOps CRM',
      isActive: true,
    },
  })

  console.log(`Created agency with id: ${agency.id}`)

  // Create sample users with different roles
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@contentops.com',
      password: '$2a$10$N9qo8uLOickgx2ZMRZoMyeG4ZKc0RzYv4u6K9j7F0u6u7u8u9u0u1', // password: secret123
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
      agencyId: agency.id,
      isActive: true,
    },
  })

  const creatorUser = await prisma.user.create({
    data: {
      email: 'creator@contentops.com',
      password: '$2a$10$N9qo8uLOickgx2ZMRZoMyeG4ZKc0RzYv4u6K9j7F0u6u7u8u9u0u1', // password: secret123
      firstName: 'Creator',
      lastName: 'User',
      role: 'CREATOR',
      agencyId: agency.id,
      isActive: true,
    },
  })

  const editorUser = await prisma.user.create({
    data: {
      email: 'editor@contentops.com',
      password: '$2a$10$N9qo8uLOickgx2ZMRZoMyeG4ZKc0RzYv4u6K9j7F0u6u7u8u9u0u1', // password: secret123
      firstName: 'Editor',
      lastName: 'User',
      role: 'EDITOR',
      agencyId: agency.id,
      isActive: true,
    },
  })

  console.log(`Created users with ids: ${adminUser.id}, ${creatorUser.id}, ${editorUser.id}`)

  // Create sample assets
  const imageAsset = await prisma.asset.create({
    data: {
      name: 'Sample Banner Image',
      type: 'IMAGE',
      url: 'https://example.com/assets/banner.jpg',
      fileSize: 102400,
      dimensions: '1920x1080',
      agencyId: agency.id,
      ownerId: creatorUser.id,
      isActive: true,
    },
  })

  const videoAsset = await prisma.asset.create({
    data: {
      name: 'Promotional Video',
      type: 'VIDEO',
      url: 'https://example.com/assets/promo.mp4',
      fileSize: 5242880,
      duration: 30,
      agencyId: agency.id,
      ownerId: creatorUser.id,
      isActive: true,
    },
  })

  console.log(`Created assets with ids: ${imageAsset.id}, ${videoAsset.id}`)

  // Create sample channels
  const emailChannel = await prisma.channel.create({
    data: {
      name: 'Email Newsletter',
      type: 'EMAIL',
      agencyId: agency.id,
      config: {
        provider: 'Mailchimp',
        fromEmail: 'newsletter@contentops.com',
        fromName: 'ContentOps Newsletter',
      },
      isActive: true,
    },
  })

  const socialChannel = await prisma.channel.create({
    data: {
      name: 'Facebook Page',
      type: 'SOCIAL_MEDIA',
      agencyId: agency.id,
      config: {
        platform: 'facebook',
        pageId: '123456789',
        accessToken: 'sample-token',
      },
      isActive: true,
    },
  })

  console.log(`Created channels with ids: ${emailChannel.id}, ${socialChannel.id}`)

  // Create sample schedules
  const emailSchedule = await prisma.schedule.create({
    data: {
      name: 'Weekly Newsletter Send',
      assetId: imageAsset.id,
      channelId: emailChannel.id,
      startTime: new Date('2026-06-15T09:00:00Z'),
      endTime: new Date('2026-12-15T17:00:00Z'),
      timezone: 'America/New_York',
      recurrence: '0 9 * * 1', // Every Monday at 9 AM
      isActive: true,
    },
  })

  const socialSchedule = await prisma.schedule.create({
    data: {
      name: 'Daily Social Post',
      assetId: videoAsset.id,
      channelId: socialChannel.id,
      startTime: new Date('2026-06-15T10:00:00Z'),
      recurrence: '0 10 * * *', // Daily at 10 AM
      isActive: true,
    },
  })

  console.log(`Created schedules with ids: ${emailSchedule.id}, ${socialSchedule.id}`)

  // Create sample analytics snapshots
  await prisma.analyticsSnapshot.createMany({
    data: [
      {
        metricName: 'impressions',
        metricValue: 15420,
        scheduleId: emailSchedule.id,
        recordedAt: new Date('2026-06-15T09:05:00Z'),
      },
      {
        metricName: 'clicks',
        metricValue: 324,
        scheduleId: emailSchedule.id,
        recordedAt: new Date('2026-06-15T09:05:00Z'),
      },
      {
        metricName: 'impressions',
        metricValue: 8920,
        scheduleId: socialSchedule.id,
        recordedAt: new Date('2026-06-15T10:05:00Z'),
      },
      {
        metricName: 'engagements',
        metricValue: 156,
        scheduleId: socialSchedule.id,
        recordedAt: new Date('2026-06-15T10:05:00Z'),
      },
    ],
  })

  console.log(`Created analytics snapshots`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })