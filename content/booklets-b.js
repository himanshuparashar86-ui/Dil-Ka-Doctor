/**
 * Dil Ka Doctor® — Interactive 6-Page Booklets (Part B: 4 booklets)
 * Single-language content: Devanagari Hindi (hi) and English (en).
 * Flagged for routine clinician review before public clinical release.
 */
(function (global) {
  'use strict';

  global.DKD_BOOKLETS = global.DKD_BOOKLETS || {};

  Object.assign(global.DKD_BOOKLETS, {
    'healthy-diet': {
      category: 'diet',
      icon: '🥗',
      artType: 'plate',
      titleHi: 'दिल के लिए स्वस्थ आहार',
      titleEn: 'Healthy Diet for Heart',
      pages: [
        {
          tHi: 'हार्ट-हेल्दी डाइट क्या है?', tEn: 'What Is a Heart-Healthy Diet?',
          pHi: ['ताज़ा सब्ज़ियाँ, फल, साबुत अनाज, दालें और सीमित स्वस्थ वसा का संतुलन।', 'तले हुए, पैक्ड और अधिक मीठे खाद्य पदार्थों को सीमित रखें।', 'पोषण को हमेशा अपनी बीमारी (शुगर, BP, किडनी) के अनुसार समायोजित करें।'],
          pEn: ['A balance of vegetables, fruits, whole grains, legumes, and modest healthy fats.', 'Limit deep-fried, ultra-processed, and sugary foods.', 'Always adapt meals to diabetes, hypertension, kidney disease, and clinician advice.']
        },
        {
          tHi: 'DASH डाइट', tEn: 'DASH Diet',
          pHi: ['ब्लड प्रेशर नियंत्रण में सहायक — सब्ज़ियाँ, फल, कम वसा डेयरी और कम नमक पर ज़ोर।', 'भारतीय रूप: मूंग दाल, लौकी, पालक, दही, रोटी और बिना नमक भुने चने।', 'किडनी रोग (CKD) होने पर पोटैशियम/फ़ॉस्फेट की सलाह डॉक्टर से लें।'],
          pEn: ['Supports BP control by emphasizing vegetables, fruits, low-fat dairy, and lower sodium.', 'Indian examples: moong dal, bottle gourd, greens, plain curd, roti, unsalted roasted chana.', 'If you have CKD, confirm potassium/phosphate limits with your doctor first.']
        },
        {
          tHi: 'मेडिटेरेनियन डाइट पैटर्न', tEn: 'Mediterranean Diet Pattern',
          pHi: ['सब्ज़ियाँ, दालें, मेवे, साबुत अनाज और स्वस्थ असंतृप्त तेलों पर केंद्रित।', 'रेड मीट और प्रोसेस्ड स्नैक्स की मात्रा कम रखी जाती है।', 'सीमित मात्रा में अखरोट, बादाम और घर का बना संतुलित भोजन उपयोगी है।'],
          pEn: ['Focuses on vegetables, legumes, nuts, whole grains, and unsaturated oils.', 'Keeps red meat and processed snacks low.', 'Easily adapted with local Indian dals, sabzi, and small portions of nuts.']
        },
        {
          tHi: 'कम नमक (Salt-Restricted) आहार', tEn: 'Salt-Restricted Diet',
          pHi: ['अचार, पापड़, नमकीन, पैक्ड सूप और सॉस में छिपा नमक कम करें।', 'खाने की मेज़ पर ऊपर से नमक न डालें।', 'स्वाद के लिए नींबू, अदरक, लहसुन और हल्के मसाले इस्तेमाल करें।'],
          pEn: ['Cut back on hidden salt in pickles, papad, namkeen, packaged soups, and sauces.', 'Avoid adding extra salt at the table.', 'Flavor dishes with lemon, ginger, garlic, and fresh herbs.']
        },
        {
          tHi: 'अन्य स्वस्थ आहार पैटर्न', tEn: 'Other Healthy Dietary Patterns',
          pHi: ['प्लांट-फ़ॉरवर्ड (शाकाहारी-प्रधान) और फाइबर-समृद्ध आहार।', 'छोटे, नियमित भोजन समय और पर्याप्त मात्रा में पानी (यदि कोई तरल सीमा न हो)।', 'किसी भी क्रैश डाइट या बिना सलाह सप्लीमेंट से बचें।'],
          pEn: ['Plant-forward, fiber-rich home-cooked eating patterns.', 'Consistent meal timing and hydration (unless on a clinician-advised fluid limit).', 'Avoid fad or crash diets and unapproved supplements.']
        },
        {
          tHi: 'अपनी हार्ट-हेल्दी थाली बनाएँ', tEn: 'Build Your Heart-Healthy Plate',
          pHi: ['आधी थाली: हरी सब्ज़ियाँ और सलाद।', 'चौथाई थाली: साबुत अनाज (रोटी, दलिया, ओट्स)।', 'चौथाई थाली: प्रोटीन (दाल, कम-वसा पनीर, अंडे का सफ़ेद भाग, या मछली)।'],
          pEn: ['Half plate: colorful vegetables and salad.', 'Quarter plate: whole grains (roti, dalia, oats).', 'Quarter plate: protein (dal, low-fat paneer, egg whites, or fish).']
        }
      ]
    },

    'exercise-fitness': {
      category: 'exercise',
      icon: '🚶',
      artType: 'walk',
      titleHi: 'व्यायाम और फ़िटनेस',
      titleEn: 'Exercise & Fitness',
      pages: [
        {
          tHi: 'व्यायाम क्यों ज़रूरी है?', tEn: 'Why Exercise Matters',
          pHi: ['नियमित गतिविधि दिल की कार्यक्षमता, सहनशक्ति और मूड को बेहतर बनाती है।', 'यह BP, शुगर, कोलेस्ट्रॉल और वज़न प्रबंधन में सहायक है।', 'हर दिन थोड़ी गतिविधि भी बिना चले रहने से बेहतर है।'],
          pEn: ['Regular activity strengthens stamina, heart efficiency, and mood.', 'It supports BP, glucose, cholesterol, and weight control.', 'Even small daily bouts of movement matter.']
        },
        {
          tHi: 'व्यायाम और ब्लड प्रेशर', tEn: 'Exercise & Blood Pressure',
          pHi: ['नियमित तेज़ चलना (brisk walking) BP नियंत्रण में मददगार हो सकता है।', 'साँस रोककर भारी वज़न उठाने से बचें।', 'यदि BP बहुत बढ़ा हो तो पहले डॉक्टर से अनुमति लें।'],
          pEn: ['Regular walking supports blood pressure control.', 'Avoid heavy straining or holding your breath while lifting.', 'Get clinical clearance before vigorous activity if BP is poorly controlled.']
        },
        {
          tHi: 'व्यायाम और डायबिटीज़', tEn: 'Exercise & Diabetes',
          pHi: ['चलने और हल्के व्यायाम से शरीर इंसुलिन का बेहतर उपयोग करता है।', 'भोजन के बाद 10–15 मिनट की हल्की सैर शुगर स्थिर रखने में सहायक है।', 'लो शुगर के लक्षण (पसीना, चक्कर) होने पर तुरंत रुकें।'],
          pEn: ['Movement helps muscles use glucose more effectively.', 'A gentle 10–15 minute post-meal walk helps steady blood sugar.', 'Stop immediately if low-sugar symptoms appear.']
        },
        {
          tHi: 'हार्ट अटैक के बाद व्यायाम', tEn: 'Exercise After Heart Attack',
          pHi: ['डिस्चार्ज के बाद गतिविधि की शुरुआत हमेशा डॉक्टर की सलाह से करें।', 'कार्डियक रिहैबिलिटेशन (निगरानी में व्यायाम) सबसे सुरक्षित तरीका है।', 'अचानक सीने में दर्द या अधिक साँस फूलने पर तुरंत रुकें।'],
          pEn: ['Restart activity after a heart attack only as cleared by your cardiologist.', 'Supervised cardiac rehabilitation is the safest structured path.', 'Stop immediately if chest pain or severe breathlessness occurs.']
        },
        {
          tHi: 'हार्ट फ़ेल्योर में व्यायाम', tEn: 'Exercise in Heart Failure',
          pHi: ['व्यक्तिगत क्षमता के अनुसार हल्की, नियमित गतिविधि लाभदायक होती है।', 'अपनी गति और अवधि हमेशा डॉक्टर से पूछकर तय करें।', 'अचानक सूजन, वज़न वृद्धि या साँस फूलना बढ़ने पर व्यायाम रोककर दिखाएँ।'],
          pEn: ['Light, paced activity tailored to personal capacity is helpful.', 'Never follow a one-size-fits-all plan — confirm with your clinician.', 'Pause and seek review if swelling, weight, or breathlessness worsens.']
        },
        {
          tHi: 'सक्रिय जीवनशैली बनाएँ', tEn: 'Build an Active Lifestyle',
          pHi: ['हर 30–60 मिनट बैठने के बाद 2–3 मिनट खड़े हों या टहलें।', 'सुबह या शाम की सुरक्षित सैर को अपनी दिनचर्या बनाएँ।', 'गर्मी/ठंड में उचित कपड़ों और हाइड्रेशन का ध्यान रखें।'],
          pEn: ['Take short standing or walking breaks every 30–60 minutes of sitting.', 'Anchor a gentle walk to your daily routine.', 'Dress appropriately for weather and pace yourself comfortably.']
        }
      ]
    },

    'sleep-stress': {
      category: 'sleep',
      icon: '😴',
      artType: 'sleep',
      titleHi: 'नींद और तनाव प्रबंधन',
      titleEn: 'Sleep & Stress Management',
      pages: [
        {
          tHi: 'नींद क्यों ज़रूरी है?', tEn: 'Why Sleep Matters',
          pHi: ['गहरी नींद के दौरान दिल की धड़कन और ब्लड प्रेशर स्वाभाविक रूप से शांत होते हैं।', 'अच्छी नींद शरीर की मरम्मत और ऊर्जा संतुलन में मदद करती है।', 'रोज़ एक नियमित समय पर सोने-जागने की आदत बनाएँ।'],
          pEn: ['Heart rate and BP naturally dip during restful sleep.', 'Sleep supports physical recovery and daytime energy.', 'Keep a consistent bedtime and wake-up schedule.']
        },
        {
          tHi: 'खराब नींद का दिल पर असर', tEn: 'How Poor Sleep Affects the Heart',
          pHi: ['लगातार कम नींद BP, तनाव हार्मोन और शुगर नियंत्रण को बिगाड़ सकती है।', 'ज़ोर से खर्राटे या नींद में साँस रुकना (Sleep Apnea) दिल पर बोझ डालता है।', 'यदि ऐसा हो तो अपने डॉक्टर को ज़रूर बताएँ।'],
          pEn: ['Chronic poor sleep can worsen BP, stress hormones, and glucose control.', 'Loud snoring or breathing pauses may indicate sleep apnea.', 'Discuss persistent sleep issues with your clinician.']
        },
        {
          tHi: 'लंबे समय तक बैठने से बचें', tEn: 'Break Long Sitting Periods',
          pHi: ['लगातार कई घंटे बैठना रक्त संचार और सेहत के लिए ठीक नहीं है।', 'काम या टीवी के बीच हल्की स्ट्रेचिंग या टहलने का ब्रेक लें।', 'लिफ़्ट के बजाय जहाँ सुरक्षित हो वहाँ सीढ़ियों का सीमित उपयोग करें।'],
          pEn: ['Prolonged uninterrupted sitting negatively affects metabolic health.', 'Add gentle stretching or standing breaks during screen time.', 'Build light movement naturally into your day.']
        },
        {
          tHi: 'तनाव और आपका दिल', tEn: 'Stress and Your Heart',
          pHi: ['लंबे मानसिक तनाव से धड़कन तेज़ और BP बढ़ा हुआ रह सकता है।', 'तनाव के कारण अनहेल्दी खाना, धूम्रपान या नींद की कमी बढ़ सकती है।', 'परिवार व दोस्तों से संवाद तनाव कम करने में मददगार है।'],
          pEn: ['Ongoing stress elevates stress hormones, heart rate, and BP.', 'It can also push unhealthy eating, smoking, or poor sleep.', 'Social support and healthy routines help buffer daily stress.']
        },
        {
          tHi: 'प्राणायाम, योग और रिलैक्सेशन', tEn: 'Pranayama, Yoga & Relaxation',
          pHi: ['धीमी गहरी साँस, हल्का योग और ध्यान मन को शांत करने में सहायक हैं।', 'ध्यान रखें: योग या रिलैक्सेशन हृदय रोग का इलाज नहीं करते — ये केवल सहायक हैं।', 'डॉक्टर की बताई दवाइयाँ कभी न छोड़ें।'],
          pEn: ['Slow breathing, gentle yoga, and relaxation help calm stress responses.', 'Important: yoga and relaxation do not cure cardiovascular disease.', 'Always continue prescribed medical treatment alongside lifestyle habits.']
        },
        {
          tHi: 'स्वस्थ दैनिक आदतें बनाएँ', tEn: 'Build Healthy Daily Habits',
          pHi: ['सोने से 1 घंटे पहले मोबाइल स्क्रीन और भारी भोजन से बचें।', 'दोपहर बाद चाय/कॉफ़ी कम करें ताकि नींद बेहतर हो।', 'छोटी, नियमित आदतें लंबे समय में बड़ा बदलाव लाती हैं।'],
          pEn: ['Avoid screens and heavy meals close to bedtime.', 'Limit late-day caffeine to protect sleep quality.', 'Consistent small habits create lasting wellbeing.']
        }
      ]
    },

    'warning-signs': {
      category: 'emergency',
      icon: '🚨',
      artType: 'alert',
      titleHi: 'चेतावनी के संकेत और आपातकालीन मदद',
      titleEn: 'Warning Signs & Emergency Help',
      pages: [
        {
          tHi: 'हार्ट अटैक के लक्षण पहचानें', tEn: 'Recognise Heart Attack Symptoms',
          pHi: ['सीने में नया या बढ़ता दर्द, दबाव, जलन या भारीपन।', 'दर्द बाएँ हाथ, जबड़े, कंधे या पीठ तक फैल सकता है।', 'साथ में ठंडा पसीना, मतली, चक्कर या अचानक साँस फूलना।'],
          pEn: ['New or worsening chest pain, pressure, tightness, or burning.', 'Discomfort spreading to arm, jaw, shoulder, or back.', 'Cold sweat, nausea, dizziness, or sudden breathlessness.']
        },
        {
          tHi: 'स्ट्रोक के चेतावनी संकेत (BE-FAST)', tEn: 'Warning Signs of Stroke',
          pHi: ['चेहरे का एक हिस्सा अचानक टेढ़ा होना या सुन्न पड़ना।', 'एक हाथ या पैर में अचानक कमज़ोरी।', 'बोलने में लड़खड़ाहट, देखने में दिक्कत या अचानक संतुलन बिगड़ना।'],
          pEn: ['Sudden facial drooping or numbness on one side.', 'Sudden arm or leg weakness.', 'Slurred speech, sudden vision loss, or loss of balance.']
        },
        {
          tHi: 'तेज़ साँस फूलना और अन्य आपातकाल', tEn: 'Severe Breathlessness and Other Emergencies',
          pHi: ['आराम से बैठने या लेटने पर भी अचानक साँस लेने में गंभीर कठिनाई।', 'बेहोश होना या आँखों के आगे अचानक अंधेरा छाना।', 'खून पतला करने की दवा पर बड़ी या न रुकने वाली ब्लीडिंग।'],
          pEn: ['Severe breathlessness even while resting or lying down.', 'Fainting, collapse, or sudden blackout.', 'Significant or uncontrolled bleeding while on blood thinners.']
        },
        {
          tHi: 'धड़कन कब चिंताजनक होती है?', tEn: 'When Palpitations Become Concerning',
          pHi: ['तेज़ या अनियमित धड़कन के साथ चक्कर, पसीना या बेहोशी।', 'धड़कन के साथ सीने में दर्द या साँस फूलना।', 'इन स्थितियों में इंतज़ार न करें — तुरंत अस्पताल जाएँ।'],
          pEn: ['Fast or irregular heartbeat with dizziness, sweating, or fainting.', 'Palpitations accompanied by chest discomfort or breathlessness.', 'Do not wait at home — seek urgent medical care.']
        },
        {
          tHi: 'आपातकाल में क्या करें?', tEn: 'What to Do in an Emergency',
          pHi: ['व्यक्ति को शांत बैठाएँ और आसपास किसी को मदद के लिए बुलाएँ।', 'तुरंत भारत के आपातकालीन नंबर 112 (या एम्बुलेंस 108) पर कॉल करें।', 'खुद गाड़ी न चलाएँ और तुरंत नज़दीकी आपातकालीन अस्पताल पहुँचें।'],
          pEn: ['Keep the person seated calmly and alert someone nearby.', 'Call 112 (or ambulance 108) immediately.', 'Never drive yourself to the hospital.']
        },
        {
          tHi: 'आपातकालीन मदद: देर न करें', tEn: 'Emergency Help: Do Not Delay',
          pHi: ['इन लक्षणों में ऐप के संदेश या WhatsApp अपॉइंटमेंट का इंतज़ार न करें।', 'संदिग्ध लक्षण होने पर समय की हर एक मिनट महत्वपूर्ण होती है।', 'तुरंत आपातकालीन चिकित्सा सहायता लें।'],
          pEn: ['Never route emergency symptoms to WhatsApp or routine appointment requests.', 'Every minute matters during a suspected cardiac or stroke emergency.', 'Seek immediate emergency medical care.']
        }
      ]
    }
  });
})(window);
