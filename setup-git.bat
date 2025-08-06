@echo off
echo Initializing Git repository...
cd /d "c:\Users\sharm\Summarizer Extension"
git init

echo Adding files to Git...
git add .

echo Creating initial commit...
git commit -m "Initial commit: YouTube Video Summarizer extension"

echo Git repository initialized successfully!
echo.
echo To push to GitHub:
echo 1. Create a new repository on GitHub
echo 2. Run: git remote add origin https://github.com/yourusername/youtube-video-summarizer.git
echo 3. Run: git branch -M main
echo 4. Run: git push -u origin main

pause
