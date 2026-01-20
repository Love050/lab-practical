# Lab Training, Safety & Certification Platform

A comprehensive digital platform for laboratory equipment training, safety testing, and certification with QR code verification.

## 🚀 Features

### For Trainees
- **Interactive Training Modules** - Learn through videos, diagrams, and step-by-step procedures
- **Safety Acknowledgement** - Complete safety confirmations before training
- **Knowledge & Safety Tests** - Pass comprehensive tests to earn certification
- **Digital Certificates** - Receive verifiable certificates with QR codes
- **Progress Tracking** - Track your learning journey and earn points
- **Certificate Management** - View and share your certifications

### For Trainers
- **Student Management** - Monitor trainee progress and performance
- **Assignment System** - Assign machines and training modules
- **Progress Analytics** - View completion rates and test scores
- **Activity Tracking** - See real-time training activities

### For Lab Technicians
- **Equipment Status** - Monitor machine operational status
- **Maintenance Scheduling** - Track maintenance schedules
- **Usage Analytics** - View equipment utilization rates
- **Safety Compliance** - Ensure equipment safety standards

### For Administrators
- **User Management** - Manage all platform users
- **Machine Configuration** - Add and configure training modules
- **Reports & Analytics** - Generate comprehensive reports
- **System Settings** - Configure platform-wide settings

## 🛠️ Tech Stack

- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons
- **QRCode.react** - QR code generation
- **Context API** - State management

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 🔑 Demo Accounts

Use these accounts to explore different roles:

| Role | Email | Password |
|------|-------|----------|
| Trainee | trainee@lab.com | trainee123 |
| Trainer | trainer@lab.com | trainer123 |
| Lab Technician | tech@lab.com | tech123 |
| Administrator | admin@lab.com | admin123 |

## 🎯 How It Works

### 1. Login & Authentication
- Secure role-based authentication
- Automatic role detection and routing

### 2. Training Flow
1. Select a machine from available training modules
2. Acknowledge safety requirements and PPE
3. Complete training sections (videos, diagrams, text)
4. Track progress through each section

### 3. Testing & Certification
1. Complete all training sections (100%)
2. Take comprehensive knowledge and safety test
3. Answer 10 questions in 30 minutes
4. Achieve 80% or higher to pass
5. Receive digital certificate with QR code

### 4. Certificate Verification
- Each certificate has a unique QR code
- Verification code for manual validation
- Digital signatures for authenticity
- 2-year validity period

## 🏗️ Project Structure

```
lab certified/
├── .github/
│   └── copilot-instructions.md
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── Dashboards/
│   │   │   ├── TraineeDashboard.jsx
│   │   │   ├── TrainerDashboard.jsx
│   │   │   ├── TechnicianDashboard.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── Training/
│   │   │   └── TrainingModule.jsx
│   │   ├── Testing/
│   │   │   └── TestModule.jsx
│   │   └── Certification/
│   │       └── CertificateView.jsx
│   ├── contexts/
│   │   ├── AuthContext.jsx
│   │   └── AppContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Design Features

- **Modern UI** - Clean, educational-themed interface
- **Responsive Design** - Works on all devices
- **Interactive Elements** - Engaging animations and transitions
- **Color-Coded Roles** - Easy visual identification
- **Progress Indicators** - Clear visual feedback
- **Gamification** - Points system for motivation

## 🔒 Security Features

- Role-based access control
- Protected routes
- Session management via localStorage
- Certificate verification system
- Unique verification codes
- QR code validation

## 📊 Key Metrics Tracked

- Training completion rates
- Test scores and pass rates
- Time spent on training
- Equipment usage statistics
- Certification analytics
- User engagement metrics

## 🌟 Future Enhancements

- Backend integration with database
- Real-time notifications
- Email verification
- Multi-language support
- Offline mode support
- Advanced analytics dashboard
- Certificate expiry reminders
- Automated maintenance alerts

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Contributing

This is an educational demonstration project. Feel free to fork and customize for your needs.

## 📄 License

MIT License - Feel free to use this project for educational and commercial purposes.

## 🎓 Educational Purpose

This platform demonstrates:
- Modern React development practices
- State management patterns
- Role-based authentication
- Interactive UI/UX design
- Certification systems
- Safety compliance tracking

---

**Built with ❤️ for safer and better laboratory training**
