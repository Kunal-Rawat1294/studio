import { type FaqItem } from './types';

export const languages = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी' },
  { value: 'te', label: 'తెలుగు' },
  { value: 'ta', label: 'தமிழ்' },
  { value: 'kn', label: 'ಕನ್ನಡ' },
];

export const categories = [
  { id: 'notices', name: 'Notices' },
  { id: 'scholarships', name: 'Scholarships' },
  { id: 'deadlines', name: 'Deadlines' },
  { id: 'eligibility', name: 'Eligibility' },
  { id: 'documents', name: 'Documents' },
] as const;


export const faqs: FaqItem[] = [
  {
    id: 'sih-2025-deadline',
    category: 'deadlines',
    tags: ['scholarship', 'application'],
    translations: [
      {
        language: 'en',
        question: 'When is the scholarship application deadline?',
        answer: 'The deadline for the SIH 2025 scholarship is September 30, 2025. Make sure to submit all required documents online before this date.',
      },
      {
        language: 'hi',
        question: 'छात्रवृत्ति आवेदन की अंतिम तिथि कब है?',
        answer: 'SIH 2025 छात्रवृत्ति के लिए अंतिम तिथि 30 सितंबर, 2025 है। सुनिश्चित करें कि इस तिथि से पहले सभी आवश्यक दस्तावेज़ ऑनलाइन जमा कर दें।',
      },
      {
        language: 'te',
        question: 'స్కాలర్‌షిప్ దరఖాస్తుకు చివరి తేదీ ఎప్పుడు?',
        answer: 'SIH 2025 స్కాలర్‌షిప్ కోసం చివరి తేదీ సెప్టెంబర్ 30, 2025. ఈ తేదీకి ముందు అవసరమైన అన్ని పత్రాలను ఆన్‌లైన్‌లో సమర్పించాలని నిర్ధారించుకోండి.',
      },
      {
        language: 'ta',
        question: 'கல்வி உதவித்தொகை விண்ணப்பத்திற்கான கடைசி தேதி எப்போது?',
        answer: 'SIH 2025 கல்வி உதவித்தொகைக்கான கடைசி தேதி செப்டம்பர் 30, 2025. இந்த தேதிக்கு முன்னர் தேவையான அனைத்து ஆவணங்களையும் ஆன்லைனில் சமர்ப்பிக்கவும்.',
      },
      {
        language: 'kn',
        question: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಯ ಅಂತಿಮ ದಿನಾಂಕ ಯಾವಾಗ?',
        answer: 'ಎಸ್‌ಐಎಚ್ 2025 ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಕೊನೆಯ ದಿನಾಂಕ ಸೆಪ್ಟೆಂಬರ್ 30, 2025. ಈ ದಿನಾಂಕದ ಮೊದಲು ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ದಾಖಲೆಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      },
    ],
  },
  {
    id: 'eligibility-criteria',
    category: 'eligibility',
    tags: ['scholarship', 'requirements'],
    translations: [
      {
        language: 'en',
        question: 'What are the eligibility criteria for the scholarship?',
        answer: 'Applicants must be full-time students with a minimum GPA of 3.0. Please refer to the official notice #E-101 for detailed criteria.',
      },
      {
        language: 'hi',
        question: 'छात्रवृत्ति के लिए पात्रता मानदंड क्या हैं?',
        answer: 'आवेदक न्यूनतम 3.0 GPA के साथ पूर्णकालिक छात्र होने चाहिए। विस्तृत मानदंडों के लिए कृपया आधिकारिक सूचना #E-101 देखें।',
      },
      {
        language: 'te',
        question: 'స్కాలర్‌షిప్ కోసం అర్హత ప్రమాణాలు ఏమిటి?',
        answer: 'దరఖాస్తుదారులు కనీసం 3.0 GPAతో పూర్తి-సమయం విద్యార్థులు అయి ఉండాలి. దయచేసి వివరణాత్మక ప్రమాణాల కోసం అధికారిక నోటీసు #E-101ని చూడండి.',
      },
      {
        language: 'ta',
        question: 'கல்வி உதவித்தொகைக்கான தகுதி நிபந்தனைகள் என்ன?',
        answer: 'விண்ணப்பதாரர்கள் குறைந்தபட்சம் 3.0 GPA உடன் முழுநேர மாணவர்களாக இருக்க வேண்டும். விரிவான நிபந்தனைகளுக்கு அதிகாரப்பூர்வ அறிவிப்பு #E-101 ஐப் பார்க்கவும்.',
      },
      {
        language: 'kn',
        question: 'ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಅರ್ಹತಾ ಮಾನದಂಡಗಳೇನು?',
        answer: 'ಅರ್ಜಿದಾರರು ಕನಿಷ್ಠ 3.0 GPA ಹೊಂದಿರುವ ಪೂರ್ಣಾವಧಿಯ ವಿದ್ಯಾರ್ಥಿಗಳಾಗಿರಬೇಕು. ವಿವರವಾದ ಮಾನದಂಡಗಳಿಗಾಗಿ ದಯವಿಟ್ಟು ಅಧಿಕೃತ ಸೂಚನೆ #E-101 ಅನ್ನು ನೋಡಿ.',
      },
    ],
  },
  {
    id: 'required-documents',
    category: 'documents',
    tags: ['application', 'forms'],
    translations: [
      {
        language: 'en',
        question: 'What documents are required for the application?',
        answer: 'You will need to submit your academic transcripts, a letter of recommendation, and a personal statement. All documents must be in PDF format.',
      },
      {
        language: 'hi',
        question: 'आवेदन के लिए कौन से दस्तावेज़ आवश्यक हैं?',
        answer: 'आपको अपनी शैक्षणिक प्रतिलेख, एक सिफारिश पत्र और एक व्यक्तिगत विवरण जमा करना होगा। सभी दस्तावेज़ PDF प्रारूप में होने चाहिए।',
      },
      {
        language: 'te',
        question: 'దరఖాస్తుకు ఏ పత్రాలు అవసరం?',
        answer: 'మీరు మీ అకడమిక్ ట్రాన్స్‌క్రిప్ట్‌లు, సిఫార్సు లేఖ మరియు వ్యక్తిగత ప్రకటనను సమర్పించాలి. అన్ని పత్రాలు PDF ఫార్మాట్‌లో ఉండాలి.',
      },
      {
        language: 'ta',
        question: 'விண்ணப்பத்திற்கு என்ன ஆவணங்கள் தேவை?',
        answer: 'உங்கள் கல்விப் பதிவுகள், ஒரு பரிந்துரைக் கடிதம் மற்றும் ஒரு தனிப்பட்ட அறிக்கையை நீங்கள் சமர்ப்பிக்க வேண்டும். அனைத்து ஆவணங்களும் PDF வடிவத்தில் இருக்க வேண்டும்.',
      },
      {
        language: 'kn',
        question: 'ಅರ್ಜಿಗೆ ಯಾವ ದಾಖಲೆಗಳು ಬೇಕಾಗುತ್ತವೆ?',
        answer: 'ನಿಮ್ಮ ಶೈಕ್ಷಣಿಕ ಪ್ರತಿಗಳು, ಶಿಫಾರಸು ಪತ್ರ ಮತ್ತು ವೈಯಕ್ತಿಕ ಹೇಳಿಕೆಯನ್ನು ನೀವು ಸಲ್ಲಿಸಬೇಕಾಗುತ್ತದೆ. ಎಲ್ಲಾ ದಾಖಲೆಗಳು ಪಿಡಿಎಫ್ ರೂಪದಲ್ಲಿರಬೇಕು.',
      },
    ],
  },
  {
    id: 'notice-updates',
    category: 'notices',
    tags: ['general', 'updates'],
    translations: [
        {
            language: 'en',
            question: 'Where can I find the latest notices?',
            answer: 'All recent notices and updates are posted on the main university portal under the "Announcements" section. Please check there regularly for new information.'
        },
        {
            language: 'hi',
            question: 'नवीनतम सूचनाएं कहां मिलेंगी?',
            answer: 'सभी हालिया सूचनाएं और अपडेट मुख्य विश्वविद्यालय पोर्टल पर "घोषणाएं" अनुभाग के तहत पोस्ट किए जाते हैं। नई जानकारी के लिए कृपया वहां नियमित रूप से जांच करें।'
        },
        {
            language: 'te',
            question: 'తాజా నోటీసులను నేను ఎక్కడ కనుగొనగలను?',
            answer: '"ప్రకటనలు" విభాగం కింద ప్రధాన విశ్వవిద్యాలయ పోర్టల్‌లో అన్ని ఇటీవలి నోటీసులు మరియు నవీకరణలు పోస్ట్ చేయబడతాయి. దయచేసి కొత్త సమాచారం కోసం అక్కడ క్రమం తప్పకుండా తనిఖీ చేయండి.'
        },
        {
            language: 'ta',
            question: 'சமீபத்திய அறிவிப்புகளை நான் எங்கே காணலாம்?',
            answer: 'அனைத்து சமீபத்திய அறிவிப்புகள் மற்றும் புதுப்பிப்புகள் பிரதான பல்கலைக்கழக இணையதளத்தில் "அறிவிப்புகள்" பிரிவின் கீழ் வெளியிடப்படுகின்றன. புதிய தகவல்களுக்கு அங்கு தவறாமல் சரிபார்க்கவும்.'
        },
        {
            language: 'kn',
            question: 'ನಾನು ಇತ್ತೀಚಿನ ಸೂಚನೆಗಳನ್ನು ಎಲ್ಲಿ ಕಂಡುಹಿಡಿಯಬಹುದು?',
            answer: 'ಎಲ್ಲಾ ಇತ್ತೀಚಿನ ಸೂಚನೆಗಳು ಮತ್ತು ನವೀಕರಣಗಳನ್ನು ಮುಖ್ಯ ವಿಶ್ವವಿದ್ಯಾಲಯ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ "ಘೋಷಣೆಗಳು" ವಿಭಾಗದ ಅಡಿಯಲ್ಲಿ ಪೋಸ್ಟ್ ಮಾಡಲಾಗಿದೆ. ಹೊಸ ಮಾಹಿತಿಗಾಗಿ ದಯವಿಟ್ಟು ಅಲ್ಲಿ ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ.'
        }
    ]
  }
];
