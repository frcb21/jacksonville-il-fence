/* ------------------------------------------------------------------
   SITE SETTINGS: edit this one file to turn on forms and the phone number.

   1) FORM ENDPOINT
      Create a free form at https://formspree.io, copy your form endpoint
      (looks like https://formspree.io/f/abcdwxyz) and paste it below.
      Web3Forms also works: use https://api.web3forms.com/submit and add
      a hidden input named "access_key" with your key inside each <form>.
      While this is empty, the forms validate but tell visitors the online
      form is not connected yet (nothing is lost silently).
------------------------------------------------------------------- */
window.SITE_CONFIG = {
  FORM_ENDPOINT: "https://formspree.io/f/mvkrvzkj",

  /* 2) TRACKING PHONE NUMBER (optional, add later)
        PHONE_TEL: digits only with country code, e.g. "+12175550100"
        PHONE_DISPLAY: how it should look, e.g. "(217) 555-0100"
        Leave both empty to keep the "Request your estimate online" placeholder. */
  PHONE_TEL: "",
  PHONE_DISPLAY: ""
};
