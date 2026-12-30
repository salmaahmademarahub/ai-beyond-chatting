// Where sign-ups from the "Get your free download" form go.
//
// Paste your Google Sheet web app address between the quotes. It looks like
// https://script.google.com/macros/s/.../exec (README.md explains how to get it).
//
// While it is empty, sign-ups go to serve.py on your own computer (signups.csv),
// and the form shows an error on any other host.
window.HUB_CONFIG = {
  signupSheetUrl: '',

  // Contact details shown under "Get in touch". Empty ones stay hidden.
  contact: {
    email: 'hellosalmaemara@gmail.com',                  // name@example.com
    whatsapp: '@Salmaahmademara',     // WhatsApp username, copied when clicked
    whatsappLink: '',                 // optional https://wa.me/... link, opens a chat instead
    linkedin: ''                      // https://www.linkedin.com/in/...
  }
};
