/**
 * Dil Ka Doctor® 2.0 — Central Configuration
 * Single source of truth for contact numbers, doctor credentials, and app metadata.
 * Update WHATSAPP_NUMBER here when the dedicated appointment number is acquired.
 */
(function (global) {
  'use strict';

  const CONFIG = {
    appName: 'Dil Ka Doctor®',
    appNameHi: 'दिल का डॉक्टर',
    taglineHi: 'Aapke Dil Ki Sehat Ka Saathi',
    taglineEn: 'Your Companion for Heart Health',
    version: '2.0.0',
    liveUrl: 'https://himanshuparashar86-ui.github.io/Dil-Ka-Doctor/',

    // Temporary WhatsApp appointment number — replace in this single file when dedicated number is ready
    whatsappNumber: '918901431430',
    whatsappDisplay: '+91 8901431430',
    phoneTel: 'tel:+918901431430',

    // Emergency numbers (India)
    emergencyPrimary: '112',
    emergencyAmbulance: '108',

    // Verified clinical identity
    doctor: {
      name: 'Dr. Himanshu Parashar',
      credentials: 'MBBS, MD (Medicine), DrNB (Cardiology)',
      title: 'Sr. Consultant & Interventional Cardiologist',
      hospital: 'Gajraj Hospital, managed by Syros Healthcare',
      city: 'Karnal, Haryana',
      website: 'https://drhimanshucardiocare.in/',
      mapsUrl: 'https://www.google.com/maps/place/Dr+Himanshu+Parashar+%7C+Cardiologist/@29.6945204,76.993',
      reviewUrl: 'https://g.page/r/CfhSiBFOt7mSEAI/review'
    },

    // Exact WhatsApp appointment prefilled template
    appointmentMessage: function (details) {
      const d = details || {};
      const name = (d.name || '').trim();
      const mobile = (d.mobile || '').trim();
      const date = (d.date || '').trim();
      const type = d.type || 'New / Follow-up';
      return [
        'Namaste,',
        'Main Dr. Himanshu Parashar se appointment lena chahta/chahti hoon.',
        '',
        'Patient Name: ' + name,
        'Mobile: ' + mobile,
        'Preferred Date: ' + date,
        'Consultation: ' + type,
        '',
        'Kripya available appointment time batayein.',
        'Dhanyavaad.'
      ].join('\n');
    },

    buildWhatsAppUrl: function (message, useClinicNumber) {
      const text = encodeURIComponent(message || '');
      if (useClinicNumber === false) {
        return 'https://wa.me/?text=' + text;
      }
      return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + text;
    },

    buildAppointmentUrl: function (details) {
      return CONFIG.buildWhatsAppUrl(CONFIG.appointmentMessage(details), true);
    }
  };

  global.DKD_CONFIG = CONFIG;
})(window);
