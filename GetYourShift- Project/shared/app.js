
/* =========================================
   GETYOURSHIFT DUAL SESSION DEMO MODE
   Keeps Worker and Company logged in at the same time
   in different tabs/windows while still sharing jobs,
   applications, notifications, agreements and payments.
========================================= */
(function(){
  if(window.__gysDualSessionDemoMode) return;
  window.__gysDualSessionDemoMode = true;

  const sessionOnlyKeys = new Set([
    "currentUser",
    "currentUserName",
    "currentUserRole",
    "userRole",
    "currentWorker",
    "currentCompany",
    "currentCompanyEmail",
    "workerLoggedIn",
    "isWorkerLoggedIn",
    "loggedIn",
    "loggedInWorker",
    "companyLoggedIn",
    "companyName",
    "workerName"
  ]);

  const sharedLiveKeys = new Set([
    "demoJobs",
    "companyJobs",
    "applications",
    "acceptedShiftIds",
    "agreements",
    "workerNotifications",
    "completedShifts",
    "companyStatements",
    "workerStatements",
    "payrollRecords"
  ]);

  const realGetItem = Storage.prototype.getItem;
  const realSetItem = Storage.prototype.setItem;
  const realRemoveItem = Storage.prototype.removeItem;

  Storage.prototype.getItem = function(key){
    if(this === localStorage && sessionOnlyKeys.has(key)){
      const tabValue = realGetItem.call(sessionStorage, key);
      if(tabValue !== null) return tabValue;
      return realGetItem.call(localStorage, key);
    }
    return realGetItem.call(this, key);
  };

  Storage.prototype.setItem = function(key, value){
    if(this === localStorage && sessionOnlyKeys.has(key)){
      return realSetItem.call(sessionStorage, key, value);
    }
    return realSetItem.call(this, key, value);
  };

  Storage.prototype.removeItem = function(key){
    if(this === localStorage && sessionOnlyKeys.has(key)){
      realRemoveItem.call(sessionStorage, key);
      realRemoveItem.call(localStorage, key);
      return;
    }
    return realRemoveItem.call(this, key);
  };

  window.addEventListener("storage", function(event){
    if(!event.key || !sharedLiveKeys.has(event.key)) return;

    setTimeout(function(){
      [
        "renderJobs",
        "renderLiveJobs",
        "gysRenderHomeLiveJobs",
        "gysRenderWorkerMarketplace",
        "loadCompanyReview",
        "loadCompanyApplications",
        "loadCompanyDashboard",
        "loadWorkerDashboard",
        "loadWorkerNotifications"
      ].forEach(function(fn){
        if(typeof window[fn] === "function"){
          try{ window[fn](); }catch(error){}
        }
      });
    }, 150);
  });
})();

const jobs = [
  {
    title: "Barista",
    company: "Bewley's Grafton Street",
    location: "Grafton Street, Dublin 2",
    pay: "15.20",
    hours: 6,
    time: "Today 8am - 2pm",
    address: "78-79 Grafton Street, Dublin 2, D02 K033, Ireland",
    sector: "Coffee Shop",
    description: "Support the morning coffee bar, prepare drinks, assist customers and help the team keep service moving during peak hours.",
    requirements: "Barista experience preferred. Friendly attitude, good communication and availability for morning shifts.",
    mapsQuery: "Bewley's Grafton Street Dublin"
  },
  {
    title: "Bartender",
    company: "The Brazen Head",
    location: "Usher's Quay, Dublin 8",
    pay: "16.50",
    hours: 8,
    time: "Tonight 5pm - 1am",
    address: "20 Bridge Street Lower, Usher's Quay, Dublin, D08 WC64, Ireland",
    sector: "Pub",
    description: "Join the evening bar team for a busy service, serving drinks, supporting floor staff and keeping the bar organised.",
    requirements: "Previous bar experience required. Must be comfortable in a fast-paced hospitality environment.",
    mapsQuery: "The Brazen Head Dublin"
  },
  {
    title: "Floor Staff",
    company: "The Temple Bar Pub",
    location: "Temple Bar, Dublin 2",
    pay: "15.80",
    hours: 6,
    time: "Friday 6pm - 12am",
    address: "47-48 Temple Bar, Dublin 2, D02 N725, Ireland",
    sector: "Pub",
    description: "Help the floor team with table service, guest support and shift coverage during a high-demand evening.",
    requirements: "Hospitality experience preferred. Strong customer service and reliability required.",
    mapsQuery: "The Temple Bar Pub Dublin"
  },
  {
    title: "Housekeeping Assistant",
    company: "The Shelbourne Hotel",
    location: "St Stephen's Green, Dublin 2",
    pay: "15.90",
    hours: 7,
    time: "Saturday 9am - 4pm",
    address: "27 St Stephen's Green, Dublin 2, D02 K224, Ireland",
    sector: "Hotel",
    description: "Support the housekeeping team with room preparation, linen organisation and guest-ready standards.",
    requirements: "Hotel housekeeping experience is helpful but not essential. Attention to detail is important.",
    mapsQuery: "The Shelbourne Hotel Dublin"
  },
  {
    title: "Kitchen Porter",
    company: "The Dean Dublin",
    location: "Harcourt Street, Dublin 2",
    pay: "15.50",
    hours: 7,
    time: "Tomorrow 10am - 5pm",
    address: "33 Harcourt Street, Saint Kevin's, Dublin 2, Ireland",
    sector: "Hotel / Restaurant",
    description: "Assist the kitchen team with cleaning, dishwashing, stock movement and preparation support.",
    requirements: "Kitchen porter or back-of-house experience preferred. Must be comfortable standing for long periods.",
    mapsQuery: "The Dean Dublin"
  },
  {
    title: "Security Staff",
    company: "3Arena",
    location: "North Wall Quay, Dublin 1",
    pay: "18.20",
    hours: 8,
    time: "Event night 4pm - 12am",
    address: "North Wall Quay, Dublin 1, D01 EW90, Ireland",
    sector: "Events",
    description: "Support event safety, queue management and guest movement during a live venue shift.",
    requirements: "Security experience preferred. PSA licence may be required depending on the role.",
    mapsQuery: "3Arena Dublin"
  },
  {
    title: "Retail Assistant",
    company: "Brown Thomas",
    location: "Grafton Street, Dublin 2",
    pay: "15.80",
    hours: 5,
    time: "Saturday 10am - 3pm",
    address: "88-95 Grafton Street, Dublin 2, D02 VF65, Ireland",
    sector: "Retail",
    description: "Assist customers, support fitting-room and stock teams and help maintain premium store standards.",
    requirements: "Retail or customer-facing experience preferred. Professional communication required.",
    mapsQuery: "Brown Thomas Grafton Street Dublin"
  },
  {
    title: "IT Support Assistant",
    company: "The Digital Hub",
    location: "The Liberties, Dublin 8",
    pay: "19.50",
    hours: 6,
    time: "Monday 9am - 3pm",
    address: "10-13 Thomas Street, The Liberties, Dublin 8, Ireland",
    sector: "Technology",
    description: "Support basic workstation setup, user assistance, meeting room checks and first-line IT troubleshooting.",
    requirements: "Basic IT support knowledge required. Good communication and problem-solving skills needed.",
    mapsQuery: "The Digital Hub Dublin"
  },
  {
    title: "Event Assistant",
    company: "Convention Centre Dublin",
    location: "Spencer Dock, Dublin 1",
    pay: "16.20",
    hours: 6,
    time: "Thursday 12pm - 6pm",
    address: "Spencer Dock, North Wall Quay, Dublin 1, D01 T1W6, Ireland",
    sector: "Events",
    description: "Support event registration, guest guidance and operational setup for a professional conference.",
    requirements: "Event or hospitality experience preferred. Must be confident speaking with guests.",
    mapsQuery: "Convention Centre Dublin"
  }
];

function setWorkerSession(email){
  localStorage.setItem("workerLoggedIn", "true");
  localStorage.setItem("isWorkerLoggedIn", "true");
  localStorage.setItem("loggedIn", "true");
  localStorage.setItem("currentUserRole", "worker");
  localStorage.setItem("userRole", "worker");
  if(email){
    localStorage.setItem("currentWorker", email);
    localStorage.setItem("currentUser", email);
  }
}


const savedCompanyJobs = JSON.parse(localStorage.getItem("companyJobs")) || [];
const allJobs = [...jobs, ...savedCompanyJobs];

const jobsGrid = document.getElementById("jobsGrid") || document.getElementById("jobs");
const liveJobs = document.getElementById("liveJobs");

let currentPage = 1;
const jobsPerPage = 6;

function displayJobs(page){
  if(!jobsGrid) return;

  jobsGrid.innerHTML = "";

  const start = (page - 1) * jobsPerPage;
  const end = start + jobsPerPage;

  allJobs.slice(start,end).forEach((job,index) => {
    const realIndex = start + index;

    const card = document.createElement("div");
    card.className = "job-card";

  card.innerHTML = `
  <h3>${job.title}</h3>

  <div class="job-info">
    <p>🏢 ${job.company}</p>
    <p>📍 ${job.location}</p>
    <p>💶 €${job.pay}/hr</p>
    <p>⏱️ ${job.hours} hours</p>
  </div>

  <button class="apply-btn" onclick="viewShift(${realIndex})">
    Apply Now
  </button>
`;

    jobsGrid.appendChild(card);
  });
}

if(jobsGrid){
  displayJobs(currentPage);
}

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

if(nextBtn){
  nextBtn.onclick = () => {
    if(currentPage < Math.ceil(allJobs.length / jobsPerPage)){
      currentPage++;
      displayJobs(currentPage);
    }
  };
}

if(prevBtn){
  prevBtn.onclick = () => {
    if(currentPage > 1){
      currentPage--;
      displayJobs(currentPage);
    }
  };
}

if(liveJobs){
  allJobs.slice(0,4).forEach((job,index) => {
    const mini = document.createElement("div");
    mini.className = "mini-job clickable-job";

    mini.innerHTML = `
      <div>
        <h4>${job.title}</h4>
        <small>📍 ${job.location}</small>
      </div>
      <div class="price">€${job.pay}/hr</div>
    `;

    mini.onclick = () => viewShift(index);
    liveJobs.appendChild(mini);
  });
}

/* APPLY SYSTEM */

function viewShift(index){
  const job = jobs[index];
  localStorage.setItem("selectedShift", JSON.stringify(job));

  const workerLoggedIn =
    localStorage.getItem("workerLoggedIn") === "true" ||
    localStorage.getItem("isWorkerLoggedIn") === "true" ||
    localStorage.getItem("loggedInWorker") === "true" ||
    localStorage.getItem("currentUserRole") === "worker" ||
    localStorage.getItem("userRole") === "worker" ||
    localStorage.getItem("loggedIn") === "true" ||
    localStorage.getItem("currentWorker") ||
    localStorage.getItem("currentUser");

  if(workerLoggedIn){
    setWorkerSession(email || userEmail || workerEmail || document.querySelector("input[type=email]")?.value || "worker@getyourshift.ie");
    window.location.href = "shift-details.html";
  }else{
    localStorage.setItem("redirectAfterLogin", "shift-details.html");
    window.location.href = "worker.html";
  }
}

function applyForShift(index){
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if(!currentUser || currentUser.role !== "worker"){
    alert("Please login as a worker before applying.");
    window.location.href = "worker.html";
    return;
  }

  localStorage.setItem("selectedJob", JSON.stringify(allJobs[index]));
  window.location.href = "apply.html";
}

function registerWorker(){
  const name = document.getElementById("workerName").value;
  const email = document.getElementById("workerEmail").value;
  const password = document.getElementById("workerPassword").value;
  const confirmPassword = document.getElementById("workerConfirmPassword").value;
  const skills = document.getElementById("workerSkills").value;

  if(!name || !email || !password || !confirmPassword || !skills){
    alert("Please complete all fields.");
    return;
  }

  if(password !== confirmPassword){
    alert("Passwords do not match.");
    return;
  }

  const workers = JSON.parse(localStorage.getItem("workers")) || [];

  const existingWorker = workers.find(worker => worker.email === email);

  if(existingWorker){
    alert("This worker email is already registered.");
    return;
  }

  const worker = {
    name,
    email,
    password,
    skills,
    role:"worker"
  };

  workers.push(worker);

  localStorage.setItem("workers", JSON.stringify(workers));
  saveAdminRecord("worker", worker);
  localStorage.setItem("currentUser", JSON.stringify(worker));

  const verificationCode = Math.floor(100000 + Math.random() * 900000);

  alert(
    "Worker account created successfully.\\n" +
    "A confirmation email would be sent to: " + email + "\\n" +
    "Verification code: " + verificationCode
  );

  setWorkerSession(email || userEmail || workerEmail || document.querySelector("input[type=email]")?.value || "worker@getyourshift.ie");
    window.location.href = "worker-dashboard.html";
}

function loginWorker(){
  const email = document.getElementById("workerLoginEmail").value;
  const password = document.getElementById("workerLoginPassword").value;

  if(!email || !password){
    alert("Please enter your email and password.");
    return;
  }

  const attemptsKey = "workerAttempts_" + email;
  let attempts = Number(localStorage.getItem(attemptsKey)) || 0;

  if(attempts >= 3){
    alert("This worker account is temporarily locked after 3 failed attempts.");
    return;
  }

  const workers = JSON.parse(localStorage.getItem("workers")) || [];

  const worker = workers.find(worker => worker.email === email && worker.password === password);

  if(!worker){
    attempts++;
    localStorage.setItem(attemptsKey, attempts);

    alert(
      "Incorrect worker email or password.\\n" +
      "Failed attempts: " + attempts + " of 3."
    );

    return;
  }

  localStorage.removeItem(attemptsKey);
  localStorage.setItem("currentUser", JSON.stringify(worker));

  alert("Worker login successful.");
  setWorkerSession(email || userEmail || workerEmail || document.querySelector("input[type=email]")?.value || "worker@getyourshift.ie");
    window.location.href = "worker-dashboard.html";
}

function registerCompany(){
  const name = document.getElementById("companyName").value;
  const email = document.getElementById("companyEmail").value;
  const password = document.getElementById("companyPassword").value;
  const confirmPassword = document.getElementById("companyConfirmPassword").value;
  const location = document.getElementById("companyLocation").value;
  const industry = document.getElementById("companyIndustry").value;

  if(!name || !email || !password || !confirmPassword || !location || !industry){
    alert("Please complete all fields.");
    return;
  }

  if(password !== confirmPassword){
    alert("Passwords do not match.");
    return;
  }

  const companies = JSON.parse(localStorage.getItem("companies")) || [];

  const existingCompany = companies.find(company => company.email === email);

  if(existingCompany){
    alert("This company email is already registered.");
    return;
  }

  const company = {
    name,
    email,
    password,
    location,
    industry,
    role:"company"
  };

  companies.push(company);

  localStorage.setItem("companies", JSON.stringify(companies));
  saveAdminRecord("company", company);
  localStorage.setItem("currentUser", JSON.stringify(company));

  const verificationCode = Math.floor(100000 + Math.random() * 900000);

  alert(
    "Company account created successfully.\\n" +
    "A confirmation email would be sent to: " + email + "\\n" +
    "Verification code: " + verificationCode
  );

  window.location.href = "company-dashboard.html";
}

function loginCompany(){
  const email = document.getElementById("companyLoginEmail").value;
  const password = document.getElementById("companyLoginPassword").value;

  if(!email || !password){
    alert("Please enter your email and password.");
    return;
  }

  const attemptsKey = "companyAttempts_" + email;
  let attempts = Number(localStorage.getItem(attemptsKey)) || 0;

  if(attempts >= 3){
    alert("This company account is temporarily locked after 3 failed attempts.");
    return;
  }

  const companies = JSON.parse(localStorage.getItem("companies")) || [];

  const company = companies.find(company => company.email === email && company.password === password);

  if(!company){
    attempts++;
    localStorage.setItem(attemptsKey, attempts);

    alert(
      "Incorrect company email or password.\\n" +
      "Failed attempts: " + attempts + " of 3."
    );

    return;
  }

  localStorage.removeItem(attemptsKey);
  localStorage.setItem("currentUser", JSON.stringify(company));

  alert("Company login successful.");
  window.location.href = "company-dashboard.html";
}

function sendWorkerRecoveryCode(){
  const email = document.getElementById("workerRecoveryEmail").value;

  if(!email){
    alert("Please enter your email address.");
    return;
  }

  const workers = JSON.parse(localStorage.getItem("workers")) || [];
  const worker = workers.find(worker => worker.email === email);

  if(!worker){
    alert("No worker account found with this email.");
    return;
  }

  const code = Math.floor(100000 + Math.random() * 900000);

  alert(
    "A password recovery email would be sent to: " + email + "\\n" +
    "Verification code: " + code
  );

  window.location.href = "worker.html";
}

function sendCompanyRecoveryCode(){
  const email = document.getElementById("companyRecoveryEmail").value;

  if(!email){
    alert("Please enter your email address.");
    return;
  }

  const companies = JSON.parse(localStorage.getItem("companies")) || [];
  const company = companies.find(company => company.email === email);

  if(!company){
    alert("No company account found with this email.");
    return;
  }

  const code = Math.floor(100000 + Math.random() * 900000);

  alert(
    "A password recovery email would be sent to: " + email + "\\n" +
    "Verification code: " + code
  );

  window.location.href = "company.html";
}

/* PROTECTED PAGES */

function protectWorkerPage(){
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if(!currentUser || currentUser.role !== "worker"){
    alert("Worker access only.");
    window.location.href = "worker.html";
  }
}

function protectCompanyPage(){
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if(!currentUser){
    window.location.href = "company.html";
    return;
  }

  if(currentUser.role !== "company" && currentUser.type !== "company"){
    alert("Company access only.");
    window.location.href = "company.html";
  }
}

/* APPLICATION CONFIRMATION */

function loadApplyPage(){
  const job = JSON.parse(localStorage.getItem("selectedJob"));
  const box = document.getElementById("applyJobBox");

  if(!box || !job) return;

  box.innerHTML = `
    <h2>${job.title}</h2>
    <p>🏢 ${job.company}</p>
    <p>📍 ${job.location}</p>
    <p>💶 €${job.pay}/hr</p>
    <p>⏱️ ${job.hours} hours</p>
    <p>🕒 ${job.time || "Flexible time"}</p>
    <p><strong>Shift Details:</strong> ${job.description || "Extra shift information will be confirmed by the employer."}</p>
    <p><strong>Requirements:</strong> ${job.requirements || "Reliable attendance and professional attitude."}</p>
  `;
}

