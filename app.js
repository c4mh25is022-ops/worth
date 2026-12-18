
"use strict";

/*
  MEDIQUEUE - DEMONSTRATION WEBSITE

  Appointment data is stored in this browser's localStorage.
  The demo does not connect to hospital appointment systems.
*/

const doctors = [
  // MYSURU - JSS HOSPITAL
  {
    id: 1,
    name: "Dr. Kanthraj G. R.",
    qualification: "MBBS, MD",
    role: "Professor and Head of Department",
    city: "Mysuru",
    facility: "JSS Hospital",
    type: "Hospital",
    profile: "https://jsshospital.in/doctors/dr-kanthraj-g-r/",
    department: "https://jsshospital.in/specialities/dermatology-venereology-leprosy/",
    interests: "Psoriasis, pigmentary disorders and contact dermatitis."
  },
  {
    id: 2,
    name: "Dr. Veeranna S",
    qualification: "MBBS, MD",
    role: "Professor",
    city: "Mysuru",
    facility: "JSS Hospital",
    type: "Hospital",
    profile: "https://jsshospital.in/doctors/dr-veeranna-s/",
    department: "https://jsshospital.in/specialities/dermatology-venereology-leprosy/",
    interests: "Clinical dermatology and dermatopathology."
  },
  {
    id: 3,
    name: "Dr. Ashwini P. K.",
    qualification: "MBBS, MD, FRGUHS",
    role: "Associate Professor",
    city: "Mysuru",
    facility: "JSS Hospital",
    type: "Hospital",
    profile: "https://jsshospital.in/doctors/dr-ashwini-p-k/",
    department: "https://jsshospital.in/specialities/dermatology-venereology-leprosy/",
    interests: "Clinical dermatology and dermatosurgery."
  },
  {
    id: 4,
    name: "Dr. Ranugha P. S. S.",
    qualification: "MD (DVL), DNB (DVL)",
    role: "Assistant Professor",
    city: "Mysuru",
    facility: "JSS Hospital",
    type: "Hospital",
    profile: "",
    department: "https://jsshospital.in/specialities/dermatology-venereology-leprosy/",
    interests: "See hospital department profile."
  },
  {
    id: 5,
    name: "Dr. Chethana S. G.",
    qualification: "MBBS, MD",
    role: "Assistant Professor",
    city: "Mysuru",
    facility: "JSS Hospital",
    type: "Hospital",
    profile: "",
    department: "https://jsshospital.in/specialities/dermatology-venereology-leprosy/",
    interests: "See hospital department profile."
  },
  {
    id: 6,
    name: "Dr. Vinutha Rangappa",
    qualification: "MBBS, MD (DVL)",
    role: "Assistant Professor",
    city: "Mysuru",
    facility: "JSS Hospital",
    type: "Hospital",
    profile: "",
    department: "https://jsshospital.in/specialities/dermatology-venereology-leprosy/",
    interests: "See hospital department profile."
  },
  {
    id: 7,
    name: "Dr. Ashwini S",
    qualification: "MBBS, MD",
    role: "Senior Resident",
    city: "Mysuru",
    facility: "JSS Hospital",
    type: "Hospital",
    profile: "https://jsshospital.in/doctors/dr-ashwini-s/",
    department: "https://jsshospital.in/specialities/dermatology-venereology-leprosy/",
    interests: "Clinical and aesthetic dermatology."
  },
  {
    id: 8,
    name: "Dr. Srilakshmi N",
    qualification: "MBBS, MD DVL, DNB",
    role: "Senior Resident",
    city: "Mysuru",
    facility: "JSS Hospital",
    type: "Hospital",
    profile: "",
    department: "https://jsshospital.in/specialities/dermatology-venereology-leprosy/",
    interests: "See hospital department profile."
  },

  // MYSURU - MANIPAL HOSPITAL
  {
    id: 9,
    name: "Dr. Ravi S",
    qualification: "MBBS, DDVL",
    role: "Consultant Dermatology and Cosmetology",
    city: "Mysuru",
    facility: "Manipal Hospital Mysuru",
    type: "Hospital",
    profile: "https://www.manipalhospitals.com/mysore/doctors/dr-ravi-s-consultant-dermatology-and-cosmetology/",
    department: "https://www.manipalhospitals.com/mysore/",
    interests: "Hospital profile lists acne, acne scars, hair loss, melasma and psoriasis."
  },

  // BENGALURU - MANIPAL OLD AIRPORT ROAD
  {
    id: 10,
    name: "Dr. Sachith Abraham",
    qualification: "MBBS, MD",
    role: "HOD and Consultant",
    city: "Bengaluru",
    facility: "Manipal Hospital Old Airport Road",
    type: "Hospital",
    profile: "https://www.manipalhospitals.com/oldairportroad/doctors/dr-sachith-abraham-consultant-dermatology/",
    department: "https://www.manipalhospitals.com/oldairportroad/specialities/dermatology/",
    interests: "Dermatology, laser treatments and pigmentation."
  },
  {
    id: 11,
    name: "Dr. Aruna Kumar",
    qualification: "See hospital directory",
    role: "Consultant",
    city: "Bengaluru",
    facility: "Manipal Hospital Old Airport Road",
    type: "Hospital",
    profile: "",
    department: "https://www.manipalhospitals.com/oldairportroad/specialities/dermatology/",
    interests: "Listed in the hospital Dermatology department."
  },
  {
    id: 12,
    name: "Dr. Kanchan Topgi",
    qualification: "See hospital directory",
    role: "Consultant, Aesthetic Dermatology",
    city: "Bengaluru",
    facility: "Manipal Hospital Old Airport Road",
    type: "Hospital",
    profile: "",
    department: "https://www.manipalhospitals.com/oldairportroad/specialities/dermatology/",
    interests: "Aesthetic dermatology."
  },
  {
    id: 13,
    name: "Dr. Manasa Hegde",
    qualification: "See hospital directory",
    role: "Associate Consultant",
    city: "Bengaluru",
    facility: "Manipal Hospital Old Airport Road",
    type: "Hospital",
    profile: "",
    department: "https://www.manipalhospitals.com/oldairportroad/specialities/dermatology/",
    interests: "Listed in the hospital Dermatology department."
  },
  {
    id: 14,
    name: "Dr. Mukesh Ramnane",
    qualification: "MBBS, DVD, MD Skin and STD",
    role: "Consultant",
    city: "Bengaluru",
    facility: "Manipal Hospital Old Airport Road",
    type: "Hospital",
    profile: "https://www.manipalhospitals.com/oldairportroad/doctors/dr-mukesh-ramnane-consultant-dermatology/",
    department: "https://www.manipalhospitals.com/oldairportroad/specialities/dermatology/",
    interests: "See hospital profile for further details."
  },
  {
    id: 15,
    name: "Dr. Mukta Sachdev",
    qualification: "MBBS, MD, DPD (UK), DD (UK), FCD (USA)",
    role: "Consultant",
    city: "Bengaluru",
    facility: "Manipal Hospital Old Airport Road",
    type: "Hospital",
    profile: "https://www.manipalhospitals.com/oldairportroad/doctors/dr-mukta-sachdev-consultant-dermatology/",
    department: "https://www.manipalhospitals.com/oldairportroad/specialities/dermatology/",
    interests: "See hospital profile for further details."
  },
  {
    id: 16,
    name: "Dr. Ninon Patrao",
    qualification: "See hospital directory",
    role: "Consultant",
    city: "Bengaluru",
    facility: "Manipal Hospital Old Airport Road",
    type: "Hospital",
    profile: "https://www.manipalhospitals.com/oldairportroad/doctors/dr-ninon-patrao-dermatology/",
    department: "https://www.manipalhospitals.com/oldairportroad/specialities/dermatology/",
    interests: "Hospital profile includes hair loss and other dermatology services."
  },

  // BENGALURU - MANIPAL HEBBAL
  {
    id: 17,
    name: "Dr. Aradhana Sood",
    qualification: "See hospital directory",
    role: "Consultant Dermatology and Cosmetology",
    city: "Bengaluru",
    facility: "Manipal Hospital Hebbal",
    type: "Hospital",
    profile: "",
    department: "https://www.manipalhospitals.com/hebbal/specialities/dermatology/",
    interests: "Listed in the hospital Dermatology department."
  },
  {
    id: 18,
    name: "Dr. Kiran Kumar Kattishettar",
    qualification: "See hospital directory",
    role: "Consultant Dermatologist",
    city: "Bengaluru",
    facility: "Manipal Hospital Hebbal",
    type: "Hospital",
    profile: "",
    department: "https://www.manipalhospitals.com/hebbal/specialities/dermatology/",
    interests: "Listed in the hospital Dermatology department."
  },
  {
    id: 19,
    name: "Dr. Kisalay Saurav Jha",
    qualification: "See hospital directory",
    role: "Consultant Dermatology and Cosmetology",
    city: "Bengaluru",
    facility: "Manipal Hospital Hebbal",
    type: "Hospital",
    profile: "",
    department: "https://www.manipalhospitals.com/hebbal/specialities/dermatology/",
    interests: "Listed in the hospital Dermatology department."
  },
  {
    id: 20,
    name: "Dr. Priyadarshini M",
    qualification: "See hospital directory",
    role: "Consultant Dermatologist",
    city: "Bengaluru",
    facility: "Manipal Hospital Hebbal",
    type: "Hospital",
    profile: "",
    department: "https://www.manipalhospitals.com/hebbal/specialities/dermatology/",
    interests: "Listed in the hospital Dermatology department."
  },
  {
    id: 21,
    name: "Dr. Tejaswini Acharya",
    qualification: "See hospital directory",
    role: "Consultant Dermatology",
    city: "Bengaluru",
    facility: "Manipal Hospital Hebbal",
    type: "Hospital",
    profile: "",
    department: "https://www.manipalhospitals.com/hebbal/specialities/dermatology/",
    interests: "Listed in the hospital Dermatology department."
  },

  // BENGALURU - MANIPAL JAYANAGAR
  {
    id: 22,
    name: "Dr. Anupama M.P.",
    qualification: "MBBS, MD, DNB Dermatology",
    role: "Dermatologist",
    city: "Bengaluru",
    facility: "Manipal Clinic Jayanagar",
    type: "Clinic",
    profile: "",
    department: "https://www.manipalhospitals.com/clinics-jayanagar/",
    interests: "Listed for Dermatology services at this clinic."
  },
  {
    id: 23,
    name: "Dr. Deepak Devakar",
    qualification: "MBBS, DDVL",
    role: "Dermatologist",
    city: "Bengaluru",
    facility: "Manipal Clinic Jayanagar",
    type: "Clinic",
    profile: "",
    department: "https://www.manipalhospitals.com/clinics-jayanagar/",
    interests: "Listed for Dermatology services at this clinic."
  },

  // MANDYA
  {
    id: 24,
    name: "Dr. Mohan Kumar",
    qualification: "MBBS, MD",
    role: "Consultant Dermatologist",
    city: "Mandya",
    facility: "DRM Multispeciality Hospital",
    type: "Hospital",
    profile: "https://www.drmmandya.com/doctors.php",
    department: "https://www.drmmandya.com/department.php?s=dermatology",
    interests: "The hospital Dermatology department covers skin, hair and nail concerns."
  },
  {
    id: 25,
    name: "Dr. Yogesh D",
    qualification: "MBBS, MD",
    role: "Professor and HOD",
    city: "Mandya",
    facility: "Adichunchanagiri Institute of Medical Sciences, B.G. Nagara",
    type: "Medical College",
    profile: "",
    department: "https://bgsaims.edu.in/nmc-staff-list-aims/faculty-department-of-dermatology/",
    interests: "Listed in the institute Dermatology faculty directory."
  },
  {
    id: 26,
    name: "Dr. Shradha Gurudev",
    qualification: "MBBS, MD, DNB",
    role: "Assistant Professor",
    city: "Mandya",
    facility: "Adichunchanagiri Institute of Medical Sciences, B.G. Nagara",
    type: "Medical College",
    profile: "",
    department: "https://bgsaims.edu.in/nmc-staff-list-aims/faculty-department-of-dermatology/",
    interests: "Listed in the institute Dermatology faculty directory."
  },
  {
    id: 27,
    name: "Dr. Umashankar N.P.",
    qualification: "MBBS, DVD",
    role: "Senior Resident",
    city: "Mandya",
    facility: "Adichunchanagiri Institute of Medical Sciences, B.G. Nagara",
    type: "Medical College",
    profile: "",
    department: "https://bgsaims.edu.in/nmc-staff-list-aims/faculty-department-of-dermatology/",
    interests: "Listed in the institute Dermatology faculty directory."
  },
  {
    id: 28,
    name: "Dr. Rahul H.V.",
    qualification: "MBBS, MD",
    role: "Senior Resident",
    city: "Mandya",
    facility: "Adichunchanagiri Institute of Medical Sciences, B.G. Nagara",
    type: "Medical College",
    profile: "",
    department: "https://bgsaims.edu.in/nmc-staff-list-aims/faculty-department-of-dermatology/",
    interests: "Listed in the institute Dermatology faculty directory."
  }
];

