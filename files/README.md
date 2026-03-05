# 🏗️ AI Powered Smart Construction Monitoring & Predictive Management System

A modern, interactive full-stack web application for real-time construction site monitoring with AI-powered safety analysis, predictive analytics, and comprehensive reporting.

![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 📊 Overview

This system leverages artificial intelligence to monitor construction sites in real-time, detect safety violations, track worker safety compliance, analyze construction progress, and predict project risks and completion timelines.

### ✨ Key Features

#### 1. 📈 **Dashboard**
- Real-time project overview with KPIs
- Live statistics cards:
  - Construction Progress % (with trend indicators)
  - Active Safety Alerts
  - Active Workers on Site
  - Overall Risk Level Assessment
- Interactive charts tracking progress trends
- Recent activity feed with timestamps
- Responsive design for all devices

#### 2. 📸 **Upload & Monitor**
- Drag-and-drop image upload interface
- Real-time AI-powered image analysis
- Safety detection capabilities:
  - Hard helmet detection and counting
  - PPE (Personal Protective Equipment) compliance
  - Worker detection and counting
  - Safety violation identification
  - Construction progress estimation
- Instant visual feedback and results
- Support for JPG, PNG, WebP formats
- Maximum file size: 10MB

#### 3. 📋 **Analysis Section**
- Comprehensive image analysis report storage
- Historical data with filtering and pagination
- Searchable report database
- Detailed report viewer with:
  - Original uploaded image
  - Complete analysis results
  - Safety risk assessment
  - Violation details
  - Timestamp tracking
  - Export capabilities
- Risk level classification (Low/Medium/High)
- Delete and manage reports

#### 4. 📄 **Reports**
- Professional safety report generation
- Construction progress summaries
- Customizable date ranges
- Export in multiple formats (PDF, CSV)
- Historical trend analysis
- Statistical summaries
- Compliance documentation

#### 5. 🤖 **AI Predictions**
- Predictive analytics dashboard
- Project delay probability calculations
- Risk assessment forecasting
- Estimated completion time predictions
- Trend analysis and pattern recognition
- Historical accuracy metrics
- Confidence scoring

#### 6. ⚙️ **Settings**
- Project information management
- Team member configuration
- Safety threshold customization
- Notification preferences
- System configuration
- User profile management

---

## 🛠️ Technology Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 18.2.0 | UI library |
| **Vite** | 5.0.0 | Build tool & dev server |
| **Tailwind CSS** | 3.3.0 | Styling & responsive design |
| **Framer Motion** | 10.16.0 | Smooth animations |
| **Recharts** | 2.10.0 | Interactive charts |
| **Chart.js** | 4.4.0 | Advanced charting |
| **Axios** | 1.6.0 | HTTP client |
| **React Router** | 6.20.0 | Client-side routing |
| **Zustand** | 4.4.0 | State management |
| **React Hot Toast** | 2.4.0 | Notifications |
| **Date-fns** | 2.30.0 | Date utilities |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | 16.x+ | Runtime environment |
| **Express.js** | 4.18.0 | Web framework |
| **MongoDB** | 6.0+ | NoSQL database |
| **Mongoose** | 8.0.0 | ODM & validation |
| **Multer** | 1.4.5 | File upload handling |
| **JWT** | 9.0.0 | Authentication tokens |
| **CORS** | 2.8.5 | Cross-origin requests |
| **Dotenv** | 16.3.0 | Environment variables |
| **Bcryptjs** | 2.4.3 | Password hashing |

---

## 📋 Prerequisites

Before you begin, ensure you have installed:

- **Node.js** 16.x or higher ([Download](https://nodejs.org/))
- **npm** 8.x or higher (comes with Node.js)
- **MongoDB** (Local installation or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account)
- **Git** (For cloning and version control)
- **Modern web browser** (Chrome, Firefox, Safari, Edge)

### System Requirements
- RAM: 4GB minimum
- Storage: 2GB free space
- Internet connection for API calls

---

## 🚀 Installation & Setup

### ⚡ Quick Start (Recommended)

```bash
# 1. Clone the repository
git clone https://github.com/Divya7978/ai-construction-system.git
cd ai-construction-system

# 2. Install all dependencies
npm run install:all

# 3. Configure environment variables
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and settings
cd ..

# 4. Start the application
npm run dev