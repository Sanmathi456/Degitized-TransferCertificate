# How to Run TC Generator Project

## Quick Start Guide

### Step 1: Install Dependencies

Open terminal/command prompt in the project folder and run:

```bash
npm install
```

This will install all required packages (express, mongoose, passport, nodemailer, etc.)

### Step 2: Start MongoDB

**Option A: If MongoDB is installed as a Windows Service**
- MongoDB should start automatically
- Verify it's running by opening another terminal and typing: `mongod --version`

**Option B: Start MongoDB Manually**
```bash
mongod
```
Leave this terminal open - MongoDB needs to keep running.

### Step 3: Configure Environment Variables (Optional but Recommended)

Create a `.env` file in the root directory (`D:\Tc generator\.env`) with:

```env
# Google OAuth (Optional - for Google login to work)
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# Email Configuration (Optional - for email sending to work)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password

# Server Port (Optional - defaults to 3000)
PORT=3000
```

**Note:** 
- You can run the project WITHOUT `.env` file, but Google OAuth and Email won't work
- Regular signup/login will still work
- All other features will work normally

### Step 4: Run the Server

In your terminal (in the project directory), run:

```bash
node server2.js
```

You should see:
```
Connected to MongoDB
Server is running on port 3000
```

### Step 5: Open in Browser

Open your web browser and go to:
```
http://localhost:3000
```

## Troubleshooting

### Problem: "Cannot find module" error
**Solution:** Run `npm install` again

### Problem: MongoDB connection error
**Solution:** 
1. Make sure MongoDB is installed and running
2. Check if MongoDB service is running (Windows: Services → MongoDB)
3. Or start manually: `mongod`

### Problem: Port 3000 already in use
**Solution:** 
1. Change PORT in `.env` file to another number (e.g., 3001)
2. Or stop the process using port 3000

### Problem: Google OAuth not working
**Solution:** 
- Make sure `.env` file has correct Google OAuth credentials
- Or just use regular email/password signup (that works without OAuth)

### Problem: Email not sending
**Solution:**
- Make sure `.env` file has Gmail credentials
- Email feature requires Gmail app password (not regular password)
- Or skip email feature - TC generation still works without it

## Quick Test

1. Open http://localhost:3000
2. Click "Sign Up"
3. Create an account (username, email, password)
4. Login with your credentials
5. Start filling student information

That's it! Your project is running! 🎉