// A dermatologist may assess skin, hair and scalp concerns.
// This filter reflects the department's broad service category,
// not a claim that each doctor has a separate hair-specialist qualification.

const STORAGE_KEY = "mediqueue_demo_appointments_v1";

const cityFilter = document.getElementById("cityFilter");
const facilityFilter = document.getElementById("facilityFilter");
const typeFilter = document.getElementById("typeFilter");
const specialtyFilter = document.getElementById("specialtyFilter");
const searchInput = document.getElementById("searchInput");

const doctorList = document.getElementById("doctorList");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");
const emptyText = document.getElementById("emptyText");

const selectedDoctor = document.getElementById("selectedDoctor");
const selectedDoctorInfo = document.getElementById("selectedDoctorInfo");
const appointmentDate = document.getElementById("appointmentDate");
const slotList = document.getElementById("slotList");
const selectedTime = document.getElementById("selectedTime");

const bookingForm = document.getElementById("bookingForm");
const appointmentList = document.getElementById("appointmentList");

const profileModal = document.getElementById("profileModal");
const profileContent = document.getElementById("profileContent");

const confirmationModal = document.getElementById("confirmationModal");
const confirmationDetails = document.getElementById("confirmationDetails");

const demoTimes = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM"
];

// Safe text output for dynamically generated HTML
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function initials(name) {
  return name
    .replace(/^Dr\.\s*/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join("");
}

function getDoctor(id) {
  return doctors.find(doctor => doctor.id === Number(id));
}

function getAppointments() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch (error) {
    return [];
  }
}

