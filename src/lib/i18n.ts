import { Language } from '../types';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Brand & Slogan
    'brand.name': 'ETHIO SERVICEHUB',
    'brand.short': 'ServiceHub',
    'brand.tagline': 'Find. Book. Get It Done.',

    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.providers': 'Providers',
    'nav.howItWorks': 'How It Works',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.becomeProvider': 'Become a Provider',
    'nav.login': 'Log In',
    'nav.register': 'Sign Up',
    'nav.dashboard': 'Dashboard',
    'nav.logout': 'Sign Out',

    // Hero
    'hero.title': 'Find Trusted Services Near You',
    'hero.subtitle': 'Connect with reliable local professionals and businesses for the services you need in Adama and beyond.',
    'hero.searchPlaceholder': 'What service do you need? (e.g. Electrician, Plumbing)',
    'hero.locationPlaceholder': 'Where do you need it?',
    'hero.searchBtn': 'Find Services',
    'hero.joinBtn': 'Join as Provider',
    'hero.popular': 'Popular in Adama:',

    // Categories
    'categories.title': 'What service do you need?',
    'categories.subtitle': 'Explore skilled trades, technical specialists, and everyday local home services.',
    'categories.viewAll': 'View All 18 Categories',

    // How it works
    'how.title': 'How ServiceHub Works',
    'how.subtitle': 'Simple, transparent, and direct service connections in four clear steps.',
    'how.step1.title': 'Search',
    'how.step1.desc': 'Find the exact skilled trade or home service you need in your neighborhood.',
    'how.step2.title': 'Compare',
    'how.step2.desc': 'Explore verified profiles, customer reviews, prices, and past project photos.',
    'how.step3.title': 'Book',
    'how.step3.desc': 'Send a direct request with your preferred time, location, and job description.',
    'how.step4.title': 'Get It Done',
    'how.step4.desc': 'Work is completed on site. Settle payment directly in ETB and rate your experience.',

    // Trust
    'trust.title': 'Why Choose ServiceHub?',
    'trust.verified.title': 'Verified Providers',
    'trust.verified.desc': 'Discover professionals with verified national IDs, trade licenses, and TVET credentials.',
    'trust.reviews.title': 'Real Reviews',
    'trust.reviews.desc': 'Authentic feedback and ratings from customers who actually completed services.',
    'trust.local.title': 'Local to Your City',
    'trust.local.desc': 'Find pros stationed right in your sub-city for fast dispatch and quick response times.',
    'trust.simple.title': 'Simple Booking',
    'trust.simple.desc': 'No convoluted processes. Clear communication directly with the specialist.',

    // Provider card
    'provider.verified': 'Verified',
    'provider.completed': 'jobs done',
    'provider.startingFrom': 'From',
    'provider.viewProfile': 'View Profile',
    'provider.requestService': 'Request Service',
    'provider.message': 'Message',

    // Common actions
    'action.save': 'Save Changes',
    'action.cancel': 'Cancel',
    'action.delete': 'Delete',
    'action.edit': 'Edit',
    'action.view': 'View',
    'action.accept': 'Accept Request',
    'action.reject': 'Decline',
    'action.complete': 'Mark Completed',
    'action.filter': 'Filter Results',
    'action.clear': 'Clear Filters',
    'action.submit': 'Submit',

    // Currency
    'currency.etb': 'ETB'
  },
  om: {
    // Afaan Oromo
    'brand.name': 'ETHIO SERVICEHUB',
    'brand.short': 'ServiceHub',
    'brand.tagline': 'Barbaadaa. Qabadhaa. Hojjedhaa.',

    'nav.home': 'Fuula Duraa',
    'nav.services': 'Tajaajiloota',
    'nav.providers': 'Ogeessota',
    'nav.howItWorks': 'Akkamitti Hojjeta',
    'nav.about': 'Waa\'ee Keenya',
    'nav.contact': 'Nu Qunnamaa',
    'nav.becomeProvider': 'Ogeessa Ta\'aa',
    'nav.login': 'Seenaa',
    'nav.register': 'Galmaa\'aa',
    'nav.dashboard': 'Daashboordii',
    'nav.logout': 'Bahaa',

    'hero.title': 'Tajaajila Amanamaa Naannoo Keessanii Argadhaa',
    'hero.subtitle': 'Ogeessota fi daldaltoota naannoo Adaamaa fi kutaalee biroo keessa jiran waliin salphaatti wal qunnamaa.',
    'hero.searchPlaceholder': 'Tajaajila maaltu isin barbaachisa? (fkn. Elektiriikii, Ujummoo)',
    'hero.locationPlaceholder': 'Bakka kamitti barbaaddu?',
    'hero.searchBtn': 'Tajaajila Barbaadaa',
    'hero.joinBtn': 'Ogeessa Ta\'uuf Galmaa\'aa',
    'hero.popular': 'Adaamaa keessatti beekamoo:',

    'categories.title': 'Tajaajila maaltu isin barbaachisa?',
    'categories.subtitle': 'Ogeessota ogummaa adda addaa fi tajaajila mana keessaa ilaalaa.',
    'categories.viewAll': 'Gosa Tajaajilaa Hunda Ilaalaa',

    'how.title': 'ServiceHub Akkamitti Hojjeta',
    'how.subtitle': 'Tarkaanfiiwwan afur salphaa fi ifa ta\'aniin tajaajila argadhaa.',
    'how.step1.title': 'Barbaadaa',
    'how.step1.desc': 'Tajaajila naannoo keessanitti isin barbaachisu argadhaa.',
    'how.step2.title': 'Madaalaa',
    'how.step2.desc': 'Madaallii ogeeyyii, gatii fi hojiiwwan darban ilaalaa.',
    'how.step3.title': 'Qabadhaa',
    'how.step3.desc': 'Guyyaa, sa\'aatii fi bakka barbaaddan ogeessatti ergaa.',
    'how.step4.title': 'Hojiin Haaxumuramu',
    'how.step4.desc': 'Hojiin yeroo xumuramu kaffaltii ETB raawwadhaa, yaada kennadha.',

    'trust.title': 'Maaliif ServiceHub Filattu?',
    'trust.verified.title': 'Ogeeyyii Mirkanaa\'an',
    'trust.verified.desc': 'Ogeessota waraqaa ragaa fi heyyama qaban argadhaa.',
    'trust.reviews.title': 'Yaada Maamilaa Dhugaa',
    'trust.reviews.desc': 'Yaada maamiltoota hojii xumuran irraa argame.',
    'trust.local.title': 'Magaalaa Keessaniif Dhihoo',
    'trust.local.desc': 'Ogeessota dafanii isin bira gahuu danda\'an argadhaa.',
    'trust.simple.title': 'Ajaja Salphaa',
    'trust.simple.desc': 'Kallattiin ogeessa waliin mari\'adhaa.',

    'provider.verified': 'Mirkanaa\'aa',
    'provider.completed': 'hojii xumurame',
    'provider.startingFrom': 'Ka\'umsa',
    'provider.viewProfile': 'Piroofaayilii Ilaalaa',
    'provider.requestService': 'Tajaajila Gaafadhaa',
    'provider.message': 'Ergaa Ergaa',

    'action.save': 'Jijjiirama Olkaa\'i',
    'action.cancel': 'Dhiisi',
    'action.delete': 'Haqi',
    'action.edit': 'Gulaali',
    'action.view': 'Ilaali',
    'action.accept': 'Fudhadhu',
    'action.reject': 'Kufisi',
    'action.complete': 'Xumurame',
    'action.filter': 'Filtarii',
    'action.clear': 'Qulqulleessi',
    'action.submit': 'Galchi',

    'currency.etb': 'ETB'
  },
  am: {
    // Amharic
    'brand.name': 'ETHIO SERVICEHUB',
    'brand.short': 'ServiceHub',
    'brand.tagline': 'ይፈልጉ። ይያዙ። ይጨርሱ።',

    'nav.home': 'መነሻ ገጽ',
    'nav.services': 'አገልግሎቶች',
    'nav.providers': 'አገልግሎት ሰጪዎች',
    'nav.howItWorks': 'እንዴት ይሰራል',
    'nav.about': 'ስለ እኛ',
    'nav.contact': 'ያግኙን',
    'nav.becomeProvider': 'አገልግሎት ሰጪ ይሁኑ',
    'nav.login': 'ይግቡ',
    'nav.register': 'ይመዝገቡ',
    'nav.dashboard': 'ዳሽቦርድ',
    'nav.logout': 'ይውጡ',

    'hero.title': 'በአካባቢዎ ያሉ ታማኝ አገልግሎቶችን ያግኙ',
    'hero.subtitle': 'በአዳማ እና በመላው ኢትዮጵያ ካሉ አስተማማኝ ባለሙያዎች እና ንግዶች ጋር በቀላሉ ይገናኙ።',
    'hero.searchPlaceholder': 'ምን ዓይነት አገልግሎት ይፈልጋሉ? (ምሳሌ፡ ኤሌክትሪክ፣ ቧንቧ)',
    'hero.locationPlaceholder': 'የቱ ጋር ይፈልጋሉ?',
    'hero.searchBtn': 'አገልግሎቶችን ፈልግ',
    'hero.joinBtn': 'ባለሙያ ሆነው ይመዝገቡ',
    'hero.popular': 'በአዳማ ተፈላጊ፡',

    'categories.title': 'ምን ዓይነት አገልግሎት ይፈልጋሉ?',
    'categories.subtitle': 'የተለያዩ የሙያ፣ የቴክኒክ እና የቤት ውስጥ አገልግሎቶችን ይመልከቱ።',
    'categories.viewAll': 'ሁሉንም 18 ምድቦች ይመልከቱ',

    'how.title': 'ሰርቪስ ሀብ እንዴት ይሰራል',
    'how.subtitle': 'በአራት ቀላል እና ግልጽ ደረጃዎች አስተማማኝ አገልግሎት ያግኙ።',
    'how.step1.title': 'ይፈልጉ',
    'how.step1.desc': 'የሚፈልጉትን አገልግሎት በአቅራቢያዎ ካሉ ባለሙያዎች ይፈልጉ።',
    'how.step2.title': 'ያወዳድሩ',
    'how.step2.desc': 'የባለሙያውን መገለጫ፣ ደረጃ፣ ዋጋ እና ያለፉ ስራዎች ፎቶ ይመልከቱ።',
    'how.step3.title': 'ይያዙ',
    'how.step3.desc': 'የስራውን ቦታ፣ ሰዓት እና ዝርዝር መረጃ በመሙላት ጥያቄ ይላኩ።',
    'how.step4.title': 'ስራውን ይጨርሱ',
    'how.step4.desc': 'ስራው ሲጠናቀቅ በብር (ETB) በቀጥታ ይክፈሉ፣ ደረጃ ይስጡ።',

    'trust.title': 'ለምን ሰርቪስ ሀብን ይመርጣሉ?',
    'trust.verified.title': 'የተረጋገጡ ባለሙያዎች',
    'trust.verified.desc': 'መታወቂያቸው እና የንግድ ፈቃዳቸው የተረጋገጠላቸው ባለሙያዎች።',
    'trust.reviews.title': 'እውነተኛ የደንበኛ አስተያየቶች',
    'trust.reviews.desc': 'አገልግሎት ከተጠቀሙ ደንበኞች የተሰጡ አስተያየቶች እና ደረጃዎች።',
    'trust.local.title': 'የአካባቢዎ ባለሙያዎች',
    'trust.local.desc': 'በቅርብ ርቀት ሆነው በፍጥነት የሚደርሱ ባለሙያዎችን ያግኙ።',
    'trust.simple.title': 'ቀላል የቀጠሮ አያያዝ',
    'trust.simple.desc': 'ያለ አላስፈላጊ ውጣ ውረድ በቀጥታ ከባለሙያው ጋር ይገናኙ።',

    'provider.verified': 'የተረጋገጠ',
    'provider.completed': 'የተጠናቀቁ ስራዎች',
    'provider.startingFrom': 'መነሻ',
    'provider.viewProfile': 'መገለጫ ይመልከቱ',
    'provider.requestService': 'አገልግሎት ይጠይቁ',
    'provider.message': 'መልዕክት ይላኩ',

    'action.save': 'ለውጦችን መዝግብ',
    'action.cancel': 'ተው',
    'action.delete': 'አጥፋ',
    'action.edit': 'አስተካክል',
    'action.view': 'ተመልከት',
    'action.accept': 'ተቀበል',
    'action.reject': 'አትቀበል',
    'action.complete': 'ስራው ተጠናቋል',
    'action.filter': 'አጣራ',
    'action.clear': 'አጽዳ',
    'action.submit': 'አስገባ',

    'currency.etb': 'ብር'
  }
};