function confirmApplication(){
  const job = JSON.parse(localStorage.getItem("selectedJob"));
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const applications = JSON.parse(localStorage.getItem("applications")) || [];

  applications.push({
    worker: currentUser.email,
    job: job.title,
    company: job.company,
    location: job.location,
    pay: job.pay,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("applications", JSON.stringify(applications));

  alert("Application confirmed successfully.");
  setWorkerSession(email || userEmail || workerEmail || document.querySelector("input[type=email]")?.value || "worker@getyourshift.ie");
    window.location.href = "worker-dashboard.html";
}

/* COMPANY POST SHIFT */

function postShift(){
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const newJob = {
    title: document.getElementById("shiftTitle").value,
    company: currentUser.name,
    location: document.getElementById("shiftLocation").value,
    pay: document.getElementById("shiftPay").value,
    hours: document.getElementById("shiftHours").value
  };

  const companyJobs = JSON.parse(localStorage.getItem("companyJobs")) || [];

  companyJobs.push(newJob);

  localStorage.setItem("companyJobs", JSON.stringify(companyJobs));

  alert("Shift published successfully.");
  window.location.href = "company-dashboard.html";
}


/* ADMIN ACCOUNT */

function saveAdminRecord(type, account){
  const adminRecords = JSON.parse(localStorage.getItem("adminRecords")) || [];

  adminRecords.push({
    type,
    name: account.name,
    email: account.email,
    role: account.role,
    location: account.location || "",
    industry: account.industry || "",
    skills: account.skills || "",
    createdAt: new Date().toLocaleString()
  });

  localStorage.setItem("adminRecords", JSON.stringify(adminRecords));
}

function loginAdmin(){
  const email = document.getElementById("adminLoginEmail").value;
  const password = document.getElementById("adminLoginPassword").value;

  if(email === "admin@getyourshift.ie" && password === "admin123"){
    localStorage.setItem("currentUser", JSON.stringify({
      name:"GetYourShift Admin",
      email,
      role:"admin"
    }));
    alert("Admin login successful.");
    window.location.href = "admin-dashboard.html";
    return;
  }

  alert("Incorrect admin email or password.");
}

function protectAdminPage(){
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if(!currentUser || currentUser.role !== "admin"){
    alert("Admin access only.");
    window.location.href = "admin-index.html";
  }
}

function loadAdminDashboard(){
  const workers = JSON.parse(localStorage.getItem("workers")) || [];
  const companies = JSON.parse(localStorage.getItem("companies")) || [];
  const applications = JSON.parse(localStorage.getItem("applications")) || [];
  const records = JSON.parse(localStorage.getItem("adminRecords")) || [];
  const companyJobs = JSON.parse(localStorage.getItem("companyJobs")) || [];
  const liveShiftList = [...jobs, ...companyJobs];

  const workerCount = document.getElementById("adminWorkerCount");
  const companyCount = document.getElementById("adminCompanyCount");
  const applicationCount = document.getElementById("adminApplicationCount");
  const shiftCount = document.getElementById("adminShiftCount");
  const averagePay = document.getElementById("adminAveragePay");
  const locationCount = document.getElementById("adminLocationCount");
  const recordsBox = document.getElementById("adminRecordsBox");
  const applicationsBox = document.getElementById("adminApplicationsBox");
  const calendarBox = document.getElementById("adminCalendarBox");

  const payValues = liveShiftList.map(job => Number(job.pay)).filter(pay => !Number.isNaN(pay));
  const payAverage = payValues.length ? payValues.reduce((sum, pay) => sum + pay, 0) / payValues.length : 0;
  const uniqueLocations = [...new Set(liveShiftList.map(job => job.location).filter(Boolean))];

  if(workerCount) workerCount.textContent = workers.length;
  if(companyCount) companyCount.textContent = companies.length;
  if(applicationCount) applicationCount.textContent = applications.length;
  if(shiftCount) shiftCount.textContent = liveShiftList.length;
  if(averagePay) averagePay.textContent = "€" + payAverage.toFixed(2);
  if(locationCount) locationCount.textContent = uniqueLocations.length;

  updateAdminProgress("adminWorkerCoverage", "adminWorkerCoverageBar", workers.length, Math.max(liveShiftList.length, 1));
  updateAdminProgress("adminCompanyActivity", "adminCompanyActivityBar", companies.length, 10);
  updateAdminProgress("adminApplicationDemand", "adminApplicationDemandBar", applications.length, Math.max(liveShiftList.length, 1));

  if(calendarBox){
    calendarBox.innerHTML = liveShiftList.slice(0,8).map(job => `
      <div class="calendar-item">
        <strong>${job.time || "Flexible time"}</strong>
        <h4>${job.title}</h4>
        <p>${job.company} · ${job.location}</p>
        <span>€${job.pay}/hr · ${job.hours} hours</span>
      </div>
    `).join("");
  }

  if(recordsBox){
    if(records.length === 0){
      recordsBox.innerHTML = "<p>No accounts registered yet.</p>";
    } else {
      recordsBox.innerHTML = records.slice().reverse().map(record => `
        <div class="activity-item">
          <div class="activity-icon">${record.type === "worker" ? "👷" : "🏢"}</div>
          <div>
            <h4>${record.name}</h4>
            <p>${record.email} · ${record.role}</p>
            <p>${record.skills || record.industry || "Registered account"}</p>
          </div>
          <span>${record.createdAt}</span>
        </div>
      `).join("");
    }
  }

  if(applicationsBox){
    if(applications.length === 0){
      applicationsBox.innerHTML = "<p>No confirmed interest yet.</p>";
    } else {
      applicationsBox.innerHTML = applications.slice().reverse().map(application => `
        <div class="activity-item admin-compact-item">
          <div class="activity-icon">✅</div>
          <div>
            <h4>${application.job}</h4>
            <p>${application.worker}</p>
            <p>${application.company} · ${application.location}</p>
          </div>
          <span>${application.date}</span>
        </div>
      `).join("");
    }
  }
}

function updateAdminProgress(labelId, barId, value, max){
  const label = document.getElementById(labelId);
  const bar = document.getElementById(barId);
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  if(label) label.textContent = percentage + "%";
  if(bar) bar.style.width = percentage + "%";
}

/* LOGOUT */

function logout(){
  localStorage.removeItem("currentUser");
  alert("Logged out successfully.");
  window.location.href = "index.html";
}

function loadShiftDetails(){
  const data = localStorage.getItem("selectedShift");
  const container = document.getElementById("shiftDetailsContent");

  if(!data){
    if(container){
      container.innerHTML = `
        <div class="shift-details-card">
          <h1>No shift selected</h1>
          <p>Please return to Find Shifts and choose a live shift.</p>
          <a class="primary-btn" href="shifts.html">Back to shifts</a>
        </div>
      `;
    }
    return;
  }

  const job = JSON.parse(data);

  const title = document.getElementById("shiftTitle");
  const company = document.getElementById("shiftCompany");
  const location = document.getElementById("shiftLocation");
  const address = document.getElementById("shiftAddress");
  const pay = document.getElementById("shiftPay");
  const hours = document.getElementById("shiftHours");
  const time = document.getElementById("shiftTime");
  const sector = document.getElementById("shiftSector");
  const desc = document.getElementById("shiftDescription");
  const req = document.getElementById("shiftRequirements");

  if(title) title.innerText = job.title;
  if(company) company.innerText = job.company;
  if(location) location.innerText = job.location;
  if(address) address.innerText = job.address;
  if(pay) pay.innerText = "€" + job.pay + "/hr";
  if(hours) hours.innerText = job.hours + " hours";
  if(time) time.innerText = job.time || "Live shift";
  if(sector) sector.innerText = job.sector || "Flexible work";
  if(desc) desc.innerText = job.description || "This shift is available now through GetYourShift.";
  if(req) req.innerText = job.requirements || "Reliability, communication and availability are required.";

  const mapsButton = document.getElementById("mapsButton");
  if(mapsButton){
    mapsButton.onclick = function(){
      const destination = encodeURIComponent(job.address || job.mapsQuery || job.company);

      if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(
          function(position){
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const url = `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${destination}&travelmode=transit`;
            window.open(url, "_blank");
          },
          function(){
            const fallback = `https://www.google.com/maps/search/?api=1&query=${destination}`;
            window.open(fallback, "_blank");
          },
          { enableHighAccuracy:true, timeout:8000, maximumAge:0 }
        );
      }else{
        const fallback = `https://www.google.com/maps/search/?api=1&query=${destination}`;
        window.open(fallback, "_blank");
      }
    };
  }

  const confirmButton = document.getElementById("confirmInterestButton");
  if(confirmButton){
    confirmButton.onclick = function(){
      const applications = JSON.parse(localStorage.getItem("applications") || "[]");
      applications.push({
        title: job.title,
        company: job.company,
        location: job.location,
        address: job.address,
        status: "Pending confirmation",
        createdAt: new Date().toISOString()
      });
      localStorage.setItem("applications", JSON.stringify(applications));
      alert("Interest confirmed. The company will be notified.");
    };
  }
}


/* =========================================
   GETYOURSHIFT - AUTH + SHIFT FLOW FIX
========================================= */

function markWorkerLoggedIn(){
  localStorage.setItem("workerLoggedIn", "true");
  localStorage.setItem("loggedIn", "true");
  localStorage.setItem("currentUserRole", "worker");
  localStorage.setItem("userRole", "worker");

  const emailInput = document.querySelector('input[type="email"]');
  if(emailInput && emailInput.value){
    localStorage.setItem("currentWorker", emailInput.value);
    localStorage.setItem("currentUser", emailInput.value);
  }
}

function isWorkerLoggedIn(){
  return (
    localStorage.getItem("workerLoggedIn") === "true" ||
    localStorage.getItem("loggedIn") === "true" ||
    localStorage.getItem("currentUserRole") === "worker" ||
    localStorage.getItem("userRole") === "worker" ||
    !!localStorage.getItem("currentWorker") ||
    !!localStorage.getItem("currentUser")
  );
}

function handleWorkerLogin(event){
  if(event){
    event.preventDefault();
  }

  markWorkerLoggedIn();

  const redirect = localStorage.getItem("redirectAfterLogin");
  if(redirect){
    localStorage.removeItem("redirectAfterLogin");
    window.location.href = redirect;
  }else{
    window.location.href = "shifts.html";
  }
}

/* This intentionally overrides older versions of viewShift */
function viewShift(index){
  const job = jobs[index];

  if(!job){
    alert("Shift not found. Please refresh the page and try again.");
    return;
  }

  localStorage.setItem("selectedShift", JSON.stringify(job));

  if(isWorkerLoggedIn()){
    window.location.href = "shift-details.html";
  }else{
    localStorage.setItem("redirectAfterLogin", "shift-details.html");
    window.location.href = "worker.html";
  }
}

function confirmShiftInterest(){
  const data = localStorage.getItem("selectedShift");

  if(!data){
    alert("No shift selected.");
    return;
  }

  const job = JSON.parse(data);

  const sure = confirm(
    "Confirm interest in this shift?\n\n" +
    job.title + " at " + job.company + "\n" +
    job.location + "\n\n" +
    "Your interest will be saved and the company will be notified."
  );

  if(!sure){
    return;
  }

  const applications = JSON.parse(localStorage.getItem("applications") || "[]");

  applications.push({
    title: job.title,
    company: job.company,
    location: job.location,
    address: job.address,
    pay: job.pay,
    hours: job.hours,
    time: job.time,
    status: "Pending company confirmation",
    createdAt: new Date().toISOString()
  });

  localStorage.setItem("applications", JSON.stringify(applications));

  window.location.href = "shift-confirmation.html";
}

function loadShiftDetails(){
  const data = localStorage.getItem("selectedShift");

  if(!data){
    window.location.href = "shifts.html";
    return;
  }

  const job = JSON.parse(data);

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if(el) el.innerText = value || "";
  };

  setText("shiftTitle", job.title);
  setText("shiftCompany", job.company);
  setText("shiftLocation", job.location);
  setText("shiftAddress", job.address);
  setText("shiftPay", "€" + job.pay + "/hr");
  setText("shiftHours", job.hours + " hours");
  setText("shiftTime", job.time || "Live shift");
  setText("shiftSector", job.sector || "Flexible work");
  setText("shiftDescription", job.description || "This shift is available now through GetYourShift.");
  setText("shiftRequirements", job.requirements || "Reliability and availability are required.");

  const mapsButton = document.getElementById("mapsButton");

  if(mapsButton){
    mapsButton.onclick = function(){
      const destination = encodeURIComponent(job.address || job.mapsQuery || job.company);

      if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(
          function(position){
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const url = `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${destination}&travelmode=transit`;
            window.open(url, "_blank");
          },
          function(){
            window.open(`https://www.google.com/maps/search/?api=1&query=${destination}`, "_blank");
          },
          { enableHighAccuracy:true, timeout:8000, maximumAge:0 }
        );
      }else{
        window.open(`https://www.google.com/maps/search/?api=1&query=${destination}`, "_blank");
      }
    };
  }

  const confirmButton = document.getElementById("confirmInterestButton");
  if(confirmButton){
    confirmButton.onclick = confirmShiftInterest;
  }
}

function loadShiftConfirmation(){
  const data = localStorage.getItem("selectedShift");
  if(!data) return;

  const job = JSON.parse(data);

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if(el) el.innerText = value || "";
  };

  setText("confirmedTitle", job.title);
  setText("confirmedCompany", job.company);
  setText("confirmedLocation", job.location);
  setText("confirmedTime", job.time || "Live shift");
}

/* Automatically connect old worker login forms to the correct login flow */
document.addEventListener("DOMContentLoaded", function(){
  const path = window.location.pathname.toLowerCase();

  if(path.includes("worker.html") || path.includes("worker-login")){
    const forms = document.querySelectorAll("form");
    forms.forEach(function(form){
      form.addEventListener("submit", handleWorkerLogin);
    });

    const buttons = document.querySelectorAll("button");
    buttons.forEach(function(button){
      const text = button.innerText.toLowerCase();
      if(text.includes("login as worker") || text.includes("worker login") || text === "login"){
        button.onclick = handleWorkerLogin;
      }
    });
  }
});


/* =========================================
   GETYOURSHIFT - COMPANY REVIEW + CLOCK + PAYROLL
========================================= */

const registeredCompanies = [
  {
    name: "Bewley's Grafton Street",
    email: "operations@bewleys.ie",
    status: "Verified company",
    rating: 4.9,
    contact: "Shift Manager",
    industry: "Coffee Shop"
  },
  {
    name: "The Brazen Head",
    email: "staffing@brazenhead.ie",
    status: "Verified company",
    rating: 4.8,
    contact: "Bar Manager",
    industry: "Pub"
  },
  {
    name: "The Temple Bar Pub",
    email: "team@thetemplebarpub.ie",
    status: "Verified company",
    rating: 4.7,
    contact: "Floor Manager",
    industry: "Pub"
  },
  {
    name: "The Shelbourne Hotel",
    email: "people@shelbourne.ie",
    status: "Verified company",
    rating: 4.9,
    contact: "Housekeeping Office",
    industry: "Hotel"
  },
  {
    name: "The Dean Dublin",
    email: "operations@thedean.ie",
    status: "Verified company",
    rating: 4.8,
    contact: "Kitchen Manager",
    industry: "Hotel / Restaurant"
  },
  {
    name: "3Arena",
    email: "events@3arena.ie",
    status: "Verified company",
    rating: 4.7,
    contact: "Event Operations",
    industry: "Events"
  },
  {
    name: "Brown Thomas",
    email: "retailstaffing@brownthomas.ie",
    status: "Verified company",
    rating: 4.8,
    contact: "Store Operations",
    industry: "Retail"
  },
  {
    name: "The Digital Hub",
    email: "support@thedigitalhub.ie",
    status: "Verified company",
    rating: 4.6,
    contact: "IT Operations",
    industry: "Technology"
  },
  {
    name: "Convention Centre Dublin",
    email: "events@theccd.ie",
    status: "Verified company",
    rating: 4.8,
    contact: "Event Staffing",
    industry: "Events"
  }
];

const defaultWorkerProfile = {
  name: "Diego Dhaier",
  email: "worker@getyourshift.ie",
  reputation: 94,
  completedShifts: 18,
  reliability: "Excellent",
  rating: 4.8
};

function getCurrentWorkerProfile(){
  const email = localStorage.getItem("currentWorker") || localStorage.getItem("currentUser") || defaultWorkerProfile.email;
  const saved = JSON.parse(localStorage.getItem("workerProfile") || "null");
  return saved || {...defaultWorkerProfile, email};
}

function findRegisteredCompany(companyName){
  return registeredCompanies.find(c => c.name === companyName) || {
    name: companyName,
    email: "company@getyourshift.ie",
    status: "Registered company",
    rating: 4.5,
    contact: "Shift Manager",
    industry: "Hospitality"
  };
}

function getApplications(){
  return JSON.parse(localStorage.getItem("applications") || "[]");
}

function saveApplications(applications){
  localStorage.setItem("applications", JSON.stringify(applications));
}

function getWorkRecords(){
  return JSON.parse(localStorage.getItem("workRecords") || "[]");
}

function saveWorkRecords(records){
  localStorage.setItem("workRecords", JSON.stringify(records));
}

function euro(value){
  return "€" + Number(value || 0).toFixed(2);
}

function todayShort(){
  return new Date().toLocaleDateString("en-IE", {day:"2-digit", month:"2-digit"});
}

function getNextThursday(){
  const date = new Date();
  const day = date.getDay();
  const diff = (4 - day + 7) % 7 || 7;
  date.setDate(date.getDate() + diff);
  return date.toLocaleDateString("en-IE", {weekday:"long", day:"2-digit", month:"long"});
}

function confirmShiftInterest(){
  const data = localStorage.getItem("selectedShift");

  if(!data){
    alert("No shift selected.");
    return;
  }

  const job = JSON.parse(data);
  const company = findRegisteredCompany(job.company);
  const worker = getCurrentWorkerProfile();

  const sure = confirm(
    "Send your profile for company review?\n\n" +
    job.title + " at " + job.company + "\n" +
    "Your reputation score: " + worker.reputation + "%\n\n" +
    "The company can approve or decline your application."
  );

  if(!sure) return;

  const applications = getApplications();

  const application = {
    id: "APP-" + Date.now(),
    title: job.title,
    company: job.company,
    companyEmail: company.email,
    companyContact: company.contact,
    sector: job.sector,
    location: job.location,
    address: job.address,
    pay: Number(job.pay),
    hours: Number(job.hours),
    time: job.time,
    workerName: worker.name,
    workerEmail: worker.email,
    workerReputation: worker.reputation,
    workerRating: worker.rating,
    workerCompletedShifts: worker.completedShifts,
    status: "Under company review",
    createdAt: new Date().toISOString(),
    approvedAt: null
  };

  applications.push(application);
  saveApplications(applications);
  localStorage.setItem("latestApplicationId", application.id);

  window.location.href = "shift-confirmation.html";
}

function loadShiftConfirmation(){
  const applications = getApplications();
  const latestId = localStorage.getItem("latestApplicationId");
  const app = applications.find(a => a.id === latestId) || applications[applications.length - 1];

  if(!app) return;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if(el) el.innerText = value || "";
  };

  setText("confirmedTitle", app.title);
  setText("confirmedCompany", app.company);
  setText("confirmedLocation", app.location);
  setText("confirmedTime", app.time);
  setText("confirmedStatus", app.status);
  setText("companyReviewNote", `${app.company} will review ${app.workerName}'s profile, reputation and previous shift history before confirming.`);
}

function loadWorkerHub(){
  const applications = getApplications();
  const worker = getCurrentWorkerProfile();
  const records = getWorkRecords();
  const approved = applications.filter(a => a.status === "Accepted by company");
  const pending = applications.filter(a => a.status === "Under company review");

  const profileName = document.getElementById("workerProfileName");
  if(profileName) profileName.innerText = worker.name;

  const reputation = document.getElementById("workerReputation");
  if(reputation) reputation.innerText = worker.reputation + "%";

  const completed = document.getElementById("workerCompleted");
  if(completed) completed.innerText = worker.completedShifts;

  const nextPayment = document.getElementById("nextPayment");
  if(nextPayment) nextPayment.innerText = getNextThursday();

  const totalMonth = records.reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const monthPaid = document.getElementById("monthPaid");
  if(monthPaid) monthPaid.innerText = euro(totalMonth);

  const pendingList = document.getElementById("pendingApplications");
  if(pendingList){
    pendingList.innerHTML = pending.length ? pending.map(app => `
      <div class="workflow-row">
        <div>
          <strong>${app.title}</strong>
          <span>${app.company} · ${app.time}</span>
        </div>
        <em>${app.status}</em>
      </div>
    `).join("") : `<p class="empty-state">No applications under review right now.</p>`;
  }

  const approvedList = document.getElementById("approvedShifts");
  if(approvedList){
    approvedList.innerHTML = approved.length ? approved.map(app => `
      <div class="accepted-card">
        <div>
          <span class="live-badge accepted">ACCEPTED</span>
          <h3>${app.title}</h3>
          <p>${app.company} · ${app.location}</p>
          <p>${app.time} · ${euro(app.pay)}/hr</p>
        </div>
        <div class="clock-actions">
          <button onclick="clockIn('${app.id}')">Clock In</button>
          <button onclick="clockOut('${app.id}')">Clock Out</button>
        </div>
      </div>
    `).join("") : `<p class="empty-state">When a company accepts you, your shift reminder will appear here.</p>`;
  }

  loadWorkerStatement();
}

function approveApplication(appId){
  const applications = getApplications();
  const app = applications.find(a => a.id === appId);
  if(!app) return;

  app.status = "Accepted by company";
  app.approvedAt = new Date().toISOString();
  saveApplications(applications);

  alert(`${app.workerName} has been accepted for ${app.title}.`);
  loadCompanyReview();
}

function declineApplication(appId){
  const applications = getApplications();
  const app = applications.find(a => a.id === appId);
  if(!app) return;

  app.status = "Declined by company";
  saveApplications(applications);

  alert(`${app.workerName} has been declined for ${app.title}.`);
  loadCompanyReview();
}

function loadCompanyReview(){
  const applications = getApplications();
  const reviewList = document.getElementById("companyReviewList");

  if(reviewList){
    reviewList.innerHTML = applications.length ? applications.map(app => `
      <article class="review-card">
        <div>
          <span class="live-badge">${app.status}</span>
          <h3>${app.workerName}</h3>
          <p>${app.title} · ${app.company}</p>
          <p>${app.time} · ${app.location}</p>
        </div>

        <div class="candidate-score">
          <strong>${app.workerReputation}%</strong>
          <span>Reputation</span>
          <small>${app.workerCompletedShifts} completed shifts · ${app.workerRating}/5 rating</small>
        </div>

        <div class="review-actions">
          <button onclick="approveApplication('${app.id}')">Accept worker</button>
          <button onclick="declineApplication('${app.id}')">Decline</button>
        </div>
      </article>
    `).join("") : `<p class="empty-state">No applications have been received yet.</p>`;
  }

  loadCompanyStatement();
}

function clockIn(appId){
  const applications = getApplications();
  const app = applications.find(a => a.id === appId);
  if(!app) return;

  const records = getWorkRecords();
  const existing = records.find(r => r.applicationId === appId && !r.clockOut);

  if(existing){
    alert("You are already clocked in for this shift.");
    return;
  }

  records.push({
    id: "REC-" + Date.now(),
    applicationId: app.id,
    position: app.title,
    date: todayShort(),
    workerName: app.workerName,
    company: app.company,
    rate: Number(app.pay),
    expectedHours: Number(app.hours),
    clockIn: new Date().toISOString(),
    clockOut: null,
    hoursWorked: 0,
    amount: 0,
    paymentDate: getNextThursday(),
    status: "In progress"
  });

  saveWorkRecords(records);
  alert("Clock in completed. Have a great shift.");
  loadWorkerHub();
}

function clockOut(appId){
  const records = getWorkRecords();
  const record = records.find(r => r.applicationId === appId && !r.clockOut);

  if(!record){
    alert("No active clock-in found for this shift.");
    return;
  }

  const now = new Date();
  const start = new Date(record.clockIn);
  const actualHours = Math.max((now - start) / 36e5, 0.25);
  const professionalHours = Math.min(Math.max(actualHours, record.expectedHours), record.expectedHours);

  record.clockOut = now.toISOString();
  record.hoursWorked = Number(professionalHours.toFixed(2));
  record.amount = Number((record.hoursWorked * record.rate).toFixed(2));
  record.status = "Completed - pending Thursday payment";

  saveWorkRecords(records);
  window.location.href = "worker-statement.html";
}

function loadWorkerStatement(){
  const records = getWorkRecords();
  const table = document.getElementById("workerStatementBody");

  if(table){
    table.innerHTML = records.length ? records.map(r => `
      <tr>
        <td>${r.position}</td>
        <td>${r.date}</td>
        <td>${r.company}</td>
        <td>${euro(r.rate)}</td>
        <td>${r.hoursWorked || 0}</td>
        <td>${euro(r.amount)}</td>
        <td>${r.paymentDate}</td>
      </tr>
    `).join("") : `<tr><td colspan="7">No completed shifts yet.</td></tr>`;
  }

  const weekHours = records.reduce((sum, r) => sum + Number(r.hoursWorked || 0), 0);
  const monthAmount = records.reduce((sum, r) => sum + Number(r.amount || 0), 0);

  const hoursEl = document.getElementById("weekHours");
  if(hoursEl) hoursEl.innerText = weekHours.toFixed(1);

  const receivedEl = document.getElementById("monthReceived");
  if(receivedEl) receivedEl.innerText = euro(monthAmount);

  const dueEl = document.getElementById("monthDue");
  if(dueEl) dueEl.innerText = euro(monthAmount);
}

function loadCompanyStatement(){
  const records = getWorkRecords();
  const table = document.getElementById("companyStatementBody");

  if(table){
    table.innerHTML = records.length ? records.map(r => `
      <tr>
        <td>${r.position}</td>
        <td>${r.date}</td>
        <td>${r.workerName}</td>
        <td>${euro(r.rate)}</td>
        <td>${r.hoursWorked || 0}</td>
        <td>${euro(r.amount)}</td>
        <td>${r.status}</td>
      </tr>
    `).join("") : `<tr><td colspan="7">No completed worker shifts yet.</td></tr>`;
  }

  const totalDue = records.reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const dueEl = document.getElementById("companyTotalDue");
  if(dueEl) dueEl.innerText = euro(totalDue);
}




/* =========================================
   GETYOURSHIFT - LIVE PRESENTATION DEMO FLOW
   Company creates shift -> shift appears at top -> worker applies
   -> company reviews -> worker gets accepted reminder -> clock/payroll
========================================= */

function getDemoCompanies(){
  return JSON.parse(localStorage.getItem("demoCompanies") || "[]");
}

function saveDemoCompanies(companies){
  localStorage.setItem("demoCompanies", JSON.stringify(companies));
}

function getDemoJobs(){
  return JSON.parse(localStorage.getItem("demoJobs") || "[]");
}

function saveDemoJobs(demoJobs){
  localStorage.setItem("demoJobs", JSON.stringify(demoJobs));
}

function getAllLiveJobs(){
  const demoJobs = getDemoJobs();
  return [...demoJobs, ...jobs];
}

