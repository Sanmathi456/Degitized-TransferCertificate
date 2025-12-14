# TC Generator - Transfer Certificate Generator

A digitized Transfer Certificate issuance system that automates the TC generation process for educational institutions. This project transforms the manual TC issuance workflow into a streamlined, error-free digital system.

## 🎯 Features

- ✅ **User Authentication**
  - Email/Password signup and login
  - Google OAuth integration (single sign-on)
  - Session-based authentication

- ✅ **Student Data Management**
  - Comprehensive student information collection
  - General, Residential, Family, Academic details
  - CGPA calculation and storage
  - Register number as unique identifier

- ✅ **TC Generation**
  - Automatic data fetching from database
  - Template-based TC document generation
  - Print-ready format
  - Mobile-responsive design

- ✅ **Email Notifications**
  - Automated email sending to students
  - Professional email templates
  - TC ready notifications

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** Passport.js (Google OAuth)
- **Email Service:** Nodemailer
- **Frontend:** HTML, CSS, Bootstrap, JavaScript

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)
- Google Cloud Console account (for OAuth)
- Gmail account (for email functionality)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/tc-generator.git
   cd tc-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   GOOGLE_CLIENT_ID=your_google_client_id_here
   GOOGLE_CLIENT_SECRET=your_google_client_secret_here
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_gmail_app_password
   PORT=3000
   ```

4. **Start MongoDB**
   ```bash
   mongod
   ```

5. **Run the application**
   ```bash
   node server2.js
   ```

6. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📖 Usage

### For Administrators

1. **Sign Up / Login**
   - Create an account with email/password
   - Or use "Continue with Google" for OAuth login

2. **Enter Student Information**
   - Fill in student details sequentially:
     - General Information (Register Number is mandatory)
     - Residential Information
     - Family Information
     - Academic Information
     - CGPA Calculation

3. **Generate TC**
   - Enter Register Number
   - Click "Generate TC"
   - Template auto-populates with student data

4. **Send & Print**
   - Review the TC
   - Click "Send Mail to Students" to notify student
   - Click "Print Transfer Certificate" to print

## 📁 Project Structure

```
tc-generator/
├── models/
│   └── User.js
├── public/
│   ├── General.html
│   ├── residential.html
│   ├── familyinfo.html
│   ├── academic-info.html
│   ├── cgpa-calculation.html
│   ├── temp.html
│   ├── Template.html
│   ├── sign up.html
│   ├── login.html
│   ├── home.html
│   └── ...
├── server2.js
├── package.json
└── README.md
```

## 🔧 Configuration

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add redirect URI: `http://localhost:3000/auth/google/callback`

### Email Setup (Gmail)

1. Enable 2-Step Verification in Google Account
2. Generate App Password for Mail
3. Use the app password in `.env` file

For detailed setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)

## 📝 API Endpoints

- `GET /` - Home page
- `GET /signup` - Sign up page
- `POST /signup` - Create new user
- `GET /login` - Login page
- `POST /login` - User login
- `GET /auth/google` - Google OAuth
- `GET /general.html` - Student form (protected)
- `POST /general_sign_up` - Save student info
- `POST /residential_sign_up` - Save residential info
- `POST /familyinfo_sign_up` - Save family info
- `POST /academicinfo_sign_up` - Save academic info
- `POST /cgpainfo_sign_up` - Save CGPA info
- `GET /api/student/:registerNo` - Fetch student data
- `POST /api/send-email` - Send email to student

## 🔒 Security Notes

- Change session secret for production
- Use environment variables for sensitive data
- Implement password hashing (bcryptjs included)
- Add input validation and sanitization
- Use HTTPS in production

## 📚 Documentation

- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed setup instructions
- [HOW_TO_RUN.md](HOW_TO_RUN.md) - Quick start guide
- [GITHUB_SETUP.md](GITHUB_SETUP.md) - GitHub hosting guide
- [CHANGES_SUMMARY.md](CHANGES_SUMMARY.md) - Project changes summary

## 🤝 Contributing

This is an educational project. Feel free to fork and improve!

## 📄 License

Educational Project

## 👨‍💻 Author

College Project - TC Generator System

## 🙏 Acknowledgments

- Built with Express.js and MongoDB
- UI designed with Bootstrap
- Google OAuth integration for authentication

---

**Made with ❤️ for digitizing educational administrative processes**
