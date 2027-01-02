/**
 * Dil Ka Doctor® 2.0 — Structured Medicine Education Content
 * DRAFT: General patient education only. Requires clinical review before final publication.
 * Never generates doses or recommends stopping/changing prescribed medicines.
 */
(function (global) {
  'use strict';

  global.DKD_MEDICINES = [
    {
      id: 'antiplatelets',
      icon: '🩸',
      titleHi: 'एंटीप्लेटलेट्स (खून पतला करने की दवा)',
      titleEn: 'Antiplatelets',
      examples: 'e.g. Aspirin, Clopidogrel, Ticagrelor, Prasugrel',
      purposeHi: 'धमनियों और स्टेंट के अंदर खून का थक्का बनने से रोकने में मदद करती हैं।',
      purposeEn: 'Help prevent blood clots inside arteries and cardiac stents.',
      tipsHi: [
        'डॉक्टर की सलाह के बिना इन दवाओं को कभी बंद न करें — खासकर स्टेंट के बाद।',
        'दाँत के इलाज या किसी सर्जरी से पहले डॉक्टर को ज़रूर बताएँ।',
        'काला मल, पेशाब में खून, तेज़ नाक से खून या असामान्य नील पड़ने पर तुरंत डॉक्टर से संपर्क करें।'
      ],
      tipsEn: [
        'Never stop these medicines on your own — especially after a stent.',
        'Always inform your dentist or surgeon before any procedure.',
        'Seek prompt medical help for black stools, blood in urine, severe nosebleeds, or unusual bruising.'
      ]
    },
    {
      id: 'statins',
      icon: '🛡️',
      titleHi: 'स्टैटिन (कोलेस्ट्रॉल की दवा)',
      titleEn: 'Statins',
      examples: 'e.g. Atorvastatin, Rosuvastatin',
      purposeHi: 'खराब कोलेस्ट्रॉल (LDL) कम करती हैं और धमनियों में प्लाक को स्थिर रखने में मदद करती हैं।',
      purposeEn: 'Lower LDL cholesterol and help stabilize plaque inside heart arteries.',
      tipsHi: [
        'दवा नियमित लें, भले ही कोलेस्ट्रॉल रिपोर्ट सामान्य आ जाए।',
        'असामान्य मांसपेशियों में दर्द, कमज़ोरी या गहरे रंग का पेशाब हो तो डॉक्टर को बताएँ।',
        'संतुलित कम-तेल वाली डाइट और टहलना साथ में जारी रखें।'
      ],
      tipsEn: [
        'Continue regularly even after cholesterol reports normalize, unless your doctor changes it.',
        'Report unexplained severe muscle pain, weakness, or dark urine.',
        'Combine with heart-healthy diet and regular activity as advised.'
      ]
    },
    {
      id: 'betablockers',
      icon: '💓',
      titleHi: 'बीटा ब्लॉकर',
      titleEn: 'Beta Blockers',
      examples: 'e.g. Metoprolol, Bisoprolol, Carvedilol',
      purposeHi: 'धड़कन को शांत करती हैं और दिल पर काम का बोझ कम करती हैं।',
      purposeEn: 'Slow heart rate gently and reduce the workload on the heart.',
      tipsHi: [
        'अचानक बंद न करें — इससे धड़कन या BP अचानक बढ़ सकता है।',
        'चक्कर आना, बहुत कमज़ोरी, या साँस फूलना बढ़ने पर डॉक्टर से मिलें।'
      ],
      tipsEn: [
        'Do not stop abruptly, as heart rate or BP can rebound.',
        'Inform your doctor about dizziness, excessive fatigue, or worsening breathlessness.'
      ]
    },
    {
      id: 'raas',
      icon: '🫀',
      titleHi: 'ACE इन्हिबिटर / ARB / ARNI',
      titleEn: 'ACE Inhibitors / ARBs / ARNI',
      examples: 'e.g. Ramipril, Telmisartan, Sacubitril/Valsartan',
      purposeHi: 'ब्लड प्रेशर नियंत्रित करती हैं और दिल की मांसपेशियों की सुरक्षा में मदद करती हैं।',
      purposeEn: 'Control blood pressure and protect heart muscle structure and function.',
      tipsHi: [
        'डॉक्टर के बताए समय पर किडनी और पोटैशियम के ब्लड टेस्ट करवाएँ।',
        'सूखी खांसी, चक्कर, या चेहरे/होंठ में सूजन होने पर तुरंत सलाह लें।'
      ],
      tipsEn: [
        'Keep up with periodic kidney and potassium blood tests as advised.',
        'Report persistent dry cough, dizziness, or facial/lip swelling promptly.'
      ]
    },
    {
      id: 'diuretics',
      icon: '💧',
      titleHi: 'डाययूरेटिक्स (पेशाब वाली दवा)',
      titleEn: 'Diuretics (Water Pills)',
      examples: 'e.g. Furosemide, Torsemide',
      purposeHi: 'शरीर में जमा अतिरिक्त पानी निकालकर सूजन और साँस फूलने में आराम देती हैं।',
      purposeEn: 'Help remove excess fluid to ease swelling and breathlessness.',
      tipsHi: [
        'अक्सर सुबह लेने की सलाह दी जाती है ताकि रात की नींद खराब न हो (पर्चे का समय मानें)।',
        'चक्कर, बहुत ज़्यादा प्यास या कम पेशाब आने पर डॉक्टर को बताएँ।'
      ],
      tipsEn: [
        'Often taken earlier in the day to avoid nighttime urination (follow your prescription).',
        'Report dizziness, extreme thirst, or reduced urine output.'
      ]
    },
    {
      id: 'anticoagulants',
      icon: '⚕️',
      titleHi: 'एंटीकोएगुलेंट्स',
      titleEn: 'Anticoagulants',
      examples: 'e.g. Warfarin, Apixaban, Rivaroxaban, Dabigatran',
      purposeHi: 'कुछ विशेष स्थितियों (जैसे AF या DVT) में खतरनाक खून के थक्कों से बचाव करती हैं।',
      purposeEn: 'Prevent harmful blood clots in conditions such as atrial fibrillation or DVT.',
      tipsHi: [
        'खुराक का समय बिल्कुल नियमित रखें।',
        'बिना पूछे दर्द निवारक दवा (NSAIDs जैसे Ibuprofen/Diclofenac) न लें।',
        'किसी भी बड़ी ब्लीडिंग होने पर तुरंत आपातकाल (112) या डॉक्टर से संपर्क करें।'
      ],
      tipsEn: [
        'Take strictly on schedule every day.',
        'Avoid unprescribed painkillers (NSAIDs like ibuprofen/diclofenac).',
        'Seek urgent care (112) for any major bleeding.'
      ]
    },
    {
      id: 'diabetes',
      icon: '🩺',
      titleHi: 'डायबिटीज़ और हृदय सुरक्षा दवाइयाँ',
      titleEn: 'Diabetes & Heart-Protection Medicines',
      examples: 'e.g. Metformin, SGLT2 inhibitors (per prescription)',
      purposeHi: 'शुगर संतुलित रखने के साथ-साथ कुछ दवाइयाँ दिल और किडनी की सुरक्षा में भी सहायक होती हैं।',
      purposeEn: 'Help control blood sugar; certain classes also offer heart and kidney protection.',
      tipsHi: [
        'कम शुगर (पसीना, कंपकंपी, चक्कर) के लक्षण पहचानें।',
        'उपवास, बीमारी या जांच से पहले डॉक्टर से सलाह लें।'
      ],
      tipsEn: [
        'Recognize low blood sugar signs (sweating, trembling, dizziness).',
        'Ask your doctor before fasting, during acute illness, or prior to procedures.'
      ]
    }
  ];
})(window);