function createCompanyAndShift(event){
  if(event) event.preventDefault();

  const companyName = document.getElementById("newCompanyName").value.trim();
  const companyEmail = document.getElementById("newCompanyEmail").value.trim();
  const industry = document.getElementById("newCompanyIndustry").value;
  const title = document.getElementById("newShiftTitle").value.trim();
  const location = document.getElementById("newShiftLocation").value.trim();
  const address = document.getElementById("newShiftAddress").value.trim();
  const pay = document.getElementById("newShiftPay").value.trim();
  const hours = document.getElementById("newShiftHours").value.trim();
  const time = document.getElementById("newShiftTime").value.trim();
  const description = document.getElementById("newShiftDescription").value.trim();
  const requirements = document.getElementById("newShiftRequirements").value.trim();

  if(!companyName || !companyEmail || !title || !location || !address || !pay || !hours || !time){
    alert("Please complete the main company and shift details.");
    return;
  }

  const companies = getDemoCompanies();

  const company = {
    id: "COM-" + Date.now(),
    name: companyName,
    email: companyEmail,
    industry,
    status: "Verified demo company",
    rating: 4.8,
    contact: "Hiring Manager",
    createdAt: new Date().toISOString()
  };

  companies.unshift(company);
  saveDemoCompanies(companies);

  const demoJobs = getDemoJobs();

  const newJob = {
    id: "JOB-" + Date.now(),
    title,
    company: companyName,
    companyEmail,
    location,
    pay: Number(pay).toFixed(2),
    hours: Number(hours),
    time,
    address,
    sector: industry,
    description: description || "Live shift created by the company for immediate worker applications.",
    requirements: requirements || "Reliable worker with good communication and availability.",
    mapsQuery: companyName + " " + location + " Dublin",
    lat: document.getElementById("newShiftLat")?.value || "",
    lng: document.getElementById("newShiftLng")?.value || "",
    eircode: document.getElementById("newShiftEircode")?.value || "",
    createdAt: new Date().toISOString(),
    demoLive: true
  };

  demoJobs.unshift(newJob);
  saveDemoJobs(demoJobs);

  localStorage.setItem("currentCompany", companyName);
  localStorage.setItem("companyLoggedIn", "true");

  alert("Company and live shift created. This shift is now at the top of Find Shifts.");
  window.location.href = "shifts.html";
}

/* Override render to always put newly created shifts at the top */
function renderJobs(){
  const grid = document.getElementById("jobsGrid");
  if(!grid) return;

  const allJobs = getAllLiveJobs();

  grid.innerHTML = "";

  allJobs.forEach((job, index) => {
    const card = document.createElement("div");
    card.className = "job-card";
    if(job.demoLive){
      card.classList.add("demo-live-card");
    }

    card.innerHTML = `
      <h3>${job.title}</h3>

      <div class="job-info">
        <p>🏢 ${job.company}</p>
        <p>📍 ${job.location}</p>
        <p>💶 €${job.pay}/hr</p>
        <p>⏱️ ${job.hours} hours</p>
      </div>

      <button class="apply-btn" onclick="viewShift(${index})">
        Apply Now
      </button>
    `;

    grid.appendChild(card);
  });
}

/* Override shift selection to use all live jobs, including demo-created jobs */
function viewShift(index){
  const allJobs = getAllLiveJobs();
  const job = allJobs[index];

  if(!job){
    alert("Shift not found. Please refresh the page and try again.");
    return;
  }

  localStorage.setItem("selectedShift", JSON.stringify(job));

  if(isWorkerLoggedIn()){
    window.location.href = "shift-details.html";
  }else{
    localStorage.setItem("redirectAfterLogin", "shift-details.html");
    window.location.href = "worker.html";
  }
}

/* Override company review so latest applications are always at the top */
function loadCompanyReview(){
  const applications = getApplications().slice().reverse();
  const reviewList = document.getElementById("companyReviewList");

  if(reviewList){
    reviewList.innerHTML = applications.length ? applications.map(app => `
      <article class="review-card">
        <div>
          <span class="live-badge">${app.status}</span>
          <h3>${app.workerName}</h3>
          <p>${app.title} · ${app.company}</p>
          <p>${app.time} · ${app.location}</p>
        </div>

        <div class="candidate-score">
          <strong>${app.workerReputation}%</strong>
          <span>Reputation</span>
          <small>${app.workerCompletedShifts} completed shifts · ${app.workerRating}/5 rating</small>
        </div>

        <div class="review-actions">
          <button onclick="approveApplication('${app.id}')">Accept worker</button>
          <button onclick="declineApplication('${app.id}')">Decline</button>
        </div>
      </article>
    `).join("") : `<p class="empty-state">No applications have been received yet.</p>`;
  }

  loadCompanyStatement();
}

/* Make sure company acceptance creates a worker notification/reminder */
function approveApplication(appId){
  const applications = getApplications();
  const app = applications.find(a => a.id === appId);
  if(!app) return;

  app.status = "Accepted by company";
  app.approvedAt = new Date().toISOString();
  saveApplications(applications);

  const notifications = JSON.parse(localStorage.getItem("workerNotifications") || "[]");
  notifications.unshift({
    id: "NOT-" + Date.now(),
    title: "You were accepted for a shift",
    message: `${app.company} accepted you for ${app.title}. Remember to clock in when you arrive.`,
    applicationId: app.id,
    createdAt: new Date().toISOString(),
    unread: true
  });
  localStorage.setItem("workerNotifications", JSON.stringify(notifications));

  alert(`${app.workerName} has been accepted for ${app.title}. The worker notification is ready.`);
  loadCompanyReview();
}

function loadWorkerHub(){
  const applications = getApplications();
  const notifications = JSON.parse(localStorage.getItem("workerNotifications") || "[]");
  const worker = getCurrentWorkerProfile();
  const records = getWorkRecords();

  const approved = applications.filter(a => a.status === "Accepted by company").reverse();
  const pending = applications.filter(a => a.status === "Under company review").reverse();

  const profileName = document.getElementById("workerProfileName");
  if(profileName) profileName.innerText = worker.name;

  const reputation = document.getElementById("workerReputation");
  if(reputation) reputation.innerText = worker.reputation + "%";

  const completed = document.getElementById("workerCompleted");
  if(completed) completed.innerText = worker.completedShifts;

  const nextPayment = document.getElementById("nextPayment");
  if(nextPayment) nextPayment.innerText = getNextThursday();

  const totalMonth = records.reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const monthPaid = document.getElementById("monthPaid");
  if(monthPaid) monthPaid.innerText = euro(totalMonth);

  const notificationList = document.getElementById("workerNotifications");
  if(notificationList){
    notificationList.innerHTML = notifications.length ? notifications.map(n => `
      <div class="workflow-row">
        <div>
          <strong>${n.title}</strong>
          <span>${n.message}</span>
        </div>
        <em>${n.unread ? "New" : "Read"}</em>
      </div>
    `).join("") : `<p class="empty-state">No worker notifications yet.</p>`;
  }

  const pendingList = document.getElementById("pendingApplications");
  if(pendingList){
    pendingList.innerHTML = pending.length ? pending.map(app => `
      <div class="workflow-row">
        <div>
          <strong>${app.title}</strong>
          <span>${app.company} · ${app.time}</span>
        </div>
        <em>${app.status}</em>
      </div>
    `).join("") : `<p class="empty-state">No applications under review right now.</p>`;
  }

  const approvedList = document.getElementById("approvedShifts");
  if(approvedList){
    approvedList.innerHTML = approved.length ? approved.map(app => `
      <div class="accepted-card">
        <div>
          <span class="live-badge accepted">ACCEPTED</span>
          <h3>${app.title}</h3>
          <p>${app.company} · ${app.location}</p>
          <p>${app.time} · ${euro(app.pay)}/hr</p>
        </div>
        <div class="clock-actions">
          <button onclick="clockIn('${app.id}')">Clock In</button>
          <button onclick="clockOut('${app.id}')">Clock Out</button>
        </div>
      </div>
    `).join("") : `<p class="empty-state">When a company accepts you, your shift reminder will appear here.</p>`;
  }

  loadWorkerStatement();
}




/* =========================================
   GETYOURSHIFT - TRUST, REPUTATION, NEWCOMER BADGES
   Worker sees company trust before applying.
   Company sees worker trust before accepting.
========================================= */

function gysGetProfiles(){
  return JSON.parse(localStorage.getItem("gysProfiles") || "{}");
}

function gysSaveProfiles(profiles){
  localStorage.setItem("gysProfiles", JSON.stringify(profiles));
}

function gysProfileKey(role, email){
  return role + ":" + (email || "").toLowerCase();
}

function gysCreateOrGetProfile(role, data){
  const profiles = gysGetProfiles();
  const email = (data.email || `${role}@getyourshift.ie`).toLowerCase();
  const key = gysProfileKey(role, email);

  if(!profiles[key]){
    profiles[key] = {
      role,
      name: data.name || data.companyName || (role === "company" ? "New Company" : "New Worker"),
      companyName: data.companyName || data.name || "New Company",
      email,
      reputation: 100,
      rating: 5,
      completedShifts: 0,
      totalReviews: 0,
      reviews: [],
      newcomer: true,
      createdAt: new Date().toISOString()
    };
    gysSaveProfiles(profiles);
  }

  return profiles[key];
}

function gysUpdateProfile(profile){
  const profiles = gysGetProfiles();
  profiles[gysProfileKey(profile.role, profile.email)] = profile;
  gysSaveProfiles(profiles);
}

function gysStars(score){
  const rating = Math.max(1, Math.round(Number(score || 100) / 20));
  let stars = "";
  for(let i = 1; i <= 5; i++){
    stars += i <= rating ? "★" : "☆";
  }
  return stars;
}

function gysTrustLabel(profile){
  if(!profile) return "New profile";
  if(profile.newcomer || Number(profile.totalReviews || 0) === 0){
    return "Newcomer · 100% starting trust";
  }
  if(profile.reputation >= 90) return "Excellent reputation";
  if(profile.reputation >= 75) return "Strong reputation";
  if(profile.reputation >= 60) return "Building reputation";
  return "Needs improvement";
}

function gysTrustNote(profile, oppositeRole){
  if(!profile) return "";
  if(profile.newcomer || Number(profile.totalReviews || 0) === 0){
    if(oppositeRole === "company"){
      return "This company is new on GetYourShift. New companies start with 100% trust while they build verified shift history.";
    }
    return "This worker is new on GetYourShift. New workers start with 100% trust while they build completed shift history.";
  }
  return "This reputation is based on completed shifts, reviews and reliability history.";
}

function gysApplyReview(role, email, review){
  const profile = gysCreateOrGetProfile(role, {
    email,
    name: review.name,
    companyName: review.companyName
  });

  const score = Number(review.score || 5);
  const impact = Math.round((score - 5) * 4);

  profile.reviews.unshift({
    from: review.from || "GetYourShift user",
    comment: review.comment || "Professional shift experience.",
    score,
    createdAt: new Date().toISOString()
  });

  profile.totalReviews = profile.reviews.length;
  profile.completedShifts = Number(profile.completedShifts || 0) + 1;
  profile.newcomer = profile.completedShifts < 3;
  profile.reputation = Math.max(40, Math.min(100, Number(profile.reputation || 100) + impact));
  profile.rating = Math.max(1, Math.min(5, Number((profile.reputation / 20).toFixed(1))));

  gysUpdateProfile(profile);
  return profile;
}

function gysCurrentWorkerProfile(){
  const email =
    localStorage.getItem("currentWorker") ||
    localStorage.getItem("currentUser") ||
    "worker@getyourshift.ie";

  const name =
    localStorage.getItem("workerName") ||
    localStorage.getItem("currentUserName") ||
    "Diego Dhaier";

  return gysCreateOrGetProfile("worker", {email, name});
}

function gysCompanyProfileFromJob(job){
  const email =
    job.companyEmail ||
    (job.company || "company").toLowerCase().replaceAll(" ", "") + "@getyourshift.ie";

  return gysCreateOrGetProfile("company", {
    email,
    companyName: job.company,
    name: job.company
  });
}

/* Show company reputation to worker on shift details page */
function gysRenderCompanyTrustOnShift(job){
  const box = document.getElementById("companyTrustBox");
  if(!box || !job) return;

  const companyProfile = gysCompanyProfileFromJob(job);

  box.innerHTML = `
    <div class="trust-card">
      <div class="trust-main">
        <span class="trust-badge ${companyProfile.newcomer ? "newcomer" : "verified"}">
          ${companyProfile.newcomer ? "New company" : "Verified reputation"}
        </span>
        <h3>${job.company}</h3>
        <p>${gysTrustNote(companyProfile, "company")}</p>
      </div>

      <div class="trust-score">
        <strong>${companyProfile.reputation}%</strong>
        <span>${gysStars(companyProfile.reputation)}</span>
        <small>${gysTrustLabel(companyProfile)}</small>
      </div>
    </div>
  `;
}

/* Override loadShiftDetails with trust card added */
function loadShiftDetails(){
  const data = localStorage.getItem("selectedShift");

  if(!data){
    window.location.href = "shifts.html";
    return;
  }

  const job = JSON.parse(data);

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if(el) el.innerText = value || "";
  };

  setText("shiftTitle", job.title);
  setText("shiftCompany", job.company);
  setText("shiftLocation", job.location);
  setText("shiftAddress", job.address);
  setText("shiftPay", "€" + job.pay + "/hr");
  setText("shiftHours", job.hours + " hours");
  setText("shiftTime", job.time || "Live shift");
  setText("shiftSector", job.sector || "Flexible work");
  setText("shiftDescription", job.description || "This shift is available now through GetYourShift.");
  setText("shiftRequirements", job.requirements || "Reliability and availability are required.");

  gysRenderCompanyTrustOnShift(job);

  const mapsButton = document.getElementById("mapsButton");
  if(mapsButton){
    mapsButton.onclick = function(){
      const destination = encodeURIComponent(job.address || job.mapsQuery || job.company);
      if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(
          function(position){
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            window.open(`https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${destination}&travelmode=transit`, "_blank");
          },
          function(){
            window.open(`https://www.google.com/maps/search/?api=1&query=${destination}`, "_blank");
          },
          { enableHighAccuracy:true, timeout:8000, maximumAge:0 }
        );
      }else{
        window.open(`https://www.google.com/maps/search/?api=1&query=${destination}`, "_blank");
      }
    };
  }

  const confirmButton = document.getElementById("confirmInterestButton");
  if(confirmButton){
    confirmButton.onclick = confirmShiftInterest;
  }
}

/* Override application creation: worker starts at 100, company gets visible profile */
function confirmShiftInterest(){
  const data = localStorage.getItem("selectedShift");
  if(!data){
    alert("No shift selected.");
    return;
  }

  const job = JSON.parse(data);
  const companyProfile = gysCompanyProfileFromJob(job);
  const worker = gysCurrentWorkerProfile();

  const sure = confirm(
    "Send your profile for company review?\n\n" +
    job.title + " at " + job.company + "\n" +
    "Company trust: " + companyProfile.reputation + "% " + gysStars(companyProfile.reputation) + "\n" +
    "Your current reputation: " + worker.reputation + "% " + gysStars(worker.reputation) + "\n\n" +
    "The company can accept or decline after reviewing your profile."
  );

  if(!sure) return;

  const applications = getApplications();

  const application = {
    id: "APP-" + Date.now(),
    title: job.title,
    company: job.company,
    companyEmail: companyProfile.email,
    companyContact: "Hiring Manager",
    sector: job.sector,
    location: job.location,
    address: job.address,
    pay: Number(job.pay),
    hours: Number(job.hours),
    time: job.time,
    workerName: worker.name,
    workerEmail: worker.email,
    workerReputation: worker.reputation,
    workerRating: worker.rating,
    workerStars: gysStars(worker.reputation),
    workerCompletedShifts: worker.completedShifts,
    workerNewcomer: worker.newcomer,
    status: "Under company review",
    createdAt: new Date().toISOString(),
    approvedAt: null
  };

  applications.push(application);
  saveApplications(applications);
  localStorage.setItem("latestApplicationId", application.id);

  window.location.href = "shift-confirmation.html";
}

/* Company sees worker reputation, newcomer badge and comments */
function gysWorkerReviewHTML(profile){
  if(!profile || !profile.reviews || profile.reviews.length === 0){
    return `
      <div class="review-comment soft">
        <strong>No reviews yet</strong>
        <span>New workers start at 100% so companies can give them a fair first opportunity.</span>
      </div>
    `;
  }

  return profile.reviews.slice(0,2).map(review => `
    <div class="review-comment">
      <strong>${review.from}</strong>
      <span>${review.comment}</span>
    </div>
  `).join("");
}

function loadCompanyReview(){
  const applications = getApplications().slice().reverse();
  const reviewList = document.getElementById("companyReviewList");

  if(reviewList){
    reviewList.innerHTML = applications.length ? applications.map(app => {
      const workerProfile = gysCreateOrGetProfile("worker", {
        email: app.workerEmail,
        name: app.workerName
      });

      return `
        <article class="review-card trust-review-card">
          <div>
            <span class="live-badge">${app.status}</span>
            <h3>${app.workerName}</h3>
            <p>${app.title} · ${app.company}</p>
            <p>${app.time} · ${app.location}</p>
            <div class="review-comments">
              ${gysWorkerReviewHTML(workerProfile)}
            </div>
          </div>

          <div class="candidate-score trust-score-box">
            <span class="trust-badge ${workerProfile.newcomer ? "newcomer" : "verified"}">
              ${workerProfile.newcomer ? "New worker" : "Trusted worker"}
            </span>
            <strong>${workerProfile.reputation}%</strong>
            <span>${gysStars(workerProfile.reputation)}</span>
            <small>${gysTrustLabel(workerProfile)}</small>
            <small>${workerProfile.completedShifts} completed shifts · ${workerProfile.totalReviews} reviews</small>
          </div>

          <div class="review-actions">
            <button onclick="approveApplication('${app.id}')">Accept worker</button>
            <button onclick="declineApplication('${app.id}')">Decline</button>
          </div>
        </article>
      `;
    }).join("") : `<p class="empty-state">No applications have been received yet.</p>`;
  }

  loadCompanyStatement();
}

/* After clock out, both sides can be reviewed and reputation becomes dynamic */
function clockOut(appId){
  const records = getWorkRecords();
  const record = records.find(r => r.applicationId === appId && !r.clockOut);

  if(!record){
    alert("No active clock-in found for this shift.");
    return;
  }

  const now = new Date();
  const start = new Date(record.clockIn);
  const actualHours = Math.max((now - start) / 36e5, 0.25);
  const professionalHours = Math.min(Math.max(actualHours, record.expectedHours), record.expectedHours);

  record.clockOut = now.toISOString();
  record.hoursWorked = Number(professionalHours.toFixed(2));
  record.amount = Number((record.hoursWorked * record.rate).toFixed(2));
  record.status = "Completed - pending Thursday payment";

  saveWorkRecords(records);

  const applications = getApplications();
  const app = applications.find(a => a.id === appId);

  if(app){
    gysApplyReview("worker", app.workerEmail, {
      name: app.workerName,
      score: 5,
      from: app.company,
      comment: "Completed the shift professionally and followed the confirmed schedule."
    });

    gysApplyReview("company", app.companyEmail, {
      companyName: app.company,
      score: 5,
      from: app.workerName,
      comment: "Clear shift information, professional environment and reliable communication."
    });
  }

  window.location.href = "worker-statement.html";
}

/* Session display + logout */
function gysGetSession(){
  const role =
    localStorage.getItem("currentUserRole") ||
    localStorage.getItem("userRole") ||
    (localStorage.getItem("companyLoggedIn") === "true" ? "company" : "") ||
    (localStorage.getItem("workerLoggedIn") === "true" ? "worker" : "");

  const name =
    localStorage.getItem("currentUserName") ||
    localStorage.getItem("workerName") ||
    localStorage.getItem("currentCompany") ||
    localStorage.getItem("companyName") ||
    "";

  return {role, name};
}

function gysLogout(){
  [
    "workerLoggedIn",
    "companyLoggedIn",
    "loggedIn",
    "currentUserRole",
    "userRole",
    "currentWorker",
    "currentUser",
    "currentUserName",
    "workerName",
    "currentCompany",
    "companyName",
    "redirectAfterLogin"
  ].forEach(key => localStorage.removeItem(key));

  window.location.href = "index.html";
}

function gysRenderSessionBar(){
  const header = document.querySelector("header");
  if(!header || document.getElementById("gysSessionBar")) return;

  const session = gysGetSession();
  const isLogged = !!session.role;

  const bar = document.createElement("div");
  bar.id = "gysSessionBar";
  bar.className = "session-bar";

  if(isLogged){
    const displayName = session.name || (session.role === "company" ? "Company" : "Worker");
    bar.innerHTML = `
      <span>Welcome back, <strong>${displayName}</strong></span>
      <button onclick="gysLogout()">Logout</button>
    `;
  }else{
    bar.innerHTML = `
      <span>Guest mode</span>
      <a href="../worker/login.html">Worker Login</a>
      <a href="company-login.html">Company Login</a>
    `;
  }

  header.appendChild(bar);
}

document.addEventListener("DOMContentLoaded", gysRenderSessionBar);


/* =========================================
   GETYOURSHIFT - CLEAN LOGIN BOX SESSION
========================================= */

function gysGetSession(){
  const role =
    localStorage.getItem("currentUserRole") ||
    localStorage.getItem("userRole") ||
    (localStorage.getItem("companyLoggedIn") === "true" ? "company" : "") ||
    (localStorage.getItem("workerLoggedIn") === "true" ? "worker" : "");

  const name =
    localStorage.getItem("currentUserName") ||
    localStorage.getItem("workerName") ||
    localStorage.getItem("currentCompany") ||
    localStorage.getItem("companyName") ||
    "";

  return { role, name };
}

function gysLogout(){
  [
    "workerLoggedIn",
    "companyLoggedIn",
    "loggedIn",
    "currentUserRole",
    "userRole",
    "currentWorker",
    "currentUser",
    "currentUserName",
    "workerName",
    "currentCompany",
    "companyName",
    "redirectAfterLogin"
  ].forEach(key => localStorage.removeItem(key));

  window.location.href = "index.html";
}

function gysToggleLoginBox(){
  const box = document.getElementById("gysLoginBox");
  if(box){
    box.classList.toggle("open");
  }
}

