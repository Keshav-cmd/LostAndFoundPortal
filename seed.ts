import { db } from './src/lib/db'

async function main() {
  console.log('Start seeding...')

  // Create demo user
  const demoUser = await db.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      name: 'Demo User',
      password: 'demo123', // In production, this should be hashed
    },
  })

  console.log('Created demo user:', demoUser)

  // Create additional users
  const users = await Promise.all([
    db.user.upsert({
      where: { email: 'john@example.com' },
      update: {},
      create: {
        email: 'john@example.com',
        name: 'John Doe',
        password: 'password123',
      },
    }),
    db.user.upsert({
      where: { email: 'jane@example.com' },
      update: {},
      create: {
        email: 'jane@example.com',
        name: 'Jane Smith',
        password: 'password123',
      },
    }),
    db.user.upsert({
      where: { email: 'bob@example.com' },
      update: {},
      create: {
        email: 'bob@example.com',
        name: 'Bob Johnson',
        password: 'password123',
      },
    }),
  ])

  console.log('Created users:', users)

  // Create sample posts
  const posts = await Promise.all([
    db.post.create({
      data: {
        title: 'Welcome to Our Platform',
        content: 'This is the first post on our amazing platform. We are excited to have you here!',
        published: true,
        authorId: demoUser.id,
      },
    }),
    db.post.create({
      data: {
        title: 'Getting Started Guide',
        content: 'Learn how to use our platform with this comprehensive guide. We cover all the basics.',
        published: true,
        authorId: demoUser.id,
      },
    }),
    db.post.create({
      data: {
        title: 'Advanced Features',
        content: 'Discover the advanced features that make our platform stand out from the competition.',
        published: false,
        authorId: users[0].id,
      },
    }),
    db.post.create({
      data: {
        title: 'Tips and Tricks',
        content: 'Here are some useful tips and tricks to get the most out of your experience.',
        published: true,
        authorId: users[1].id,
      },
    }),
    db.post.create({
      data: {
        title: 'Community Updates',
        content: 'Latest updates from our community. See what everyone has been up to lately.',
        published: true,
        authorId: users[2].id,
      },
    }),
  ])

  console.log('Created posts:', posts)

  console.log('Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })