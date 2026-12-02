var contactPhoto = document.getElementById("contactPhoto");
var contactName = document.getElementById("contactName");
var contactPhone = document.getElementById("contactPhone");
var contactEmail = document.getElementById("contactEmail");
var contactAddress = document.getElementById("contactAddress");
var contactGroup = document.getElementById("contactGroup");
var contactNotes = document.getElementById("contactNotes");
var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");
var favContactList = document.getElementById("favContactList");
var emptyFavContact = document.getElementById("emptyFavContact");
var emergencyContactList = document.getElementById("emergencyContactList");
var emptyEmergencyContact = document.getElementById("emptyEmergencyContact");
var totalStatCounter = document.getElementById("totalStatCounter");
var favStatCounter = document.getElementById("favStatCounter");
var emergencyStatCounter = document.getElementById("emergencyStatCounter");

var contactList = [];

if (JSON.parse(localStorage.getItem("contacts")) != null) {
  contactList = JSON.parse(localStorage.getItem("contacts"));
  displayContact();
}

function createContact() {
  var contact = {
    photo:contactPhoto.files[0]
  ? `./images/${contactPhoto.files[0].name}`
  : "",
    name: contactName.value.trim(),
    phone: contactPhone.value.trim(),
    email: contactEmail.value.trim(),
    address: contactAddress.value.trim(),
    group: contactGroup.value.trim(),
    notes: contactNotes.value.trim(),
    favorite: isFavorite.checked,
    emergency: isEmergency.checked,
  };

  contactList.push(contact);
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContact();
  clear();
  Swal.fire({
    icon: "success",
    title: "Added!",
    text: "Contact has been added successfully",
    showConfirmButton: false,
    timer: 2000,
  });
}

// !to clear modal form after the create and the update
function clear() {
  contactPhoto.value = "";
  contactName.value = "";
  contactPhone.value = "";
  contactEmail.value = "";
  contactAddress.value = "";
  contactGroup.value = "";
  contactNotes.value = "";
  isFavorite.checked = false;
  isEmergency.checked = false;
  contactName.classList.remove("is-valid", "is-invalid");
  contactPhone.classList.remove("is-valid", "is-invalid");
  contactEmail.classList.remove("is-valid", "is-invalid");

  document.getElementById("nameAlert").classList.add("d-none");
  document.getElementById("phoneAlert").classList.add("d-none");
  document.getElementById("emailAlert").classList.add("d-none");
}

//!6 (display contact & Search) function

