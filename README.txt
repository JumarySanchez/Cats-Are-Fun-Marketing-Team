SOLI BEE WEBSITE
==============================

What's in this folder
---------------------
index.html        Meadow home page and styles.
legal.html        Privacy Policy, Terms of Service, Disclaimer and Accessibility Statement.
css/legal.css     Legal page layout and responsive styles.
js/home.js        Home page behavior and scroll-linked animations.
js/runtime.js     Page renderer used by the legal page.
js/legal.js       Legal page behavior.
api/contact.js    Vercel endpoint for contact form email.
package.json      Node.js dependencies for the Vercel endpoint.
vercel.json       Browser security headers for the Vercel deployment.
images/           Photos, artwork and video used on the site.

The older home-page styles and interactions in css/styles.css and js/app.js
are retained but are no longer loaded by index.html.

Keep these folders together exactly as they are. The home page uses the
images folder; the legal page also uses the css and js folders.


How to put it online
--------------------
Deploy the project to Vercel for the contact form and security headers to work.
Other hosts require their own server-side form endpoint and configuration.

Then point solibee.studio at the host from your domain settings.
Each host has a short guide for this, usually called "custom domain."

To preview the page, double-click index.html. The form requires a Vercel deployment
or a local Vercel development server with the environment variables configured.


Before you launch
-----------------
1. Contact form: deploy the site to Vercel and add these Environment Variables
   in the Vercel project settings:
     ZOHO_EMAIL = the Zoho Mail account used for sending
     ZOHO_APP_PASSWORD = an app-specific password for that Zoho Mail account
   The form sends messages through Zoho Mail to support@solibee.studio. If
   needed, set SMTP_HOST to smtp.zoho.com or smtppro.zoho.com.
   Keep these credentials in Vercel; never add them to the website files.
2. Portfolio and videos: replace the sample project descriptions, images
   and video files with current work as needed.
3. Legal page: review the Privacy Policy, Terms of Service, Disclaimer and
   Accessibility Statement for your actual practices and local requirements.
   The legal information is general and should be reviewed by a lawyer.
   Update the effective and last-updated dates when you change it.

Fonts load from Google Fonts, so the site needs an internet connection to
show the right typefaces.