function gysRenderSessionBar(){
  const header = document.querySelector("header");
  if(!header || document.getElementById("gysLoginBox")) return;

  /* Remove old duplicated login buttons from the header only */
  header.querySelectorAll(".nav-actions, #gysSessionBar, .session-bar").forEach(el => el.remove());

  header.querySelectorAll("a, button").forEach(function(el){
    const text = (el.innerText || "").trim().toLowerCase();
    if(
      text === "worker login" ||
      text === "employer access" ||
      text === "company login" ||
      text === "login as worker" ||
      text === "login as company"
    ){
      el.remove();
    }
  });

  const session = gysGetSession();
  const isLogged = !!session.role;

  const box = document.createElement("div");
  box.id = "gysLoginBox";
  box.className = "login-box";

  if(isLogged){
    const displayName = session.name || (session.role === "company" ? "Company" : "Worker");
    const roleLabel = session.role === "company" ? "Company" : "Worker";

    box.innerHTML = `
      <button class="login-box-trigger logged" onclick="gysToggleLoginBox()">
        <span>Welcome back, <strong>${displayName}</strong></span>
        <small>${roleLabel}</small>
      </button>

      <div class="login-box-menu">
        <a href="${session.role === "company" ? "company-review.html" : "worker-hub.html"}">
          Open ${roleLabel} area
        </a>
        <button onclick="gysLogout()">Logout</button>
      </div>
    `;
  }else{
    box.innerHTML = `
      <button class="login-box-trigger" onclick="gysToggleLoginBox()">
        <span>Login</span>
        <small>Worker or Company</small>
      </button>

      <div class="login-box-menu">
        <a href="../worker/login.html">Login as Worker</a>
        <a href="company-login.html">Login as Company</a>
      </div>
    `;
  }

  header.appendChild(box);
}

document.addEventListener("DOMContentLoaded", gysRenderSessionBar);


/* =========================================
   GETYOURSHIFT - CORRECT COMPANY -> SHIFT -> WORKER FLOW
========================================= */

function getDemoCompanies(){
  return JSON.parse(localStorage.getItem("demoCompanies") || "[]");
}

function saveDemoCompanies(companies){
  localStorage.setItem("demoCompanies", JSON.stringify(companies));
}

function getDemoJobs(){
  return JSON.parse(localStorage.getItem("demoJobs") || "[]");
}

function saveDemoJobs(demoJobs){
  localStorage.setItem("demoJobs", JSON.stringify(demoJobs));
}

function getAllLiveJobs(){
  return [...getDemoJobs(), ...jobs];
}

function registerCompanyProfile(event){
  if(event) event.preventDefault();

  const companyName = document.getElementById("newCompanyName").value.trim();
  const companyEmail = document.getElementById("newCompanyEmail").value.trim();
  const industry = document.getElementById("newCompanyIndustry").value;
  const contact = document.getElementById("newCompanyContact").value.trim();

  if(!companyName || !companyEmail || !industry || !contact){
    alert("Please complete your company registration first.");
    return;
  }

  const company = {
    id: "COM-" + Date.now(),
    name: companyName,
    email: companyEmail,
    industry,
    contact,
    status: "New company",
    reputation: 100,
    rating: 5,
    reviews: [],
    createdAt: new Date().toISOString()
  };

  const companies = getDemoCompanies().filter(c => c.email !== companyEmail);
  companies.unshift(company);
  saveDemoCompanies(companies);

  localStorage.setItem("companyLoggedIn", "true");
  localStorage.setItem("currentUserRole", "company");
  localStorage.setItem("currentCompany", companyName);
  localStorage.setItem("companyName", companyName);
  localStorage.setItem("currentCompanyEmail", companyEmail);

  document.getElementById("companyRegisterForm").classList.add("hidden-step");
  document.getElementById("shiftPostForm").classList.remove("hidden-step");

  const summary = document.getElementById("registeredCompanySummary");
  if(summary){
    summary.innerHTML = `
      <strong>${companyName}</strong>
      <span>${industry} · ${contact}</span>
      <small>New company profile created with 100% starting trust.</small>
    `;
  }
}

function loadEmployerAccessPage(){
  const companyName = localStorage.getItem("currentCompany");
  const companyEmail = localStorage.getItem("currentCompanyEmail");

  if(companyName && companyEmail){
    const registerForm = document.getElementById("companyRegisterForm");
    const shiftForm = document.getElementById("shiftPostForm");
    const summary = document.getElementById("registeredCompanySummary");

    if(registerForm && shiftForm){
      registerForm.classList.add("hidden-step");
      shiftForm.classList.remove("hidden-step");
    }

    if(summary){
      summary.innerHTML = `
        <strong>${companyName}</strong>
        <span>${companyEmail}</span>
        <small>You are posting this shift from your company account.</small>
      `;
    }
  }

  setupLocalAddressHelper();
}

function setupLocalAddressHelper(){
  const input = document.getElementById("newShiftAddress");
  if(!input) return;

  input.addEventListener("input", applyLocalAddressMetadata);
  input.addEventListener("change", applyLocalAddressMetadata);
}

const gysKnownAddresses = {
  "78-79 Grafton Street, Dublin 2, D02 K033, Ireland": { lat:"53.3429", lng:"-6.2591", eircode:"D02 K033" },
  "20 Bridge Street Lower, Usher's Quay, Dublin, D08 WC64, Ireland": { lat:"53.3440", lng:"-6.2767", eircode:"D08 WC64" },
  "47-48 Temple Bar, Dublin 2, D02 N725, Ireland": { lat:"53.3454", lng:"-6.2640", eircode:"D02 N725" },
  "27 St Stephen's Green, Dublin 2, D02 K224, Ireland": { lat:"53.3381", lng:"-6.2569", eircode:"D02 K224" },
  "33 Harcourt Street, Saint Kevin's, Dublin 2, Ireland": { lat:"53.3356", lng:"-6.2632", eircode:"" },
  "North Wall Quay, Dublin 1, D01 EW90, Ireland": { lat:"53.3475", lng:"-6.2285", eircode:"D01 EW90" },
  "88-95 Grafton Street, Dublin 2, D02 VF65, Ireland": { lat:"53.3420", lng:"-6.2596", eircode:"D02 VF65" },
  "10-13 Thomas Street, The Liberties, Dublin 8, Ireland": { lat:"53.3432", lng:"-6.2809", eircode:"" },
  "Spencer Dock, North Wall Quay, Dublin 1, D01 T1W6, Ireland": { lat:"53.3478", lng:"-6.2390", eircode:"D01 T1W6" }
};

function extractEircode(address){
  const match = address.match(/[A-Z]\d{2}\s?[A-Z0-9]{4}/i);
  return match ? match[0].toUpperCase().replace(/(\w{3})(\w{4})/, "$1 $2") : "";
}

function applyLocalAddressMetadata(){
  const input = document.getElementById("newShiftAddress");
  const helper = document.getElementById("addressHelper");
  if(!input) return;

  const selected = gysKnownAddresses[input.value];
  const eircode = selected ? selected.eircode : extractEircode(input.value);

  const lat = document.getElementById("newShiftLat");
  const lng = document.getElementById("newShiftLng");
  const eir = document.getElementById("newShiftEircode");

  if(lat) lat.value = selected ? selected.lat : "";
  if(lng) lng.value = selected ? selected.lng : "";
  if(eir) eir.value = eircode || "";

  if(helper){
    if(selected && eircode){
      helper.textContent = "Address selected · Eircode detected: " + eircode;
      helper.className = "address-helper success";
    }else if(selected){
      helper.textContent = "Address selected. Maps will use this workplace address.";
      helper.className = "address-helper success";
    }else if(eircode){
      helper.textContent = "Eircode detected: " + eircode + ". Maps will use the address you entered.";
      helper.className = "address-helper success";
    }else{
      helper.textContent = "Suggestions appear as you type. You can also enter a full address or Eircode manually.";
      helper.className = "address-helper";
    }
  }
}

function publishCompanyShift(event){
  if(event) event.preventDefault();

  const companyName = localStorage.getItem("currentCompany");
  const companyEmail = localStorage.getItem("currentCompanyEmail");
  const companies = getDemoCompanies();
  const company = companies.find(c => c.email === companyEmail) || companies[0];

  if(!companyName || !companyEmail || !company){
    alert("Please register your company before publishing a shift.");
    return;
  }

  const title = document.getElementById("newShiftTitle").value.trim();
  const location = document.getElementById("newShiftLocation").value.trim();
  const address = document.getElementById("newShiftAddress").value.trim();
  const pay = document.getElementById("newShiftPay").value.trim();
  const hours = document.getElementById("newShiftHours").value.trim();
  const time = document.getElementById("newShiftTime").value.trim();
  const description = document.getElementById("newShiftDescription").value.trim();
  const requirements = document.getElementById("newShiftRequirements").value.trim();

  if(!title || !location || !address || !pay || !hours || !time){
    alert("Please complete the main shift details.");
    return;
  }

  const demoJobs = getDemoJobs();

  const newJob = {
    id: "JOB-" + Date.now(),
    title,
    company: company.name,
    companyEmail: company.email,
    location,
    pay: Number(pay).toFixed(2),
    hours: Number(hours),
    time,
    address,
    sector: company.industry,
    description: description || "Live shift published by the company for available workers.",
    requirements: requirements || "Reliable worker with good communication and availability.",
    mapsQuery: company.name + " " + location + " Dublin",
    lat: document.getElementById("newShiftLat")?.value || "",
    lng: document.getElementById("newShiftLng")?.value || "",
    eircode: document.getElementById("newShiftEircode")?.value || "",
    createdAt: new Date().toISOString(),
    demoLive: true
  };

  demoJobs.unshift(newJob);
  saveDemoJobs(demoJobs);

  alert("Your shift is now live. Workers can apply from Find Shifts.");
  window.location.href = "shifts.html";
}

function renderJobs(){
  const grid = document.getElementById("jobsGrid");
  if(!grid) return;

  const allJobs = getAllLiveJobs();
  grid.innerHTML = "";

  allJobs.forEach((job, index) => {
    const card = document.createElement("div");
    card.className = "job-card";

    card.innerHTML = `
      <h3>${job.title}</h3>
      <div class="job-info">
        <p>🏢 ${job.company}</p>
        <p>📍 ${job.location}</p>
        <p>💶 €${job.pay}/hr</p>
        <p>⏱️ ${job.hours} hours</p>
      </div>
      <button class="apply-btn" onclick="viewShift(${index})">Apply Now</button>
    `;

    grid.appendChild(card);
  });
}

function viewShift(index){
  const job = getAllLiveJobs()[index];

  if(!job){
    alert("Shift not found. Please refresh the page and try again.");
    return;
  }

  localStorage.setItem("selectedShift", JSON.stringify(job));

  if(isWorkerLoggedIn()){
    window.location.href = "shift-details.html";
  }else{
    localStorage.setItem("redirectAfterLogin", "shift-details.html");
    window.location.href = "worker.html";
  }
}

function loadCompanyReview(){
  const currentCompanyEmail = localStorage.getItem("currentCompanyEmail");
  const applications = getApplications()
    .filter(app => !currentCompanyEmail || app.companyEmail === currentCompanyEmail)
    .slice()
    .reverse();

  const reviewList = document.getElementById("companyReviewList");

  if(reviewList){
    reviewList.innerHTML = applications.length ? applications.map(app => `
      <article class="review-card trust-review-card">
        <div>
          <span class="live-badge">${app.status}</span>
          <h3>${app.workerName}</h3>
          <p>${app.title} · ${app.company}</p>
          <p>${app.time} · ${app.location}</p>
          <div class="review-comments">
            <div class="review-comment soft">
              <strong>Worker reputation</strong>
              <span>${app.workerNewcomer ? "New worker · starts with 100% trust" : "Based on completed shifts and reviews"}</span>
            </div>
          </div>
        </div>

        <div class="candidate-score trust-score-box">
          <span class="trust-badge ${app.workerNewcomer ? "newcomer" : "verified"}">
            ${app.workerNewcomer ? "New worker" : "Trusted worker"}
          </span>
          <strong>${app.workerReputation}%</strong>
          <span>${app.workerStars || "★★★★★"}</span>
          <small>${app.workerCompletedShifts || 0} completed shifts</small>
        </div>

        <div class="review-actions">
          <button onclick="approveApplication('${app.id}')">Accept worker</button>
          <button onclick="declineApplication('${app.id}')">Decline</button>
        </div>
      </article>
    `).join("") : `<p class="empty-state">No worker applications yet. Once someone applies to your live shift, they will appear here for review.</p>`;
  }

  loadCompanyStatement();
}

function declineApplication(appId){
  const applications = getApplications();
  const app = applications.find(a => a.id === appId);
  if(!app) return;

  app.status = "Declined by company";
  saveApplications(applications);

  const notifications = JSON.parse(localStorage.getItem("workerNotifications") || "[]");
  notifications.unshift({
    id: "NOT-" + Date.now(),
    title: "Application update",
    message: `${app.company} selected another worker for ${app.title}. Keep applying — new shifts are added all the time.`,
    applicationId: app.id,
    createdAt: new Date().toISOString(),
    unread: true,
    type: "declined"
  });
  localStorage.setItem("workerNotifications", JSON.stringify(notifications));

  alert(`${app.workerName} was not selected for this shift. A professional update was sent to the worker.`);
  loadCompanyReview();
}


/* =========================================
   GETYOURSHIFT - RECENTLY POSTED LIVE SHIFTS FIX
   One source of truth for live shifts across the website.
========================================= */

function gysGetRecentlyPostedJobs(){
  return JSON.parse(localStorage.getItem("demoJobs") || "[]");
}

function gysSaveRecentlyPostedJobs(recentJobs){
  localStorage.setItem("demoJobs", JSON.stringify(recentJobs));
}

function gysGetAllLiveShifts(){
  const recentJobs = gysGetRecentlyPostedJobs()
    .map(job => ({
      ...job,
      recentlyPosted: true
    }));

  const baseJobs = Array.isArray(jobs) ? jobs : [];

  return [...recentJobs, ...baseJobs];
}

function gysFormatPostedTime(job){
  if(!job || !job.createdAt){
    return "Live now";
  }

  const created = new Date(job.createdAt).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - created);
  const minutes = Math.floor(diff / 60000);

  if(minutes < 1) return "Just posted";
  if(minutes === 1) return "1 minute ago";
  if(minutes < 60) return minutes + " minutes ago";

  const hours = Math.floor(minutes / 60);
  if(hours === 1) return "1 hour ago";
  return hours + " hours ago";
}

function publishCompanyShift(event){
  if(event) event.preventDefault();

  const companyName = localStorage.getItem("currentCompany");
  const companyEmail = localStorage.getItem("currentCompanyEmail");
  const companies = typeof getDemoCompanies === "function" ? getDemoCompanies() : [];
  const company = companies.find(c => c.email === companyEmail) || {
    name: companyName || "Registered Company",
    email: companyEmail || "company@getyourshift.ie",
    industry: document.getElementById("newCompanyIndustry")?.value || "Hospitality"
  };

  if(!companyName || !companyEmail){
    alert("Please register your company before publishing a shift.");
    return;
  }

  const title = document.getElementById("newShiftTitle")?.value.trim();
  const location = document.getElementById("newShiftLocation")?.value.trim();
  const address = document.getElementById("newShiftAddress")?.value.trim();
  const pay = document.getElementById("newShiftPay")?.value.trim();
  const hours = document.getElementById("newShiftHours")?.value.trim();
  const time = document.getElementById("newShiftTime")?.value.trim();
  const description = document.getElementById("newShiftDescription")?.value.trim();
  const requirements = document.getElementById("newShiftRequirements")?.value.trim();

  if(!title || !location || !address || !pay || !hours || !time){
    alert("Please complete the main shift details.");
    return;
  }

  const recentJobs = gysGetRecentlyPostedJobs();

  const newJob = {
    id: "JOB-" + Date.now(),
    title,
    company: company.name,
    companyEmail: company.email,
    location,
    pay: Number(pay).toFixed(2),
    hours: Number(hours),
    time,
    address,
    sector: company.industry || "Live Shift",
    description: description || "Live shift published by the company for available workers.",
    requirements: requirements || "Reliable worker with good communication and availability.",
    mapsQuery: company.name + " " + location + " Dublin",
    lat: document.getElementById("newShiftLat")?.value || "",
    lng: document.getElementById("newShiftLng")?.value || "",
    eircode: document.getElementById("newShiftEircode")?.value || "",
    createdAt: new Date().toISOString(),
    recentlyPosted: true,
    demoLive: true
  };

  recentJobs.unshift(newJob);
  gysSaveRecentlyPostedJobs(recentJobs);

  alert("Your shift is live and now appears first in Recently Posted.");
  window.location.href = "shifts.html";
}

function renderJobs(){
  const grid = document.getElementById("jobsGrid") || document.getElementById("jobs");
  if(!grid) return;

  const allLiveShifts = gysGetAllLiveShifts();
  grid.innerHTML = "";

  allLiveShifts.forEach((job, index) => {
    const card = document.createElement("div");
    card.className = "job-card";

    if(job.recentlyPosted || job.demoLive){
      card.classList.add("recently-posted-card");
    }

    card.innerHTML = `
      ${(job.recentlyPosted || job.demoLive) ? `<span class="recently-posted-badge">Recently Posted · ${gysFormatPostedTime(job)}</span>` : ""}
      <h3>${job.title}</h3>

      <div class="job-info">
        <p>🏢 ${job.company}</p>
        <p>📍 ${job.location}</p>
        <p>💶 €${job.pay}/hr</p>
        <p>⏱️ ${job.hours} hours</p>
      </div>

      <button class="apply-btn" onclick="viewShift(${index})">
        Apply Now
      </button>
    `;

    grid.appendChild(card);
  });
}

function renderLiveJobs(){
  const liveJobs = document.getElementById("liveJobs");
  if(!liveJobs) return;

  const allLiveShifts = gysGetAllLiveShifts();
  liveJobs.innerHTML = "";

  allLiveShifts.slice(0, 4).forEach((job, index) => {
    const mini = document.createElement("div");
    mini.className = "mini-job clickable-job";

    if(job.recentlyPosted || job.demoLive){
      mini.classList.add("recently-posted-mini");
    }

    mini.innerHTML = `
      <div>
        ${(job.recentlyPosted || job.demoLive) ? `<span class="mini-badge">Recently Posted</span>` : ""}
        <h4>${job.title}</h4>
        <small>📍 ${job.location}</small>
      </div>
      <div class="price">€${job.pay}/hr</div>
    `;

    mini.onclick = () => viewShift(index);
    liveJobs.appendChild(mini);
  });
}

function viewShift(index){
  const allLiveShifts = gysGetAllLiveShifts();
  const job = allLiveShifts[index];

  if(!job){
    alert("Shift not found. Please refresh the page and try again.");
    return;
  }

  localStorage.setItem("selectedShift", JSON.stringify(job));

  if(typeof isWorkerLoggedIn === "function" && isWorkerLoggedIn()){
    window.location.href = "shift-details.html";
  }else{
    localStorage.setItem("redirectAfterLogin", "shift-details.html");
    window.location.href = "worker.html";
  }
}

/* Re-render after the old script finishes, so this always wins */
document.addEventListener("DOMContentLoaded", function(){
  renderJobs();
  renderLiveJobs();

  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  if(nextBtn) nextBtn.style.display = "none";
  if(prevBtn) prevBtn.style.display = "none";
});


/* =========================================
   GETYOURSHIFT - COMPANY LOGIN + MARKETPLACE ACCEPTANCE RULES
   Company reviews applicants in company portal.
   Accepted shift disappears from public marketplace.
========================================= */

function getDemoCompanies(){
  return JSON.parse(localStorage.getItem("demoCompanies") || "[]");
}

function saveDemoCompanies(companies){
  localStorage.setItem("demoCompanies", JSON.stringify(companies));
}

function handleCompanyLogin(event){
  if(event) event.preventDefault();

  const email = document.getElementById("companyLoginEmail")?.value.trim().toLowerCase();
  const companies = getDemoCompanies();

  let company = companies.find(c => (c.email || "").toLowerCase() === email);

  if(!company){
    company = {
      id: "COM-" + Date.now(),
      name: email ? email.split("@")[0].replace(/[._-]/g, " ") : "Company",
      email,
      industry: "Company",
      contact: "Hiring Manager",
      status: "Existing company",
      reputation: 100,
      rating: 5,
      reviews: [],
      createdAt: new Date().toISOString()
    };

    companies.unshift(company);
    saveDemoCompanies(companies);
  }

  localStorage.setItem("companyLoggedIn", "true");
  localStorage.setItem("currentUserRole", "company");
  localStorage.setItem("userRole", "company");
  localStorage.setItem("currentCompany", company.name);
  localStorage.setItem("companyName", company.name);
  localStorage.setItem("currentCompanyEmail", company.email);

  window.location.href = "company-review.html";
}

function gysGetAcceptedShiftIds(){
  return JSON.parse(localStorage.getItem("acceptedShiftIds") || "[]");
}

function gysSaveAcceptedShiftIds(ids){
  localStorage.setItem("acceptedShiftIds", JSON.stringify(ids));
}

function gysGetRecentlyPostedJobs(){
  return JSON.parse(localStorage.getItem("demoJobs") || "[]");
}

function gysSaveRecentlyPostedJobs(recentJobs){
  localStorage.setItem("demoJobs", JSON.stringify(recentJobs));
}

function gysGetAllLiveShifts(){
  const acceptedIds = gysGetAcceptedShiftIds();

  const recentJobs = gysGetRecentlyPostedJobs()
    .filter(job => !acceptedIds.includes(job.id))
    .map(job => ({
      ...job,
      recentlyPosted: true
    }));

  const baseJobs = Array.isArray(jobs) ? jobs.filter(job => !acceptedIds.includes(job.id)) : [];

  return [...recentJobs, ...baseJobs];
}

function renderJobs(){
  const grid = document.getElementById("jobsGrid") || document.getElementById("jobs");
  if(!grid) return;

  const allLiveShifts = gysGetAllLiveShifts();
  grid.innerHTML = "";

  allLiveShifts.forEach((job, index) => {
    const card = document.createElement("div");
    card.className = "job-card";

    if(job.recentlyPosted || job.demoLive){
      card.classList.add("recently-posted-card");
    }

    card.innerHTML = `
      ${(job.recentlyPosted || job.demoLive) ? `<span class="recently-posted-badge">Recently Posted · ${gysFormatPostedTime(job)}</span>` : ""}
      <h3>${job.title}</h3>

      <div class="job-info">
        <p>🏢 ${job.company}</p>
        <p>📍 ${job.location}</p>
        <p>💶 €${job.pay}/hr</p>
        <p>⏱️ ${job.hours} hours</p>
      </div>

      <button class="apply-btn" onclick="viewShift(${index})">
        Apply Now
      </button>
    `;

    grid.appendChild(card);
  });
}

function renderLiveJobs(){
  const liveJobs = document.getElementById("liveJobs");
  if(!liveJobs) return;

  const allLiveShifts = gysGetAllLiveShifts();
  liveJobs.innerHTML = "";

  allLiveShifts.slice(0, 4).forEach((job, index) => {
    const mini = document.createElement("div");
    mini.className = "mini-job clickable-job";

    if(job.recentlyPosted || job.demoLive){
      mini.classList.add("recently-posted-mini");
    }

    mini.innerHTML = `
      <div>
        ${(job.recentlyPosted || job.demoLive) ? `<span class="mini-badge">Recently Posted</span>` : ""}
        <h4>${job.title}</h4>
        <small>📍 ${job.location}</small>
      </div>
      <div class="price">€${job.pay}/hr</div>
    `;

    mini.onclick = () => viewShift(index);
    liveJobs.appendChild(mini);
  });
}

