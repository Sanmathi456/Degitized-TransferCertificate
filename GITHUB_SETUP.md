# How to Host Your Project on GitHub

## Step-by-Step Guide

### Step 1: Create a GitHub Account (if you don't have one)
1. Go to [GitHub.com](https://github.com)
2. Sign up for a free account

### Step 2: Create a New Repository on GitHub
1. Log in to GitHub
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `tc-generator` (or any name you prefer)
   - **Description**: "Transfer Certificate Generator - Digitized TC issuance system"
   - **Visibility**: Choose Public (free) or Private
   - **DO NOT** check "Initialize with README" (we'll push existing code)
5. Click **"Create repository"**

### Step 3: Initialize Git in Your Project Folder

Open PowerShell/Command Prompt in your project directory and run:

```bash
# Navigate to your project folder (if not already there)
cd "D:\Tc generator"

# Initialize git repository
git init

# Add all files to git (except those in .gitignore)
git add .

# Create your first commit
git commit -m "Initial commit: TC Generator project"
```

### Step 4: Connect to GitHub and Push

```bash
# Add GitHub repository as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/tc-generator.git

# Rename default branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

**Note**: You'll be prompted for your GitHub username and password. 
- For password, use a **Personal Access Token** (not your account password)
- See below for how to create a Personal Access Token

### Step 5: Create Personal Access Token (for authentication)

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click **"Generate new token (classic)"**
3. Give it a name (e.g., "TC Generator Project")
4. Select scopes: Check **"repo"** (this gives full repository access)
5. Click **"Generate token"**
6. **Copy the token immediately** (you won't see it again!)
7. Use this token as your password when pushing to GitHub

### Alternative: Using GitHub Desktop (Easier GUI Method)

1. Download [GitHub Desktop](https://desktop.github.com/)
2. Install and sign in with your GitHub account
3. Click **"File" → "Add local repository"**
4. Click **"Choose..."** and select `D:\Tc generator`
5. Click **"Publish repository"**
6. Choose visibility (Public/Private)
7. Click **"Publish repository"**

## Important: What NOT to Commit

✅ **Safe to commit:**
- All HTML, CSS, JavaScript files
- `package.json` and `package-lock.json`
- `server2.js`
- Documentation files (.md)
- `.gitignore` file

❌ **NEVER commit:**
- `.env` file (contains sensitive credentials)
- `node_modules/` folder (can be reinstalled)
- Database files
- Personal access tokens or passwords

The `.gitignore` file I created will automatically exclude these!

## After Pushing to GitHub

### Creating a README.md for Your Repository

I'll create a professional README for your GitHub repository:

```markdown
# TC Generator - Transfer Certificate Generator

A digitized Transfer Certificate issuance system that automates the TC generation process for educational institutions.

## Features

- ✅ User authentication (Email/Password & Google OAuth)
- ✅ Student data collection and storage
- ✅ CGPA calculation
- ✅ Automated TC template generation
- ✅ Email notifications
- ✅ Print functionality

## Tech Stack

- Node.js & Express.js
- MongoDB
- Passport.js (Google OAuth)
- Nodemailer (Email service)
- Bootstrap (Frontend)

## Installation

1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/tc-generator.git
cd tc-generator
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables
Create a `.env` file:
```env
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
PORT=3000
```

4. Start MongoDB

5. Run the server
```bash
node server2.js
```

## Usage

Visit `http://localhost:3000` in your browser.

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions.

## License

Educational Project
```

## Keeping Your Repository Updated

After making changes to your code:

```bash
# Check what files have changed
git status

# Add changed files
git add .

# Commit with a message
git commit -m "Description of your changes"

# Push to GitHub
git push
```

## Troubleshooting

### Problem: "fatal: remote origin already exists"
**Solution:**
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/tc-generator.git
```

### Problem: Authentication failed
**Solution:**
- Make sure you're using Personal Access Token (not password)
- Generate a new token if needed

### Problem: Large file size (node_modules)
**Solution:**
- Make sure `.gitignore` includes `node_modules/`
- If already committed: `git rm -r --cached node_modules` then commit

## Quick Command Reference

```bash
# Check git status
git status

# Add all changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes
git pull

# View commit history
git log
```

---

**Ready to share your project with the world!** 🚀

