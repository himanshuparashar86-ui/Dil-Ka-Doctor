/**
 * Dil Ka Doctor® 2.0 — Structured Diet Education & 7-Day Indian Meal Charts
 * DRAFT: General educational templates only — requires clinical review.
 * SAFETY: Does NOT prescribe universal potassium, phosphate, protein, sodium, or fluid limits
 * for CKD or heart failure. Patients with complex comorbidities need individualised diet guidance.
 */
(function (global) {
  'use strict';

  global.DKD_DIET_CATEGORIES = [
    { id: 'daily', icon: '🍽️', labelHi: 'दैनिक दिल-स्वस्थ डाइट', labelEn: 'Daily Heart Diet' },
    { id: 'stent', icon: '🫀', labelHi: 'स्टेंट / हार्ट अटैक के बाद', labelEn: 'After Stent / Heart Attack' },
    { id: 'lowsalt', icon: '🧂', labelHi: 'कम नमक (Low Salt)', labelEn: 'Low Salt' },
    { id: 'cholesterol', icon: '🥑', labelHi: 'कोलेस्ट्रॉल-फ्रेंडली', labelEn: 'Cholesterol-Friendly' },
    { id: 'diabetes', icon: '🌾', labelHi: 'डायबिटीज़-फ्रेंडली', labelEn: 'Diabetes-Friendly' },
    { id: 'weight', icon: '⚖️', labelHi: 'वज़न प्रबंधन', labelEn: 'Weight Management' },
    { id: 'hf', icon: '💧', labelHi: 'हार्ट फ़ेल्योर डाइट शिक्षा', labelEn: 'Heart Failure Education' },
    { id: 'ckd', icon: '🩺', labelHi: 'किडनी रोग डाइट शिक्षा', labelEn: 'Kidney Disease Education' }
  ];

  global.DKD_DIET_NOTES = {
    daily: {
      hi: 'आधी थाली सब्ज़ियाँ/सलाद, चौथाई हिस्सा साबुत अनाज (रोटी/दलिया) और चौथाई हिस्सा प्रोटीन (दाल/पनीर/अंडा/मछली)। तेल सीमित रखें और पैक्ड/तले स्नैक्स से बचें।',
      en: 'Fill half your plate with vegetables/salad, a quarter with whole grains, and a quarter with protein (dal, paneer, egg white, fish). Keep cooking oil moderate and limit fried/packaged snacks.'
    },
    stent: {
      hi: 'स्टेंट के बाद हल्का, ताज़ा और घर का बना भोजन लें। एक साथ बहुत भारी भोजन न करें। डॉक्टर द्वारा बताई दवाइयाँ कभी बंद न करें।',
      en: 'After a stent, prefer light, fresh home-cooked meals. Avoid very heavy single meals and continue prescribed medicines uninterrupted.'
    },
    lowsalt: {
      hi: 'खाने में ऊपर से नमक न डालें। अचार, पापड़, नमकीन, सूप पैकेट और प्रोसेस्ड चीज़ कम करें। स्वाद के लिए नींबू, अदरक, लहसुन और हल्के मसाले इस्तेमाल करें।',
      en: 'Avoid adding extra salt at the table. Reduce pickles, papad, namkeen, packaged soups, and processed foods. Flavor with lemon, ginger, garlic, and herbs.'
    },
    cholesterol: {
      hi: 'ओट्स, दलिया, दालें, फल, हरी सब्ज़ियाँ, और सीमित मात्रा में अखरोट/बादाम लाभदायक हैं। डालडा, बार-बार तला तेल, और ट्रांस-फ़ैट से बचें।',
      en: 'Oats, dalia, dals, fruits, leafy vegetables, and small portions of nuts help. Avoid vanaspati, reused frying oil, and trans fats.'
    },
    diabetes: {
      hi: 'मैदे और मीठे पेय से बचें। साबुत अनाज, फाइबर युक्त सब्ज़ियाँ और नियमित समय पर छोटा भोजन लें। फल चुनते समय मात्रा का ध्यान रखें।',
      en: 'Avoid refined flour and sugary drinks. Choose whole grains, high-fiber vegetables, and regular balanced meals. Keep fruit portions moderate.'
    },
    weight: {
      hi: 'धीरे-धीरे और संतुलित मात्रा में खाएँ। छोटी प्लेट इस्तेमाल करें, पर्याप्त पानी पिएँ (यदि डॉक्टर ने पानी की कोई सीमा न लगाई हो), और रोज़ सक्रिय रहें।',
      en: 'Eat slowly with mindful portions. Use a smaller plate, stay hydrated (unless your doctor advised a fluid limit), and stay regularly active.'
    },
    hf: {
      hi: 'महत्वपूर्ण सुरक्षा सूचना: हार्ट फ़ेल्योर में नमक और पानी/तरल की मात्रा हर मरीज़ के लिए अलग होती है। यहाँ कोई सामान्य सीमा तय नहीं की जाती — अपनी व्यक्तिगत मात्रा हमेशा अपने कार्डियोलॉजिस्ट से पूछें।',
      en: 'Clinical Safety Note: Salt and fluid guidance in heart failure is individualised for each patient. No universal limit is prescribed here — always confirm your personal target with your cardiologist.'
    },
    ckd: {
      hi: 'महत्वपूर्ण सुरक्षा सूचना: किडनी रोग (CKD) में पोटैशियम, फॉस्फेट, प्रोटीन, सोडियम और पानी की सीमा रिपोर्ट और स्टेज के अनुसार बदलती है। कृपया अपनी रिपोर्ट देखकर डॉक्टर/डाइटीशियन से व्यक्तिगत डाइट प्लान लें।',
      en: 'Clinical Safety Note: In chronic kidney disease (CKD), potassium, phosphate, protein, sodium, and fluid guidance depend on lab results and stage. Always obtain an individualised plan from your doctor or dietitian.'
    }
  };

  // Sample 7-day Indian balanced educational meal chart (veg & non-veg options)
  global.DKD_WEEKLY_CHART = {
    veg: [
      { dayHi: 'सोमवार', dayEn: 'Monday', b: 'Vegetable dalia / ओट्स उपमा', mm: '1 मौसमी फल (सेब/अमरूद)', l: '2 रोटी + मूंग दाल + लौकी सब्ज़ी + सलाद', e: 'भुना मखाना + बिना चीनी चाय', d: '1-2 रोटी + पनीर भुर्जी (कम तेल) + हरी सब्ज़ी' },
      { dayHi: 'मंगलवार', dayEn: 'Tuesday', b: 'बेसन चीला + हरी चटनी', mm: 'नारियल पानी / छाछ (कम नमक)', l: 'ब्राउन राइस/रोटी + राजमा + खीरा सलाद', e: 'भुने चने + फल', d: 'मूंग दाल खिचड़ी + मिक्स वेज रायता' },
      { dayHi: 'बुधवार', dayEn: 'Wednesday', b: 'ओट्स पोहा (खूब सब्ज़ियाँ)', mm: 'अमरूद / पपीता', l: '2 रोटी + अरहर दाल + भिंडी + सलाद', e: 'हर्बल चाय + 5 बादाम, 2 अखरोट', d: '1-2 रोटी + सोया/तोरी सब्ज़ी + सूप (घर का)' },
      { dayHi: 'गुरुवार', dayEn: 'Thursday', b: 'इडली + सांभर (कम नमक)', mm: 'संतरा / सेब', l: '2 रोटी + चना दाल + पालक सब्ज़ी + दही', e: 'अंकुरित मूंग चाट (कम नमक)', d: 'दलिया + हल्की सब्ज़ी (कम तेल)' },
      { dayHi: 'शुक्रवार', dayEn: 'Friday', b: 'मूंग दाल चीला', mm: '1 नाशपाती / सेब', l: '2 रोटी + छोले (कम तेल) + सलाद', e: 'भुना मखाना + नींबू पानी (बिना चीनी)', d: '1-2 रोटी + लौकी/टिंडा + मसूर दाल' },
      { dayHi: 'शनिवार', dayEn: 'Saturday', b: 'वेजिटेबल उपमा', mm: 'पपीता बाउल', l: 'रोटी + थोड़ा चावल + कढ़ी (कम तेल) + सलाद', e: 'रोस्टेड चना + चाय', d: 'मिक्स दाल सूप + 1-2 रोटी + गोभी/मटर' },
      { dayHi: 'रविवार', dayEn: 'Sunday', b: 'स्टफ्ड रागी/ज्वार रोटी + दही', mm: 'मौसमी फल', l: '2 रोटी + दाल तड़का (कम घी) + सब्ज़ी + सलाद', e: 'हल्के नट्स + ग्रीन टी', d: 'खिचड़ी + हरी सब्ज़ी सलाद' }
    ],
    nonveg: [
      { dayHi: 'सोमवार', dayEn: 'Monday', b: '2 Egg white omelette + 1 whole wheat toast', mm: '1 मौसमी फल', l: '2 रोटी + ग्रिल्ड चिकन + सलाद', e: 'भुना मखाना + चाय (कम/बिना चीनी)', d: 'दाल + लौकी सब्ज़ी + 1-2 रोटी' },
      { dayHi: 'मंगलवार', dayEn: 'Tuesday', b: 'ओट्स + उबले अंडे का सफ़ेद हिस्सा', mm: 'पपीता / अमरूद', l: 'रोटी + फिश करी (कम तेल) + सलाद', e: 'भुने चने', d: 'मूंग दाल खिचड़ी + सब्ज़ी' },
      { dayHi: 'बुधवार', dayEn: 'Wednesday', b: 'बेसन चीला + हरी चटनी', mm: 'सेब / संतरा', l: '2 रोटी + दाल + मिक्स वेज + सलाद', e: '5 बादाम + 2 अखरोट', d: 'हल्का चिकन सूप + 1 रोटी + सलाद' },
      { dayHi: 'गुरुवार', dayEn: 'Thursday', b: 'वेज पोहा + 2 egg whites', mm: 'मौसमी फल', l: '2 रोटी + राजमा/चिकन स्ट्यू + सलाद', e: 'अंकुरित मूंग', d: '1-2 रोटी + पालक + हल्की मछली/दाल' },
      { dayHi: 'शुक्रवार', dayEn: 'Friday', b: 'इडली + सांभर (कम नमक)', mm: 'अमरूद / सेब', l: '2 रोटी + ग्रिल्ड फिश + हरी सब्ज़ी', e: 'भुना मखाना', d: 'वेज दलिया + कम तेल सब्ज़ी' },
      { dayHi: 'शनिवार', dayEn: 'Saturday', b: 'मूंग दाल चीला + पनीर', mm: 'पपीता', l: '2 रोटी + दाल + चिकन (कम तेल) + सलाद', e: 'रोस्टेड चना + नींबू पानी', d: '1-2 रोटी + तोरी + क्लियर सूप' },
      { dayHi: 'रविवार', dayEn: 'Sunday', b: 'उबले अंडे (सफ़ेद भाग) + फल', mm: 'नारियल पानी (यदि अनुमत)', l: '2 रोटी + फिश/चिकन हल्की करी + सलाद', e: 'ग्रीन टी + नट्स', d: 'दाल खिचड़ी + सलाद' }
    ]
  };
})(window);
