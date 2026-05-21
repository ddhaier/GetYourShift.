# GetYourShift Structured Version

This ZIP reorganizes the project into role-based folders so future edits are easier and safer.

## Main folders

- `public/`
  Public website pages: home, about, careers, contact, live shifts, help pages.

- `company/`
  Company area: register/login/post shift/dashboard/applications/payroll.

- `worker/`
  Worker area: login/register/dashboard/shift details/notifications/earnings.

- `admin/`
  Private admin area: login/dashboard.

- `shared/`
  Shared JavaScript used by all roles. The current working logic is preserved in `shared/app.js`.

- `assets/css/`
  Main styles moved to `assets/css/main.css`.

- `docs/`
  Legacy or uncategorized pages kept here so nothing is deleted.

## Important

I preserved the existing working JavaScript in `shared/app.js` instead of splitting all logic immediately.  
This avoids breaking the prototype. From now on, when we edit company-specific logic, we should move that logic gradually into `company/company.js`; worker logic into `worker/worker.js`; admin logic into `admin/admin.js`.

## Start here

Open:

`index.html`

or directly:

`public/index.html`

## Files moved

Public: ['index.html', 'about.html', 'careers.html', 'contact.html', 'faq.html', 'help.html', 'newsroom.html', 'press.html', 'privacy.html', 'terms.html', 'safety.html', 'workers.html', 'companies.html', 'shifts.html', 'dashboard.html']

Company: ['index.html', 'register.html', 'login.html', 'post-shift.html', 'post-shift-old.html', 'dashboard.html', 'applications.html', 'payroll.html', 'forgot.html']

Worker: ['login.html', 'register.html', 'dashboard-old.html', 'dashboard.html', 'earnings.html', 'forgot.html', 'apply.html', 'shift-details.html', 'shift-confirmation.html', 'notifications.html']

Admin: ['login.html', 'dashboard.html']

Legacy/docs: []
