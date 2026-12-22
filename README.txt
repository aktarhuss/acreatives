A CREATIVES — WEBSITE FILES

CONTENTS
- index.html       Main one-page website
- style.css        Layout, colours and responsive styling
- script.js        Form behaviour and current year
- config.js        Business email, Calendar and Google Forms settings
- assets/          Your uploaded A Creatives logo

BEFORE LAUNCH
1. Open config.js.
2. Add the A Creatives business Gmail address to businessEmail.
3. Create a Google Calendar appointment schedule and paste its public booking URL into calendarAppointmentUrl.
4. Create a Google Form with fields: Name, Company name, Email address, How can we help?
5. To connect Google Forms, obtain the formResponse URL and each field's entry ID, then add them to googleFormAction and googleFormEntryIds.
6. Test submissions and booking on the deployed site.

IMPORTANT
- The website layout is ready, but the enquiry form and calendar are not live until you add the real Google Form and Calendar details.
- The consultation name/email step currently opens the connected booking URL in a new tab once configured. It does not prefill attendee details.
- The "Email Us" button becomes active when businessEmail is supplied.
- No paid domain is required; Firebase Hosting can provide a web.app address.

LOCAL PREVIEW
Open index.html in a browser. For the most reliable preview, use a simple local web server or VS Code Live Server.

FIREBASE DEPLOYMENT
Use Firebase Hosting's current official setup guide. Create a Firebase project, install/use Firebase CLI, run `firebase init hosting` in this folder, choose `public` as the public directory (or configure the folder accordingly), then run `firebase deploy`.
