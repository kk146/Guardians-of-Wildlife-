const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;
const AADHAAR_REGEX = /^\d{12}$/;

export function formatAadhaar(raw = '') {
  const digits = raw.replace(/\D/g, '').slice(0, 12);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function validateVolunteerForm(values) {
  const errors = {};

  if (!values.fullName || values.fullName.trim().length < 3) {
    errors.fullName = 'Please enter your full name (at least 3 characters).';
  }

  if (!values.email || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const cleanPhone = (values.phone || '').replace(/\D/g, '');
  if (!PHONE_REGEX.test(cleanPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6-9.';
  }

  const ageNum = Number(values.age);
  if (!values.age || Number.isNaN(ageNum) || ageNum < 18 || ageNum > 80) {
    errors.age = 'Volunteers must be between 18 and 80 years old.';
  }

  if (!values.state || values.state.trim() === '') {
    errors.state = 'Please select or enter your state / union territory.';
  }

  if (!values.interest || values.interest.trim() === '') {
    errors.interest = 'Please choose a primary area of contribution.';
  }

  if (!values.citizenship) {
    errors.citizenship = 'Please specify your citizenship status.';
  }

  if (values.citizenship === 'India') {
    const cleanAadhaar = (values.aadhaarNumber || '').replace(/\D/g, '');
    if (!AADHAAR_REGEX.test(cleanAadhaar)) {
      errors.aadhaarNumber = 'Enter a valid 12-digit India Identity Card (Aadhaar) number.';
    }
  } else if (values.citizenship === 'Other') {
    if (!values.passportOrId || values.passportOrId.trim().length < 6) {
      errors.passportOrId = 'Please enter a valid Passport or National ID number (min 6 chars).';
    }
  }

  if (!values.motivation || values.motivation.trim().length < 15) {
    errors.motivation = 'Please share a brief note (at least 15 characters) on why you wish to join.';
  }

  if (!values.agreeTerms) {
    errors.agreeTerms = 'You must accept the Privacy Policy and Terms & Conditions to register.';
  }

  return errors;
}

export function validateContactForm(values) {
  const errors = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!values.email || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.phone && values.phone.trim() !== '') {
    const cleanPhone = values.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      errors.phone = 'Please enter a valid 10-digit phone number or leave blank.';
    }
  }

  if (!values.category || values.category.trim() === '') {
    errors.category = 'Please select a query category.';
  }

  if (!values.subject || values.subject.trim().length < 5) {
    errors.subject = 'Please enter a clear subject (at least 5 characters).';
  }

  if (!values.message || values.message.trim().length < 15) {
    errors.message = 'Please describe your query or report in at least 15 characters.';
  }

  return errors;
}
