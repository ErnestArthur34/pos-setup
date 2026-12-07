DANEST POS - Windows setup file (.exe)
=======================================

This is a small Windows app that opens your POS (https://ernestarthur34.github.io/bigben/)
in its own window, with a desktop icon and Start-menu entry. It loads the live site, so
every update you publish to GitHub reaches the installed app automatically. You do NOT
need to rebuild or reinstall when you change the POS.

METHOD A - let GitHub build it for you (nothing to install on your PC)
1. On github.com click  +  >  New repository. Name it  danest-pos-desktop  (Private is fine). Create it.
2. Click "uploading an existing file" and drag in these items from this folder:
      package.json, main.js, offline.html, .gitignore, README.txt and the  build  folder.
   Commit changes.
3. Add the build instructions file: Add file > Create new file. In the name box type exactly
      .github/workflows/build-windows.yml
   (typing the slashes creates the folders). Paste the contents of build-windows.yml, then Commit.
4. Open the  Actions  tab. The "Build Windows installer" job starts by itself (about 3-5 minutes).
   If it does not, click it > Run workflow.
5. When it shows a green tick, open that run, scroll to  Artifacts  and download  DANEST-POS-Setup.
   Unzip it. Inside is  DANEST-POS-Setup-1.0.0.exe  - that is your setup file.

METHOD B - build on your own PC
1. Install Node.js (LTS) from nodejs.org.
2. Open a terminal in this folder and run:
      npm install
      npm run dist
3. The setup file appears in the  dist  folder.
   To just try the app without installing:  npm start

INSTALLING
- Double-click the .exe. Windows may show "Windows protected your PC" because the file is not
  code-signed. Click  More info  >  Run anyway. (Signing needs a paid certificate; it is optional.)
- Choose the install folder, finish, and use the DANEST POS icon on the desktop.

NOTES
- Keep the first launch online so the POS can load and save itself for offline use.
- Camera (barcode scan, photos), printing receipts and CSV downloads work as in the browser.
- To change the web address the app opens, edit APP_URL at the top of main.js (and in offline.html).
