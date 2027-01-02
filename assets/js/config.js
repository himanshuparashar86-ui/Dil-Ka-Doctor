/**
 * Dil Ka Doctor® — Central Configuration (V1 Guest Mode)
 * Single source of truth for verified doctor identity, contact links, and API endpoints.
 */
(function (global) {
  'use strict';

  const CONFIG = {
    appName: 'Dil Ka Doctor®',
    appNameHi: 'दिल का डॉक्टर',
    taglineHi: 'अपने दिल का ख्याल रखें।',
    taglineEn: 'Care for your heart, every day.',
    version: '1.0.0-guest',
    mode: 'guest', // V1 is strictly Guest Mode only (no login/patient accounts)

    liveUrl: 'https://himanshuparashar86-ui.github.io/Dil-Ka-Doctor/',
    websiteUrl: 'https://drhimanshucardiocare.in/',
    articlesApiUrl: 'https://drhimanshucardiocare.in/wp-json/wp/v2/posts?per_page=10&_embed=1',

    // Owner-provided direct call & WhatsApp appointment number (same number for both)
    contactPhoneDisplay: '+91 8901431430',
    whatsappNumber: '918901431430',
    callTelUrl: 'tel:+918901431430',

    // Owner-provided Google Business Profile review URL
    googleReviewUrl: 'https://g.page/r/CfhSiBFOt7mSEBM/review',

    // Emergency numbers (India)
    emergencyPrimary: '112',
    emergencyAmbulance: '108',

    // Verified clinical identity (no unconfirmed address/OPD timings)
    doctor: {
      name: 'Dr. Himanshu Parashar',
      nameHi: 'डॉ. हिमांशु पराशर',
      credentials: 'MBBS, MD (Medicine), DrNB (Cardiology)',
      regNo: '22695',
      title: 'Interventional Cardiologist',
      titleHi: 'इंटरवेंशनल कार्डियोलॉजिस्ट',
      hospital: 'Gajraj Hospital, managed by Syros Healthcare.',
      website: 'https://drhimanshucardiocare.in/'
    },

    buildWhatsAppUrl: function (message, useClinicNumber) {
      const text = encodeURIComponent(message || '');
      if (useClinicNumber === false) {
        return 'https://wa.me/?text=' + text;
      }
      return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + text;
    },

    appointmentMessage: function (lang, details) {
      const d = details || {};
      const hi = lang === 'hi';
      if (hi) {
        return [
          'नमस्ते,',
          'मैं डॉ. हिमांशु पराशर से अपॉइंटमेंट लेना चाहता/चाहती हूँ।',
          '',
          'मरीज़ का नाम: ' + (d.name || '').trim(),
          'मोबाइल: ' + (d.mobile || '').trim(),
          'पसंदीदा तारीख: ' + (d.date || '').trim(),
          'परामर्श प्रकार: ' + (d.type || 'नया / फॉलो-अप'),
          '',
          'कृपया उपलब्ध समय बताएँ।',
          'धन्यवाद।'
        ].join('\n');
      }
      return [
        'Hello,',
        'I would like to request an appointment with Dr. Himanshu Parashar.',
        '',
        'Patient Name: ' + (d.name || '').trim(),
        'Mobile: ' + (d.mobile || '').trim(),
        'Preferred Date: ' + (d.date || '').trim(),
        'Consultation: ' + (d.type || 'New / Follow-up'),
        '',
        'Please share an available appointment time.',
        'Thank you.'
      ].join('\n');
    },

    shareMessage: function (lang) {
      if (lang === 'hi') {
        return 'दिल का डॉक्टर® — दिल की सेहत से जुड़ी भरोसेमंद शिक्षा और निजी स्वास्थ्य डायरी (ऑफ़लाइन भी उपलब्ध): ' + CONFIG.liveUrl;
      }
      return 'Dil Ka Doctor® — Trusted heart-health education and personal health diary (works offline too): ' + CONFIG.liveUrl;
    },

    recommendMessage: function (lang) {
      if (lang === 'hi') {
        return 'मैं आपके साथ "दिल का डॉक्टर®" साझा कर रहा/रही हूँ। इसमें हृदय स्वास्थ्य की सरल शिक्षा और निजी स्वास्थ्य डायरी की सुविधा है: ' + CONFIG.liveUrl;
      }
      return 'I recommend "Dil Ka Doctor®" for simple heart-health education and personal health tracking: ' + CONFIG.liveUrl;
    },

    feedbackMessage: function (lang, category, note) {
      if (lang === 'hi') {
        return [
          'दिल का डॉक्टर® — फ़ीडबैक',
          'श्रेणी: ' + (category || 'अन्य'),
          note ? ('संदेश: ' + note.trim()) : ''
        ].filter(Boolean).join('\n');
      }
      return [
        'Dil Ka Doctor® — Feedback',
        'Category: ' + (category || 'Other'),
        note ? ('Message: ' + note.trim()) : ''
      ].filter(Boolean).join('\n');
    }
  };

  global.DKD_CONFIG = CONFIG;
})(window);
