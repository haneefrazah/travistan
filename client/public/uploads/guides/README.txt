Guide images live here.

Workflow:
1. Create a subfolder per guide, e.g. client/public/uploads/guides/ali-hassan/
2. Drop your image files into that folder (e.g. 01.jpg, 02.jpg)
3. Commit and push to GitHub (Vercel redeploys and serves them as static files)
4. In the admin Guide form, add the path in the Gallery section or Photo field:
   /uploads/guides/ali-hassan/01.jpg

These files are served from the repo, not stored in MongoDB.
