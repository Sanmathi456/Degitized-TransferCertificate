# TC Generator - Setup Guide

This is a Transfer Certificate Generator project that digitizes the manual TC issuance process. The system collects student information, calculates CGPA, generates TC documents, and sends emails to students.

## Features

✅ **User Authentication**
- Sign up and Login functionality
- Google OAuth integration for both signup and login
- Session-based authentication

✅ **Student Data Collection**
- General Information (Name, Register No, Department, etc.)
- Residential Information
- Family Information
- Academic Information
- CGPA Calculation

✅ **TC Generation**
- Automatic data fetching from database using Register Number
- Template-based TC generation
- Print functionality

✅ **Email Functionality**
- Automated email sending to students
- Email notification when TC is ready

## Prerequisites

1. **Node.js** (v14 or higher)
2. **MongoDB** (running locally on port 27017)
3. **Google Cloud Console Account** (for OAuth)
4. **Gmail Account** (for sending emails)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Configure consent screen (External user type)
6. Add authorized redirect URI: `http://localhost:3000/auth/google/callback`
7. Copy the Client ID and Client Secret

### 3. Set Up Gmail for Email Sending

1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Go to "App Passwords"
4. Generate an app password for "Mail"
5. Copy the generated password

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Google OAuth Credentials
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# Email Configuration (Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password_here

# Server Port
PORT=3000
```

### 5. Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or start manually:
mongod
```

**Mac/Linux:**
```bash
sudo systemctl start mongod
# Or
mongod
```

### 6. Run the Application

```bash
node server2.js
```

Or with nodemon (auto-restart on changes):

```bash
npm install -g nodemon
nodemon server2.js
```

The server will start on `http://localhost:3000`

## Usage Guide

### For Administrators

1. **Sign Up / Login**
   - Go to `http://localhost:3000`
   - Click "Sign Up" to create an account
   - Or use "Continue with Google" for OAuth login

2. **Enter Student Information**
   - After login, you'll be redirected to the General Information form
   - Fill in all student details (Register Number is mandatory and unique)
   - Click "Next" to proceed through:
     - General Information → Residential → Family → Academic → CGPA

3. **Generate TC**
   - Go to the CGPA Calculation page
   - Enter semester-wise CGPA values
   - Click "Calculate" to see overall CGPA
   - Click "Next" to proceed
   - Enter Register Number and click "Generate TC"

4. **View and Send TC**
   - The TC template will be populated automatically with student data
   - Review the information
   - Click "Send Mail to Students" to email the TC notification
   - Click "Print Transfer Certificate" to print the TC

### Register Number

- **Register Number is the Primary Key**: Each student must have a unique register number
- When you enter a register number in the TC generation page, all related data is fetched automatically
- The system supports updating existing student records by re-entering the same register number

## Database Schema

The system uses MongoDB with the following collections:

1. **users** - User authentication data
2. **students** - General student information (Register Number as unique key)
3. **residentials** - Residential address information
4. **familyinfos** - Family information
5. **academicinfos** - Academic information
6. **cgpainfos** - CGPA information

All collections (except users) are linked via `registerNo` field.

## API Endpoints

- `GET /` - Home page
- `GET /signup` - Sign up page
- `POST /signup` - Create new user
- `GET /login` - Login page
- `POST /login` - User login
- `GET /auth/google` - Google OAuth initiation
- `GET /auth/google/callback` - Google OAuth callback
- `GET /general.html` - Student information form (protected)
- `POST /general_sign_up` - Save general student info
- `POST /residential_sign_up` - Save residential info
- `POST /familyinfo_sign_up` - Save family info
- `POST /academicinfo_sign_up` - Save academic info
- `POST /cgpainfo_sign_up` - Save CGPA info
- `GET /api/student/:registerNo` - Fetch student data by register number
- `POST /api/send-email` - Send email to student

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `server2.js` (default: `mongodb://localhost:27017/tc_generator`)

### Google OAuth Not Working
- Verify Client ID and Secret in `.env` file
- Check redirect URI matches: `http://localhost:3000/auth/google/callback`
- Ensure Google+ API is enabled in Google Cloud Console

### Email Not Sending
- Verify Gmail app password is correct
- Ensure 2-Step Verification is enabled
- Check email credentials in `.env` file
- Verify nodemailer configuration in `server2.js`

### Register Number Not Found
- Ensure student data is entered with the same register number
- Check MongoDB database for existing records
- Verify register number format matches exactly

## Project Structure

```
Tc generator/
├── models/
│   └── User.js
├── node_modules/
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
│   ├── style1.css
│   └── script.js
├── server2.js
├── package.json
├── .env (create this)
└── SETUP_GUIDE.md
```

## Security Notes

- Change the session secret in `server2.js` for production
- Use environment variables for all sensitive data
- Implement password hashing (bcryptjs is included but not implemented)
- Add input validation and sanitization
- Use HTTPS in production
- Implement rate limiting for API endpoints

## Future Enhancements

- Password hashing with bcryptjs
- Input validation and sanitization
- PDF generation for TC
- Email template customization
- Admin dashboard
- Student portal for viewing their TC
- Digital signature integration
- Multi-language support

## Support

For issues or questions, please check:
1. MongoDB is running
2. All environment variables are set correctly
3. Dependencies are installed
4. Port 3000 is available

## License

This is a college project for educational purposes.

