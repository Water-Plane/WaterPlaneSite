import { CONTACT_URL } from './content';

export interface Enquiry {
  name: string;
  email: string;
  service: string;
  message: string;
}

/**
 * Hands the enquiry to the visitor's own email app, already filled in.
 * To connect a backend, replace the body with a request to it and update the
 * wording in ContactForm, which currently says the email still has to be sent.
 */
export async function sendEnquiry({ name, email, service, message }: Enquiry) {
  const subject = `Project enquiry from ${name}`;
  const body = `Name: ${name}\r\nEmail: ${email}\r\nService: ${service}\r\n\r\n${message}`;
  window.location.href = `${CONTACT_URL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
