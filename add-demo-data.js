import { db } from './src/lib/db'

async function addDemoData() {
  try {
    // Check if demo user exists
    const existingDemoUser = await db.user.findUnique({
      where: { email: 'demo@example.com' }
    })

    let demoUser
    if (!existingDemoUser) {
      demoUser = await db.user.create({
        data: {
          email: 'demo@example.com',
          name: 'Demo User',
          password: 'demo123',
        },
      })
      console.log('Created demo user:', demoUser)
    } else {
      demoUser = existingDemoUser
      console.log('Demo user already exists:', demoUser)
    }

    // Check if posts exist
    const existingPosts = await db.post.count()
    if (existingPosts === 0) {
      // Create sample posts
      await db.post.createMany({
        data: [
          {
            title: 'Welcome to Our Platform',
            content: 'This is the first post on our amazing platform. We are excited to have you here! Explore our features and discover what makes us special.',
            published: true,
            authorId: demoUser.id,
          },
          {
            title: 'Getting Started Guide',
            content: 'Learn how to use our platform with this comprehensive guide. We cover all the basics and help you get up and running quickly.',
            published: true,
            authorId: demoUser.id,
          },
          {
            title: 'Advanced Features',
            content: 'Discover the advanced features that make our platform stand out from the competition. Unlock the full potential of our tools.',
            published: false,
            authorId: demoUser.id,
          },
          {
            title: 'Tips and Tricks',
            content: 'Here are some useful tips and tricks to get the most out of your experience. Learn from the experts and improve your workflow.',
            published: true,
            authorId: demoUser.id,
          },
          {
            title: 'Community Updates',
            content: 'Latest updates from our community. See what everyone has been up to lately and join the conversation.',
            published: true,
            authorId: demoUser.id,
          },
        ],
      })
      console.log('Created 5 sample posts')
    } else {
      console.log(`Posts already exist: ${existingPosts} posts found`)
    }

    // Create additional users
    const additionalUsers = [
      { email: 'john@example.com', name: 'John Doe', password: 'password123' },
      { email: 'jane@example.com', name: 'Jane Smith', password: 'password123' },
      { email: 'bob@example.com', name: 'Bob Johnson', password: 'password123' },
    ]

    for (const userData of additionalUsers) {
      const existingUser = await db.user.findUnique({
        where: { email: userData.email }
      })
      
      if (!existingUser) {
        await db.user.create({
          data: userData,
        })
        console.log(`Created user: ${userData.email}`)
      }
    }

    console.log('Demo data setup completed!')
  } catch (error) {
    console.error('Error setting up demo data:', error)
  } finally {
    await db.$disconnect()
  }
}

addDemoData()