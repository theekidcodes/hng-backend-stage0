# Complete GitHub & Railway Deployment Guide

## Part 1: Create a GitHub Repository

### Step 1: Go to GitHub
1. Open https://github.com
2. Click the **+** icon in the top right corner
3. Select **New repository**

### Step 2: Create the Repository
1. **Repository name**: `hng-backend-stage0`
2. **Description**: `HNG Internship Backend Stage 0 - Genderize API Integration`
3. **Public** ✅ (MUST be public for grading)
4. **DO NOT** check "Initialize with README" (we already have one)
5. Click **Create repository**

### Step 3: You'll See This Screen
It shows you commands to push code. Keep this page open, you'll need it.

---

## Part 2: Upload Your Code to GitHub

You have two options:

### **Option A: Using GitHub Desktop (Easiest for Beginners)**

**Step 1: Download & Install**
- Go to https://desktop.github.com
- Download and install GitHub Desktop
- Launch it and sign in with your GitHub account

**Step 2: Clone Your Repository**
1. Go back to your GitHub repo page
2. Click the green **< > Code** button
3. Click **Open with GitHub Desktop**
4. Choose where to save the folder on your computer
5. Click **Clone**

**Step 3: Add Your Files**
1. Open the folder GitHub Desktop created
2. Delete the placeholder files
3. Copy ALL the files from this project into that folder:
   - server.js
   - package.json
   - README.md
   - test.js
   - .gitignore
   - Procfile

**Step 4: Upload to GitHub**
1. Go back to GitHub Desktop
2. You'll see all your files listed as "Changes"
3. In the bottom left, write a message like: `Initial commit: Add API endpoint`
4. Click **Commit to main**
5. Click **Push origin** (top right)
6. Done! Your code is now on GitHub ✅

---

### **Option B: Using Git Command Line (If you prefer terminal)**

**Step 1: Install Git**
- Windows: https://git-scm.com/download/win
- Mac: `brew install git`
- Linux: `sudo apt install git`

**Step 2: Create a folder and add your files**
```bash
mkdir hng-backend-stage0
cd hng-backend-stage0
```

Then copy all these files into that folder:
- server.js
- package.json
- README.md
- test.js
- .gitignore
- Procfile

**Step 3: Initialize Git and push**
```bash
# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Add API endpoint"

# Add your GitHub repo as origin
git remote add origin https://github.com/YOUR_USERNAME/hng-backend-stage0.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Part 3: Deploy to Railway (Easiest! ✅)

Railway automatically detects Node.js and deploys for you. Perfect for beginners.

### Step 1: Go to Railway
1. Open https://railway.app
2. Click **Start a New Project** or **Login** (if you have an account)
3. Sign up with GitHub (easiest method)

### Step 2: Give Railway Access to Your GitHub
1. When prompted, click **Authorize railway-app**
2. It will ask permission to access your GitHub repos
3. Click **Authorize**

### Step 3: Import Your Repository
1. Click **Deploy from GitHub repo**
2. Find your `hng-backend-stage0` repository
3. Click on it to import

### Step 4: Railway Does the Work
1. Railway automatically:
   - Detects it's a Node.js project
   - Installs dependencies (`npm install`)
   - Starts the server (`npm start`)
2. Wait 2-3 minutes for deployment

### Step 5: Get Your Live URL
1. In Railway dashboard, click on your project
2. Go to the **Deployments** tab
3. Click the deployed version
4. Look for **Domains** section
5. You'll see a URL like: `https://hng-backend-stage0-production.up.railway.app`
6. **This is your live API URL!** 🎉

### Step 6: Test Your Live Endpoint
Open this in your browser:
```
https://your-railway-url.com/api/classify?name=john
```

You should get a JSON response like:
```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-13T14:30:45.123Z"
  }
}
```

---

## Part 4: Submit to HNG

### Step 1: Get Your Submission Info
- **GitHub Repo**: `https://github.com/YOUR_USERNAME/hng-backend-stage0`
- **API URL**: `https://your-railway-url.com` (from Step 5 above)

### Step 2: Go to Discord
1. Find the **#track-backend** channel in the HNG Discord
2. Type the command: `/submit`

### Step 3: Fill in the Form
- **API Base URL**: `https://your-railway-url.com`
- **GitHub Repo**: `https://github.com/YOUR_USERNAME/hng-backend-stage0`
- Submit

### Step 4: Wait for Thanos Bot
The bot will test your endpoint and show you:
- ✅ If it passes
- ❌ If there are issues

---

## Troubleshooting

### "Railway says deployment failed"
- Check that `package.json` and `server.js` are in the root folder
- Check that `.gitignore` doesn't exclude important files
- Look at Railway logs for error messages

### "API returns 502 error"
- The server might still be starting (wait 30 seconds)
- Check Railway logs to see what's wrong
- Verify PORT environment variable is being used

### "Getting CORS errors"
- Make sure line 9 in server.js has: `res.header('Access-Control-Allow-Origin', '*');`
- Check the response headers in browser DevTools

### "Can't find my GitHub repo in Railway"
- Make sure you authorized Railway to access your GitHub
- Try logging out and back in

### "Test shows endpoint not working"
- Visit `https://your-url.com/health` first to check if server is running
- Try testing locally with: `curl "https://your-url.com/api/classify?name=john"`
- Check Railway logs for errors

---

## Quick Reference

| Step | What | Where |
|------|------|-------|
| 1 | Create GitHub repo | https://github.com/new |
| 2 | Upload code | GitHub Desktop or Git CLI |
| 3 | Deploy | https://railway.app |
| 4 | Test live | `https://your-url.com/api/classify?name=test` |
| 5 | Submit | Discord `/submit` in #track-backend |

---

## Important Notes

✅ Repository must be **PUBLIC**  
✅ API must be **LIVE** when grading runs  
✅ CORS headers must be present  
✅ All files must be in root folder  
✅ Keep the live URL for submission  

---

Need help with any step? Drop a message! You've got this! 🚀
