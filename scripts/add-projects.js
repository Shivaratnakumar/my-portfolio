// Script to add new projects to Supabase database
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables')
  console.error('Make sure you have NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

const newProjects = [
  {
    title: 'CET Mock Predictor',
    description: 'An intelligent mock test platform for Common Entrance Test preparation with AI-powered performance analysis, personalized study recommendations, and detailed score predictions.',
    image_url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&h=300&fit=crop',
    tech_stack: ['React', 'Node.js', 'MongoDB', 'AI/ML', 'Chart.js', 'Express'],
    github_url: 'https://github.com/yourusername/cet-mock-predictor',
    live_url: 'https://your-cet-predictor-demo.com',
    featured: true,
    category: 'Web App'
  },
  {
    title: 'Medicine Inventory System',
    description: 'A comprehensive medicine inventory management system with real-time tracking, expiration alerts, supplier management, and automated reorder notifications.',
    image_url: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&h=300&fit=crop',
    tech_stack: ['Angular', 'Spring Boot', 'PostgreSQL', 'Redis', 'JWT', 'Bootstrap'],
    github_url: 'https://github.com/yourusername/medicine-inventory',
    live_url: 'https://your-medicine-inventory-demo.com',
    featured: true,
    category: 'Full Stack'
  }
]

async function addNewProjects() {
  try {
    console.log('Adding new projects to database...')
    
    const { data, error } = await supabase
      .from('projects')
      .insert(newProjects)
    
    if (error) {
      console.error('Error adding projects:', error)
      return false
    }
    
    console.log('Successfully added new projects!')
    console.log('Added projects:')
    newProjects.forEach(project => {
      console.log(`- ${project.title} (${project.category})`)
    })
    return true
  } catch (error) {
    console.error('Error in addNewProjects:', error)
    return false
  }
}

addNewProjects()
