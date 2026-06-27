@echo off
echo ================================
echo  Pushing to GitHub
echo ================================

cd /d "C:\Users\conne\Downloads\Landing page"

git init
git add .
git commit -m "feat: premium Lawctopus Contract Drafting landing page"
git remote remove origin 2>nul
git remote add origin https://github.com/connect2lakshya00-blip/LANDING-PAGE-.git
git branch -M main
git push -u origin main

echo.
echo ================================
echo  Done! Visit your repo at:
echo  https://github.com/connect2lakshya00-blip/LANDING-PAGE-
echo ================================
pause