function displayContact() {
  var contactInputValue = document
    .getElementById("search-contact")
    .value.trim()
    .toLowerCase();
  var newContact = "";
  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name
        .toLowerCase()
        .includes(contactInputValue.toLowerCase()) ||
      contactList[i].phone
        .toLowerCase()
        .includes(contactInputValue.toLowerCase()) ||
      contactList[i].email
        .toLowerCase()
        .includes(contactInputValue.toLowerCase())
    ) {
      var groupClass = contactList[i].group.toLowerCase();
      var nameParts = contactList[i].name.trim().split(/\s+/);
      var firstLetters = "";
      for (var k = 0; k < nameParts.length && k < 2; k++) {
        firstLetters += nameParts[k].charAt(0);
      }
      newContact += `               
     <div class="contact-information">
                  <div class="d-flex flex-column">
                    <div class="contact-content">
                      <div class="d-flex data">
                        <div
                          class="f-letter d-flex justify-content-center align-items-center position-relative"
                        >
                          
                            ${
                              contactList[i].photo
                                ? `<img src="${contactList[i].photo}" alt="${contactList[i].name}">`
                                : `<span >${firstLetters.toUpperCase()}</span>`
                            }

                            ${
                              contactList[i].favorite == true
                                ? `                           
                                 <div class="fav stats position-absolute rounded-circle d-flex justify-content-center align-items-center">
                              <i class="fa-solid fa-star"></i></div>`
                                : ``
                            }
                            ${
                              contactList[i].emergency == true
                                ? `
                                <div class="emergency stats position-absolute rounded-circle d-flex justify-content-center align-items-center">
                              <i class="fa-solid fa-heart-pulse"></i>
                            </div>`
                                : ``
                            }
                            
                          
                        </div>
                        <div class="name">
                          <h3>${contactList[i].name.replace(new RegExp(contactInputValue, "gi"), `<span class="text-danger">$&</span>`)}</h3>
                          <div class="phone-num d-flex gap-2">
                            <div
                              class="phone-icon d-flex justify-content-center align-items-center"
                            >
                              <i class="fa-solid fa-phone"></i>
                            </div>
                            <span class="num">${contactList[i].phone.replace(new RegExp(contactInputValue, "gi"), `<span class="text-danger">$&</span>`)}</span>
                          </div>
                        </div>
                      </div>
                      <div class="contact-details">
                        <div class="info">
                          <div class="email text d-flex align-items-center">
                            <div
                              class="email-icon icon d-flex justify-content-center align-items-center"
                            >
                              <i class="fa-solid fa-envelope"></i>
                            </div>
                            <span class="text-det email-text"
                              >${contactList[i].email.replace(new RegExp(contactInputValue, "gi"), `<span class="text-danger">$&</span>`)}</span
                            >
                          </div>
                          <div
                            class="address text mb-0 d-flex align-items-center"
                          >
                            <div
                              class="address-icon icon d-flex justify-content-center align-items-center"
                            >
                              <i class="fa-solid fa-location-dot"></i>
                            </div>
                            <span class="text-det address-text">${contactList[i].address}</span>
                          </div>
                        </div>
                      </div>
                      <div class="group d-flex " >
                        <span class="${groupClass} ${contactList[i].group == "" ? `d-none` : ``}">${contactList[i].group}</span>
                     
                        ${
                          contactList[i].emergency == true
                            ? `                        
                        <span class="emergency d-flex justify-content-center align-items-center">
                        <i class="fa-solid fa-heart-pulse"></i>Emergency</span>`
                            : ``
                        }
                      </div>
                    </div>
                    <div class="contact-footer d-flex justify-content-between">
                      <div class="d-flex footer-action left-footer">
                        <a
                          href="tel:${contactList[i].phone}"
                          title="call"
                          class="tel content d-flex justify-content-center align-items-center text-decoration-none"
                          ><i class="fa-solid fa-phone"></i
                        ></a>
                        <a
                          href="mailto:${contactList[i].email}"
                          title="email"
                          class="e-mail content d-flex justify-content-center align-items-center text-decoration-none"
                        >
                          <i class="fa-solid fa-envelope"></i>
                        </a>
                      </div>

                      <div class="d-flex footer-action right-footer justify-content-center align-items-center">
                        <button
                          class="btns fav d-flex align-items-center justify-content-center"
                          onclick="turnFavorite(${i}) "
                          title="Favorite"
                        >
                          <i class="fa-regular fa-star ${contactList[i].favorite == true ? `d-none` : ``}"></i>
                          <i class="fa-solid fa-star full-star ${contactList[i].favorite == true ? `` : `d-none`}"></i>
                        </button>

                        <button
                          class="btns emergency d-flex align-items-center justify-content-center"
                          onclick="turnEmergency(${i})"
                          title="Emergency"
                        >
                         <i class="fa-regular fa-heart ${contactList[i].emergency == true ? `d-none` : ``} "></i>
                        <i class="fa-solid fa-heart-pulse full-heart ${contactList[i].emergency == true ? `` : `d-none`}"></i>

                        </button>

                        <button
                          id="edit"
                          class="btns edit solid d-flex align-items-center justify-content-center"
                          title="Edit"
                          data-bs-toggle="modal"
                          data-bs-target="#addContactModal"
                          onclick="setUpdateInfo(${i})"
                        >
                          <i class="fa-solid fa-pen"></i>
                        </button>
                        <button
                          id="remove"
                          class="btns remove solid d-flex align-items-center justify-content-center"
                          title="Delete"
                          onclick="removeContact(${i})"
                        >
                          <i class="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
`;
    }
  }
  document.getElementById("contacts-sec").innerHTML = newContact;
  displayFavoriteContacts();
  displayEmergencyContacts();
  displayTotalStatNum();
  displayFavStatNum();
  displayEmergencyStatNum();
}

// !
function turnFavorite(index) {
  contactList[index].favorite = !contactList[index].favorite;
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContact();
}
function turnEmergency(index) {
  contactList[index].emergency = !contactList[index].emergency;
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContact();
}

