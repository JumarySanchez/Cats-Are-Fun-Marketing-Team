NEXORA CREATIVE STUDIO WEBSITE
==============================

What's in this folder
---------------------
index.html        The home page: all the text, sections and layout.
legal.html        Privacy Policy, Terms of Use, Disclaimer and Accessibility Statement.
css/styles.css    Colors, fonts, hover effects and animations.
js/app.js         Everything that moves: the cats, laser pointer, folders,
                  Jomar's typing bubble, the video reel and the form helper.
js/runtime.js     A small engine that draws the page and keeps it updated.
                  You shouldn't need to touch this file.
images/           Every image used on the site (cats, hero, Jomar).
videos/           Video clips shown in the video reel.

Keep these folders together exactly as they are. The page looks for the
images, css and js folders next to index.html.


How to put it online
--------------------
Upload the WHOLE folder (not just index.html) to any web host, for example:

  * Netlify: go to app.netlify.com/drop and drag this folder onto the page.
  * GitHub Pages, Cloudflare Pages or Vercel: add the folder to a project and deploy.
  * Hostinger, Bluehost, Namecheap or any cPanel host: upload the contents
    into the public_html folder with the File Manager.

Then point nexoraglobal.studio at the host from your domain settings.
Each host has a short guide for this, usually called "custom domain."

To preview on your own computer, double-click index.html. It opens in your browser.


Before you launch
-----------------
1. Contact form: it doesn't send messages yet. Connect it to a form service
   such as Formspree, Jotform or Netlify Forms. In index.html, find
   <form id="note-form"> and follow your service's instructions.
2. Phone: in index.html, search for [YOUR PHONE] (it appears twice) and
   replace it, or delete those lines.
3. Social links: in index.html, search for >Instagram<, >LinkedIn< and
   >TikTok<. Change each href="#" to your profile address.
4. Portfolio folders: replace [CLIENT OR INDUSTRY] with your real projects.
   It appears on the three folders in index.html and in workDefs in
   js/app.js. In index.html, also replace
   [A SHORT DESCRIPTION OF THE PROJECT] and [ONE LINE ON HOW IT HELPED].
5. Videos: put MP4 files in videos/ and add their paths and titles to
   episodeDefs in js/app.js. The reel includes three sample studio videos.
6. Legal page (legal.html): fill in [YOUR STATE], [YOUR WEB HOST],
   [YOUR FORM SERVICE] and [YOUR PHONE], and have a lawyer give it a quick
   review if you can. Update the "Last updated" date whenever you change it.

Fonts load from Google Fonts, so the site needs an internet connection to
show the right typefaces.