function viewShift(index){
  const allLiveShifts = gysGetAllLiveShifts();
  const job = allLiveShifts[index];

  if(!job){
    alert("Shift not found. This shift may already have been filled.");
    renderJobs();
    renderLiveJobs();
    return;
  }

  localStorage.setItem("selectedShift", JSON.stringify(job));

  if(typeof isWorkerLoggedIn === "function" && isWorkerLoggedIn()){
    window.location.href = "shift-details.html";
  }else{
    localStorage.setItem("redirectAfterLogin", "shift-details.html");
    window.location.href = "worker.html";
  }
}

function confirmShiftInterest(){
  const data = localStorage.getItem("selectedShift");
  if(!data){
    alert("No shift selected.");
    return;
  }

  const job = JSON.parse(data);
  const acceptedIds = gysGetAcceptedShiftIds();

  if(acceptedIds.includes(job.id)){
    alert("This shift has already been filled. Please choose another live shift.");
    window.location.href = "shifts.html";
    return;
  }

  const worker = typeof gysCurrentWorkerProfile === "function" ? gysCurrentWorkerProfile() : {
    name: localStorage.getItem("currentUserName") || "Worker",
    email: localStorage.getItem("currentWorker") || "worker@getyourshift.ie",
    reputation: 100,
    rating: 5,
    completedShifts: 0,
    newcomer: true
  };

  const sure = confirm(
    "Send your profile for company review?\\n\\n" +
    job.title + " at " + job.company + "\\n" +
    "Your current reputation: " + (worker.reputation || 100) + "%\\n\\n" +
    "The company will accept or decline from the company portal."
  );

  if(!sure) return;

  const applications = getApplications();

  const application = {
    id: "APP-" + Date.now(),
    shiftId: job.id,
    title: job.title,
    company: job.company,
    companyEmail: job.companyEmail || "",
    companyContact: "Hiring Manager",
    sector: job.sector,
    location: job.location,
    address: job.address,
    pay: Number(job.pay),
    hours: Number(job.hours),
    time: job.time,
    workerName: worker.name || "Worker",
    workerEmail: worker.email || "worker@getyourshift.ie",
    workerReputation: worker.reputation || 100,
    workerRating: worker.rating || 5,
    workerStars: typeof gysStars === "function" ? gysStars(worker.reputation || 100) : "★★★★★",
    workerCompletedShifts: worker.completedShifts || 0,
    workerNewcomer: worker.newcomer !== false,
    status: "Under company review",
    createdAt: new Date().toISOString(),
    approvedAt: null
  };

  applications.push(application);
  saveApplications(applications);
  localStorage.setItem("latestApplicationId", application.id);

  window.location.href = "shift-confirmation.html";
}

function loadCompanyReview(){
  const currentCompanyEmail = localStorage.getItem("currentCompanyEmail");
  const applications = getApplications()
    .filter(app => {
      if(!currentCompanyEmail) return true;
      return (app.companyEmail || "").toLowerCase() === currentCompanyEmail.toLowerCase();
    })
    .slice()
    .reverse();

  const reviewList = document.getElementById("companyReviewList");

  if(reviewList){
    reviewList.innerHTML = applications.length ? applications.map(app => `
      <article class="review-card trust-review-card">
        <div>
          <span class="live-badge">${app.status}</span>
          <h3>${app.workerName}</h3>
          <p>${app.title} · ${app.company}</p>
          <p>${app.time} · ${app.location}</p>
          <div class="review-comments">
            <div class="review-comment soft">
              <strong>Worker reputation</strong>
              <span>${app.workerNewcomer ? "New worker · starts with 100% trust" : "Based on completed shifts and reviews"}</span>
            </div>
          </div>
        </div>

        <div class="candidate-score trust-score-box">
          <span class="trust-badge ${app.workerNewcomer ? "newcomer" : "verified"}">
            ${app.workerNewcomer ? "New worker" : "Trusted worker"}
          </span>
          <strong>${app.workerReputation || 100}%</strong>
          <span>${app.workerStars || "★★★★★"}</span>
          <small>${app.workerCompletedShifts || 0} completed shifts</small>
        </div>

        <div class="review-actions">
          ${app.status === "Under company review" ? `
            <button onclick="approveApplication('${app.id}')">Accept worker</button>
            <button onclick="declineApplication('${app.id}')">Decline</button>
          ` : `
            <small class="application-final-status">${app.status}</small>
          `}
        </div>
      </article>
    `).join("") : `<p class="empty-state">No worker applications yet. Once someone applies to your live shift, they will appear here for review.</p>`;
  }

  if(typeof loadCompanyStatement === "function"){
    loadCompanyStatement();
  }
}

function approveApplication(appId){
  const applications = getApplications();
  const app = applications.find(a => a.id === appId);
  if(!app) return;

  app.status = "Accepted by company";
  app.approvedAt = new Date().toISOString();
  saveApplications(applications);

  if(app.shiftId){
    const acceptedIds = gysGetAcceptedShiftIds();
    if(!acceptedIds.includes(app.shiftId)){
      acceptedIds.push(app.shiftId);
      gysSaveAcceptedShiftIds(acceptedIds);
    }
  }

  const applicationsToDecline = applications.filter(other =>
    other.id !== app.id &&
    other.shiftId &&
    other.shiftId === app.shiftId &&
    other.status === "Under company review"
  );

  applicationsToDecline.forEach(other => {
    other.status = "Shift filled";
  });

  saveApplications(applications);

  const notifications = JSON.parse(localStorage.getItem("workerNotifications") || "[]");
  notifications.unshift({
    id: "NOT-" + Date.now(),
    title: "You got the shift",
    message: `${app.company} accepted you for ${app.title}. Your shift is now confirmed. Remember to clock in when you arrive.`,
    applicationId: app.id,
    createdAt: new Date().toISOString(),
    unread: true,
    type: "accepted"
  });
  localStorage.setItem("workerNotifications", JSON.stringify(notifications));

  alert(`${app.workerName} has been accepted. This shift has been removed from the public live marketplace.`);
  loadCompanyReview();
}

function declineApplication(appId){
  const applications = getApplications();
  const app = applications.find(a => a.id === appId);
  if(!app) return;

  app.status = "Declined by company";
  saveApplications(applications);

  const notifications = JSON.parse(localStorage.getItem("workerNotifications") || "[]");
  notifications.unshift({
    id: "NOT-" + Date.now(),
    title: "Application update",
    message: `${app.company} selected another worker for ${app.title}. Keep applying — new shifts are added all the time.`,
    applicationId: app.id,
    createdAt: new Date().toISOString(),
    unread: true,
    type: "declined"
  });
  localStorage.setItem("workerNotifications", JSON.stringify(notifications));

  alert(`${app.workerName} was not selected for this shift. The shift remains live unless another worker is accepted.`);
  loadCompanyReview();
}

function gysRenderSessionBar(){
  const header = document.querySelector("header");
  if(!header || document.getElementById("gysLoginBox")) return;

  header.querySelectorAll(".nav-actions, .nav-buttons, #gysSessionBar, .session-bar").forEach(el => el.remove());

  const session = typeof gysGetSession === "function" ? gysGetSession() : {role:"", name:""};
  const isLogged = !!session.role;

  const box = document.createElement("div");
  box.id = "gysLoginBox";
  box.className = "login-box";

  if(isLogged){
    const displayName = session.name || (session.role === "company" ? "Company" : "Worker");
    const roleLabel = session.role === "company" ? "Company" : "Worker";

    box.innerHTML = `
      <button class="login-box-trigger logged" onclick="gysToggleLoginBox()">
        <span>Welcome back, <strong>${displayName}</strong></span>
        <small>${roleLabel}</small>
      </button>

      <div class="login-box-menu">
        <a href="${session.role === "company" ? "company-review.html" : "worker-hub.html"}">
          Open ${roleLabel} area
        </a>
        ${session.role === "company" ? `<a href="../company/post-shift.html">Post a shift</a>` : ""}
        <button onclick="gysLogout()">Logout</button>
      </div>
    `;
  }else{
    box.innerHTML = `
      <button class="login-box-trigger" onclick="gysToggleLoginBox()">
        <span>Login</span>
        <small>Worker or Company</small>
      </button>

      <div class="login-box-menu">
        <a href="../worker/login.html">Login as Worker</a>
        <a href="company-login.html">Login as Company</a>
        <a href="../company/post-shift.html">Create company profile</a>
      </div>
    `;
  }

  header.appendChild(box);
}

document.addEventListener("DOMContentLoaded", function(){
  renderJobs();
  renderLiveJobs();
});


/* =========================================
   GETYOURSHIFT - CLEAN WORKER / COMPANY LOGIN MENU
========================================= */

function gysRenderSessionBar(){
  const header = document.querySelector("header");
  if(!header || document.getElementById("gysLoginBox")) return;

  header.querySelectorAll(".nav-actions, .nav-buttons, #gysSessionBar, .session-bar").forEach(el => el.remove());

  const session = typeof gysGetSession === "function" ? gysGetSession() : { role:"", name:"" };
  const isLogged = !!session.role;

  const box = document.createElement("div");
  box.id = "gysLoginBox";
  box.className = "login-box";

  if(isLogged){
    const displayName = session.name || (session.role === "company" ? "Company" : "Worker");
    const roleLabel = session.role === "company" ? "Company" : "Worker";

    box.innerHTML = `
      <button class="login-box-trigger logged" onclick="gysToggleLoginBox()">
        <span>Welcome back, <strong>${displayName}</strong></span>
        <small>${roleLabel}</small>
      </button>

      <div class="login-box-menu">
        <div class="login-menu-section">
          <span class="login-menu-title">${roleLabel} account</span>
          <a href="${session.role === "company" ? "../company/applications.html" : "../worker/dashboard.html"}">
            Open dashboard
          </a>
          ${session.role === "company" ? `<a href="../company/post-shift.html">Post a shift</a>` : `<a href="../public/shifts.html">Find shifts</a>`}
          <button onclick="gysLogout()">Logout</button>
        </div>
      </div>
    `;
  }else{
    box.innerHTML = `
      <button class="login-box-trigger" onclick="gysToggleLoginBox()">
        <span>Login</span>
        <small>Worker or Company</small>
      </button>

      <div class="login-box-menu">
        <div class="login-menu-section">
          <span class="login-menu-title">Worker</span>
          <a href="../worker/login.html">Log in as Worker</a>
        </div>

        <div class="login-menu-divider"></div>

        <div class="login-menu-section">
          <span class="login-menu-title">Company</span>
          <a href="../company/login.html">Log in as Company</a>
        </div>

        <div class="login-menu-divider"></div>

      </div>
    `;
  }

  header.appendChild(box);
}

document.addEventListener("DOMContentLoaded", function(){
  const old = document.getElementById("gysLoginBox");
  if(old) old.remove();
  gysRenderSessionBar();
});


/* =========================================
   GETYOURSHIFT - CENTRAL ROUTER FIX
   Keeps links working from public/, worker/, company/ and admin/
========================================= */

const GYS_ROUTES = {
  home: "public/index.html",
  shifts: "public/shifts.html",
  workerLogin: "worker/login.html",
  workerRegister: "worker/register.html",
  workerDashboard: "worker/dashboard.html",
  workerShiftDetails: "worker/shift-details.html",
  workerShiftConfirmation: "worker/shift-confirmation.html",
  workerEarnings: "worker/earnings.html",
  companyLogin: "company/login.html",
  companyRegister: "company/register.html",
  companyPostShift: "company/post-shift.html",
  companyApplications: "company/applications.html",
  companyPayroll: "company/payroll.html",
  adminLogin: "admin/login.html",
  adminDashboard: "admin/dashboard.html"
};

function gysBasePath(){
  const path = window.location.pathname.replace(/\\/g, "/");

  if(path.includes("/public/") || path.includes("/worker/") || path.includes("/company/") || path.includes("/admin/")){
    return "../";
  }

  return "";
}

function gysRoute(name){
  return gysBasePath() + GYS_ROUTES[name];
}

function gysGo(name){
  window.location.href = gysRoute(name);
}

function gysSetRedirect(name){
  localStorage.setItem("redirectAfterLogin", gysRoute(name));
}

function gysFixStaticLinks(){
  const map = {
    "index.html": "home",
    "../public/index.html": "home",
    "shifts.html": "shifts",
    "../public/shifts.html": "shifts",

    "worker.html": "workerLogin",
    "../worker/login.html": "workerLogin",
    "worker-register.html": "workerRegister",
    "../worker/register.html": "workerRegister",
    "worker-hub.html": "workerDashboard",
    "../worker/dashboard.html": "workerDashboard",
    "worker-statement.html": "workerEarnings",
    "../worker/earnings.html": "workerEarnings",
    "shift-details.html": "workerShiftDetails",
    "../worker/shift-details.html": "workerShiftDetails",
    "shift-confirmation.html": "workerShiftConfirmation",
    "../worker/shift-confirmation.html": "workerShiftConfirmation",

    "company.html": "companyLogin",
    "company-login.html": "companyLogin",
    "../company/login.html": "companyLogin",
    "company-register.html": "companyRegister",
    "../company/register.html": "companyRegister",
    "company-create-shift.html": "companyPostShift",
    "post-shift.html": "companyPostShift",
    "../company/post-shift.html": "companyPostShift",
    "company-review.html": "companyApplications",
    "../company/applications.html": "companyApplications",
    "company-statement.html": "companyPayroll",
    "../company/payroll.html": "companyPayroll",

    "admin-index.html": "adminLogin",
    "../admin/login.html": "adminLogin",
    "admin-dashboard.html": "adminDashboard",
    "../admin/dashboard.html": "adminDashboard"
  };

  document.querySelectorAll("a[href]").forEach(link => {
    const href = link.getAttribute("href");

    if(!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")){
      return;
    }

    if(map[href]){
      link.setAttribute("href", gysRoute(map[href]));
    }
  });
}

/* Final override for shift click navigation */
function viewShift(index){
  const allLiveShifts =
    typeof gysGetAllLiveShifts === "function"
      ? gysGetAllLiveShifts()
      : (typeof jobs !== "undefined" ? jobs : []);

  const job = allLiveShifts[index];

  if(!job){
    alert("Shift not found. Please refresh the page and try again.");
    return;
  }

  localStorage.setItem("selectedShift", JSON.stringify(job));

  if(typeof isWorkerLoggedIn === "function" && isWorkerLoggedIn()){
    gysGo("workerShiftDetails");
  }else{
    gysSetRedirect("workerShiftDetails");
    gysGo("workerLogin");
  }
}

/* Final override for login menu links */
function gysRenderSessionBar(){
  const header = document.querySelector("header");
  if(!header || document.getElementById("gysLoginBox")) return;

  header.querySelectorAll(".nav-actions, .nav-buttons, #gysSessionBar, .session-bar").forEach(el => el.remove());

  const session = typeof gysGetSession === "function" ? gysGetSession() : { role:"", name:"" };
  const isLogged = !!session.role;

  const box = document.createElement("div");
  box.id = "gysLoginBox";
  box.className = "login-box";

  if(isLogged){
    const displayName = session.name || (session.role === "company" ? "Company" : "Worker");
    const roleLabel = session.role === "company" ? "Company" : "Worker";
    const dashboardRoute = session.role === "company" ? gysRoute("companyApplications") : gysRoute("workerDashboard");

    box.innerHTML = `
      <button class="login-box-trigger logged" onclick="gysToggleLoginBox()">
        <span>Welcome back, <strong>${displayName}</strong></span>
        <small>${roleLabel}</small>
      </button>

      <div class="login-box-menu">
        <div class="login-menu-section">
          <span class="login-menu-title">${roleLabel}</span>
          <a href="${dashboardRoute}">Open dashboard</a>
          <button onclick="gysLogout()">Logout</button>
        </div>
      </div>
    `;
  }else{
    box.innerHTML = `
      <button class="login-box-trigger" onclick="gysToggleLoginBox()">
        <span>Login</span>
        <small>Worker or Company</small>
      </button>

      <div class="login-box-menu">
        <div class="login-menu-section">
          <span class="login-menu-title">Worker</span>
          <a href="${gysRoute("workerLogin")}">Log in as Worker</a>
        </div>

        <div class="login-menu-divider"></div>

        <div class="login-menu-section">
          <span class="login-menu-title">Company</span>
          <a href="${gysRoute("companyLogin")}">Log in as Company</a>
        </div>

        <div class="login-menu-divider"></div>

      </div>
    `;
  }

  header.appendChild(box);
}

/* Fix redirects after login */
function handleWorkerLogin(event){
  if(event){
    event.preventDefault();
  }

  if(typeof markWorkerLoggedIn === "function"){
    markWorkerLoggedIn();
  }else{
    localStorage.setItem("workerLoggedIn", "true");
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUserRole", "worker");
    localStorage.setItem("userRole", "worker");
  }

  const redirect = localStorage.getItem("redirectAfterLogin");

  if(redirect){
    localStorage.removeItem("redirectAfterLogin");
    window.location.href = redirect;
  }else{
    gysGo("shifts");
  }
}

document.addEventListener("DOMContentLoaded", function(){
  gysFixStaticLinks();

  const oldBox = document.getElementById("gysLoginBox");
  if(oldBox) oldBox.remove();

  gysRenderSessionBar();
});


/* =========================================
   GETYOURSHIFT - LEGACY FILE ALIASES
   Keeps old filenames working after folder restructure.
========================================= */

function gysLegacyPathFix(){
  const path = window.location.pathname;

  const redirects = {
    "/worker/worker-dashboard.html": "dashboard.html",
    "/worker/worker-hub.html": "dashboard.html",
    "/worker/worker.html": "login.html",
    "/worker/worker-register.html": "register.html",
    "/worker/worker-statement.html": "earnings.html",
    "/company/company-dashboard.html": "dashboard.html",
    "/company/company-review.html": "applications.html",
    "/company/company-statement.html": "payroll.html",
    "/company/company-create-shift.html": "post-shift.html",
    "/company/company.html": "login.html",
    "/admin/admin-index.html": "login.html",
    "/admin/admin-dashboard.html": "dashboard.html"
  };

  Object.keys(redirects).forEach(oldPath => {
    if(path.endsWith(oldPath)){
      window.location.replace(redirects[oldPath]);
    }
  });
}

document.addEventListener("DOMContentLoaded", gysLegacyPathFix);


/* =========================================
   GETYOURSHIFT - ACCEPTED SHIFT CLEANUP RULE
   When company accepts a worker:
   - shift disappears from all live shift areas
   - application disappears from company review queue
   - worker keeps accepted shift reminder
   - payroll keeps payable record after clock out
========================================= */

function gysGetFilledShiftIds(){
  return JSON.parse(localStorage.getItem("filledShiftIds") || "[]");
}

function gysSaveFilledShiftIds(ids){
  localStorage.setItem("filledShiftIds", JSON.stringify(ids));
}

function gysGetArchivedApplications(){
  return JSON.parse(localStorage.getItem("archivedApplications") || "[]");
}

function gysSaveArchivedApplications(apps){
  localStorage.setItem("archivedApplications", JSON.stringify(apps));
}

function gysArchiveApplication(app){
  const archived = gysGetArchivedApplications();
  const exists = archived.some(item => item.id === app.id);

  if(!exists){
    archived.unshift(app);
    gysSaveArchivedApplications(archived);
  }
}

function gysMarkShiftFilled(shiftId){
  if(!shiftId) return;

  const filled = gysGetFilledShiftIds();

  if(!filled.includes(shiftId)){
    filled.push(shiftId);
    gysSaveFilledShiftIds(filled);
  }

  /* Also sync old key if older code checks acceptedShiftIds */
  const accepted = JSON.parse(localStorage.getItem("acceptedShiftIds") || "[]");
  if(!accepted.includes(shiftId)){
    accepted.push(shiftId);
    localStorage.setItem("acceptedShiftIds", JSON.stringify(accepted));
  }
}

function gysIsShiftAvailable(job){
  if(!job) return false;

  const filled = gysGetFilledShiftIds();
  const accepted = JSON.parse(localStorage.getItem("acceptedShiftIds") || "[]");
  const blocked = [...filled, ...accepted];

  return !blocked.includes(job.id);
}

function gysGetAllLiveShifts(){
  const recentJobs = JSON.parse(localStorage.getItem("demoJobs") || [])
    .filter(gysIsShiftAvailable)
    .map(job => ({
      ...job,
      recentlyPosted: true
    }));

  const baseJobs = Array.isArray(jobs)
    ? jobs.filter(gysIsShiftAvailable)
    : [];

  return [...recentJobs, ...baseJobs];
}

function renderJobs(){
  const grid = document.getElementById("jobsGrid") || document.getElementById("jobs");
  if(!grid) return;

  const allLiveShifts = gysGetAllLiveShifts();
  grid.innerHTML = "";

  allLiveShifts.forEach((job, index) => {
    const card = document.createElement("div");
    card.className = "job-card";

    if(job.recentlyPosted || job.demoLive){
      card.classList.add("recently-posted-card");
    }

    card.innerHTML = `
      ${(job.recentlyPosted || job.demoLive) ? `<span class="recently-posted-badge">Recently Posted · ${typeof gysFormatPostedTime === "function" ? gysFormatPostedTime(job) : "Live now"}</span>` : ""}
      <h3>${job.title}</h3>

      <div class="job-info">
        <p>🏢 ${job.company}</p>
        <p>📍 ${job.location}</p>
        <p>💶 €${job.pay}/hr</p>
        <p>⏱️ ${job.hours} hours</p>
      </div>

      <button class="apply-btn" onclick="viewShift(${index})">
        Apply Now
      </button>
    `;

    grid.appendChild(card);
  });
}

function renderLiveJobs(){
  const liveJobs = document.getElementById("liveJobs");
  if(!liveJobs) return;

  const allLiveShifts = gysGetAllLiveShifts();
  liveJobs.innerHTML = "";

  allLiveShifts.slice(0,4).forEach((job,index) => {
    const mini = document.createElement("div");
    mini.className = "mini-job clickable-job";

    if(job.recentlyPosted || job.demoLive){
      mini.classList.add("recently-posted-mini");
    }

    mini.innerHTML = `
      <div>
        ${(job.recentlyPosted || job.demoLive) ? `<span class="mini-badge">Recently Posted</span>` : ""}
        <h4>${job.title}</h4>
        <small>📍 ${job.location}</small>
      </div>
      <div class="price">€${job.pay}/hr</div>
    `;

    mini.onclick = () => viewShift(index);
    liveJobs.appendChild(mini);
  });
}

function viewShift(index){
  const allLiveShifts = gysGetAllLiveShifts();
  const job = allLiveShifts[index];

  if(!job){
    alert("This shift is no longer available.");
    renderJobs();
    renderLiveJobs();
    return;
  }

  localStorage.setItem("selectedShift", JSON.stringify(job));

  if(typeof isWorkerLoggedIn === "function" && isWorkerLoggedIn()){
    if(typeof gysGo === "function"){
      gysGo("workerShiftDetails");
    }else{
      window.location.href = "../worker/shift-details.html";
    }
  }else{
    if(typeof gysSetRedirect === "function"){
      gysSetRedirect("workerShiftDetails");
    }else{
      localStorage.setItem("redirectAfterLogin", "../worker/shift-details.html");
    }

    if(typeof gysGo === "function"){
      gysGo("workerLogin");
    }else{
      window.location.href = "../worker/login.html";
    }
  }
}

