#!/usr/bin/env python3
import os
import json

# Create directories
dirs = [
    'ai-construction-system',
    'ai-construction-system/frontend/css',
    'ai-construction-system/frontend/js',
    'ai-construction-system/backend',
    'ai-construction-system/uploads'
]

for dir_path in dirs:
    os.makedirs(dir_path, exist_ok=True)

# Create backend package.json
backend_package = {
    "name": "construction-ai-backend",
    "version": "1.0.0",
    "type": "module",
    "main": "server.js",
    "scripts": {
        "start": "node server.js",
        "dev": "node server.js"
    },
    "dependencies": {
        "express": "^4.18.2",
        "cors": "^2.8.5"
    }
}

with open('ai-construction-system/backend/package.json', 'w') as f:
    json.dump(backend_package, f, indent=2)

# Create backend server.js
server_code = '''import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
    res.json({ status: 'Server running', timestamp: new Date() })
})

app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║  🏗️  Construction AI - Backend Server  ║
║         Running Successfully           ║
╚════════════════════════════════════════╝

📍 Server: http://localhost:5000
🚀 Ready!
    `)
})
'''

with open('ai-construction-system/backend/server.js', 'w') as f:
    f.write(server_code)

# Create .env
with open('ai-construction-system/backend/.env', 'w') as f:
    f.write('PORT=5000\nNODE_ENV=development')

print("✅ Project structure created!")
print("📂 Location: ai-construction-system/")
print("\nNext steps:")
print("1. Download HTML, CSS, JS files")
print("2. Place them in frontend folder")
print("3. cd ai-construction-system/backend")
print("4. npm install")
print("5. npm start")
print("6. In new terminal: cd frontend && python -m http.server 8000")