
import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import { PRODUCTS } from '../src/data/products.js'

dotenv.config()

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase environment variables. Please check your .env file.')
    process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function seedProducts() {
    console.log('Seeding products...')

    // Insert products one by one or in bulk
    // Removing 'id' to let Supabase auto-increment it, or we can keep it if we want to preserve IDs.
    // Since the user might have already added test products, it's safer to let Supabase handle IDs 
    // and we just insert name, price, etc.

    const productsToInsert = PRODUCTS.map(({ id, ...rest }) => rest)

    const { data, error } = await supabase
        .from('products')
        .insert(productsToInsert)
        .select()

    if (error) {
        console.error('Error seeding products:', error.message)
    } else {
        console.log(`Successfully inserted ${data.length} products!`)
    }
}

seedProducts()