function saveAppointments(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function getFacilityList() {
  return [...new Set(
    doctors
      .filter(doctor => !cityFilter.value || doctor.city === cityFilter.value)
      .filter(doctor => !typeFilter.value || doctor.type === typeFilter.value)
      .map(doctor => doctor.facility)
  )].sort();
}

function updateFacilityOptions() {
  const previous = facilityFilter.value;
  const facilities = getFacilityList();

  facilityFilter.innerHTML = '<option value="">All facilities</option>';

  facilities.forEach(facility => {
    const option = document.createElement("option");
    option.value = facility;
    option.textContent = facility;
    facilityFilter.appendChild(option);
  });

  if (facilities.includes(previous)) {
    facilityFilter.value = previous;
  }
}

function filteredDoctors() {
  const search = searchInput.value.trim().toLowerCase();

  return doctors.filter(doctor => {
    const searchable = [
      doctor.name,
      doctor.qualification,
      doctor.role,
      doctor.facility,
      doctor.city,
      doctor.type,
      doctor.interests
    ].join(" ").toLowerCase();

    const matchesSearch = searchable.includes(search);
    const matchesCity = !cityFilter.value || doctor.city === cityFilter.value;
    const matchesFacility =
      !facilityFilter.value || doctor.facility === facilityFilter.value;
    const matchesType = !typeFilter.value || doctor.type === typeFilter.value;

    // All listed doctors belong to dermatology departments.
    // Hair is a broad service category; confirm individual services with the facility.
    const matchesSpecialty =
      !specialtyFilter.value ||
      specialtyFilter.value === "Skin" ||
      specialtyFilter.value === "Hair";

    return matchesSearch && matchesCity &&
      matchesFacility && matchesType && matchesSpecialty;
  });
}

function renderDoctors() {
  const list = filteredDoctors();
  doctorList.innerHTML = "";

  resultCount.textContent = `${list.length} doctor listing(s) found`;

  if (list.length === 0) {
    doctorList.classList.add("hidden");
    emptyMessage.classList.remove("hidden");

    if (cityFilter.value === "Nanjangud") {
      emptyText.textContent =
        "No verified local dermatologist roster is currently listed for Nanjangud. Please check the facility directory or explore Mysuru listings separately.";
    } else {
      emptyText.textContent =
        "Try another city, hospital or search term.";
    }
    return;
  }

  doctorList.classList.remove("hidden");
  emptyMessage.classList.add("hidden");

  list.forEach(doctor => {
    const card = document.createElement("article");
    card.className = "doctor-card";

    card.innerHTML = `
      <div class="doctor-avatar">${escapeHTML(initials(doctor.name))}</div>
      <h3>${escapeHTML(doctor.name)}</h3>
      <p class="facility-name">${escapeHTML(doctor.facility)}</p>
      <p>${escapeHTML(doctor.city)} · ${escapeHTML(doctor.type)}</p>
      <p><strong>Qualification:</strong> ${escapeHTML(doctor.qualification)}</p>
      <p><strong>Position:</strong> ${escapeHTML(doctor.role)}</p>
      <div class="doctor-tags">
        <span class="tag">Dermatology</span>
        <span class="tag">Skin</span>
        <span class="tag">Hair / Scalp enquiries</span>
      </div>
      <div class="card-actions">
        <button type="button" class="profile-button"
          data-profile="${doctor.id}">View Profile</button>
        <button type="button" class="book-button"
          data-book="${doctor.id}">Book Demo</button>
      </div>
    `;

    doctorList.appendChild(card);
  });
}

function renderDoctorOptions() {
  selectedDoctor.innerHTML = '<option value="">Select a doctor</option>';

  doctors.forEach(doctor => {
    const option = document.createElement("option");
    option.value = doctor.id;
    option.textContent =
      `${doctor.name} — ${doctor.facility}, ${doctor.city}`;
    selectedDoctor.appendChild(option);
  });
}

function showDoctorInfo() {
  const doctor = getDoctor(selectedDoctor.value);

  if (!doctor) {
    selectedDoctorInfo.classList.add("hidden");
    selectedDoctorInfo.innerHTML = "";
    renderSlots();
    return;
  }

  selectedDoctorInfo.innerHTML = `
    <strong>${escapeHTML(doctor.name)}</strong><br>
    ${escapeHTML(doctor.facility)} · ${escapeHTML(doctor.city)}<br>
    <span class="small-muted">Sample booking only. Contact the facility to confirm.</span>
  `;

  selectedDoctorInfo.classList.remove("hidden");
  renderSlots();
}

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function renderSlots() {
  selectedTime.value = "";
  slotList.innerHTML = "";

  const doctor = getDoctor(selectedDoctor.value);
  const date = appointmentDate.value;

  if (!doctor || !date) {
    slotList.innerHTML =
      '<p class="small-muted">Select a doctor and date first.</p>';
    return;
  }

  const appointments = getAppointments();

  demoTimes.forEach(time => {
    const alreadyBooked = appointments.some(item =>
      item.doctorId === doctor.id &&
      item.date === date &&
      item.time === time &&
      item.status === "Demo request saved"
    );

    const button = document.createElement("button");
    button.type = "button";
    button.className = "slot-button";
    button.textContent = time;
    button.disabled = alreadyBooked;

    if (alreadyBooked) {
      button.title = "Already selected in this browser demo";
    }

    button.addEventListener("click", () => {
      document.querySelectorAll(".slot-button").forEach(slot => {
        slot.classList.remove("selected");
      });

      button.classList.add("selected");
      selectedTime.value = time;
    });

    slotList.appendChild(button);
  });
}

function openProfile(id) {
  const doctor = getDoctor(id);
  if (!doctor) return;

  const officialLink = doctor.profile || doctor.department;
  const linkLabel = doctor.profile
    ? "Open individual hospital profile ↗"
    : "Open hospital department directory ↗";

  profileContent.innerHTML = `
    <span class="eyebrow">DOCTOR DIRECTORY PROFILE</span>
    <div class="profile-heading">
      <div class="doctor-avatar">${escapeHTML(initials(doctor.name))}</div>
      <div>
        <h2 id="profileName">${escapeHTML(doctor.name)}</h2>
        <p class="small-muted">${escapeHTML(doctor.role)}</p>
      </div>
    </div>

    <div class="profile-details">
      <p><strong>Facility:</strong> ${escapeHTML(doctor.facility)}</p>
      <p><strong>Location:</strong> ${escapeHTML(doctor.city)}</p>
      <p><strong>Facility type:</strong> ${escapeHTML(doctor.type)}</p>
      <p><strong>Qualification:</strong> ${escapeHTML(doctor.qualification)}</p>
      <p><strong>Department:</strong> Dermatology</p>
      <p><strong>Published profile information:</strong> ${escapeHTML(doctor.interests)}</p>
      <p><strong>Hair and scalp services:</strong> Confirm the particular service with the hospital.</p>
      <p class="small-muted">Experience, consultation fee, current availability and doctor photographs are not displayed unless verified by the official facility.</p>
    </div>

    <a class="official-link" href="${officialLink}"
       target="_blank" rel="noopener noreferrer">${linkLabel}</a>

    <button class="button primary full-width" id="profileBookButton"
      type="button" style="margin-top:18px">Book Demo Appointment</button>
  `;

  profileModal.classList.remove("hidden");

  document.getElementById("profileBookButton").addEventListener("click", () => {
    closeProfile();
    selectDoctorForBooking(doctor.id);
  });
}

function closeProfile() {
  profileModal.classList.add("hidden");
}

function selectDoctorForBooking(id) {
  selectedDoctor.value = String(id);
  showDoctorInfo();
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

function createAppointmentId() {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return "MQ-" + Date.now().toString().slice(-7) + "-" + randomPart;
}

function openConfirmation(appointment) {
  confirmationDetails.innerHTML = `
    <div class="confirmation-details">
      <p><strong>Appointment reference:</strong> ${escapeHTML(appointment.id)}</p>
      <p><strong>Doctor:</strong> ${escapeHTML(appointment.doctorName)}</p>
      <p><strong>Facility:</strong> ${escapeHTML(appointment.facility)}</p>
      <p><strong>Patient:</strong> ${escapeHTML(appointment.patientName)}</p>
      <p><strong>Date:</strong> ${escapeHTML(appointment.date)}</p>
      <p><strong>Time:</strong> ${escapeHTML(appointment.time)}</p>
      <p><strong>Status:</strong> Demo request saved</p>
    </div>
  `;

  confirmationModal.classList.remove("hidden");
}

function renderAppointments() {
  const appointments = getAppointments();
  appointmentList.innerHTML = "";

  if (appointments.length === 0) {
    appointmentList.innerHTML = `
      <div class="empty-appointments">
        You have no saved demo appointments yet.
      </div>
    `;
    return;
  }

  appointments.slice().reverse().forEach(appointment => {
    const card = document.createElement("article");
    card.className = "appointment-card";

    const isActive = appointment.status === "Demo request saved";

    card.innerHTML = `
      <h3>${escapeHTML(appointment.doctorName)}</h3>
      <p><strong>Reference:</strong> ${escapeHTML(appointment.id)}</p>
      <p><strong>Facility:</strong> ${escapeHTML(appointment.facility)}</p>
      <p><strong>Location:</strong> ${escapeHTML(appointment.city)}</p>
      <p><strong>Patient:</strong> ${escapeHTML(appointment.patientName)}</p>
      <p><strong>Age:</strong> ${escapeHTML(appointment.age)}</p>
      <p><strong>Date:</strong> ${escapeHTML(appointment.date)}</p>
      <p><strong>Time:</strong> ${escapeHTML(appointment.time)}</p>
      <p><strong>Reason:</strong> ${escapeHTML(appointment.concern || "Not specified")}</p>
      <span class="status-label">${escapeHTML(appointment.status)}</span>
      ${isActive ? `
        <button class="cancel-button" type="button"
          data-cancel="${escapeHTML(appointment.id)}">Cancel Demo Request</button>
      ` : ""}
    `;

    appointmentList.appendChild(card);
  });
}

function cancelAppointment(id) {
  const confirmed = window.confirm(
    "Do you want to cancel this demo appointment request?"
  );

  if (!confirmed) return;

  const appointments = getAppointments();
  const updated = appointments.map(item => {
    if (item.id === id && item.status === "Demo request saved") {
      return { ...item, status: "Cancelled in demo" };
    }
    return item;
  });

  saveAppointments(updated);
  renderAppointments();
  renderSlots();
}

bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  const doctor = getDoctor(selectedDoctor.value);
  const name = document.getElementById("patientName").value.trim();
  const age = Number(document.getElementById("patientAge").value);
  const phone = document.getElementById("patientPhone").value.trim();
  const concern = document.getElementById("concern").value;
  const date = appointmentDate.value;
  const time = selectedTime.value;
  const consent = document.getElementById("demoConsent").checked;

  if (!doctor) {
    alert("Please select a doctor.");
    return;
  }

  if (name.length < 2 || !Number.isInteger(age) ||
      age < 1 || age > 120 || !/^[0-9]{10}$/.test(phone)) {
    alert("Please check the patient name, age and 10-digit phone number.");
    return;
  }

  if (!date || !time) {
    alert("Please select an appointment date and demo time slot.");
    return;
  }

  if (date < getLocalDateString()) {
    alert("Please choose today or a future date.");
    return;
  }

  if (!consent) {
    alert("Please confirm that you understand this is a demo.");
    return;
  }

  const appointments = getAppointments();

  const duplicate = appointments.some(item =>
    item.doctorId === doctor.id &&
    item.date === date &&
    item.time === time &&
    item.status === "Demo request saved"
  );

  if (duplicate) {
    alert("This demo slot has already been selected. Choose another time.");
    renderSlots();
    return;
  }

  const appointment = {
    id: createAppointmentId(),
    doctorId: doctor.id,
    doctorName: doctor.name,
    facility: doctor.facility,
    city: doctor.city,
    patientName: name,
    age: age,
    phone: phone,
    concern: concern,
    date: date,
    time: time,
    status: "Demo request saved",
    createdAt: new Date().toISOString()
  };

  appointments.push(appointment);

  try {
    saveAppointments(appointments);
  } catch (error) {
    alert("Unable to save the request in this browser. Storage may be full or disabled.");
    return;
  }

  bookingForm.reset();
  selectedDoctorInfo.classList.add("hidden");
  selectedTime.value = "";
  renderSlots();
  renderAppointments();
  showDoctorInfo();

  openConfirmation(appointment);
});