function approveApplication(appId){
  let applications = getApplications();
  const app = applications.find(a => a.id === appId);

  if(!app) return;

  app.status = "Accepted by company";
  app.approvedAt = new Date().toISOString();

  gysMarkShiftFilled(app.shiftId || app.id);
  gysArchiveApplication(app);

  /* Remove accepted application from active review queue */
  applications = applications.filter(item => item.id !== app.id);

  /* Remove other pending applications for the same shift from review queue too */
  applications = applications.filter(item => {
    if(!app.shiftId || !item.shiftId) return true;
    return item.shiftId !== app.shiftId;
  });

  saveApplications(applications);

  const acceptedShifts = JSON.parse(localStorage.getItem("acceptedWorkerShifts") || "[]");
  const alreadyAccepted = acceptedShifts.some(item => item.id === app.id);

  if(!alreadyAccepted){
    acceptedShifts.unshift(app);
    localStorage.setItem("acceptedWorkerShifts", JSON.stringify(acceptedShifts));
  }

  const notifications = JSON.parse(localStorage.getItem("workerNotifications") || "[]");
  notifications.unshift({
    id: "NOT-" + Date.now(),
    title: "You got the shift",
    message: `${app.company} accepted you for ${app.title}. Your shift is confirmed. Remember to clock in when you arrive.`,
    applicationId: app.id,
    createdAt: new Date().toISOString(),
    unread: true,
    type: "accepted"
  });
  localStorage.setItem("workerNotifications", JSON.stringify(notifications));

  alert(`${app.workerName} has been accepted. The shift is now filled and removed from Live Shifts.`);

  if(typeof loadCompanyReview === "function") loadCompanyReview();
  renderJobs();
  renderLiveJobs();
}

function declineApplication(appId){
  let applications = getApplications();
  const app = applications.find(a => a.id === appId);

  if(!app) return;

  app.status = "Declined by company";
  gysArchiveApplication(app);

  /* Remove declined application from active review queue */
  applications = applications.filter(item => item.id !== app.id);
  saveApplications(applications);

  const notifications = JSON.parse(localStorage.getItem("workerNotifications") || "[]");
  notifications.unshift({
    id: "NOT-" + Date.now(),
    title: "Application update",
    message: `${app.company} selected another worker for ${app.title}. Keep applying — new shifts are added all the time.`,
    applicationId: app.id,
    createdAt: new Date().toISOString(),
    unread: true,
    type: "declined"
  });
  localStorage.setItem("workerNotifications", JSON.stringify(notifications));

  alert(`${app.workerName} was not selected. The application was removed from review, but the shift stays live.`);
  if(typeof loadCompanyReview === "function") loadCompanyReview();
}

function loadCompanyReview(){
  const currentCompanyEmail = localStorage.getItem("currentCompanyEmail");

  const applications = getApplications()
    .filter(app => app.status === "Under company review")
    .filter(app => {
      if(!currentCompanyEmail) return true;
      return (app.companyEmail || "").toLowerCase() === currentCompanyEmail.toLowerCase();
    })
    .slice()
    .reverse();

  const reviewList = document.getElementById("companyReviewList");

  if(reviewList){
    reviewList.innerHTML = applications.length ? applications.map(app => `
      <article class="review-card trust-review-card">
        <div>
          <span class="live-badge">${app.status}</span>
          <h3>${app.workerName}</h3>
          <p>${app.title} · ${app.company}</p>
          <p>${app.time} · ${app.location}</p>
          <div class="review-comments">
            <div class="review-comment soft">
              <strong>Worker reputation</strong>
              <span>${app.workerNewcomer ? "New worker · starts with 100% trust" : "Based on completed shifts and reviews"}</span>
            </div>
          </div>
        </div>

        <div class="candidate-score trust-score-box">
          <span class="trust-badge ${app.workerNewcomer ? "newcomer" : "verified"}">
            ${app.workerNewcomer ? "New worker" : "Trusted worker"}
          </span>
          <strong>${app.workerReputation || 100}%</strong>
          <span>${app.workerStars || "★★★★★"}</span>
          <small>${app.workerCompletedShifts || 0} completed shifts</small>
        </div>

        <div class="review-actions">
          <button onclick="approveApplication('${app.id}')">Accept worker</button>
          <button onclick="declineApplication('${app.id}')">Decline</button>
        </div>
      </article>
    `).join("") : `<p class="empty-state">No worker applications waiting for review.</p>`;
  }

  if(typeof loadCompanyStatement === "function") loadCompanyStatement();
}

function loadWorkerHub(){
  const applications = getApplications();
  const notifications = JSON.parse(localStorage.getItem("workerNotifications") || "[]");
  const acceptedShifts = JSON.parse(localStorage.getItem("acceptedWorkerShifts") || "[]");
  const worker = typeof getCurrentWorkerProfile === "function" ? getCurrentWorkerProfile() : {name:"Worker", reputation:100, completedShifts:0};
  const records = typeof getWorkRecords === "function" ? getWorkRecords() : [];

  const pending = applications.filter(a => a.status === "Under company review").reverse();

  const profileName = document.getElementById("workerProfileName");
  if(profileName) profileName.innerText = worker.name || "Worker";

  const reputation = document.getElementById("workerReputation");
  if(reputation) reputation.innerText = (worker.reputation || 100) + "%";

  const completed = document.getElementById("workerCompleted");
  if(completed) completed.innerText = worker.completedShifts || 0;

  const nextPayment = document.getElementById("nextPayment");
  if(nextPayment && typeof getNextThursday === "function") nextPayment.innerText = getNextThursday();

  const totalMonth = records.reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const monthPaid = document.getElementById("monthPaid");
  if(monthPaid && typeof euro === "function") monthPaid.innerText = euro(totalMonth);

  const notificationList = document.getElementById("workerNotifications");
  if(notificationList){
    notificationList.innerHTML = notifications.length ? notifications.map(n => `
      <div class="workflow-row">
        <div>
          <strong>${n.title}</strong>
          <span>${n.message}</span>
        </div>
        <em>${n.unread ? "New" : "Read"}</em>
      </div>
    `).join("") : `<p class="empty-state">No worker notifications yet.</p>`;
  }

  const pendingList = document.getElementById("pendingApplications");
  if(pendingList){
    pendingList.innerHTML = pending.length ? pending.map(app => `
      <div class="workflow-row">
        <div>
          <strong>${app.title}</strong>
          <span>${app.company} · ${app.time}</span>
        </div>
        <em>${app.status}</em>
      </div>
    `).join("") : `<p class="empty-state">No applications under review right now.</p>`;
  }

  const approvedList = document.getElementById("approvedShifts");
  if(approvedList){
    approvedList.innerHTML = acceptedShifts.length ? acceptedShifts.map(app => `
      <div class="accepted-card">
        <div>
          <span class="live-badge accepted">ACCEPTED</span>
          <h3>${app.title}</h3>
          <p>${app.company} · ${app.location}</p>
          <p>${app.time} · ${typeof euro === "function" ? euro(app.pay) : "€" + app.pay}/hr</p>
        </div>
        <div class="clock-actions">
          <button onclick="clockIn('${app.id}')">Clock In</button>
          <button onclick="clockOut('${app.id}')">Clock Out</button>
        </div>
      </div>
    `).join("") : `<p class="empty-state">Accepted shifts will appear here after a company approves you.</p>`;
  }

  if(typeof loadWorkerStatement === "function") loadWorkerStatement();
}

/* Make clockIn/clockOut work with archived accepted shifts */
function gysFindAcceptedShift(appId){
  const acceptedShifts = JSON.parse(localStorage.getItem("acceptedWorkerShifts") || "[]");
  const archived = gysGetArchivedApplications();
  const active = typeof getApplications === "function" ? getApplications() : [];

  return acceptedShifts.find(a => a.id === appId) ||
         archived.find(a => a.id === appId) ||
         active.find(a => a.id === appId);
}

function clockIn(appId){
  const app = gysFindAcceptedShift(appId);
  if(!app) return;

  const records = getWorkRecords();
  const existing = records.find(r => r.applicationId === appId && !r.clockOut);

  if(existing){
    alert("You are already clocked in for this shift.");
    return;
  }

  records.push({
    id: "REC-" + Date.now(),
    applicationId: app.id,
    position: app.title,
    date: typeof todayShort === "function" ? todayShort() : new Date().toLocaleDateString("en-IE"),
    workerName: app.workerName,
    company: app.company,
    rate: Number(app.pay),
    expectedHours: Number(app.hours),
    clockIn: new Date().toISOString(),
    clockOut: null,
    hoursWorked: 0,
    amount: 0,
    paymentDate: typeof getNextThursday === "function" ? getNextThursday() : "Thursday",
    status: "In progress"
  });

  saveWorkRecords(records);
  alert("Clock in completed. Have a great shift.");
  loadWorkerHub();
}

function clockOut(appId){
  const records = getWorkRecords();
  const record = records.find(r => r.applicationId === appId && !r.clockOut);

  if(!record){
    alert("No active clock-in found for this shift.");
    return;
  }

  const now = new Date();
  const start = new Date(record.clockIn);
  const actualHours = Math.max((now - start) / 36e5, 0.25);
  const professionalHours = Math.min(Math.max(actualHours, record.expectedHours), record.expectedHours);

  record.clockOut = now.toISOString();
  record.hoursWorked = Number(professionalHours.toFixed(2));
  record.amount = Number((record.hoursWorked * record.rate).toFixed(2));
  record.status = "Completed - pending Thursday payment";

  saveWorkRecords(records);

  /* Remove completed accepted shift from reminder area, but keep payroll record */
  const acceptedShifts = JSON.parse(localStorage.getItem("acceptedWorkerShifts") || "[]")
    .filter(app => app.id !== appId);
  localStorage.setItem("acceptedWorkerShifts", JSON.stringify(acceptedShifts));

  if(typeof gysGo === "function"){
    gysGo("workerEarnings");
  }else{
    window.location.href = "../worker/earnings.html";
  }
}

document.addEventListener("DOMContentLoaded", function(){
  renderJobs();
  renderLiveJobs();
});



/* =========================================
   PRESENTATION FLOW PATCH
   - Company accepted shift disappears from Live Shifts immediately.
   - Recently Posted badge is shown only during first 24 hours.
   - The shift stays live after 24h unless accepted/filled.
========================================= */

function gysRecentlyWindowMs(){
  return 24 * 60 * 60 * 1000;
}

function gysIsRecentlyPosted(job){
  if(!job || !job.createdAt) return false;
  const created = new Date(job.createdAt).getTime();
  if(Number.isNaN(created)) return false;
  return (Date.now() - created) < gysRecentlyWindowMs();
}

function gysGetRecentlyPostedJobs(){
  /* Kept with the old name so existing code still works.
     It returns company-posted shifts, but the Recently badge is calculated separately. */
  return JSON.parse(localStorage.getItem("demoJobs") || "[]");
}

function gysSaveRecentlyPostedJobs(jobsToSave){
  localStorage.setItem("demoJobs", JSON.stringify(jobsToSave || []));
}

function gysGetAllLiveShifts(){
  const companyPostedJobs = gysGetRecentlyPostedJobs()
    .filter(job => typeof gysIsShiftAvailable === "function" ? gysIsShiftAvailable(job) : true)
    .map(job => ({
      ...job,
      recentlyPosted: gysIsRecentlyPosted(job),
      demoLive: true
    }));

  const baseJobs = Array.isArray(jobs)
    ? jobs.filter(job => typeof gysIsShiftAvailable === "function" ? gysIsShiftAvailable(job) : true)
    : [];

  return [...companyPostedJobs, ...baseJobs];
}

function gysMarkShiftFilled(shiftId){
  if(!shiftId) return;

  const filled = typeof gysGetFilledShiftIds === "function"
    ? gysGetFilledShiftIds()
    : JSON.parse(localStorage.getItem("filledShiftIds") || "[]");

  if(!filled.includes(shiftId)){
    filled.push(shiftId);
    localStorage.setItem("filledShiftIds", JSON.stringify(filled));
  }

  const accepted = JSON.parse(localStorage.getItem("acceptedShiftIds") || "[]");
  if(!accepted.includes(shiftId)){
    accepted.push(shiftId);
    localStorage.setItem("acceptedShiftIds", JSON.stringify(accepted));
  }
}

function approveApplication(appId){
  let applications = getApplications();
  const app = applications.find(a => a.id === appId);

  if(!app) return;

  app.status = "Accepted by company";
  app.approvedAt = new Date().toISOString();

  /* This is the important line: once accepted, the shift ID is blocked from Live Shifts immediately. */
  gysMarkShiftFilled(app.shiftId || app.id);

  if(typeof gysArchiveApplication === "function"){
    gysArchiveApplication(app);
  }

  applications = applications.filter(item => item.id !== app.id);
  applications = applications.filter(item => {
    if(!app.shiftId || !item.shiftId) return true;
    return item.shiftId !== app.shiftId;
  });

  saveApplications(applications);

  const acceptedShifts = JSON.parse(localStorage.getItem("acceptedWorkerShifts") || "[]");
  if(!acceptedShifts.some(item => item.id === app.id)){
    acceptedShifts.unshift(app);
    localStorage.setItem("acceptedWorkerShifts", JSON.stringify(acceptedShifts));
  }

  const notifications = JSON.parse(localStorage.getItem("workerNotifications") || "[]");
  notifications.unshift({
    id: "NOT-" + Date.now(),
    title: "You got the shift",
    message: `${app.company} accepted you for ${app.title}. Your shift is confirmed. The public listing has been removed from Live Shifts.`,
    applicationId: app.id,
    createdAt: new Date().toISOString(),
    unread: true,
    type: "accepted"
  });
  localStorage.setItem("workerNotifications", JSON.stringify(notifications));

  alert(`${app.workerName} has been accepted. The shift has been removed from Live Shifts immediately.`);

  if(typeof loadCompanyReview === "function") loadCompanyReview();
  if(typeof renderJobs === "function") renderJobs();
  if(typeof renderLiveJobs === "function") renderLiveJobs();
}


/* =========================================
   GOOGLE MAPS ROUTE PATCH
   - Company adds a full Dublin address when posting a shift.
   - Worker can open a Google Maps route from shift details.
   - No layout colours/order are changed.
========================================= */

function gysNormaliseDublinAddress(rawLocation, rawAddress){
  const address = (rawAddress || "").trim();
  const location = (rawLocation || "").trim();
  const base = address || location;

  if(!base) return "Dublin, Ireland";
  if(base.toLowerCase().includes("dublin")) return base;
  return base + ", Dublin, Ireland";
}

function postShift(){
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

  if(!currentUser || (currentUser.role !== "company" && currentUser.type !== "company")){
    alert("Company access only.");
    if(typeof gysGo === "function"){
      gysGo("companyLogin");
    }else{
      window.location.href = "company.html";
    }
    return;
  }

  const title = document.getElementById("shiftTitle")?.value.trim();
  const location = document.getElementById("shiftLocation")?.value.trim();
  const addressInput = document.getElementById("shiftAddress")?.value.trim();
  const pay = document.getElementById("shiftPay")?.value.trim();
  const hours = document.getElementById("shiftHours")?.value.trim();

  if(!title || !location || !pay || !hours){
    alert("Please complete the shift title, location, pay and duration.");
    return;
  }

  const fullAddress = gysNormaliseDublinAddress(location, addressInput);

  const newJob = {
    id: "SHIFT-" + Date.now(),
    title,
    company: currentUser.name,
    companyEmail: currentUser.email,
    location,
    address: fullAddress,
    mapsQuery: fullAddress,
    pay,
    hours,
    time: "Live shift",
    sector: currentUser.industry || "Flexible work",
    description: "Company-posted shift available now through GetYourShift.",
    requirements: "Reliability, availability and professional attitude required.",
    createdAt: new Date().toISOString(),
    recentlyPosted: true,
    demoLive: true
  };

  const demoJobs = JSON.parse(localStorage.getItem("demoJobs") || "[]");
  demoJobs.unshift(newJob);
  localStorage.setItem("demoJobs", JSON.stringify(demoJobs));

  const companyJobs = JSON.parse(localStorage.getItem("companyJobs") || "[]");
  companyJobs.unshift(newJob);
  localStorage.setItem("companyJobs", JSON.stringify(companyJobs));

  alert("Shift published successfully. It is now at the top of Live Shifts.");

  if(typeof gysGo === "function"){
    gysGo("companyApplications");
  }else{
    window.location.href = "applications.html";
  }
}

function loadShiftDetails(){
  const data = localStorage.getItem("selectedShift");

  if(!data){
    if(typeof gysGo === "function"){
      gysGo("shifts");
    }else{
      window.location.href = "shifts.html";
    }
    return;
  }

  const job = JSON.parse(data);
  const fullAddress = gysNormaliseDublinAddress(job.location, job.address || job.mapsQuery);

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if(el) el.innerText = value || "";
  };

  setText("shiftTitle", job.title);
  setText("shiftCompany", job.company);
  setText("shiftLocation", job.location);
  setText("shiftAddress", fullAddress);
  setText("shiftPay", "€" + job.pay + "/hr");
  setText("shiftHours", job.hours + " hours");
  setText("shiftTime", job.time || "Live shift");
  setText("shiftSector", job.sector || "Flexible work");
  setText("shiftDescription", job.description || "This shift is available now through GetYourShift.");
  setText("shiftRequirements", job.requirements || "Reliability and availability are required.");

  if(typeof gysRenderCompanyTrustOnShift === "function"){
    gysRenderCompanyTrustOnShift(job);
  }

  const mapsButton = document.getElementById("mapsButton");
  if(mapsButton){
    mapsButton.innerText = "Check route on Google Maps";
    mapsButton.onclick = function(){
      const destination = encodeURIComponent(fullAddress);

      if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(
          function(position){
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            window.open(`https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${destination}&travelmode=transit`, "_blank");
          },
          function(){
            window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=transit`, "_blank");
          },
          { enableHighAccuracy:true, timeout:8000, maximumAge:0 }
        );
      }else{
        window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=transit`, "_blank");
      }
    };
  }

  const confirmButton = document.getElementById("confirmInterestButton");
  if(confirmButton && typeof confirmShiftInterest === "function"){
    confirmButton.onclick = confirmShiftInterest;
  }
}


/* =========================================
   GETYOURSHIFT - ROLE SEPARATION + SHIFT TIME PATCH
   - Company cannot browse/apply for Live Shifts.
   - Worker does not see company login/company-only navigation while logged in.
   - Company enters start/end time; system calculates total hours.
========================================= */

function gysSafeJson(value){
  try { return JSON.parse(value); } catch(e){ return value; }
}

function gysCurrentSessionRole(){
  const currentUser = gysSafeJson(localStorage.getItem("currentUser"));

  if(currentUser && typeof currentUser === "object"){
    if(currentUser.role) return String(currentUser.role).toLowerCase();
    if(currentUser.type) return String(currentUser.type).toLowerCase();
  }

  if(localStorage.getItem("currentUserRole")) return localStorage.getItem("currentUserRole").toLowerCase();
  if(localStorage.getItem("userRole")) return localStorage.getItem("userRole").toLowerCase();
  if(localStorage.getItem("companyLoggedIn") === "true") return "company";
  if(localStorage.getItem("workerLoggedIn") === "true") return "worker";

  return "";
}

function gysIsCompanySession(){
  return gysCurrentSessionRole() === "company";
}

function gysIsWorkerSession(){
  return gysCurrentSessionRole() === "worker";
}

function gysCurrentCompanyName(){
  const currentUser = gysSafeJson(localStorage.getItem("currentUser"));
  if(currentUser && typeof currentUser === "object"){
    return currentUser.name || currentUser.companyName || currentUser.email || "Company";
  }
  return localStorage.getItem("currentCompany") || localStorage.getItem("companyName") || "Company";
}

function gysCurrentCompanyEmail(){
  const currentUser = gysSafeJson(localStorage.getItem("currentUser"));
  if(currentUser && typeof currentUser === "object"){
    return currentUser.email || "";
  }
  return localStorage.getItem("currentCompanyEmail") || "";
}

