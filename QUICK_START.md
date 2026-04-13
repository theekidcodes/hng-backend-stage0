# ⚡ 5-Minute GitHub + Railway Setup

## 🔧 What You Need

Before starting, download these files from the outputs:
- server.js
- package.json
- README.md
- test.js
- .gitignore
- Procfile

Put them all in a single folder on your computer.

---

## 📝 Step 1: Create GitHub Repo (2 minutes)

1. Go to https://github.com/new
2. Name: `hng-backend-stage0`
3. **Select PUBLIC** ✅
4. Click **Create repository**
5. Keep this page open

---

## 📤 Step 2: Upload Code to GitHub (2 minutes)

### Using GitHub Desktop (EASIEST):

1. Download: https://desktop.github.com
2. Install & login with GitHub
3. In GitHub Desktop: **File** → **Clone repository**
4. Find your `hng-backend-stage0` repo
5. Click **Clone**
6. Copy all your files into the cloned folder
7. In GitHub Desktop: type message "Initial commit"
8. Click **Commit to main**
9. Click **Push origin**
10. ✅ Done!

### OR Using Git Command Line:

```bash
cd your-folder-with-files
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/hng-backend-stage0.git
git branch -M main
git push -u origin main
```

---

## 🚀 Step 3: Deploy to Railway (1 minute)

1. Go to https://railway.app
2. Click **Start New Project**
3. Sign in with GitHub (easiest)
4. Select **Deploy from GitHub repo**
5. Find `hng-backend-stage0`
6. Click it → Railway starts deploying automatically
7. Wait 2-3 minutes

---

## 🎯 Step 4: Get Your Live URL

In Railway dashboard:
1. Click your project
2. Click **Deployments** tab
3. Look for the URL (should be like `https://something-production.up.railway.app`)
4. **Copy this URL** - you'll need it for submission

---

## ✅ Step 5: Test It Works

Open in your browser:
```
https://your-railway-url/api/classify?name=john
```

You should see:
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

If you see this → **PERFECT!** 🎉

---

## 📤 Step 6: Submit to HNG

In Discord #track-backend channel:
1. Type: `/submit`
2. Fill in:
   - **API URL**: `https://your-railway-url`
   - **GitHub Repo**: `https://github.com/YOUR_USERNAME/hng-backend-stage0`
3. Submit
4. Wait for Thanos bot response ✅

---

## 🆘 Quick Fixes

**Railway deployment failed?**
- Make sure all files are there (use `ls` to check)
- Wait 5 minutes and try again

**API returns 502?**
- Server is still starting, wait 30 seconds
- Refresh the page

**CORS error?**
- Unlikely, but make sure server.js has line 9 with `Access-Control-Allow-Origin: *`

**Can't find repo in Railway?**
- Log out and back in
- Make sure you authorized Railway to access GitHub

---

## 📋 Checklist Before Submitting

- [ ] GitHub repo is PUBLIC
- [ ] All files uploaded to GitHub
- [ ] Railway deployment successful
- [ ] Live URL works in browser
- [ ] `/api/classify?name=john` returns correct JSON
- [ ] GitHub repo has README
- [ ] Ready to submit to Discord

---

**That's it! You're done! 🚀**

Any issues? Check DEPLOYMENT_GUIDE.md for detailed help.
