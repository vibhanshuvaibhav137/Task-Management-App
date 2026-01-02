import dotenv from "dotenv"
import mongoose from "mongoose"
import { User } from "../models/user.model.js"
import { DB_NAME } from "../constants.js"
import readline from 'readline'

// Load environment variables
dotenv.config({
    path: './.env'
})

// Create readline interface for user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Function to ask questions
const askQuestion = (question) => {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer)
        })
    })
}

// Function to hide password input (simple version)
const askPassword = (question) => {
    return new Promise((resolve) => {
        process.stdout.write(question)
        process.stdin.setRawMode(true)
        process.stdin.resume()
        process.stdin.setEncoding('utf8')
        
        let password = ''
        
        process.stdin.on('data', (char) => {
            char = char + ''
            
            switch (char) {
                case '\n':
                case '\r':
                case '\u0004':
                    process.stdin.setRawMode(false)
                    process.stdin.pause()
                    process.stdout.write('\n')
                    resolve(password)
                    break
                case '\u0003':
                    process.exit()
                    break
                case '\u007f': // backspace
                    if (password.length > 0) {
                        password = password.slice(0, -1)
                        process.stdout.write('\b \b')
                    }
                    break
                default:
                    password += char
                    process.stdout.write('*')
                    break
            }
        })
    })
}

// Connect to MongoDB
const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        console.log(`\n✅ MongoDB connected !! DB HOST : ${connectionInstance.connection.host}`)
    } catch (error) {
        console.log("❌ MongoDB connection error", error)
        process.exit(1)
    }
}

// Validate email format
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

// Validate username format
const isValidUsername = (username) => {
    const usernameRegex = /^[a-zA-Z0-9_]+$/
    return usernameRegex.test(username) && username.length >= 3
}

// Main function to create admin
const createAdmin = async () => {
    try {
        console.log('\n🔧 Task Management System - Admin User Creator')
        console.log('=' .repeat(50))
        
        // Get user input
        const fullName = await askQuestion('Enter full name: ')
        if (!fullName.trim()) {
            console.log('❌ Full name cannot be empty!')
            process.exit(1)
        }

        const email = await askQuestion('Enter email address: ')
        if (!isValidEmail(email)) {
            console.log('❌ Please enter a valid email address!')
            process.exit(1)
        }

        const username = await askQuestion('Enter username (3+ characters, alphanumeric and underscore only): ')
        if (!isValidUsername(username)) {
            console.log('❌ Username must be at least 3 characters and contain only letters, numbers, and underscores!')
            process.exit(1)
        }

        const password = await askPassword('Enter password (6+ characters): ')
        if (password.length < 6) {
            console.log('❌ Password must be at least 6 characters long!')
            process.exit(1)
        }

        const confirmPassword = await askPassword('Confirm password: ')
        if (password !== confirmPassword) {
            console.log('❌ Passwords do not match!')
            process.exit(1)
        }

        // Connect to database
        await connectDB()

        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [
                { email: email.toLowerCase() },
                { username: username.toLowerCase() }
            ]
        })

        if (existingUser) {
            console.log('❌ User with this email or username already exists!')
            console.log(`   Email: ${existingUser.email}`)
            console.log(`   Username: ${existingUser.username}`)
            console.log(`   Role: ${existingUser.role}`)
            
            const overwrite = await askQuestion('\nDo you want to update this user to admin role? (y/N): ')
            if (overwrite.toLowerCase() !== 'y' && overwrite.toLowerCase() !== 'yes') {
                console.log('❌ Operation cancelled!')
                process.exit(1)
            }

            // Update existing user to admin
            existingUser.role = 'admin'
            existingUser.fullName = fullName
            if (password.trim()) {
                existingUser.password = password
            }
            
            await existingUser.save()
            
            console.log('\n✅ User updated successfully!')
            console.log('📋 Updated Admin Details:')
            console.log(`   Full Name: ${existingUser.fullName}`)
            console.log(`   Email: ${existingUser.email}`)
            console.log(`   Username: ${existingUser.username}`)
            console.log(`   Role: ${existingUser.role}`)
            console.log(`   Updated At: ${existingUser.updatedAt}`)
        } else {
            // Create new admin user
            const adminUser = await User.create({
                fullName: fullName.trim(),
                email: email.toLowerCase().trim(),
                username: username.toLowerCase().trim(),
                password: password,
                role: 'admin'
            })

            const createdAdmin = await User.findById(adminUser._id).select('-password -refreshToken')

            console.log('\n✅ Admin user created successfully!')
            console.log('📋 Admin Details:')
            console.log(`   ID: ${createdAdmin._id}`)
            console.log(`   Full Name: ${createdAdmin.fullName}`)
            console.log(`   Email: ${createdAdmin.email}`)
            console.log(`   Username: ${createdAdmin.username}`)
            console.log(`   Role: ${createdAdmin.role}`)
            console.log(`   Created At: ${createdAdmin.createdAt}`)
        }

        console.log('\n🎉 You can now use these credentials to login as admin!')
        
    } catch (error) {
        console.error('❌ Error creating admin user:', error.message)
        if (error.code === 11000) {
            console.log('💡 This error usually means the email or username already exists.')
        }
        process.exit(1)
    } finally {
        rl.close()
        mongoose.connection.close()
        console.log('\n👋 Database connection closed.')
        process.exit(0)
    }
}

// Handle process termination
process.on('SIGINT', () => {
    console.log('\n👋 Process interrupted. Cleaning up...')
    rl.close()
    mongoose.connection.close()
    process.exit(0)
})

process.on('SIGTERM', () => {
    console.log('\n👋 Process terminated. Cleaning up...')
    rl.close()
    mongoose.connection.close()
    process.exit(0)
})

// Run the script
createAdmin()