/**
 * Dil Ka Doctor® — Interactive 6-Page Booklets (Part A: 5 booklets)
 * Single-language content: Devanagari Hindi (hi) and English (en).
 * Flagged for routine clinician review before public clinical release.
 */
(function (global) {
  'use strict';

  global.DKD_BOOKLETS = global.DKD_BOOKLETS || {};

  Object.assign(global.DKD_BOOKLETS, {
    'bp-basics': {
      category: 'bp',
      icon: '🩺',
      artType: 'bp',
      titleHi: 'ब्लड प्रेशर को जानें',
      titleEn: 'Learn About Blood Pressure',
      pages: [
        {
          tHi: 'ब्लड प्रेशर क्या होता है?', tEn: 'What is Blood Pressure?',
          pHi: ['दिल जब खून पंप करता है, तो रक्त वाहिकाओं की दीवारों पर पड़ने वाला दबाव ही ब्लड प्रेशर (BP) कहलाता है।', 'यह शरीर के हर अंग तक ऑक्सीजन और पोषण पहुँचाने के लिए आवश्यक है।', 'सामान्यतः BP शांत स्थिति में धीरे-धीरे बदलता रहता है।'],
          pEn: ['Blood pressure (BP) is the force of blood pushing against artery walls as the heart pumps.', 'It delivers oxygen and nutrients to every organ.', 'BP naturally fluctuates with activity, rest, and stress.']
        },
        {
          tHi: 'BP के नंबर को समझें', tEn: 'Understanding Blood Pressure Numbers',
          pHi: ['ऊपरी संख्या (Systolic): दिल के सिकुड़ने पर पड़ने वाला दबाव।', 'निचली संख्या (Diastolic): दो धड़कनों के बीच दिल के आराम का दबाव।', 'पल्स (Pulse): एक मिनट में दिल की धड़कन की गति।'],
          pEn: ['Top number (Systolic): pressure when the heart contracts.', 'Bottom number (Diastolic): pressure when the heart relaxes between beats.', 'Pulse: how many times your heart beats per minute.']
        },
        {
          tHi: 'हाई ब्लड प्रेशर क्या है?', tEn: 'What is High Blood Pressure?',
          pHi: ['जब कई अलग-अलग समय पर BP लगातार बढ़ा हुआ मिले, तो इसे हाइपरटेंशन कहते हैं।', 'अक्सर इसके कोई स्पष्ट लक्षण नहीं होते — इसे “साइलेंट किलर” भी कहा जाता है।', 'केवल एक रीडिंग से बीमारी का निदान नहीं होता।'],
          pEn: ['Hypertension means blood pressure remains elevated across multiple proper readings.', 'It often causes no obvious symptoms, so regular checking matters.', 'A single high reading alone does not establish a diagnosis.']
        },
        {
          tHi: 'अंगों पर असर', tEn: 'Effects of High Blood Pressure',
          pHi: ['दिल: हार्ट अटैक और दिल के कमज़ोर होने का खतरा बढ़ता है।', 'दिमाग: स्ट्रोक का जोखिम बढ़ सकता है।', 'किडनी और आँखें: समय के साथ सूक्ष्म रक्त वाहिकाएँ प्रभावित हो सकती हैं।'],
          pEn: ['Heart: increases risk of heart attack and heart muscle strain.', 'Brain: raises the risk of stroke.', 'Kidneys, eyes & blood vessels: long-term elevated pressure damages small vessels.']
        },
        {
          tHi: 'कारण और जोखिम कारक', tEn: 'Causes & Risk Factors',
          pHi: ['अधिक नमक, कम शारीरिक गतिविधि, मोटापा और तनाव।', 'धूम्रपान, शराब का सेवन और नींद की कमी।', 'परिवार में BP का इतिहास, बढ़ती उम्र, डायबिटीज़ या किडनी रोग।'],
          pEn: ['High salt intake, inactivity, excess weight, and chronic stress.', 'Tobacco use, alcohol, and poor sleep.', 'Family history, age, diabetes, or kidney conditions.']
        },
        {
          tHi: 'BP को नियंत्रण में रखें', tEn: 'Keeping Your Blood Pressure Controlled',
          pHi: ['कम नमक, संतुलित भारतीय आहार और नियमित शारीरिक गतिविधि अपनाएँ।', 'डॉक्टर द्वारा निर्धारित दवाइयाँ नियमित लें — अपने मन से बंद न करें।', 'अपना व्यक्तिगत BP लक्ष्य हमेशा अपने डॉक्टर से पूछें।'],
          pEn: ['Follow a lower-salt balanced diet and stay regularly active.', 'Take prescribed medicines consistently; never stop on your own.', 'Confirm your personal BP target with your clinician rather than assuming one universal number.']
        }
      ]
    },

    'bp-measure': {
      category: 'bp',
      icon: '📋',
      artType: 'cuff',
      titleHi: 'घर पर BP सही तरीके से कैसे मापें?',
      titleEn: 'How to Measure Blood Pressure at Home',
      pages: [
        {
          tHi: 'आइए तैयारी करें!', tEn: 'Let’s Get Ready!',
          pHi: ['BP मापने से पहले 5 मिनट शांत होकर बैठें और पेशाब कर आएँ।', 'पिछले 30 मिनट में चाय/कॉफ़ी (कैफ़ीन), धूम्रपान या व्यायाम न करें।', 'मापने के लिए विश्वसनीय अपर-आर्म (बाजू पर लगने वाला) डिजिटल मशीन चुनें।'],
          pEn: ['Rest quietly for 5 minutes and empty your bladder first.', 'Avoid caffeine, smoking, and exercise for 30 minutes before measuring.', 'Use a validated upper-arm automatic BP cuff.']
        },
        {
          tHi: 'सही मुद्रा में बैठें', tEn: 'Sit in the Right Position',
          pHi: ['पीठ को कुर्सी के सहारे सीधा टिकाएँ और दोनों पैर ज़मीन पर सपाट रखें (पैर क्रॉस न करें)।', 'बाजू को मेज़ पर इस तरह रखें कि कफ़ दिल के स्तर (हार्ट लेवल) पर हो।', 'रीडिंग के दौरान बात न करें और शांत रहें।'],
          pEn: ['Sit upright with your back supported and feet flat on the floor (legs uncrossed).', 'Rest your arm on a flat surface so the cuff is at heart level.', 'Stay quiet and avoid talking during measurement.']
        },
        {
          tHi: 'कफ़ सही जगह बाँधें', tEn: 'Place the Cuff Correctly',
          pHi: ['कफ़ सीधे खाली बाजू की त्वचा पर बाँधें — मोटे कपड़ों के ऊपर नहीं।', 'कोहनी के जोड़ से लगभग 2–3 सेमी ऊपर बाँधें।', 'सही आकार के कफ़ का उपयोग करें।'],
          pEn: ['Wrap the cuff directly on bare skin, not over thick sleeves.', 'Position it 2–3 cm above the elbow crease.', 'Use the proper cuff size for your upper arm.']
        },
        {
          tHi: 'रीडिंग लें', tEn: 'Take the Reading',
          pHi: ['1 मिनट के अंतर पर कम से कम 2 रीडिंग लें।', 'दोनों रीडिंग (तारीख, समय और पल्स सहित) अपनी स्वास्थ्य डायरी में लिखें।', 'एक भी अलग रीडिंग को ओवरराइट या नज़रअंदाज़ न करें।'],
          pEn: ['Take two readings one minute apart.', 'Record both readings with date, time, and pulse in your Health Diary.', 'Never overwrite separate readings; keep complete records.']
        },
        {
          tHi: 'कब और कितनी बार मापें?', tEn: 'When and How Often?',
          pHi: ['डॉक्टर की सलाह अनुसार सुबह (दवा व नाश्ते से पहले) और शाम को मापें।', 'नियमित लॉग से डॉक्टर को इलाज का सही आकलन करने में मदद मिलती है।', 'अपने डॉक्टर की व्यक्तिगत समय-सारणी को प्राथमिकता दें।'],
          pEn: ['Measure morning (before medicine/food) and evening as advised by your clinician.', 'Consistent home logs help your doctor evaluate treatment trends.', 'Follow your clinician’s specific instructions.']
        },
        {
          tHi: 'आम गलतियाँ और ज़रूरी सुझाव', tEn: 'Common Mistakes & Important Tips',
          pHi: ['120/80 हर व्यक्ति के लिए अनिवार्य लक्ष्य नहीं है — अपना लक्ष्य डॉक्टर से पूछें।', 'एक रीडिंग से खुद दवा बदलना या बंद करना सुरक्षित नहीं है।', 'यदि तेज़ सीने में दर्द, साँस फूलना या स्ट्रोक के लक्षण हों तो तुरंत 112 पर कॉल करें।'],
          pEn: ['120/80 is not a universal target for everyone — confirm yours with your doctor.', 'Do not diagnose yourself or change medicines from a single reading.', 'For chest pain, severe breathlessness, or stroke signs, call 112 immediately.']
        }
      ]
    },

    'diabetes-heart': {
      category: 'diabetes',
      icon: '🌾',
      artType: 'glucose',
      titleHi: 'डायबिटीज़ और दिल की सेहत',
      titleEn: 'Diabetes & Heart',
      pages: [
        {
          tHi: 'डायबिटीज़ को समझें', tEn: 'Understanding Diabetes',
          pHi: ['Type 1: शरीर पर्याप्त इंसुलिन नहीं बनाता।', 'Type 2: शरीर इंसुलिन का सही उपयोग नहीं कर पाता (सबसे आम)।', 'गर्भावस्था में शुगर (Gestational diabetes) और प्री-डायबिटीज़ (सीमा से थोड़ा अधिक शुगर) पर भी ध्यान ज़रूरी है।'],
          pEn: ['Type 1: the body makes little or no insulin.', 'Type 2: the body resists insulin or does not produce enough.', 'Gestational diabetes (during pregnancy) and prediabetes also increase future risk.']
        },
        {
          tHi: 'डायबिटीज़ दिल को कैसे प्रभावित करती है?', tEn: 'How Diabetes Affects Your Heart',
          pHi: ['लंबे समय तक बढ़ी शुगर रक्त वाहिकाओं की अंदरूनी परत को नुकसान पहुँचाती है।', 'इससे धमनियों में प्लाक और रुकावट (हार्ट अटैक/स्ट्रोक) का खतरा बढ़ता है।', 'कभी-कभी डायबिटीज़ में हार्ट अटैक का दर्द कम या अलग महसूस हो सकता है।'],
          pEn: ['Persistently elevated glucose injures the lining of blood vessels.', 'This accelerates plaque buildup and raises heart attack and stroke risk.', 'Diabetes can sometimes blunt chest pain symptoms.']
        },
        {
          tHi: 'HbA1c को समझें', tEn: 'Understanding HbA1c',
          pHi: ['HbA1c पिछले लगभग 2–3 महीनों की औसत शुगर दर्शाता है।', 'इसे एक बार की ग्लूकोज़ रीडिंग (फास्टिंग/पोस्ट-मील) से सीधे नहीं मिलाया जा सकता।', 'आपका व्यक्तिगत HbA1c लक्ष्य आपकी उम्र और स्वास्थ्य पर निर्भर करता है।'],
          pEn: ['HbA1c reflects average blood sugar over the past 2–3 months.', 'Do not compare HbA1c directly with a single fasting or post-meal reading.', 'Your personal target depends on age, overall health, and clinician guidance.']
        },
        {
          tHi: 'कोलेस्ट्रॉल और अन्य लिपिड', tEn: 'Cholesterol & Other Lipids',
          pHi: ['LDL-C (“खराब”), HDL-C (“अच्छा”), Triglycerides और non-HDL-C दिल के जोखिम से जुड़े हैं।', 'ApoB और Lipoprotein(a) विशेष मामलों में डॉक्टर अतिरिक्त रूप से देख सकते हैं।', 'लिपिड लक्ष्य हर मरीज़ के जोखिम स्तर के अनुसार अलग होते हैं।'],
          pEn: ['LDL-C, HDL-C, triglycerides, and non-HDL-C all contribute to cardiovascular risk.', 'ApoB and Lipoprotein(a) may be checked in selected patients.', 'Lipid goals are individualised based on overall clinical risk.']
        },
        {
          tHi: 'अन्य महत्वपूर्ण जोखिम कारक', tEn: 'Other Important Heart Risk Factors',
          pHi: ['हाई BP, पेट के आसपास बढ़ता वज़न (abdominal fat) और किडनी की सेहत।', 'धूम्रपान, कम शारीरिक गतिविधि और अधूरी नींद।', 'समग्र सुरक्षा के लिए सभी कारकों पर साथ ध्यान देना ज़रूरी है।'],
          pEn: ['High BP, excess abdominal weight, and kidney health.', 'Smoking, physical inactivity, and inadequate sleep.', 'Reducing risk works best when all modifiable factors are addressed together.']
        },
        {
          tHi: 'अपने दिल की सुरक्षा कैसे करें?', tEn: 'Protecting Your Heart',
          pHi: ['संतुलित भोजन, नियमित चलना और डॉक्टर की सलाह अनुसार दवाइयाँ जारी रखें।', 'नियमित शुगर, HbA1c, BP, लिपिड और किडनी जाँच करवाते रहें।', 'दवा में कोई भी बदलाव हमेशा अपने डॉक्टर से पूछकर ही करें।'],
          pEn: ['Maintain balanced meals, regular movement, and prescribed medicines.', 'Keep up with periodic glucose, HbA1c, BP, lipid, and kidney checks.', 'Never change prescribed medicines without medical advice.']
        }
      ]
    },

    'heart-attack-prevention': {
      category: 'prevention',
      icon: '❤️‍🩹',
      artType: 'heart',
      titleHi: 'हार्ट अटैक से बचाव',
      titleEn: 'Heart Attack Prevention',
      pages: [
        {
          tHi: 'हार्ट अटैक क्या होता है?', tEn: 'What is a Heart Attack?',
          pHi: ['जब दिल की किसी धमनी में खून का प्रवाह अचानक रुक जाता है, तो दिल की मांसपेशी को ऑक्सीजन नहीं मिलती।', 'इसी स्थिति को हार्ट अटैक (Myocardial Infarction) कहते हैं।', 'समय पर अस्पताल पहुँचना दिल की मांसपेशी को बचा सकता है।'],
          pEn: ['A heart attack happens when blood flow to part of the heart muscle is suddenly blocked.', 'Without oxygen-rich blood, heart muscle begins to suffer injury.', 'Rapid hospital treatment helps save heart muscle.']
        },
        {
          tHi: 'हार्ट अटैक क्यों होता है?', tEn: 'Why Does a Heart Attack Happen?',
          pHi: ['समय के साथ धमनियों में वसा और कोलेस्ट्रॉल का प्लाक जमा हो सकता है।', 'जब यह प्लाक फटता है, तो वहाँ खून का थक्का बनकर रास्ता बंद कर देता है।', 'तनाव, धूम्रपान और अनियंत्रित BP/शुगर इस प्रक्रिया को तेज़ करते हैं।'],
          pEn: ['Plaque gradually builds inside coronary arteries over years.', 'If a plaque ruptures, a blood clot can form and block the artery.', 'Smoking, uncontrolled BP, diabetes, and high LDL speed up this process.']
        },
        {
          tHi: 'किसे ज़्यादा जोखिम होता है?', tEn: 'Who Is at Higher Risk?',
          pHi: ['हाई BP, डायबिटीज़, हाई कोलेस्ट्रॉल और धूम्रपान करने वाले लोग।', 'परिवार में कम उम्र में हृदय रोग का इतिहास।', 'मोटापा, व्यायाम की कमी और किडनी की पुरानी बीमारी।'],
          pEn: ['People with high BP, diabetes, elevated cholesterol, or tobacco use.', 'Family history of early heart disease.', 'Excess weight, inactivity, or chronic kidney disease.']
        },
        {
          tHi: 'बचाव कैसे करें?', tEn: 'How Can You Prevent It?',
          pHi: ['तम्बाकू पूरी तरह छोड़ें, संतुलित भारतीय भोजन और रोज़ गतिविधि अपनाएँ।', 'डॉक्टर द्वारा बताए अनुसार BP, शुगर और कोलेस्ट्रॉल नियंत्रित रखें।', 'नियमित स्वास्थ्य जाँच करवाते रहें।'],
          pEn: ['Stop all tobacco, eat heart-healthy meals, and move regularly.', 'Keep BP, blood sugar, and cholesterol controlled as advised by your doctor.', 'Attend regular preventive check-ups.']
        },
        {
          tHi: 'चेतावनी के संकेत पहचानें', tEn: 'Recognise Warning Signs',
          pHi: ['सीने में दबाव, भारीपन या दर्द जो बाएँ हाथ, जबड़े या पीठ तक जा सकता है।', 'अचानक साँस फूलना, ठंडा पसीना आना, मतली या चक्कर।', 'महिलाओं और डायबिटीज़ के मरीज़ों में लक्षण सामान्य से अलग भी हो सकते हैं।'],
          pEn: ['Chest pressure, tightness, or pain spreading to arm, jaw, or back.', 'Sudden breathlessness, cold sweats, nausea, or dizziness.', 'Women and people with diabetes may experience less typical symptoms.']
        },
        {
          tHi: 'आपातकाल में क्या करें?', tEn: 'What Should You Do?',
          pHi: ['इंतज़ार न करें और खुद गाड़ी चलाकर अस्पताल न जाएँ।', 'तुरंत भारत के आपातकालीन नंबर 112 (या 108) पर कॉल करें।', 'बिना डॉक्टर की सलाह अपने मन से Aspirin 300 mg या कोई दवा सार्वभौमिक रूप से न लें।'],
          pEn: ['Do not delay or drive yourself to the hospital.', 'Call 112 (or 108) for emergency medical care immediately.', 'Do not self-medicate with Aspirin 300 mg universally unless specifically directed by an emergency clinician.']
        }
      ]
    },

    'alcohol-smoking': {
      category: 'tobacco',
      icon: '🚭',
      artType: 'lungs',
      titleHi: 'शराब और धूम्रपान',
      titleEn: 'Alcohol & Smoking',
      pages: [
        {
          tHi: 'धूम्रपान और आपका दिल', tEn: 'Smoking & Your Heart',
          pHi: ['धूम्रपान रक्त वाहिकाओं को सिकोड़ता है और प्लाक बनने की गति बढ़ाता है।', 'यह खून को गाढ़ा कर थक्का बनने का जोखिम बढ़ाता है।', 'यह हार्ट अटैक और स्ट्रोक का बड़ा और रोका जा सकने वाला कारण है।'],
          pEn: ['Smoking narrows blood vessels and accelerates plaque buildup.', 'It increases clotting tendency inside coronary arteries.', 'It is a major preventable cause of heart attack and stroke.']
        },
        {
          tHi: 'तम्बाकू के अन्य रूप', tEn: 'Other Forms of Tobacco',
          pHi: ['बीड़ी, गुटखा और चबाने वाला तम्बाकू भी दिल के लिए उतने ही हानिकारक हैं।', 'दूसरों के धुएँ (Passive smoking) से भी हृदय जोखिम बढ़ता है।', 'वेपिंग / ई-सिगरेट भी सुरक्षित विकल्प नहीं है।'],
          pEn: ['Bidi, gutkha, and chewing tobacco also damage heart and vessels.', 'Secondhand (passive) smoke significantly raises heart risk.', 'Vaping / e-cigarettes are not risk-free alternatives.']
        },
        {
          tHi: 'शराब और आपका दिल', tEn: 'Alcohol & Your Heart',
          pHi: ['शराब दिल की सुरक्षा करती है — यह दावा वैज्ञानिक रूप से मान्य नहीं है।', 'अधिक शराब BP, अनियमित धड़कन और दिल की कमज़ोरी बढ़ा सकती है।', 'दिल की दवाइयों के साथ शराब का असर खतरनाक हो सकता है।'],
          pEn: ['Alcohol does not protect the heart.', 'Alcohol can raise blood pressure, trigger irregular rhythms, and weaken heart muscle.', 'It can also interact dangerously with cardiac medications.']
        },
        {
          tHi: 'धूम्रपान कैसे छोड़ें?', tEn: 'How to Quit Smoking',
          pHi: ['एक निश्चित तारीख तय करें और घर से तम्बाकू उत्पाद हटाएँ।', 'परिवार या डॉक्टर से सहायता लें; ज़रूरत होने पर चिकित्सा सहायता उपलब्ध है।', 'तनाव आने पर गहरी साँस, पानी या छोटी सैर अपनाएँ।'],
          pEn: ['Pick a quit date and remove tobacco triggers from your surroundings.', 'Seek family or clinician support; evidence-based cessation options exist.', 'Handle cravings with deep breathing, water, or a brief walk.']
        },
        {
          tHi: 'आपका दिल ठीक होना शुरू करता है', tEn: 'Your Heart Starts Healing',
          pHi: ['छोड़ने के कुछ ही घंटों में हृदय गति और ऑक्सीजन स्तर बेहतर होने लगते हैं।', 'समय के साथ हार्ट अटैक और स्ट्रोक का जोखिम धीरे-धीरे कम होता है।', 'किसी भी उम्र में छोड़ने से लाभ मिलता है।'],
          pEn: ['Heart rate and oxygen delivery begin improving soon after quitting.', 'Over months and years, heart attack and stroke risk steadily declines.', 'Quitting benefits your heart at any age.']
        },
        {
          tHi: 'पहला कदम उठाएँ', tEn: 'Take the First Step',
          pHi: ['एक दिन में शुरुआत न हो पाए तो हार न मानें — फिर कोशिश करें।', 'अपनी अगली विज़िट में डॉक्टर से तम्बाकू छोड़ने की मदद के बारे में पूछें।', 'आपका हर तम्बाकू-मुक्त दिन दिल के लिए उपहार है।'],
          pEn: ['If a slip happens, restart calmly rather than giving up.', 'Ask your doctor about structured cessation support at your next visit.', 'Every tobacco-free day strengthens your heart.']
        }
      ]
    }
  });
})(window);