// ! remove contact
function removeContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contactList[index].name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#d33",
    cancelButtonColor: "#6c757d",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      localStorage.setItem("contacts", JSON.stringify(contactList));
      displayContact();
    }
  });
}

var currentMode = "add";
// !update contact
var updateContactIndex = "";
function setUpdateInfo(index) {
  currentMode = "update";

  updateContactIndex = index;
  contactName.value = contactList[index].name;
  contactPhone.value = contactList[index].phone;
  contactEmail.value = contactList[index].email;
  contactAddress.value = contactList[index].address;
  contactGroup.value = contactList[index].group;
  contactNotes.value = contactList[index].notes;
  isFavorite.checked = contactList[index].favorite;
  isEmergency.checked = contactList[index].emergency;
}

function updateContact() {
  var contact = {
    photo: contactPhoto.files[0]
      ? `./images/${contactPhoto.files[0].name}`
      : contactList[updateContactIndex].photo,
    name: contactName.value.trim(),
    phone: contactPhone.value.trim(),
    email: contactEmail.value.trim(),
    address: contactAddress.value.trim(),
    group: contactGroup.value.trim(),
    notes: contactNotes.value.trim(),
    favorite: isFavorite.checked,
    emergency: isEmergency.checked,
  };
  contactList.splice(updateContactIndex, 1, contact);
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContact();
  clear();
  Swal.fire({
    icon: "success",
    title: "Updated!",
    text: "Contact has been updated successfully",
    showConfirmButton: false,
    timer: 2000,
  });
}

// !this function is On save button in modal to determine whether it is an update or an addition.
function saveContact() {
  // Missing Name
  if (contactName.value.trim() == "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });

    return;
  }

  // Invalid Name
  if (validateName() == false) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
    });

    return;
  }

  // Missing Phone
  if (contactPhone.value.trim() == "") {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number!",
    });

    return;
  }

  // Invalid Phone
  if (validatePhone() == false) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
    });

    return;
  }

  // Invalid Email
  if (validateEmail() == false) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
    });

    return;
  }

  // Duplicate Phone
  if (checkDuplicatePhone() == false) {
    return;
  }

  // Add or Update
  if (currentMode == "add") {
    createContact();
  } else if (currentMode == "update") {
    updateContact();
  }

  // Close Modal after successful save
  var modalElement = document.getElementById("addContactModal");
  var modalInstance = bootstrap.Modal.getInstance(modalElement);

  modalInstance.hide();
}

// ! to determine Add button mode
function addContact() {
  currentMode = "add";
  clear();
}

// ! display fav contact in side bar
function displayFavoriteContacts() {
  var favCounter = 0;

  var FavoriteContact = "";
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite == true) {
      var nameParts = contactList[i].name.trim().split(/\s+/);
      var firstLetters = "";
      for (var k = 0; k < nameParts.length && k < 2; k++) {
        firstLetters += nameParts[k].charAt(0);
      }

      FavoriteContact += `                 
       <div class="contact d-flex">
                    <div
                      class="f-letter-fav d-flex justify-content-center align-items-center"
                    >
                      <span>${firstLetters.toUpperCase()}</span>
                    </div>
                    <div class="fav-contact-data">
                      <h4>${contactList[i].name}</h4>
                      <p>${contactList[i].phone}</p>
                    </div>
                    <a
                      href="tel:${contactList[i].phone}"
                      class="phone-icon d-flex justify-content-center align-items-center text-decoration-none"
                    >
                      <i class="fa-solid fa-phone"></i>
                    </a>
                  </div>
`;
      favCounter += 1;
    }
  }

  favContactList.innerHTML = FavoriteContact;
  if (FavoriteContact == "") {
    emptyFavContact.classList.remove("d-none");
    favContactList.classList.add("d-none");
  } else {
    emptyFavContact.classList.add("d-none");
    favContactList.classList.remove("d-none");
  }

  return favCounter;
}

