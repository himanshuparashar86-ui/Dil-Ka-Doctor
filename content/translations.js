/**
 * Dil Ka Doctor® 2.0 — Central Bilingual Translations & Home Card Copy
 * Hindi mode uses proper Devanagari script with Noto Sans Devanagari.
 * Standard medical abbreviations (ECG, BP, TMT, Echo, OPD) are retained in English.
 */
(function (global) {
  'use strict';

  global.DKD_TRANSLATIONS = {
    homeCards: [
      {
        id: 'recovery',
        href: './recovery.html',
        cls: 'bg-teal',
        icon: '🫀',
        titleHi: 'ध्यान रखने वाली बातें',
        descHi: 'आज से किन बातों का ध्यान रखना है।',
        titleEn: 'Things to Keep in Mind',
        descEn: 'What to take care of starting today.'
      },
      {
        id: 'medicines',
        href: './medicines.html',
        cls: 'bg-sky',
        icon: '💊',
        titleHi: 'मेरी दवाइयाँ',
        descHi: 'डिस्चार्ज में बताई गई दवाइयाँ और रिमाइंडर।',
        titleEn: 'My Medicines',
        descEn: 'Prescribed discharge medicines and reminders.'
      },
      {
        id: 'followup',
        href: './followup.html',
        cls: 'bg-sand',
        icon: '📅',
        titleHi: 'मेरा फॉलो-अप',
        descHi: 'अगली विज़िट, जाँच और चेक-अप।',
        titleEn: 'My Follow-up',
        descEn: 'Next visit, tests and check-ups.'
      },
      {
        id: 'diet',
        href: './diet.html',
        cls: 'bg-mint',
        icon: '🥗',
        titleHi: 'डाइट चार्ट',
        descHi: 'दिल की सेहत के लिए सही खान-पान।',
        titleEn: 'Diet Chart',
        descEn: 'Heart-healthy Indian meal guidance.'
      },
      {
        id: 'activity',
        href: './activity.html',
        cls: 'bg-amber',
        icon: '🚶',
        titleHi: 'मेरी एक्टिविटी',
        descHi: 'सुरक्षित तरीके से चलना, व्यायाम और रोज़मर्रा की गतिविधियाँ।',
        titleEn: 'My Activity',
        descEn: 'Safe walking, exercise and daily routine.'
      },
      {
        id: 'emergency',
        href: './emergency.html',
        cls: 'bg-rose urgent',
        icon: '🚨',
        titleHi: 'डॉक्टर से कब मिलें?',
        descHi: 'डिस्चार्ज के बाद खतरे के संकेत और सावधानियाँ।',
        titleEn: 'When to See the Doctor?',
        descEn: 'Post-discharge warning signs and precautions.'
      }
    ],
    home: {
      hi: {
        heroKicker: 'दिल का डॉक्टर®',
        heroTitle: 'आपके दिल की सेहत का साथी',
        heroSub: 'OPD और डिस्चार्ज — दोनों मरीज़ों के लिए।',
        quickHeading: 'आपकी देखभाल के 6 हिस्से',
        openLabel: 'खोलें',
        featuredHeading: 'दिल की बातें',
        featuredAll: 'सब देखें →',
        featuredBadge: 'प्रमुख गाइड',
        featuredTitle: 'स्टेंट / एंजियोप्लास्टी के बाद किन बातों का ध्यान रखें?',
        featuredSub: 'हाथ/जांघ की देखभाल, दवाइयाँ और रिकवरी कैलेंडर',
        toolsHeading: 'उपयोगी टूल्स',
        tTracker: 'BP / शुगर ट्रैकर',
        sTracker: 'फ़ोन में निजी दैनिक लॉग',
        tCheck: 'दिल जोखिम जाँच',
        sCheck: '3-स्टेप लक्षण और जोखिम जाँच',
        waBtn: 'सवाल पूछें / अपॉइंटमेंट बुक करें',
        footer: 'दिल का डॉक्टर® — शैक्षिक साथी। आपातकाल: <strong>112</strong> / <strong>108</strong>'
      },
      en: {
        heroKicker: 'DIL KA DOCTOR®',
        heroTitle: 'Your Companion for Heart Health',
        heroSub: 'Unified care companion for OPD & post-discharge patients.',
        quickHeading: 'Your 6 Pillars of Care',
        openLabel: 'Open',
        featuredHeading: 'Dil Ki Baatein',
        featuredAll: 'See all →',
        featuredBadge: 'Featured Guide',
        featuredTitle: 'What to take care of after a Stent / Angioplasty?',
        featuredSub: 'Radial/Femoral care, medicines and milestone calendar',
        toolsHeading: 'Quick Tools',
        tTracker: 'BP / Sugar Tracker',
        sTracker: 'Private on-device daily log',
        tCheck: 'Heart Risk Check',
        sCheck: '3-step symptom & risk check',
        waBtn: 'Ask a Question / Request Appointment',
        footer: 'Dil Ka Doctor® — Educational companion. Emergency: <strong>112</strong> / <strong>108</strong>'
      }
    }
  };
})(window);
