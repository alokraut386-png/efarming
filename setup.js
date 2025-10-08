#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🌱 Setting up Bhartiya Krishi Seva Website...\n');

// Check if Node.js is installed
try {
    const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
    console.log(`✅ Node.js version: ${nodeVersion}`);
} catch (error) {
    console.error('❌ Node.js is not installed. Please install Node.js first.');
    process.exit(1);
}

// Check if npm is available
try {
    const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
    console.log(`✅ npm version: ${npmVersion}\n`);
} catch (error) {
    console.error('❌ npm is not available. Please install npm first.');
    process.exit(1);
}

// Install dependencies
console.log('📦 Installing dependencies...');
try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully!\n');
} catch (error) {
    console.error('❌ Failed to install dependencies. Please run "npm install" manually.');
    process.exit(1);
}

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
    console.log('📝 Creating .env file...');
    const envContent = `# Email Configuration (Optional)
# Replace with your actual email credentials for contact form functionality
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Server Configuration
PORT=3000
`;
    fs.writeFileSync(envPath, envContent);
    console.log('✅ .env file created. Please update with your email credentials.\n');
}

// Create database directory if it doesn't exist
const dbDir = path.join(__dirname, 'database');
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
    console.log('✅ Database directory created.\n');
}

console.log('🎉 Setup completed successfully!\n');
console.log('📋 Next steps:');
console.log('1. Update .env file with your email credentials (optional)');
console.log('2. Run "npm start" to start the server');
console.log('3. Open http://localhost:3000 in your browser');
console.log('\n🚀 Happy farming with Bhartiya Krishi Seva!');