// ! display emergency contact in side bar
function displayEmergencyContacts() {
  var emergencyCounter = 0;
  var emergencyContact = "";
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].emergency == true) {
      var nameParts = contactList[i].name.trim().split(/\s+/);
      var firstLetters = "";
      for (var k = 0; k < nameParts.length && k < 2; k++) {
        firstLetters += nameParts[k].charAt(0);
      }

      emergencyContact += `                  
      <div class="contact d-flex">
                    <div
                      class="f-letter-emergency d-flex justify-content-center align-items-center"
                    >
                      <span>${firstLetters.toUpperCase()}</span>
                    </div>
                    <div class="emergency-contact-data">
                      <h4>${contactList[i].name}</h4>
                      <p>${contactList[i].phone}</p>
                    </div>
                    <a
                      href="tel:${contactList[i].phone}"
                      class="phone-icon d-flex justify-content-center align-items-center text-decoration-none"
                    >
                      <i class="fa-solid fa-phone"></i>
                    </a>
                  </div>
`;
      emergencyCounter += 1;
    }
  }
  emergencyContactList.innerHTML = emergencyContact;

  if (emergencyContact == "") {
    emptyEmergencyContact.classList.remove("d-none");
    emergencyContactList.classList.add("d-none");
  } else {
    emptyEmergencyContact.classList.add("d-none");
    emergencyContactList.classList.remove("d-none");
  }
  return emergencyCounter;
}

// !display total stat counter
function displayTotalStatNum() {
  totalStatCounter.innerHTML = contactList.length;
}

// !display fav stat counter
function displayFavStatNum() {
  favStatCounter.innerHTML = displayFavoriteContacts();
}

// !display emergency stat counter
function displayEmergencyStatNum() {
  emergencyStatCounter.innerHTML = displayEmergencyContacts();
}

// !name validation
function validateName() {
  var nameAlert = document.getElementById("nameAlert");
  var text = contactName.value.trim();
  var regex = /^[a-zA-Z\u0621-\u064A ]{2,50}$/;
  if (regex.test(text) == true) {
    console.log("true");
    nameAlert.classList.add("d-none");
    contactName.classList.add("is-valid");
    contactName.classList.remove("is-invalid");
    return true;
  } else if (text == "") {
    nameAlert.classList.add("d-none");
    contactName.classList.remove("is-valid");
    contactName.classList.remove("is-invalid");
    return false;
  } else {
    console.log("false");
    nameAlert.classList.remove("d-none");
    contactName.classList.add("is-invalid");
    contactName.classList.remove("is-valid");
    return false;
  }
}

// !phone number validation
function validatePhone() {
  var phoneAlert = document.getElementById("phoneAlert");
  var text = contactPhone.value.trim();

  var regex = /^(?:01[0125]\d{8}|\+20(?:10|11|12|15)\d{8})$/;

  if (regex.test(text) == true) {
    phoneAlert.classList.add("d-none");
    contactPhone.classList.add("is-valid");
    contactPhone.classList.remove("is-invalid");
    return true;
  } else if (text == "") {
    phoneAlert.classList.add("d-none");
    contactPhone.classList.remove("is-valid");
    contactPhone.classList.remove("is-invalid");
    return false;
  } else {
    phoneAlert.classList.remove("d-none");
    contactPhone.classList.add("is-invalid");
    contactPhone.classList.remove("is-valid");
    return false;
  }
}

function normalizePhone(phone) {
  var text = phone.replace(/\D/g, "");

  if (text.startsWith("20")) {
    text = "0" + text.slice(2);
  }

  return text;
}

function checkDuplicatePhone() {
  var phone = normalizePhone(contactPhone.value.trim());

  for (var i = 0; i < contactList.length; i++) {
    if (
      normalizePhone(contactList[i].phone) == phone &&
      (currentMode == "add" || i != updateContactIndex)
    ) {
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        text: `A contact with this phone number already exists: ${contactList[i].name}`,
      });

      return false;
    }
  }

  return true;
}

// !email validation
function validateEmail() {
  var emailAlert = document.getElementById("emailAlert");
  var text = contactEmail.value.trim();

  var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (text == "") {
    emailAlert.classList.add("d-none");
    contactEmail.classList.remove("is-valid");
    contactEmail.classList.remove("is-invalid");
    return true;
  } else if (regex.test(text) == true) {
    emailAlert.classList.add("d-none");
    contactEmail.classList.add("is-valid");
    contactEmail.classList.remove("is-invalid");
    return true;
  } else {
    emailAlert.classList.remove("d-none");
    contactEmail.classList.add("is-invalid");
    contactEmail.classList.remove("is-valid");
    return false;
  }
}