doctorList.addEventListener("click", event => {
  const profileButton = event.target.closest("[data-profile]");
  const bookButton = event.target.closest("[data-book]");

  if (profileButton) openProfile(profileButton.dataset.profile);
  if (bookButton) selectDoctorForBooking(bookButton.dataset.book);
});

appointmentList.addEventListener("click", event => {
  const cancelButton = event.target.closest("[data-cancel]");
  if (cancelButton) cancelAppointment(cancelButton.dataset.cancel);
});

cityFilter.addEventListener("change", () => {
  updateFacilityOptions();
  renderDoctors();
});

typeFilter.addEventListener("change", () => {
  updateFacilityOptions();
  renderDoctors();
});

facilityFilter.addEventListener("change", renderDoctors);
specialtyFilter.addEventListener("change", renderDoctors);
searchInput.addEventListener("input", renderDoctors);

selectedDoctor.addEventListener("change", showDoctorInfo);
appointmentDate.addEventListener("change", renderSlots);

document.getElementById("resetFilters").addEventListener("click", () => {
  cityFilter.value = "";
  typeFilter.value = "";
  specialtyFilter.value = "";
  searchInput.value = "";
  updateFacilityOptions();
  facilityFilter.value = "";
  renderDoctors();
});

function showMysuru() {
  cityFilter.value = "Mysuru";
  typeFilter.value = "";
  specialtyFilter.value = "";
  searchInput.value = "";
  updateFacilityOptions();
  facilityFilter.value = "";
  renderDoctors();
  document.getElementById("find").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("showMysuru").addEventListener("click", showMysuru);
document.getElementById("mysuruLink").addEventListener("click", event => {
  event.preventDefault();
  showMysuru();
});

document.getElementById("closeModal").addEventListener("click", closeProfile);

profileModal.addEventListener("click", event => {
  if (event.target === profileModal) closeProfile();
});

document.getElementById("closeConfirmation").addEventListener("click", () => {
  confirmationModal.classList.add("hidden");
});

document.getElementById("confirmationDone").addEventListener("click", () => {
  confirmationModal.classList.add("hidden");
});

confirmationModal.addEventListener("click", event => {
  if (event.target === confirmationModal) {
    confirmationModal.classList.add("hidden");
  }
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  });
});

// Prevent selecting past appointment dates.
appointmentDate.min = getLocalDateString();

// Initial page setup.
updateFacilityOptions();
renderDoctorOptions();
renderDoctors();
renderAppointments();
renderSlots();
