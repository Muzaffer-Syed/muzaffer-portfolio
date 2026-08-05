const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates the contact form. Returns an object with an entry per invalid
 * field (message string); a field with no errors is simply absent from the
 * returned object, so `Object.keys(errors).length === 0` means "valid".
 */
export function validateContactForm({ name, email, message }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = "Please enter your name.";
  } else if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_RE.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message.trim()) {
    errors.message = "Please enter a message.";
  } else if (message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  } else if (message.trim().length > 2000) {
    errors.message = "Message is too long (max 2000 characters).";
  }

  return errors;
}
