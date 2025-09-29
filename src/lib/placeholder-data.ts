import { type FaqItem } from './types';

export const languages = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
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
        language: 'es',
        question: '¿Cuándo es la fecha límite para la solicitud de beca?',
        answer: 'La fecha límite para la beca SIH 2025 es el 30 de septiembre de 2025. Asegúrese de enviar todos los documentos requeridos en línea antes de esta fecha.',
      },
      {
        language: 'hi',
        question: 'छात्रवृत्ति आवेदन की अंतिम तिथि कब है?',
        answer: 'SIH 2025 छात्रवृत्ति के लिए अंतिम तिथि 30 सितंबर, 2025 है। सुनिश्चित करें कि इस तिथि से पहले सभी आवश्यक दस्तावेज़ ऑनलाइन जमा कर दें।',
      },
      {
        language: 'fr',
        question: "Quelle est la date limite de demande de bourse?",
        answer: "La date limite pour la bourse SIH 2025 est le 30 septembre 2025. Assurez-vous de soumettre tous les documents requis en ligne avant cette date.",
      },
      {
        language: 'de',
        question: 'Wann ist die Bewerbungsfrist für das Stipendium?',
        answer: 'Die Frist für das SIH 2025 Stipendium ist der 30. September 2025. Stellen Sie sicher, dass Sie alle erforderlichen Unterlagen vor diesem Datum online einreichen.',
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
        language: 'es',
        question: '¿Cuáles son los criterios de elegibilidad para la beca?',
        answer: 'Los solicitantes deben ser estudiantes a tiempo completo con un GPA mínimo de 3.0. Consulte el aviso oficial #E-101 para conocer los criterios detallados.',
      },
      {
        language: 'hi',
        question: 'छात्रवृत्ति के लिए पात्रता मानदंड क्या हैं?',
        answer: 'आवेदक न्यूनतम 3.0 GPA के साथ पूर्णकालिक छात्र होने चाहिए। विस्तृत मानदंडों के लिए कृपया आधिकारिक सूचना #E-101 देखें।',
      },
       {
        language: 'fr',
        question: "Quels sont les critères d'éligibilité pour la bourse?",
        answer: "Les candidats doivent être des étudiants à temps plein avec une moyenne pondérée cumulative minimale de 3.0. Veuillez vous référer à l'avis officiel #E-101 pour les critères détaillés.",
      },
      {
        language: 'de',
        question: 'Was sind die Zulassungskriterien für das Stipendium?',
        answer: 'Bewerber müssen Vollzeitstudenten mit einem Notendurchschnitt von mindestens 3,0 sein. Detaillierte Kriterien finden Sie in der offiziellen Mitteilung #E-101.',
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
        language: 'es',
        question: '¿Qué documentos se requieren para la solicitud?',
        answer: 'Deberá presentar sus expedientes académicos, una carta de recomendación y una declaración personal. Todos los documentos deben estar en formato PDF.',
      },
      {
        language: 'hi',
        question: 'आवेदन के लिए कौन से दस्तावेज़ आवश्यक हैं?',
        answer: 'आपको अपनी शैक्षणिक प्रतिलेख, एक सिफारिश पत्र और एक व्यक्तिगत विवरण जमा करना होगा। सभी दस्तावेज़ PDF प्रारूप में होने चाहिए।',
      },
      {
        language: 'fr',
        question: 'Quels documents sont requis pour la candidature?',
        answer: 'Vous devrez soumettre vos relevés de notes, une lettre de recommandation et une déclaration personnelle. Tous les documents doivent être au format PDF.',
      },
      {
        language: 'de',
        question: 'Welche Unterlagen sind für die Bewerbung erforderlich?',
        answer: 'Sie müssen Ihre akademischen Zeugnisse, ein Empfehlungsschreiben und ein persönliches Anschreiben einreichen. Alle Dokumente müssen im PDF-Format vorliegen.',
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
            language: 'es',
            question: '¿Dónde puedo encontrar los últimos avisos?',
            answer: 'Todos los avisos y actualizaciones recientes se publican en el portal principal de la universidad en la sección "Anuncios". Por favor, revise allí regularmente para obtener nueva información.'
        },
        {
            language: 'hi',
            question: 'नवीनतम सूचनाएं कहां मिलेंगी?',
            answer: 'सभी हालिया सूचनाएं और अपडेट मुख्य विश्वविद्यालय पोर्टल पर "घोषणाएं" अनुभाग के तहत पोस्ट किए जाते हैं। नई जानकारी के लिए कृपया वहां नियमित रूप से जांच करें।'
        },
        {
            language: 'fr',
            question: 'Où puis-je trouver les derniers avis?',
            answer: 'Tous les avis et mises à jour récents sont publiés sur le portail principal de l\'université dans la section "Annonces". Veuillez y consulter régulièrement pour de nouvelles informations.'
        },
        {
            language: 'de',
            question: 'Wo finde ich die neuesten Bekanntmachungen?',
            answer: 'Alle aktuellen Bekanntmachungen und Updates werden auf dem Hauptportal der Universität im Bereich "Ankündigungen" veröffentlicht. Bitte überprüfen Sie diesen Bereich regelmäßig auf neue Informationen.'
        }
    ]
  }
];