function gysFormatShiftDateTime(value){
  if(!value) return "";
  const date = new Date(value);
  if(Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-IE", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function gysCalculateShiftHours(shiftDate, startValue, endValue){
  const start = new Date(shiftDate + "T" + startValue);
  const end = new Date(shiftDate + "T" + endValue);

  if(Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start){
    return 0;
  }

  return Math.round(((end - start) / 36e5) * 100) / 100;
}

function gysBuildShiftTime(shiftDate, startValue, endValue){
  if(!shiftDate || !startValue || !endValue) return "Live shift";
  return `${shiftDate} | ${startValue} - ${endValue}`;
}

function gysRefreshShiftHoursPreview(){
  const shiftDate = document.getElementById("shiftDate")?.value;
  const startClock = document.getElementById("shiftStart")?.value;
  const endClock = document.getElementById("shiftEnd")?.value;
  const hoursInput = document.getElementById("shiftHours");
  const hours = gysCalculateShiftHours(shiftDate, startClock, endClock);

  if(hoursInput){
    hoursInput.value = hours ? hours : "";
  }
}

document.addEventListener("DOMContentLoaded", function(){
  const start = document.getElementById("shiftStart");
  const end = document.getElementById("shiftEnd");
  if(start) start.addEventListener("change", gysRefreshShiftHoursPreview);
  if(end) end.addEventListener("change", gysRefreshShiftHoursPreview);
});

function gysApplyRoleVisibility(){
  const role = gysCurrentSessionRole();
  if(!role) return;

  document.querySelectorAll("header nav a, #gysLoginBox a, .login-box-menu a").forEach(link => {
    const text = (link.innerText || "").toLowerCase();
    const href = (link.getAttribute("href") || "").toLowerCase();

    if(role === "worker"){
      if(text.includes("company") || text.includes("employer") || href.includes("/company/") || href.includes("company-")){
        link.style.display = "none";
      }
    }

    if(role === "company"){
      if(text.includes("worker") || text.includes("find shifts") || href.includes("/worker/") || href.includes("shifts.html")){
        link.style.display = "none";
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", gysApplyRoleVisibility);

function gysRenderCompanyOnlyLiveShiftMessage(){
  const grid = document.getElementById("jobsGrid") || document.getElementById("jobs");
  if(!grid || !gysIsCompanySession()) return true;

  grid.innerHTML = `
    <div class="job-card">
      <h3>Company area active</h3>
      <div class="job-info">
        <p>🏢 You are logged in as ${gysCurrentCompanyName()}.</p>
        <p>Companies cannot apply for worker shifts.</p>
        <p>Use your company tools to post shifts and review applicants.</p>
      </div>
      <button class="apply-btn" onclick="gysGo('companyPostShift')">Post a Shift</button>
      <button class="secondary-btn" onclick="gysGo('companyApplications')">Review Applications</button>
    </div>
  `;
  return false;
}

function renderJobs(){
  if(gysRenderCompanyOnlyLiveShiftMessage() === false) return;

  const grid = document.getElementById("jobsGrid") || document.getElementById("jobs");
  if(!grid) return;

  const allLiveShifts = typeof gysGetAllLiveShifts === "function" ? gysGetAllLiveShifts() : (Array.isArray(jobs) ? jobs : []);
  grid.innerHTML = "";

  allLiveShifts.forEach((job, index) => {
    const card = document.createElement("div");
    card.className = "job-card";
    if(job.demoLive) card.classList.add("demo-live-card");

    const recentlyBadge = job.recentlyPosted ? `<span class="live-badge">Recently Posted</span>` : "";
    const timeText = job.time || (job.startTime && job.endTime ? gysBuildShiftTime(job.startTime, job.endTime) : "Live shift");

    card.innerHTML = `
      ${recentlyBadge}
      <h3>${job.title}</h3>
      <div class="job-info">
        <p>🏢 ${job.company}</p>
        <p>📍 ${job.location}</p>
        <p>🕒 ${timeText}</p>
        <p>💶 €${job.pay}/hr</p>
        <p>⏱️ ${job.hours} hours</p>
      </div>
      <button class="apply-btn" onclick="viewShift(${index})">Apply Now</button>
    `;

    grid.appendChild(card);
  });
}

function renderLiveJobs(){
  const liveJobs = document.getElementById("liveJobs");
  if(!liveJobs) return;

  if(gysIsCompanySession()){
    liveJobs.innerHTML = `
      <div class="mini-job">
        <div>
          <strong>Company tools</strong>
          <p>Post shifts and review applicants from your dashboard.</p>
        </div>
      </div>
    `;
    return;
  }

  const allLiveShifts = typeof gysGetAllLiveShifts === "function" ? gysGetAllLiveShifts() : (Array.isArray(jobs) ? jobs : []);
  liveJobs.innerHTML = "";

  allLiveShifts.slice(0, 4).forEach((job, index) => {
    const mini = document.createElement("div");
    mini.className = "mini-job clickable-job";
    mini.innerHTML = `
      <div>
        <h4>${job.title}</h4>
        <small>📍 ${job.location}</small>
      </div>
      <div class="price">€${job.pay}/hr</div>
    `;
    mini.onclick = () => viewShift(index);
    liveJobs.appendChild(mini);
  });
}

function viewShift(index){
  if(gysIsCompanySession()){
    alert("Company accounts cannot apply for shifts. Please use the company dashboard to post shifts and review candidates.");
    if(typeof gysGo === "function") gysGo("companyApplications");
    return;
  }

  const allLiveShifts = typeof gysGetAllLiveShifts === "function" ? gysGetAllLiveShifts() : (Array.isArray(jobs) ? jobs : []);
  const job = allLiveShifts[index];

  if(!job){
    alert("Shift not found. Please refresh the page and try again.");
    return;
  }

  localStorage.setItem("selectedShift", JSON.stringify(job));

  if(typeof isWorkerLoggedIn === "function" ? isWorkerLoggedIn() : gysIsWorkerSession()){
    if(typeof gysGo === "function") gysGo("workerShiftDetails");
    else window.location.href = "../worker/shift-details.html";
  }else{
    if(typeof gysSetRedirect === "function") gysSetRedirect("workerShiftDetails");
    else localStorage.setItem("redirectAfterLogin", "../worker/shift-details.html");

    if(typeof gysGo === "function") gysGo("workerLogin");
    else window.location.href = "../worker/login.html";
  }
}

function postShift(){
  if(!gysIsCompanySession()){
    alert("Company access only.");
    if(typeof gysGo === "function") gysGo("companyLogin");
    else window.location.href = "login.html";
    return;
  }

  const title = document.getElementById("shiftTitle")?.value.trim();
  const location = document.getElementById("shiftLocation")?.value.trim();
  const addressInput = document.getElementById("shiftAddress")?.value.trim();
  const pay = document.getElementById("shiftPay")?.value.trim();
  const startTime = document.getElementById("shiftStart")?.value;
  const endTime = document.getElementById("shiftEnd")?.value;
  const hours = gysCalculateShiftHours(startTime, endTime);

  if(!title || !location || !pay || !startTime || !endTime || !hours){
    alert("Please complete the title, location, pay, start time and end time. End time must be after start time.");
    return;
  }

  const fullAddress = typeof gysNormaliseDublinAddress === "function"
    ? gysNormaliseDublinAddress(location, addressInput)
    : ((addressInput || location || "Dublin") + (String(addressInput || location).toLowerCase().includes("dublin") ? "" : ", Dublin, Ireland"));

  const newJob = {
    id: "SHIFT-" + Date.now(),
    title,
    company: gysCurrentCompanyName(),
    companyEmail: gysCurrentCompanyEmail(),
    location,
    address: fullAddress,
    mapsQuery: fullAddress,
    pay: Number(pay).toFixed(2),
    hours,
    shiftDate,
    startTime: shiftDate + "T" + startClock,
    endTime: shiftDate + "T" + endClock,
    time: gysBuildShiftTime(shiftDate, startClock, endClock),
    sector: "Flexible work",
    description: "Company-posted shift available through GetYourShift.",
    requirements: "Reliability, availability and professional attitude required.",
    createdAt: new Date().toISOString(),
    recentlyPosted: true,
    demoLive: true
  };

  const demoJobs = JSON.parse(localStorage.getItem("demoJobs") || "[]");
  demoJobs.unshift(newJob);
  localStorage.setItem("demoJobs", JSON.stringify(demoJobs));

  const companyJobs = JSON.parse(localStorage.getItem("companyJobs") || "[]");
  companyJobs.unshift(newJob);
  localStorage.setItem("companyJobs", JSON.stringify(companyJobs));

  alert("Shift published successfully. It is now at the top of Live Shifts.");
  if(typeof gysGo === "function") gysGo("companyApplications");
  else window.location.href = "applications.html";
}

function loadShiftDetails(){
  if(gysIsCompanySession()){
    alert("Company accounts cannot apply for shifts. Company users can only post shifts and review applicants.");
    if(typeof gysGo === "function") gysGo("companyApplications");
    return;
  }

  const data = localStorage.getItem("selectedShift");
  if(!data){
    if(typeof gysGo === "function") gysGo("shifts");
    else window.location.href = "../public/shifts.html";
    return;
  }

  const job = JSON.parse(data);
  const fullAddress = typeof gysNormaliseDublinAddress === "function"
    ? gysNormaliseDublinAddress(job.location, job.address || job.mapsQuery)
    : (job.address || job.mapsQuery || job.location || "Dublin, Ireland");

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if(el) el.innerText = value || "";
  };

  const timeText = job.time || (job.startTime && job.endTime ? gysBuildShiftTime(job.startTime, job.endTime) : "Live shift");

  setText("shiftTitle", job.title);
  setText("shiftCompany", job.company);
  setText("shiftLocation", job.location);
  setText("shiftAddress", fullAddress);
  setText("shiftPay", "€" + job.pay + "/hr");
  setText("shiftHours", job.hours + " hours total");
  setText("shiftTime", timeText);
  setText("shiftSector", job.sector || "Flexible work");
  setText("shiftDescription", job.description || "This shift is available through GetYourShift.");
  setText("shiftRequirements", job.requirements || "Reliability and availability are required.");

  if(typeof gysRenderCompanyTrustOnShift === "function"){
    gysRenderCompanyTrustOnShift(job);
  }

  const mapsButton = document.getElementById("mapsButton");
  if(mapsButton){
    mapsButton.innerText = "Check route on Google Maps";
    mapsButton.onclick = function(){
      const destination = encodeURIComponent(fullAddress);
      if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(
          function(position){
            window.open(`https://www.google.com/maps/dir/?api=1&origin=${position.coords.latitude},${position.coords.longitude}&destination=${destination}&travelmode=transit`, "_blank");
          },
          function(){
            window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=transit`, "_blank");
          },
          { enableHighAccuracy:true, timeout:8000, maximumAge:0 }
        );
      }else{
        window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=transit`, "_blank");
      }
    };
  }

  const confirmButton = document.getElementById("confirmInterestButton");
  if(confirmButton){
    confirmButton.style.display = gysIsWorkerSession() ? "" : "none";
    if(typeof confirmShiftInterest === "function") confirmButton.onclick = confirmShiftInterest;
  }
}

document.addEventListener("DOMContentLoaded", function(){
  gysApplyRoleVisibility();
  renderJobs();
  renderLiveJobs();
});


/* =========================================
   GETYOURSHIFT - COMPANY OWN SHIFT STATUS PATCH
   Company sees its own posted shifts: Open, Filled, Completed / Payment due.
   Also fixes one-day shift date + decimal pay posting.
========================================= */

function gysCompanyPostedJobs(){
  const email = (typeof gysCurrentCompanyEmail === "function" ? gysCurrentCompanyEmail() : localStorage.getItem("currentCompanyEmail") || "").toLowerCase();
  const name = (typeof gysCurrentCompanyName === "function" ? gysCurrentCompanyName() : localStorage.getItem("currentCompany") || localStorage.getItem("companyName") || "").toLowerCase();
  const jobsList = JSON.parse(localStorage.getItem("demoJobs") || "[]");

  return jobsList.filter(job => {
    const jobEmail = (job.companyEmail || "").toLowerCase();
    const jobCompany = (job.company || "").toLowerCase();
    return (email && jobEmail === email) || (name && jobCompany === name);
  });
}

function gysFindAcceptedApplicationForShift(shiftId){
  const active = typeof getApplications === "function" ? getApplications() : [];
  const archived = typeof gysGetArchivedApplications === "function" ? gysGetArchivedApplications() : JSON.parse(localStorage.getItem("archivedApplications") || "[]");
  const accepted = JSON.parse(localStorage.getItem("acceptedWorkerShifts") || "[]");
  const all = [...active, ...archived, ...accepted];

  return all.find(app => app.shiftId === shiftId && app.status === "Accepted by company") ||
         accepted.find(app => app.shiftId === shiftId);
}

function gysCompanyShiftStatus(job){
  const acceptedApp = gysFindAcceptedApplicationForShift(job.id);
  const records = typeof getWorkRecords === "function" ? getWorkRecords() : JSON.parse(localStorage.getItem("workRecords") || "[]");
  const record = acceptedApp ? records.find(r => r.applicationId === acceptedApp.id) : null;

  if(record && record.clockOut){
    return {
      label: "Completed · payment due",
      detail: `${record.workerName} completed this shift. Amount due: ${typeof euro === "function" ? euro(record.amount) : "€" + Number(record.amount || 0).toFixed(2)}.`,
      className: "accepted"
    };
  }

  if(record && !record.clockOut){
    return {
      label: "In progress",
      detail: `${record.workerName} has clocked in. Waiting for clock out.`,
      className: "review"
    };
  }

  if(acceptedApp){
    return {
      label: "Filled / closed",
      detail: `${acceptedApp.workerName} was accepted. This shift is no longer visible in Live Shifts.`,
      className: "accepted"
    };
  }

  return {
    label: "Open",
    detail: "This shift is live and workers can still apply.",
    className: "review"
  };
}

function loadCompanyShiftStatus(){
  const list = document.getElementById("companyShiftStatusList");
  if(!list) return;

  const postedJobs = gysCompanyPostedJobs();

  list.innerHTML = postedJobs.length ? postedJobs.map(job => {
    const status = gysCompanyShiftStatus(job);
    const totalEstimate = Number(job.pay || 0) * Number(job.hours || 0);

    return `
      <article class="review-card trust-review-card">
        <div>
          <span class="live-badge ${status.className}">${status.label}</span>
          <h3>${job.title}</h3>
          <p>${job.company} · ${job.location}</p>
          <p>${job.time || "Live shift"}</p>
          <p>Estimated shift value: ${typeof euro === "function" ? euro(totalEstimate) : "€" + totalEstimate.toFixed(2)}</p>
        </div>

        <div class="candidate-score trust-score-box">
          <strong>${typeof euro === "function" ? euro(job.pay) : "€" + Number(job.pay || 0).toFixed(2)}/hr</strong>
          <span>${job.hours} hours</span>
          <small>${status.detail}</small>
        </div>
      </article>
    `;
  }).join("") : `<p class="empty-state">No shifts posted by this company yet. When you post a shift, it will appear here.</p>`;
}

function postShift(){
  if(typeof gysIsCompanySession === "function" && !gysIsCompanySession()){
    alert("Company access only.");
    if(typeof gysGo === "function") gysGo("companyLogin");
    else window.location.href = "login.html";
    return;
  }

  const title = document.getElementById("shiftTitle")?.value.trim();
  const location = document.getElementById("shiftLocation")?.value.trim();
  const addressInput = document.getElementById("shiftAddress")?.value.trim();
  const pay = document.getElementById("shiftPay")?.value.trim();
  const shiftDate = document.getElementById("shiftDate")?.value;
  const startClock = document.getElementById("shiftStart")?.value;
  const endClock = document.getElementById("shiftEnd")?.value;
  const hours = gysCalculateShiftHours(shiftDate, startClock, endClock);

  if(!title || !location || !pay || !shiftDate || !startClock || !endClock || !hours){
    alert("Please complete the title, location, pay, shift date, start time and end time. End time must be after start time.");
    return;
  }

  const fullAddress = typeof gysNormaliseDublinAddress === "function"
    ? gysNormaliseDublinAddress(location, addressInput)
    : ((addressInput || location || "Dublin") + (String(addressInput || location).toLowerCase().includes("dublin") ? "" : ", Dublin, Ireland"));

  const companyName = typeof gysCurrentCompanyName === "function" ? gysCurrentCompanyName() : (localStorage.getItem("currentCompany") || localStorage.getItem("companyName") || "Company");
  const companyEmail = typeof gysCurrentCompanyEmail === "function" ? gysCurrentCompanyEmail() : (localStorage.getItem("currentCompanyEmail") || "");

  const newJob = {
    id: "SHIFT-" + Date.now(),
    title,
    company: companyName,
    companyEmail,
    location,
    address: fullAddress,
    mapsQuery: fullAddress,
    pay: Number(pay).toFixed(2),
    hours,
    shiftDate,
    startTime: shiftDate + "T" + startClock,
    endTime: shiftDate + "T" + endClock,
    time: gysBuildShiftTime(shiftDate, startClock, endClock),
    sector: "Flexible work",
    description: "Company-posted shift available through GetYourShift.",
    requirements: "Reliability, availability and professional attitude required.",
    createdAt: new Date().toISOString(),
    recentlyPosted: true,
    demoLive: true
  };

  const demoJobs = JSON.parse(localStorage.getItem("demoJobs") || "[]");
  demoJobs.unshift(newJob);
  localStorage.setItem("demoJobs", JSON.stringify(demoJobs));

  const companyJobs = JSON.parse(localStorage.getItem("companyJobs") || "[]");
  companyJobs.unshift(newJob);
  localStorage.setItem("companyJobs", JSON.stringify(companyJobs));

  alert("Shift published successfully. It is now visible in your company dashboard and at the top of Live Shifts.");
  if(typeof gysGo === "function") gysGo("companyApplications");
  else window.location.href = "applications.html";
}

const gysPreviousLoadCompanyReview = typeof loadCompanyReview === "function" ? loadCompanyReview : null;
function loadCompanyReview(){
  if(gysPreviousLoadCompanyReview){
    gysPreviousLoadCompanyReview();
  }
  loadCompanyShiftStatus();
}

document.addEventListener("DOMContentLoaded", function(){
  gysRefreshShiftHoursPreview();
  loadCompanyShiftStatus();
});


/* =========================================
   GETYOURSHIFT - FINAL APPLICATION NOTIFICATION FIX
   Robust company inbox + worker acceptance/decline notifications.
   Keeps existing design and only fixes the flow.
========================================= */

function gysFinalSafeJson(value, fallback){
  try { return value ? JSON.parse(value) : fallback; } catch(e){ return fallback; }
}

function gysFinalNormalise(value){
  return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function gysFinalGetCurrentUser(){
  const user = gysFinalSafeJson(localStorage.getItem("currentUser"), null);
  return user && typeof user === "object" ? user : null;
}

function gysFinalCurrentCompany(){
  const user = gysFinalGetCurrentUser();
  const companies = gysFinalSafeJson(localStorage.getItem("demoCompanies"), [])
    .concat(gysFinalSafeJson(localStorage.getItem("companies"), []));

  const savedEmail = localStorage.getItem("currentCompanyEmail") || (user && user.email) || "";
  const savedName = localStorage.getItem("currentCompany") || localStorage.getItem("companyName") || (user && (user.name || user.companyName)) || "";

  const found = companies.find(c =>
    (savedEmail && gysFinalNormalise(c.email) === gysFinalNormalise(savedEmail)) ||
    (savedName && gysFinalNormalise(c.name || c.companyName) === gysFinalNormalise(savedName))
  );

  return {
    name: (found && (found.name || found.companyName)) || savedName || "Company",
    email: (found && found.email) || savedEmail || "",
    contact: (found && found.contact) || "Hiring Manager"
  };
}

function gysFinalCurrentWorker(){
  const user = gysFinalGetCurrentUser();
  const workers = gysFinalSafeJson(localStorage.getItem("workers"), []);
  const savedEmail = localStorage.getItem("currentWorker") || (user && user.email) || "";
  const savedName = localStorage.getItem("workerName") || localStorage.getItem("currentUserName") || (user && user.name) || "";

  const found = workers.find(w =>
    (savedEmail && gysFinalNormalise(w.email) === gysFinalNormalise(savedEmail)) ||
    (savedName && gysFinalNormalise(w.name) === gysFinalNormalise(savedName))
  );

  const profile = (typeof gysCurrentWorkerProfile === "function") ? gysCurrentWorkerProfile() : {};

  return {
    name: (found && found.name) || savedName || profile.name || "Worker",
    email: (found && found.email) || savedEmail || profile.email || "worker@getyourshift.ie",
    skills: (found && found.skills) || profile.skills || "Reliable, punctual and available for flexible shifts",
    reputation: profile.reputation || 100,
    rating: profile.rating || 5,
    completedShifts: profile.completedShifts || 0,
    newcomer: profile.newcomer !== false
  };
}

function gysFinalFindJobForApplication(job){
  const allJobs = gysFinalSafeJson(localStorage.getItem("demoJobs"), [])
    .concat(Array.isArray(jobs) ? jobs : []);

  return allJobs.find(item =>
    (job.id && item.id === job.id) ||
    (gysFinalNormalise(item.title) === gysFinalNormalise(job.title) &&
     gysFinalNormalise(item.company) === gysFinalNormalise(job.company) &&
     gysFinalNormalise(item.location) === gysFinalNormalise(job.location))
  ) || job;
}

function gysFinalBelongsToCurrentCompany(app){
  const company = gysFinalCurrentCompany();
  const companyEmail = gysFinalNormalise(company.email);
  const companyName = gysFinalNormalise(company.name);
  const appEmail = gysFinalNormalise(app.companyEmail);
  const appName = gysFinalNormalise(app.company);

  const postedJobs = gysFinalSafeJson(localStorage.getItem("demoJobs"), []);
  const ownsShift = postedJobs.some(job =>
    job.id === app.shiftId && (
      (companyEmail && gysFinalNormalise(job.companyEmail) === companyEmail) ||
      (companyName && gysFinalNormalise(job.company) === companyName)
    )
  );

  return ownsShift ||
    (companyEmail && appEmail && appEmail === companyEmail) ||
    (companyName && appName && appName === companyName) ||
    (!appEmail && companyName && appName === companyName);
}

function gysFinalGetNotifications(){
  return gysFinalSafeJson(localStorage.getItem("workerNotifications"), []);
}

function gysFinalSaveNotifications(items){
  localStorage.setItem("workerNotifications", JSON.stringify(items));
}

function gysFinalPushWorkerNotification(app, type, title, message){
  const notifications = gysFinalGetNotifications();
  notifications.unshift({
    id: "NOT-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
    type,
    title,
    message,
    applicationId: app.id,
    shiftId: app.shiftId,
    workerEmail: app.workerEmail || "",
    workerName: app.workerName || "Worker",
    company: app.company,
    createdAt: new Date().toISOString(),
    unread: true
  });
  gysFinalSaveNotifications(notifications);
}

function gysFinalGetAgreementReceipts(){
  return gysFinalSafeJson(localStorage.getItem("agreementReceipts"), []);
}

function gysFinalSaveAgreementReceipts(items){
  localStorage.setItem("agreementReceipts", JSON.stringify(items));
}

function gysFinalCreateAgreementReceipt(app){
  const receipts = gysFinalGetAgreementReceipts();
  const existing = receipts.find(r => r.applicationId === app.id);
  if(existing) return existing;

  const receipt = {
    id: "AGR-" + Date.now(),
    applicationId: app.id,
    shiftId: app.shiftId,
    title: app.title,
    company: app.company,
    companyEmail: app.companyEmail,
    workerName: app.workerName,
    workerEmail: app.workerEmail,
    location: app.location,
    time: app.time,
    pay: Number(app.pay || 0),
    hours: Number(app.hours || 0),
    estimatedValue: Number(app.pay || 0) * Number(app.hours || 0),
    createdAt: new Date().toISOString(),
    status: "Agreement confirmed"
  };

  receipts.unshift(receipt);
  gysFinalSaveAgreementReceipts(receipts);
  return receipt;
}

function confirmShiftInterest(){
  const data = localStorage.getItem("selectedShift");
  if(!data){
    alert("No shift selected.");
    return;
  }

  const selectedJob = JSON.parse(data);
  const job = gysFinalFindJobForApplication(selectedJob);
  const acceptedIds = (typeof gysGetAcceptedShiftIds === "function") ? gysGetAcceptedShiftIds() : gysFinalSafeJson(localStorage.getItem("acceptedShiftIds"), []);

  if(job.id && acceptedIds.includes(job.id)){
    alert("This shift has already been filled. Please choose another live shift.");
    window.location.href = "shifts.html";
    return;
  }

  const worker = gysFinalCurrentWorker();

  const sure = confirm(
    "Send your profile for company review?\n\n" +
    job.title + " at " + job.company + "\n" +
    "Your current reputation: " + (worker.reputation || 100) + "%\n\n" +
    "The company will accept or decline from the company portal."
  );

  if(!sure) return;

  const applications = (typeof getApplications === "function") ? getApplications() : gysFinalSafeJson(localStorage.getItem("applications"), []);
  const duplicate = applications.find(app =>
    app.shiftId === job.id &&
    gysFinalNormalise(app.workerEmail) === gysFinalNormalise(worker.email) &&
    app.status === "Under company review"
  );

  if(duplicate){
    localStorage.setItem("latestApplicationId", duplicate.id);
    alert("Your application is already waiting for company review.");
    window.location.href = "./dashboard.html";
  return;
}

  const application = {
    id: "APP-" + Date.now(),
    shiftId: job.id || ("SHIFT-" + Date.now()),
    title: job.title,
    company: job.company,
    companyEmail: job.companyEmail || "",
    companyContact: job.companyContact || "Hiring Manager",
    sector: job.sector || "Flexible work",
    location: job.location,
    address: job.address || job.mapsQuery || job.location,
    pay: Number(job.pay || 0),
    hours: Number(job.hours || 0),
    time: job.time || "Live shift",
    workerName: worker.name,
    workerEmail: worker.email,
    workerSkills: worker.skills,
    workerReputation: worker.reputation || 100,
    workerRating: worker.rating || 5,
    workerStars: (typeof gysStars === "function") ? gysStars(worker.reputation || 100) : "★★★★★",
    workerCompletedShifts: worker.completedShifts || 0,
    workerNewcomer: worker.newcomer !== false,
    status: "Under company review",
    createdAt: new Date().toISOString(),
    approvedAt: null
  };

  applications.push(application);
  if(typeof saveApplications === "function") saveApplications(applications);
  else localStorage.setItem("applications", JSON.stringify(applications));

  localStorage.setItem("latestApplicationId", application.id);

  alert("Application sent successfully. The company will review your profile and notify you soon.");
  window.location.href = "./dashboard.html";
}

function loadCompanyReview(){
  const reviewList = document.getElementById("companyReviewList");
  const company = gysFinalCurrentCompany();
  const allApplications = ((typeof getApplications === "function") ? getApplications() : gysFinalSafeJson(localStorage.getItem("applications"), []));
  const applications = allApplications
    .filter(app => app.status === "Under company review")
    .filter(gysFinalBelongsToCurrentCompany)
    .slice()
    .reverse();

  if(reviewList){
    reviewList.innerHTML = applications.length ? applications.map(app => `
      <article class="review-card trust-review-card">
        <div>
          <span class="live-badge review">NEW APPLICATION</span>
          <h3>${app.workerName}</h3>
          <p>${app.title} · ${app.company}</p>
          <p>${app.time || "Live shift"} · ${app.location || "Dublin"}</p>
          <div class="review-comments">
            <div class="review-comment soft">
              <strong>Skills</strong>
              <span>${app.workerSkills || "Reliable, punctual and available for flexible shifts"}</span>
            </div>
            <div class="review-comment soft">
              <strong>Application status</strong>
              <span>Waiting for ${company.name} to accept or decline.</span>
            </div>
          </div>
        </div>

        <div class="candidate-score trust-score-box">
          <span class="trust-badge ${app.workerNewcomer ? "newcomer" : "verified"}">
            ${app.workerNewcomer ? "New worker" : "Trusted worker"}
          </span>
          <strong>${app.workerReputation || 100}%</strong>
          <span>${app.workerStars || "★★★★★"}</span>
          <small>${app.workerCompletedShifts || 0} completed shifts · ${app.workerRating || 5}/5 rating</small>
        </div>

        <div class="review-actions">
          <button onclick="approveApplication('${app.id}')">Accept worker</button>
          <button onclick="declineApplication('${app.id}')">Decline</button>
        </div>
      </article>
    `).join("") : `<p class="empty-state">No worker applications waiting for review.</p>`;
  }

  if(typeof loadCompanyShiftStatus === "function") loadCompanyShiftStatus();
}

function approveApplication(appId){
  let applications = (typeof getApplications === "function") ? getApplications() : gysFinalSafeJson(localStorage.getItem("applications"), []);
  const app = applications.find(a => a.id === appId);
  if(!app) return;

  app.status = "Accepted by company";
  app.approvedAt = new Date().toISOString();

  if(typeof gysMarkShiftFilled === "function") gysMarkShiftFilled(app.shiftId);
  else {
    const ids = gysFinalSafeJson(localStorage.getItem("acceptedShiftIds"), []);
    if(app.shiftId && !ids.includes(app.shiftId)) ids.push(app.shiftId);
    localStorage.setItem("acceptedShiftIds", JSON.stringify(ids));
  }

  const receipt = gysFinalCreateAgreementReceipt(app);

  const acceptedShifts = gysFinalSafeJson(localStorage.getItem("acceptedWorkerShifts"), []);
  if(!acceptedShifts.some(item => item.id === app.id)){
    acceptedShifts.unshift({...app, agreementReceiptId: receipt.id});
    localStorage.setItem("acceptedWorkerShifts", JSON.stringify(acceptedShifts));
  }

  const archived = (typeof gysGetArchivedApplications === "function") ? gysGetArchivedApplications() : gysFinalSafeJson(localStorage.getItem("archivedApplications"), []);
  if(!archived.some(item => item.id === app.id)){
    archived.unshift({...app, agreementReceiptId: receipt.id});
    if(typeof gysSaveArchivedApplications === "function") gysSaveArchivedApplications(archived);
    else localStorage.setItem("archivedApplications", JSON.stringify(archived));
  }

  const declinedSameShift = applications.filter(item => item.id !== app.id && item.shiftId === app.shiftId && item.status === "Under company review");
  declinedSameShift.forEach(item => {
    item.status = "Declined by company";
    item.declinedAt = new Date().toISOString();
    gysFinalPushWorkerNotification(
      item,
      "declined",
      "Application update",
      `${item.company} selected another worker for ${item.title}. Thank you for applying — more shifts are available.`
    );
  });

  applications = applications.filter(item => item.id !== app.id && !(item.shiftId === app.shiftId && item.status === "Declined by company"));
  if(typeof saveApplications === "function") saveApplications(applications);
  else localStorage.setItem("applications", JSON.stringify(applications));

  gysFinalPushWorkerNotification(
    app,
    "accepted",
    "Great news — you were accepted",
    `${app.company} accepted you for ${app.title}. Your agreement receipt is ready and the shift is now confirmed.`
  );

  alert(`Agreement confirmed. ${app.workerName} was accepted for ${app.title}. The worker has been notified and the shift is now closed.`);
  loadCompanyReview();
}

function declineApplication(appId){
  let applications = (typeof getApplications === "function") ? getApplications() : gysFinalSafeJson(localStorage.getItem("applications"), []);
  const app = applications.find(a => a.id === appId);
  if(!app) return;

  app.status = "Declined by company";
  app.declinedAt = new Date().toISOString();

  gysFinalPushWorkerNotification(
    app,
    "declined",
    "Application update",
    `${app.company} could not confirm you for ${app.title} this time. Thank you for applying — keep checking new shifts.`
  );

  applications = applications.filter(item => item.id !== app.id);
  if(typeof saveApplications === "function") saveApplications(applications);
  else localStorage.setItem("applications", JSON.stringify(applications));

  alert(`${app.workerName} was declined politely. The worker notification is ready.`);
  loadCompanyReview();
}

function loadShiftConfirmation(){
  const applications = (typeof getApplications === "function") ? getApplications() : gysFinalSafeJson(localStorage.getItem("applications"), []);
  const latestId = localStorage.getItem("latestApplicationId");
  const app = applications.find(a => a.id === latestId) || applications[applications.length - 1];

  if(!app) return;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if(el) el.innerText = value || "";
  };

  setText("confirmedTitle", app.title);
  setText("confirmedCompany", app.company);
  setText("confirmedLocation", app.location);
  setText("confirmedTime", app.time);
  setText("confirmedStatus", app.status);
  setText("companyReviewNote", `${app.company} has received your application. They can now review your skills, reputation and profile before accepting or declining.`);
}

function loadWorkerHub(){
  const worker = gysFinalCurrentWorker();
  const records = (typeof getWorkRecords === "function") ? getWorkRecords() : gysFinalSafeJson(localStorage.getItem("workRecords"), []);
  const applications = (typeof getApplications === "function") ? getApplications() : gysFinalSafeJson(localStorage.getItem("applications"), []);
  const acceptedShifts = gysFinalSafeJson(localStorage.getItem("acceptedWorkerShifts"), []);
  const notifications = gysFinalGetNotifications().filter(note =>
    !note.workerEmail ||
    gysFinalNormalise(note.workerEmail) === gysFinalNormalise(worker.email) ||
    gysFinalNormalise(note.workerName) === gysFinalNormalise(worker.name)
  );
  const receipts = gysFinalGetAgreementReceipts();

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if(el) el.innerText = value;
  };

  setText("workerProfileName", worker.name);
  setText("workerReputation", (worker.reputation || 100) + "%");
  setText("workerCompleted", worker.completedShifts || 0);
  if(typeof getNextThursday === "function") setText("nextPayment", getNextThursday());
  const totalMonth = records.reduce((sum, r) => sum + Number(r.amount || 0), 0);
  setText("monthPaid", (typeof euro === "function") ? euro(totalMonth) : "€" + totalMonth.toFixed(2));

  const notificationsBox = document.getElementById("workerNotifications");
  if(notificationsBox){
    notificationsBox.innerHTML = notifications.length ? notifications.map(note => `
      <div class="workflow-row">
        <div>
          <strong>${note.title}</strong>
          <span>${note.message}</span>
        </div>
        <em>${note.type === "accepted" ? "Accepted" : "Update"}</em>
      </div>
    `).join("") : `<p class="empty-state">No notifications yet.</p>`;
  }

  const pending = applications.filter(app =>
    app.status === "Under company review" &&
    gysFinalNormalise(app.workerEmail) === gysFinalNormalise(worker.email)
  );

  const pendingList = document.getElementById("pendingApplications");
  if(pendingList){
    pendingList.innerHTML = pending.length ? pending.map(app => `
      <div class="workflow-row">
        <div>
          <strong>${app.title}</strong>
          <span>${app.company} · ${app.time}</span>
        </div>
        <em>${app.status}</em>
      </div>
    `).join("") : `<p class="empty-state">No applications under review right now.</p>`;
  }

  const approved = acceptedShifts.filter(app =>
    !app.workerEmail ||
    gysFinalNormalise(app.workerEmail) === gysFinalNormalise(worker.email) ||
    gysFinalNormalise(app.workerName) === gysFinalNormalise(worker.name)
  );

  const approvedList = document.getElementById("approvedShifts");
  if(approvedList){
    approvedList.innerHTML = approved.length ? approved.map(app => {
      const receipt = receipts.find(r => r.applicationId === app.id);
      const record = records.find(r => r.applicationId === app.id);
      const paidText = record && record.clockOut
        ? `Payment receipt generated: ${(typeof euro === "function") ? euro(record.amount) : "€" + Number(record.amount || 0).toFixed(2)} · expected ${record.paymentDate || ((typeof getNextThursday === "function") ? getNextThursday() : "next payroll")}`
        : `Agreement receipt: ${receipt ? receipt.id : "confirmed"}`;

      return `
        <div class="accepted-card">
          <div>
            <span class="live-badge accepted">ACCEPTED</span>
            <h3>${app.title}</h3>
            <p>${app.company} · ${app.location}</p>
            <p>${app.time} · ${(typeof euro === "function") ? euro(app.pay) : "€" + Number(app.pay || 0).toFixed(2)}/hr</p>
            <p><strong>${paidText}</strong></p>
          </div>
          <div class="clock-actions">
            <button onclick="clockIn('${app.id}')">Clock In</button>
            <button onclick="clockOut('${app.id}')">Clock Out</button>
          </div>
        </div>
      `;
    }).join("") : `<p class="empty-state">When a company accepts you, your shift reminder will appear here.</p>`;
  }

  if(typeof loadWorkerStatement === "function") loadWorkerStatement();
}

function gysCompanyShiftStatus(job){
  const receipts = gysFinalGetAgreementReceipts();
  const accepted = gysFinalSafeJson(localStorage.getItem("acceptedWorkerShifts"), []);
  const records = (typeof getWorkRecords === "function") ? getWorkRecords() : gysFinalSafeJson(localStorage.getItem("workRecords"), []);
  const waitingApps = ((typeof getApplications === "function") ? getApplications() : gysFinalSafeJson(localStorage.getItem("applications"), []))
    .filter(app => app.shiftId === job.id && app.status === "Under company review");
  const acceptedApp = accepted.find(app => app.shiftId === job.id) || receipts.find(r => r.shiftId === job.id);
  const record = acceptedApp ? records.find(r => r.applicationId === acceptedApp.applicationId || r.applicationId === acceptedApp.id) : null;

  if(record && record.clockOut){
    return {label:"Completed · payment due", className:"accepted", detail:`Payment due: ${(typeof euro === "function") ? euro(record.amount) : "€" + Number(record.amount || 0).toFixed(2)}`};
  }
  if(record && !record.clockOut){
    return {label:"In progress", className:"review", detail:`${record.workerName || "Worker"} has clocked in. Waiting for clock out.`};
  }
  if(acceptedApp){
    return {label:"Filled / closed", className:"accepted", detail:`Agreement confirmed with ${acceptedApp.workerName || "worker"}. Waiting for clock in.`};
  }
  if(waitingApps.length){
    return {label:`Open · ${waitingApps.length} application${waitingApps.length > 1 ? "s" : ""}`, className:"review", detail:"Review the incoming application below."};
  }
  return {label:"Open", className:"", detail:"This shift is live and workers can still apply."};
}

function loadCompanyShiftStatus(){
  const list = document.getElementById("companyShiftStatusList");
  if(!list) return;

  const company = gysFinalCurrentCompany();
  const jobsList = gysFinalSafeJson(localStorage.getItem("demoJobs"), []);
  const jobsForCompany = jobsList.filter(job =>
    (company.email && gysFinalNormalise(job.companyEmail) === gysFinalNormalise(company.email)) ||
    (company.name && gysFinalNormalise(job.company) === gysFinalNormalise(company.name))
  );

  list.innerHTML = jobsForCompany.length ? jobsForCompany.map(job => {
    const status = gysCompanyShiftStatus(job);
    const totalEstimate = Number(job.pay || 0) * Number(job.hours || 0);
    return `
      <article class="review-card trust-review-card">
        <div>
          <span class="live-badge ${status.className}">${status.label}</span>
          <h3>${job.title}</h3>
          <p>${job.company} · ${job.location}</p>
          <p>${job.time || "Live shift"}</p>
          <p>Estimated shift value: ${(typeof euro === "function") ? euro(totalEstimate) : "€" + totalEstimate.toFixed(2)}</p>
        </div>
        <div class="candidate-score trust-score-box">
          <strong>${(typeof euro === "function") ? euro(job.pay) : "€" + Number(job.pay || 0).toFixed(2)}/hr</strong>
          <span>${job.hours} hours</span>
          <small>${status.detail}</small>
        </div>
      </article>
    `;
  }).join("") : `<p class="empty-state">No shifts posted by this company yet. When you post a shift, it will appear here.</p>`;
}

document.addEventListener("DOMContentLoaded", function(){
  if(document.getElementById("companyReviewList") || document.getElementById("companyShiftStatusList")){
    loadCompanyReview();
  }
  if(document.getElementById("workerNotifications") || document.getElementById("pendingApplications") || document.getElementById("approvedShifts")){
    loadWorkerHub();
  }
});


/* =========================================
   GETYOURSHIFT - FINAL NAV CLEANUP
   Removes redundant public nav links from the top menu.
========================================= */

function gysCleanPublicNavLinks(){
  document.querySelectorAll("header a, nav a").forEach(function(link){
    const label = (link.textContent || "").trim().toLowerCase();

    if(label === "workers" || label === "companies" || label === "dashboard"){
      link.remove();
    }
  });
}

document.addEventListener("DOMContentLoaded", gysCleanPublicNavLinks);



/* =========================================
   GETYOURSHIFT - WORKER SEARCH + CLICKABLE LIVE CARDS POLISH
   - Search box filters live shifts by title, company, location, sector.
   - Right-side Available Now cards use the same live data as Live Shifts.
   - Clicking any visible shift opens worker/shift-details.html.
   - Keeps company-posted shifts at the top.
========================================= */

let gysWorkerSearchTerm = "";

function gysWorkerSafeJson(value, fallback){
  try { return value ? JSON.parse(value) : fallback; } catch(e){ return fallback; }
}

function gysWorkerAvailableShifts(){
  let live = [];

  if(typeof gysGetAllLiveShifts === "function"){
    live = gysGetAllLiveShifts();
  }else if(typeof getAllLiveJobs === "function"){
    live = getAllLiveJobs();
  }else{
    const companyJobs = gysWorkerSafeJson(localStorage.getItem("demoJobs"), []);
    live = [...companyJobs, ...(Array.isArray(jobs) ? jobs : [])];
  }

  const filled = [
    ...gysWorkerSafeJson(localStorage.getItem("filledShiftIds"), []),
    ...gysWorkerSafeJson(localStorage.getItem("acceptedShiftIds"), [])
  ];

  return live.filter(job => job && !filled.includes(job.id));
}

function gysWorkerFilteredShifts(){
  const term = String(gysWorkerSearchTerm || "").trim().toLowerCase();
  const all = gysWorkerAvailableShifts();

  if(!term || term === "all"){
    return all;
  }

  return all.filter(job => {
    const searchable = [
      job.title,
      job.company,
      job.location,
      job.address,
      job.sector,
      job.description,
      job.requirements,
      job.time
    ].join(" ").toLowerCase();

    return searchable.includes(term);
  });
}

function gysWorkerGoToShift(job){
  if(!job){
    alert("Shift not found. Please refresh and try again.");
    return;
  }

  localStorage.setItem("selectedShift", JSON.stringify(job));

  const path = window.location.pathname.toLowerCase();

  if(typeof gysGo === "function"){
    gysGo("workerShiftDetails");
    return;
  }

  if(path.includes("/worker/")){
    window.location.href = "shift-details.html";
  }else{
    window.location.href = "../worker/shift-details.html";
  }
}

/* Override final viewShift so every card uses the filtered live list */
function viewShift(index){
  const list = gysWorkerFilteredShifts();
  const job = list[index];

  if(!job){
    alert("This shift is no longer available.");
    renderJobs();
    renderLiveJobs();
    return;
  }

  gysWorkerGoToShift(job);
}

function renderJobs(){
  const grid = document.getElementById("jobsGrid") || document.getElementById("jobs");
  if(!grid) return;

  if(typeof gysRenderCompanyOnlyLiveShiftMessage === "function" && gysRenderCompanyOnlyLiveShiftMessage() === false){
    return;
  }

  const list = gysWorkerFilteredShifts();
  grid.innerHTML = "";

  if(!list.length){
    grid.innerHTML = `<p class="empty-state">No live shifts matched your search. Try another keyword or location.</p>`;
    return;
  }

  list.forEach((job, index) => {
    const card = document.createElement("div");
    card.className = "job-card clickable-job";
    card.style.cursor = "pointer";

    if(job.recentlyPosted || job.demoLive || (typeof gysIsRecentlyPosted === "function" && gysIsRecentlyPosted(job))){
      card.classList.add("recently-posted-card");
    }

    card.innerHTML = `
      ${(job.recentlyPosted || job.demoLive || (typeof gysIsRecentlyPosted === "function" && gysIsRecentlyPosted(job))) ? `<span class="recently-posted-badge">Recently Posted · ${typeof gysFormatPostedTime === "function" ? gysFormatPostedTime(job) : "Live now"}</span>` : ""}
      <h3>${job.title}</h3>
      <div class="job-info">
        <p>🏢 ${job.company || "Verified company"}</p>
        <p>📍 ${job.location || job.address || "Dublin"}</p>
        <p>💶 €${Number(job.pay || 0).toFixed(2)}/hr</p>
        <p>⏱️ ${job.hours || "Flexible"} hours</p>
        ${job.time ? `<p>🕒 ${job.time}</p>` : ""}
      </div>
      <button class="apply-btn" type="button">View / Apply</button>
    `;

    card.addEventListener("click", function(){
      viewShift(index);
    });

    const button = card.querySelector("button");
    if(button){
      button.addEventListener("click", function(event){
        event.stopPropagation();
        viewShift(index);
      });
    }

    grid.appendChild(card);
  });
}

function renderLiveJobs(){
  const liveJobs = document.getElementById("liveJobs");
  if(!liveJobs) return;

  const list = gysWorkerFilteredShifts();
  liveJobs.innerHTML = "";

  if(!list.length){
    liveJobs.innerHTML = `<p class="empty-state">No shifts found.</p>`;
    return;
  }

  list.slice(0,4).forEach((job,index) => {
    const mini = document.createElement("div");
    mini.className = "mini-job clickable-job";
    mini.style.cursor = "pointer";

    if(job.recentlyPosted || job.demoLive || (typeof gysIsRecentlyPosted === "function" && gysIsRecentlyPosted(job))){
      mini.classList.add("recently-posted-mini");
    }

    mini.innerHTML = `
      <div>
        ${(job.recentlyPosted || job.demoLive || (typeof gysIsRecentlyPosted === "function" && gysIsRecentlyPosted(job))) ? `<span class="mini-badge">Recently Posted</span>` : ""}
        <h4>${job.title}</h4>
        <small>📍 ${job.location || job.address || "Dublin"}</small>
        ${job.time ? `<small>${job.time}</small>` : ""}
      </div>
      <div class="price">€${Number(job.pay || 0).toFixed(2)}/hr</div>
    `;

    mini.addEventListener("click", function(){
      viewShift(index);
    });

    liveJobs.appendChild(mini);
  });
}

function gysBindWorkerSearch(){
  const searchInput =
    document.getElementById("jobSearch") ||
    document.getElementById("searchInput") ||
    document.querySelector('input[placeholder*="Job"]') ||
    document.querySelector('input[placeholder*="keyword"]') ||
    document.querySelector('input[type="search"]');

  const locationSelect =
    document.getElementById("locationFilter") ||
    document.querySelector("select");

  const searchButton =
    document.getElementById("searchButton") ||
    Array.from(document.querySelectorAll("button")).find(btn =>
      (btn.textContent || "").trim().toLowerCase() === "search"
    );

  function runSearch(event){
    if(event) event.preventDefault();

    const keyword = searchInput ? searchInput.value : "";
    const location = locationSelect ? locationSelect.value : "";
    const combined = [keyword, location && location.toLowerCase() !== "all dublin" ? location : ""]
      .filter(Boolean)
      .join(" ");

    gysWorkerSearchTerm = combined.trim();

    renderJobs();
    renderLiveJobs();

    const results = document.getElementById("jobsGrid") || document.getElementById("jobs");
    if(results){
      results.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if(searchButton){
    searchButton.type = "button";
    searchButton.onclick = runSearch;
  }

  if(searchInput){
    searchInput.addEventListener("keydown", function(event){
      if(event.key === "Enter"){
        runSearch(event);
      }
    });
  }

  if(locationSelect){
    locationSelect.addEventListener("change", runSearch);
  }

  document.querySelectorAll("button, a").forEach(el => {
    const label = (el.textContent || "").trim();
    const labelLower = label.toLowerCase();

    if(["all", "dublin city", "hospitality", "retail", "warehouse"].includes(labelLower)){
      el.addEventListener("click", function(event){
        event.preventDefault();
        gysWorkerSearchTerm = labelLower === "all" ? "" : label;
        if(searchInput) searchInput.value = labelLower === "all" ? "" : label;
        renderJobs();
        renderLiveJobs();
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", function(){
  gysBindWorkerSearch();
  renderJobs();
  renderLiveJobs();
});
