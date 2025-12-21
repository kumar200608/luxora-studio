import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'ta';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.budget': 'Budget Guide',
    'nav.booking': 'Book Consultation',
    'nav.about': 'About',
    'nav.contact': 'Contact',

    // Hero
    'hero.headline': 'Design. Build. Distinction.',
    'hero.subtext': 'Bespoke interiors and construction for discerning clients.',
    'hero.cta.consultation': 'Request Consultation',
    'hero.cta.portfolio': 'View Portfolio',
    'hero.cta.booking': 'Book Appointment',

    // Philosophy
    'philosophy.title': 'Our Philosophy',
    'philosophy.subtitle': 'Crafted with precision. Designed for timelessness.',
    'philosophy.text': 'Every space tells a story. We create environments that reflect refined taste, uncompromising quality, and enduring elegance. Our approach is deeply personal, collaborating closely with each client to craft spaces that transcend trends.',

    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Tailored solutions for exceptional spaces.',
    'services.interior.title': 'Bespoke Interior Design',
    'services.interior.desc': 'Thoughtfully curated interiors that embody sophistication and comfort.',
    'services.construction.title': 'Luxury Residential Construction',
    'services.construction.desc': 'Building homes of distinction with meticulous attention to craft.',
    'services.renovation.title': 'High-End Renovation',
    'services.renovation.desc': 'Transforming spaces with precision and refined sensibility.',
    'services.modular.title': 'Custom Modular Solutions',
    'services.modular.desc': 'Tailored kitchens and wardrobes crafted to perfection.',
    'services.premium.title': 'Premium Home Services',
    'services.premium.desc': 'Comprehensive care for your distinguished residence.',
    'services.cta': 'Enquire Privately',

    // Portfolio
    'portfolio.title': 'Selected Works',
    'portfolio.subtitle': 'A glimpse into our crafted spaces.',
    'portfolio.filter.all': 'All',
    'portfolio.filter.interiors': 'Interiors',
    'portfolio.filter.architecture': 'Architecture',
    'portfolio.filter.renovation': 'Renovation',
    'portfolio.filter.modern kitchen': 'Modern Kitchen',
    'portfolio.filter.modern bedroom': 'Modern Bedroom',
    'portfolio.filter.tv cupboard': 'TV Cupboard',

    // Budget
    'budget.title': 'Project Investment Guide',
    'budget.subtitle': 'Receive a preliminary estimate for your vision.',
    'budget.projectType': 'Project Type',
    'budget.propertyType': 'Property Type',
    'budget.area': 'Approximate Area (Sq.Ft)',
    'budget.budgetRange': 'Preferred Investment Range',
    'budget.location': 'Location',
    'budget.name': 'Name',
    'budget.phone': 'Phone Number',
    'budget.submit': 'Request Estimate',
    'budget.disclaimer': 'Final investment defined after private consultation.',
    'budget.result.title': 'Preliminary Estimate',
    'budget.result.range': 'Estimated Investment Range',
    'budget.result.cta.consultation': 'Request Private Consultation',
    'budget.result.cta.whatsapp': 'Discuss via WhatsApp',
    'budget.qualification.message': 'We appreciate your interest. Our team will review your requirements and reach out to discuss how we might collaborate.',

    // Booking
    'booking.title': 'Book a Private Consultation',
    'booking.subtitle': 'Begin a conversation about your vision.',
    'booking.name': 'Full Name',
    'booking.phone': 'Phone Number',
    'booking.email': 'Email Address',
    'booking.serviceType': 'Service of Interest',
    'booking.consultationType': 'Consultation Type',
    'booking.consultationType.inPerson': 'In-Person',
    'booking.consultationType.video': 'Video Call',
    'booking.consultationType.phone': 'Phone Call',
    'booking.date': 'Preferred Date',
    'booking.time': 'Preferred Time',
    'booking.brief': 'Project Brief (Optional)',
    'booking.submit': 'Confirm Appointment',
    'booking.success': 'Your consultation has been scheduled. We will confirm shortly.',

    // About
    'about.title': 'About Luxora',
    'about.story.title': 'Our Story',
    'about.story.text': 'Luxora was founded on a singular principle: that exceptional spaces require exceptional dedication. We are not merely designers or builders—we are custodians of our clients\' visions, translating aspirations into tangible, livable art.',
    'about.philosophy.title': 'Design Philosophy',
    'about.philosophy.text': 'We believe in the power of restraint. Every element must earn its place. Our designs favor timeless elegance over fleeting trends, quality materials over superficial finishes, and thoughtful details over ostentatious display.',
    'about.craft.title': 'Craftsmanship',
    'about.craft.text': 'Our network of artisans and craftspeople share our commitment to excellence. From joinery to stonework, every element is executed with precision and pride.',
    'about.discretion.title': 'Discretion',
    'about.discretion.text': 'We understand that privacy is paramount. All enquiries and project details are handled with complete confidentiality.',

    // Contact
    'contact.title': 'Begin a Conversation',
    'contact.subtitle': 'We welcome the opportunity to discuss your vision.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.message': 'Your Message',
    'contact.submit': 'Send Message',
    'contact.address.title': 'Visit Us',
    'contact.phone.title': 'Call Us',
    'contact.email.title': 'Write to Us',

    // Footer
    'footer.tagline': 'Crafting distinction since establishment.',
    'footer.privacy': 'All enquiries treated with complete confidentiality.',
    'footer.rights': 'All rights reserved.',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'Something went wrong. Please try again.',
    'common.success': 'Success',
    'common.whatsapp': 'Message on WhatsApp',
  },
  ta: {
    // Navigation
    'nav.home': 'முகப்பு',
    'nav.services': 'சேவைகள்',
    'nav.portfolio': 'படைப்புகள்',
    'nav.budget': 'பட்ஜெட் வழிகாட்டி',
    'nav.booking': 'ஆலோசனை முன்பதிவு',
    'nav.about': 'எங்களை பற்றி',
    'nav.contact': 'தொடர்பு கொள்ள',

    // Hero
    'hero.headline': 'வடிவமைப்பு. கட்டுமானம். தனித்துவம்.',
    'hero.subtext': 'விருப்பமான வாடிக்கையாளர்களுக்கான தனிப்பயன் உள்துறை மற்றும் கட்டுமானம்.',
    'hero.cta.consultation': 'ஆலோசனை கோரவும்',
    'hero.cta.portfolio': 'படைப்புகளை காணவும்',
    'hero.cta.booking': 'சந்திப்பை பதிவு செய்க',

    // Philosophy
    'philosophy.title': 'எங்கள் தத்துவம்',
    'philosophy.subtitle': 'துல்லியமாக வடிவமைக்கப்பட்டது. காலத்தை தாண்டிய அழகுக்காக.',
    'philosophy.text': 'ஒவ்வொரு இடமும் ஒரு கதையை சொல்கிறது. நாங்கள் நுட்பமான ரசனை, சமரசமற்ற தரம் மற்றும் நிலையான நேர்த்தியை பிரதிபலிக்கும் சூழல்களை உருவாக்குகிறோம்.',

    // Services
    'services.title': 'எங்கள் சேவைகள்',
    'services.subtitle': 'விதிவிலக்கான இடங்களுக்கான தனிப்பயன் தீர்வுகள்.',
    'services.interior.title': 'தனிப்பயன் உள்துறை வடிவமைப்பு',
    'services.interior.desc': 'நுட்பத்தையும் ஆறுதலையும் உள்ளடக்கிய கவனமாக தேர்ந்தெடுக்கப்பட்ட உள்துறைகள்.',
    'services.construction.title': 'சொகுசு குடியிருப்பு கட்டுமானம்',
    'services.construction.desc': 'கைவினைத்திறனுக்கு உன்னிப்பான கவனத்துடன் தனித்துவமான வீடுகளை கட்டுதல்.',
    'services.renovation.title': 'உயர்நிலை புதுப்பித்தல்',
    'services.renovation.desc': 'துல்லியம் மற்றும் நுட்பமான உணர்வுடன் இடங்களை மாற்றுதல்.',
    'services.modular.title': 'தனிப்பயன் மாடுலர் தீர்வுகள்',
    'services.modular.desc': 'முழுமையாக வடிவமைக்கப்பட்ட சமையலறைகள் மற்றும் அலமாரிகள்.',
    'services.premium.title': 'பிரீமியம் வீட்டு சேவைகள்',
    'services.premium.desc': 'உங்கள் தனித்துவமான வீட்டிற்கான விரிவான பராமரிப்பு.',
    'services.cta': 'தனிப்பட்ட முறையில் விசாரிக்கவும்',

    // Portfolio
    'portfolio.title': 'தேர்ந்தெடுக்கப்பட்ட படைப்புகள்',
    'portfolio.subtitle': 'எங்கள் வடிவமைக்கப்பட்ட இடங்களின் பார்வை.',
    'portfolio.filter.all': 'அனைத்தும்',
    'portfolio.filter.interiors': 'உள்துறை',
    'portfolio.filter.architecture': 'கட்டிடக்கலை',
    'portfolio.filter.renovation': 'புதுப்பித்தல்',
    'portfolio.filter.modern kitchen': 'நவீன சமையலறை',
    'portfolio.filter.modern bedroom': 'நவீன படுக்கையறை',
    'portfolio.filter.tv cupboard': 'தொலைக்காட்சி அலமாரி',

    // Budget
    'budget.title': 'திட்ட முதலீட்டு வழிகாட்டி',
    'budget.subtitle': 'உங்கள் கனவுக்கான ஆரம்ப மதிப்பீட்டை பெறுங்கள்.',
    'budget.projectType': 'திட்ட வகை',
    'budget.propertyType': 'சொத்து வகை',
    'budget.area': 'தோராயமான பரப்பளவு (சதுர அடி)',
    'budget.budgetRange': 'விரும்பப்படும் முதலீட்டு வரம்பு',
    'budget.location': 'இடம்',
    'budget.name': 'பெயர்',
    'budget.phone': 'தொலைபேசி எண்',
    'budget.submit': 'மதிப்பீடு கோரவும்',
    'budget.disclaimer': 'இறுதி முதலீடு தனிப்பட்ட ஆலோசனைக்குப் பிறகு வரையறுக்கப்படும்.',
    'budget.result.title': 'ஆரம்ப மதிப்பீடு',
    'budget.result.range': 'மதிப்பிடப்பட்ட முதலீட்டு வரம்பு',
    'budget.result.cta.consultation': 'தனிப்பட்ட ஆலோசனை கோரவும்',
    'budget.result.cta.whatsapp': 'WhatsApp வழியாக விவாதிக்கவும்',
    'budget.qualification.message': 'உங்கள் ஆர்வத்திற்கு நன்றி. எங்கள் குழு உங்கள் தேவைகளை மதிப்பாய்வு செய்து, நாங்கள் எவ்வாறு ஒத்துழைக்கலாம் என்பதை விவாதிக்க தொடர்பு கொள்வோம்.',

    // Booking
    'booking.title': 'தனிப்பட்ட ஆலோசனையை பதிவு செய்யவும்',
    'booking.subtitle': 'உங்கள் கனவு பற்றிய உரையாடலைத் தொடங்குங்கள்.',
    'booking.name': 'முழு பெயர்',
    'booking.phone': 'தொலைபேசி எண்',
    'booking.email': 'மின்னஞ்சல் முகவரி',
    'booking.serviceType': 'ஆர்வமுள்ள சேவை',
    'booking.consultationType': 'ஆலோசனை வகை',
    'booking.consultationType.inPerson': 'நேரில்',
    'booking.consultationType.video': 'வீடியோ அழைப்பு',
    'booking.consultationType.phone': 'தொலைபேசி அழைப்பு',
    'booking.date': 'விரும்பப்படும் தேதி',
    'booking.time': 'விரும்பப்படும் நேரம்',
    'booking.brief': 'திட்ட சுருக்கம் (விருப்பம்)',
    'booking.submit': 'சந்திப்பை உறுதிப்படுத்தவும்',
    'booking.success': 'உங்கள் ஆலோசனை திட்டமிடப்பட்டுள்ளது. நாங்கள் விரைவில் உறுதிப்படுத்துவோம்.',

    // About
    'about.title': 'Luxora பற்றி',
    'about.story.title': 'எங்கள் கதை',
    'about.story.text': 'Luxora ஒரு தனித்துவமான கொள்கையில் நிறுவப்பட்டது: விதிவிலக்கான இடங்களுக்கு விதிவிலக்கான அர்ப்பணிப்பு தேவை. நாங்கள் வெறும் வடிவமைப்பாளர்கள் அல்லது கட்டுமானக்காரர்கள் அல்ல—நாங்கள் எங்கள் வாடிக்கையாளர்களின் கனவுகளின் பாதுகாவலர்கள்.',
    'about.philosophy.title': 'வடிவமைப்பு தத்துவம்',
    'about.philosophy.text': 'நாங்கள் கட்டுப்பாட்டின் சக்தியை நம்புகிறோம். ஒவ்வொரு உறுப்பும் அதன் இடத்தை சம்பாதிக்க வேண்டும். எங்கள் வடிவமைப்புகள் நிலையான நேர்த்தியை விரும்புகின்றன.',
    'about.craft.title': 'கைவினைத்திறன்',
    'about.craft.text': 'எங்கள் கலைஞர்கள் மற்றும் கைவினைஞர்களின் வலையமைப்பு சிறந்து விளங்குவதற்கான எங்கள் அர்ப்பணிப்பை பகிர்ந்து கொள்கிறது.',
    'about.discretion.title': 'இரகசியத்தன்மை',
    'about.discretion.text': 'தனியுரிமை முக்கியமானது என்பதை நாங்கள் புரிந்துகொள்கிறோம். அனைத்து விசாரணைகளும் திட்ட விவரங்களும் முழு இரகசியத்துடன் கையாளப்படுகின்றன.',

    // Contact
    'contact.title': 'உரையாடலைத் தொடங்குங்கள்',
    'contact.subtitle': 'உங்கள் கனவை விவாதிக்க நாங்கள் வரவேற்கிறோம்.',
    'contact.name': 'பெயர்',
    'contact.email': 'மின்னஞ்சல்',
    'contact.phone': 'தொலைபேசி',
    'contact.message': 'உங்கள் செய்தி',
    'contact.submit': 'செய்தி அனுப்பவும்',
    'contact.address.title': 'எங்களை சந்திக்கவும்',
    'contact.phone.title': 'எங்களை அழைக்கவும்',
    'contact.email.title': 'எங்களுக்கு எழுதவும்',

    // Footer
    'footer.tagline': 'நிறுவப்பட்டதிலிருந்து தனித்துவத்தை வடிவமைக்கிறோம்.',
    'footer.privacy': 'அனைத்து விசாரணைகளும் முழு இரகசியத்துடன் கையாளப்படுகின்றன.',
    'footer.rights': 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',

    // Common
    'common.loading': 'ஏற்றுகிறது...',
    'common.error': 'ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.',
    'common.success': 'வெற்றி',
    'common.whatsapp': 'WhatsApp இல் செய்தி அனுப்பவும்',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('luxora-language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('luxora-language', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
