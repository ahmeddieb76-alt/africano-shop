import { L } from './localized';
import type {
  Category,
  Condition,
  Conversation,
  LaptopModel,
  Listing,
  PaymentMethodId,
  Seller,
} from './types';

export const categories: { id: Category | 'all'; labelKey: string }[] = [
  { id: 'all', labelKey: 'cat.all' },
  { id: 'laptop', labelKey: 'cat.laptop' },
  { id: 'storage', labelKey: 'cat.storage' },
  { id: 'ram', labelKey: 'cat.ram' },
  { id: 'camera', labelKey: 'cat.camera' },
  { id: 'accessory', labelKey: 'cat.accessory' },
];

export const paymentMethods: { id: PaymentMethodId; labelKey: string; hintKey: string }[] = [
  { id: 'vodafone-cash', labelKey: 'pay.vodafone', hintKey: 'pay.vodafoneHint' },
  { id: 'instapay', labelKey: 'pay.instapay', hintKey: 'pay.instapayHint' },
  { id: 'fawry', labelKey: 'pay.fawry', hintKey: 'pay.fawryHint' },
  { id: 'cod', labelKey: 'pay.cod', hintKey: 'pay.codHint' },
];

export const sellers: Seller[] = [
  {
    id: 'sel-1',
    name: L('تكنو ستور - المهندسين', 'Techno Store - Mohandessin', 'Techno Store - Mohandessin'),
    type: 'shop',
    rating: 4.8,
    sales: 214,
    city: L('الجيزة', 'Giza', 'Gizeh'),
  },
  {
    id: 'sel-2',
    name: L('أحمد سمير', 'Ahmed Samir', 'Ahmed Samir'),
    type: 'individual',
    rating: 4.6,
    sales: 12,
    city: L('القاهرة', 'Cairo', 'Le Caire'),
  },
  {
    id: 'sel-3',
    name: L('كمبيوتر ماركت - سموحة', 'Computer Market - Smouha', 'Computer Market - Smouha'),
    type: 'shop',
    rating: 4.9,
    sales: 431,
    city: L('الإسكندرية', 'Alexandria', 'Alexandrie'),
  },
  {
    id: 'sel-4',
    name: L('هاجر محمود', 'Hager Mahmoud', 'Hager Mahmoud'),
    type: 'individual',
    rating: 4.3,
    sales: 7,
    city: L('المنصورة', 'Mansoura', 'Mansourah'),
  },
  {
    id: 'sel-5',
    name: L('ديجيتال لاين - مدينة نصر', 'Digital Line - Nasr City', 'Digital Line - Nasr City'),
    type: 'shop',
    rating: 4.7,
    sales: 168,
    city: L('القاهرة', 'Cairo', 'Le Caire'),
  },
];

export function sellerById(id: string): Seller {
  return sellers.find((seller) => seller.id === id) ?? sellers[0];
}

const GIZA = L('الجيزة', 'Giza', 'Gizeh');
const CAIRO = L('القاهرة', 'Cairo', 'Le Caire');
const ALEX = L('الإسكندرية', 'Alexandria', 'Alexandrie');
const MANSOURA = L('المنصورة', 'Mansoura', 'Mansourah');

export const seedListings: Listing[] = [
  {
    id: 'lst-macbook-13',
    title: L(
      'ماك بوك برو 13 بوصة 2019 - Core i5 / 16GB / 512GB',
      'MacBook Pro 13" 2019 - Core i5 / 16GB / 512GB',
      'MacBook Pro 13" 2019 - Core i5 / 16GB / 512GB',
    ),
    brand: 'Apple',
    category: 'laptop',
    condition: 'good',
    price: 28500,
    marketAverage: 32000,
    city: GIZA,
    tint: 'from-brand/10 via-brand/5 to-gold/20',
    specs: [
      {
        labelKey: 'spec.processor',
        value: L(
          'Intel Core i5 رباعي النواة 1.4GHz',
          'Intel Core i5 quad-core 1.4GHz',
          'Intel Core i5 4 cœurs 1,4 GHz',
        ),
      },
      { labelKey: 'spec.ram', value: '16GB LPDDR3' },
      { labelKey: 'spec.storage', value: 'SSD 512GB' },
      { labelKey: 'spec.screen', value: '13.3" Retina 2560×1600' },
      { labelKey: 'spec.cycles', value: '312' },
    ],
    passport: {
      source: 'technician',
      checkedAt: '2026-12-11',
      technician: 'Eng. Tarek Abdallah — A-114',
      health: 91,
      batteryHealth: 87,
      batteryCycles: 312,
      powerOnHours: 2140,
      memoryTest: 'passed',
      serialCheck: 'clean',
      notes: [
        L('الشاشة أصلية بدون أي بقع أو خطوط', 'Original display, no spots or lines', "Écran d'origine, sans taches ni lignes"),
        L('الكيبورد والتراك باد يعملان بكفاءة كاملة', 'Keyboard and trackpad work perfectly', 'Clavier et trackpad parfaitement fonctionnels'),
      ],
    },
    sellerId: 'sel-1',
    description: L(
      'ماك بوك مستعمل بحالة ممتازة، استخدام شخصي خفيف. البطارية بحالة جيدة وتكفي 6 ساعات. الشاحن الأصلي موجود، والجهاز مفحوص بالكامل من فني معتمد.',
      'Lightly used MacBook in great shape. The battery still gives about 6 hours. Original charger included, fully checked by a certified technician.',
      "MacBook peu utilisé en très bon état. La batterie tient environ 6 heures. Chargeur d'origine inclus, entièrement contrôlé par un technicien certifié.",
    ),
    createdAt: '2026-12-11',
  },
  {
    id: 'lst-thinkpad-t480',
    title: L(
      'لينوفو ثينك باد T480 - Core i7 / 16GB / 256GB SSD',
      'Lenovo ThinkPad T480 - Core i7 / 16GB / 256GB SSD',
      'Lenovo ThinkPad T480 - Core i7 / 16GB / 256GB SSD',
    ),
    brand: 'Lenovo',
    category: 'laptop',
    condition: 'good',
    price: 12500,
    marketAverage: 13800,
    city: CAIRO,
    tint: 'from-gold/20 via-gold/10 to-brand/10',
    specs: [
      { labelKey: 'spec.processor', value: 'Intel Core i7-8650U' },
      { labelKey: 'spec.ram', value: L('16GB DDR4 (قابلة للترقية)', '16GB DDR4 (upgradeable)', '16GB DDR4 (évolutive)') },
      { labelKey: 'spec.storage', value: 'SSD NVMe 256GB' },
      { labelKey: 'spec.screen', value: '14" FHD' },
      { labelKey: 'spec.battery', value: L('بطاريتان داخليتان', 'Dual internal battery', 'Double batterie interne') },
    ],
    passport: {
      source: 'technician',
      checkedAt: '2026-12-09',
      technician: 'Eng. Salma Fouad — A-087',
      health: 88,
      batteryHealth: 79,
      batteryCycles: 486,
      powerOnHours: 5210,
      memoryTest: 'passed',
      serialCheck: 'clean',
      notes: [
        L('جهاز مستورد من شركة أوروبية ومسحوب من الاستخدام المؤسسي', 'Imported from a European company after corporate use', "Importé d'une entreprise européenne après usage professionnel"),
        L('الشاشة سليمة تماماً', 'Display fully intact', 'Écran parfaitement intact'),
      ],
    },
    sellerId: 'sel-3',
    description: L(
      'ثينك باد T480 جهاز شغل حقيقي، كيبورد ممتاز وشاسيه قوي. مناسب للبرمجة والشغل المكتبي. البطارية تحتاج تغيير خلال سنة تقريباً.',
      'A real workhorse: excellent keyboard, solid chassis. Good for coding and office work. Battery will need replacing within a year or so.',
      "Une vraie machine de travail : excellent clavier, châssis solide. Idéal pour coder et travailler. Batterie à remplacer dans un an environ.",
    ),
    createdAt: '2026-12-09',
  },
  {
    id: 'lst-xps-15',
    title: L(
      'ديل XPS 15 9500 - Core i7 / 16GB / 512GB - شاشة 4K',
      'Dell XPS 15 9500 - Core i7 / 16GB / 512GB - 4K display',
      'Dell XPS 15 9500 - Core i7 / 16GB / 512GB - écran 4K',
    ),
    brand: 'Dell',
    category: 'laptop',
    condition: 'like-new',
    price: 41000,
    marketAverage: 39500,
    city: ALEX,
    tint: 'from-brand/15 via-brand/5 to-brand/20',
    specs: [
      { labelKey: 'spec.processor', value: 'Intel Core i7-10750H' },
      { labelKey: 'spec.ram', value: '16GB DDR4 2933MHz' },
      { labelKey: 'spec.storage', value: 'SSD NVMe 512GB' },
      { labelKey: 'spec.screen', value: '15.6" 4K UHD' },
      { labelKey: 'spec.gpu', value: 'GTX 1650 Ti' },
    ],
    passport: {
      source: 'technician',
      checkedAt: '2026-12-13',
      technician: 'Eng. Tarek Abdallah — A-114',
      health: 96,
      batteryHealth: 94,
      batteryCycles: 88,
      powerOnHours: 620,
      memoryTest: 'passed',
      serialCheck: 'clean',
      notes: [
        L('الجهاز بحالة الزيرو تقريباً', 'Almost like new', 'Quasi neuf'),
        L('العلبة الأصلية والشاحن موجودان', 'Original box and charger included', "Boîte et chargeur d'origine inclus"),
      ],
    },
    sellerId: 'sel-5',
    description: L(
      'XPS 15 استعمال خفيف جداً، شاشة 4K ممتازة للمونتاج والتصميم، بدون أي خدوش تقريباً.',
      'Barely used XPS 15 with a stunning 4K panel for editing and design. Practically no scratches.',
      "XPS 15 très peu utilisé, superbe dalle 4K pour le montage et le design. Quasiment aucune rayure.",
    ),
    createdAt: '2026-12-13',
  },
  {
    id: 'lst-samsung-970',
    title: L(
      'سامسونج 970 EVO Plus NVMe - سعة 1 تيرابايت',
      'Samsung 970 EVO Plus NVMe - 1TB',
      'Samsung 970 EVO Plus NVMe - 1 To',
    ),
    brand: 'Samsung',
    category: 'storage',
    condition: 'like-new',
    price: 3200,
    marketAverage: 3600,
    city: CAIRO,
    tint: 'from-gold/25 via-gold/10 to-brand/10',
    specs: [
      { labelKey: 'spec.type', value: 'NVMe M.2 2280' },
      { labelKey: 'spec.capacity', value: '1TB' },
      { labelKey: 'spec.speed', value: '3500MB/s read' },
      { labelKey: 'spec.usage', value: L('استخدام 4 أشهر', 'Used 4 months', 'Utilisé 4 mois') },
    ],
    passport: {
      source: 'technician',
      checkedAt: '2026-12-12',
      technician: 'Eng. Salma Fouad — A-087',
      health: 99,
      powerOnHours: 410,
      reallocatedSectors: 0,
      serialCheck: 'clean',
      notes: [
        L('قراءة SMART سليمة بالكامل', 'SMART readout fully healthy', 'Relevé SMART parfaitement sain'),
        L('لا توجد قطاعات تالفة أو معاد تخصيصها', 'No bad or reallocated sectors', 'Aucun secteur défectueux ou réalloué'),
      ],
    },
    sellerId: 'sel-3',
    description: L(
      'إس إس دي سريع جداً، مسحوب من جهاز مكتبي بعد ترقية. قراءات SMART كاملة متاحة في الجواز.',
      'Very fast SSD pulled from a desktop after an upgrade. Full SMART readout available in the passport.',
      "SSD très rapide, retiré d'un ordinateur après mise à niveau. Relevé SMART complet dans le passeport.",
    ),
    createdAt: '2026-12-12',
  },
  {
    id: 'lst-wd-hdd',
    title: L(
      'هارد داخلي WD Blue - سعة 2 تيرابايت',
      'WD Blue internal drive - 2TB',
      'Disque interne WD Blue - 2 To',
    ),
    brand: 'Western Digital',
    category: 'storage',
    condition: 'good',
    price: 1750,
    marketAverage: 1800,
    city: MANSOURA,
    tint: 'from-brand/10 via-canvas to-gold/15',
    specs: [
      { labelKey: 'spec.type', value: 'HDD 3.5" SATA' },
      { labelKey: 'spec.capacity', value: '2TB' },
      { labelKey: 'spec.speed', value: '5400RPM' },
      { labelKey: 'spec.hours', value: '8,420' },
    ],
    passport: {
      source: 'seller',
      checkedAt: '2026-12-14',
      health: 94,
      powerOnHours: 8420,
      reallocatedSectors: 0,
      serialCheck: 'unknown',
      notes: [
        L(
          'بيانات SMART مرفوعة من البائع ولم يتم التحقق منها بعد',
          'SMART data uploaded by the seller and not yet verified',
          'Données SMART fournies par le vendeur, non encore vérifiées',
        ),
      ],
    },
    sellerId: 'sel-4',
    description: L(
      'هارد تخزين أرشيفي شغال تماماً، استخدمته في تخزين ملفات المونتاج والسعات كاملة.',
      'Archive drive in full working order, used for video files. All capacity available.',
      "Disque d'archivage pleinement fonctionnel, utilisé pour des fichiers vidéo. Capacité complète.",
    ),
    createdAt: '2026-12-14',
  },
  {
    id: 'lst-ram-16',
    title: L(
      'كورسير Vengeance - 16GB DDR4 3200MHz (2×8GB)',
      'Corsair Vengeance - 16GB DDR4 3200MHz (2×8GB)',
      'Corsair Vengeance - 16GB DDR4 3200MHz (2×8GB)',
    ),
    brand: 'Corsair',
    category: 'ram',
    condition: 'good',
    price: 2400,
    marketAverage: 2650,
    city: CAIRO,
    tint: 'from-gold/20 via-brand/10 to-brand/5',
    specs: [
      { labelKey: 'spec.type', value: 'DDR4' },
      { labelKey: 'spec.capacity', value: '16GB (2×8GB)' },
      { labelKey: 'spec.speed', value: '3200MHz CL16' },
    ],
    passport: {
      source: 'technician',
      checkedAt: '2026-12-10',
      technician: 'Eng. Salma Fouad — A-087',
      memoryTest: 'passed',
      serialCheck: 'clean',
      notes: [
        L('اجتاز اختبار MemTest86 لدورة كاملة بدون أخطاء', 'Passed a full MemTest86 cycle with no errors', 'A passé un cycle MemTest86 complet sans erreur'),
      ],
    },
    sellerId: 'sel-1',
    description: L(
      'رامات DDR4 تعمل على أغلب لوحات B450 وB550. اختبار ذاكرة كامل ناجح. البيع بعد ترقية لـ 32GB.',
      'DDR4 kit that works on most B450 and B550 boards. Full memory test passed. Selling after a 32GB upgrade.',
      'Kit DDR4 compatible avec la plupart des cartes B450 et B550. Test mémoire complet réussi. Vendu après passage à 32 Go.',
    ),
    createdAt: '2026-12-10',
  },
  {
    id: 'lst-canon-200d',
    title: L(
      'كانون EOS 200D - عدسة 18-55mm + شنطة',
      'Canon EOS 200D - 18-55mm lens + bag',
      'Canon EOS 200D - objectif 18-55 mm + sac',
    ),
    brand: 'Canon',
    category: 'camera',
    condition: 'good',
    price: 15000,
    marketAverage: 16500,
    city: GIZA,
    tint: 'from-brand/15 via-gold/10 to-gold/20',
    specs: [
      { labelKey: 'spec.sensor', value: 'APS-C 24.2MP' },
      { labelKey: 'spec.shutter', value: '18,400' },
      { labelKey: 'spec.video', value: '1080p 60fps' },
      {
        labelKey: 'spec.box',
        value: L('عدسة 18-55، شنطة، شاحن', '18-55 lens, bag, charger', 'Objectif 18-55, sac, chargeur'),
      },
    ],
    passport: {
      source: 'technician',
      checkedAt: '2026-12-08',
      technician: 'Eng. Youssef Hamdy — A-092',
      shutterCount: 18400,
      serialCheck: 'clean',
      notes: [
        L('العدسة بدون خدوش أو فطر', 'Lens free of scratches or fungus', 'Objectif sans rayure ni champignon'),
        L('السينسور نضيف بدون بقع', 'Sensor clean, no spots', 'Capteur propre, sans taches'),
      ],
    },
    sellerId: 'sel-2',
    description: L(
      'كاميرا مناسبة جداً للبداية في التصوير، عدد شترات متوسط، والعدسة الأصلية معاها.',
      'A great starter camera with a moderate shutter count and its original lens.',
      "Un excellent appareil pour débuter, avec un nombre de déclenchements modéré et son objectif d'origine.",
    ),
    createdAt: '2026-12-08',
  },
  {
    id: 'lst-nikon-d5300',
    title: L(
      'نيكون D5300 - بودي + عدسة 35mm f/1.8',
      'Nikon D5300 - body + 35mm f/1.8 lens',
      'Nikon D5300 - boîtier + objectif 35mm f/1.8',
    ),
    brand: 'Nikon',
    category: 'camera',
    condition: 'like-new',
    price: 18500,
    marketAverage: 18000,
    city: ALEX,
    tint: 'from-gold/25 via-gold/5 to-brand/15',
    specs: [
      { labelKey: 'spec.sensor', value: 'APS-C 24.2MP' },
      { labelKey: 'spec.shutter', value: '6,200' },
      { labelKey: 'spec.video', value: '1080p 60fps' },
      { labelKey: 'spec.box', value: '35mm f/1.8G' },
    ],
    passport: {
      source: 'seller',
      checkedAt: '2026-12-15',
      shutterCount: 6200,
      serialCheck: 'unknown',
      notes: [
        L(
          'بيانات الشتر مرفوعة من البائع ولم يتم التحقق منها بعد',
          'Shutter count uploaded by the seller and not yet verified',
          'Nombre de déclenchements fourni par le vendeur, non encore vérifié',
        ),
      ],
    },
    sellerId: 'sel-4',
    description: L(
      'نيكون D5300 مع عدسة برايم ممتازة للبورتريه، خفيفة الاستخدام. البيع لشراء بودي أحدث.',
      'Nikon D5300 with a superb prime lens for portraits, lightly used. Selling to fund a newer body.',
      "Nikon D5300 avec un excellent objectif fixe pour le portrait, peu utilisé. Vendu pour financer un boîtier plus récent.",
    ),
    createdAt: '2026-12-15',
  },
  {
    id: 'lst-charger-dell',
    title: L('شاحن ديل أصلي 90W - USB-C', 'Dell original 90W charger - USB-C', "Chargeur Dell d'origine 90W - USB-C"),
    brand: 'Dell',
    category: 'accessory',
    condition: 'good',
    price: 650,
    marketAverage: 800,
    city: CAIRO,
    tint: 'from-brand/10 via-canvas to-gold/10',
    specs: [
      { labelKey: 'spec.power', value: '90W' },
      { labelKey: 'spec.connector', value: 'USB-C' },
      { labelKey: 'spec.compat', value: 'XPS / Latitude / Inspiron' },
    ],
    passport: {
      source: 'technician',
      checkedAt: '2026-12-07',
      technician: 'Eng. Tarek Abdallah — A-114',
      serialCheck: 'clean',
      notes: [
        L(
          'خرج الشاحن مقاس 19.5V تحت الحمل وطبيعي',
          'Output measured at 19.5V under load, normal',
          'Sortie mesurée à 19,5 V en charge, normale',
        ),
      ],
    },
    sellerId: 'sel-5',
    description: L(
      'شاحن أصلي من الشركة، الكابل سليم والخرج مظبوط.',
      'Genuine charger, cable intact and output correct.',
      "Chargeur d'origine, câble intact et sortie correcte.",
    ),
    createdAt: '2026-12-07',
  },
  {
    id: 'lst-monitor-24',
    title: L('شاشة ديل P2419H - 24 بوصة FHD', 'Dell P2419H monitor - 24" FHD', 'Écran Dell P2419H - 24" FHD'),
    brand: 'Dell',
    category: 'accessory',
    condition: 'good',
    price: 4200,
    marketAverage: 4800,
    city: GIZA,
    tint: 'from-brand/10 via-gold/10 to-canvas',
    specs: [
      { labelKey: 'spec.size', value: '23.8"' },
      { labelKey: 'spec.resolution', value: '1920×1080 IPS' },
      { labelKey: 'spec.ports', value: 'HDMI / DP / VGA' },
      {
        labelKey: 'spec.stand',
        value: L('قابل للتدوير والارتفاع', 'Height and pivot adjustable', 'Réglable en hauteur et pivot'),
      },
    ],
    passport: {
      source: 'technician',
      checkedAt: '2026-12-06',
      technician: 'Eng. Youssef Hamdy — A-092',
      serialCheck: 'clean',
      notes: [
        L('لا توجد بكسلات ميتة أو بقع إضاءة', 'No dead pixels or light patches', 'Aucun pixel mort ni tache lumineuse'),
        L('جميع المنافذ مختبرة', 'All ports tested', 'Tous les ports testés'),
      ],
    },
    sellerId: 'sel-1',
    description: L(
      'شاشة مكتبية ممتازة للشغل والقراءة، حامل مريح وقابل للتعديل بالكامل.',
      'Excellent office monitor for work and reading, with a comfortable fully adjustable stand.',
      'Excellent moniteur de bureau pour travailler et lire, avec un pied confortable entièrement réglable.',
    ),
    createdAt: '2026-12-06',
  },
];

export const seedConversations: Conversation[] = [
  {
    id: 'conv-sel-1-lst-macbook-13',
    sellerId: 'sel-1',
    listingId: 'lst-macbook-13',
    messages: [
      {
        id: 'm-1',
        from: 'me',
        text: L('السلام عليكم، الماك بوك لسه متاح؟', 'Hi, is the MacBook still available?', 'Bonjour, le MacBook est-il toujours disponible ?'),
        at: '2026-12-14T18:20:00.000Z',
      },
      {
        id: 'm-2',
        from: 'seller',
        text: L(
          'وعليكم السلام، أيوه متاح. الجهاز مفحوص وفيه تقرير كامل في الجواز.',
          'Yes it is. The device is inspected and the full report is in the passport.',
          "Oui. L'appareil est contrôlé et le rapport complet est dans le passeport.",
        ),
        at: '2026-12-14T18:26:00.000Z',
      },
      {
        id: 'm-3',
        from: 'me',
        text: L('البطارية بتقعد كام ساعة تقريباً؟', 'How many hours does the battery last?', 'Combien d\'heures tient la batterie ?'),
        at: '2026-12-14T18:31:00.000Z',
      },
      {
        id: 'm-4',
        from: 'seller',
        text: L(
          'حوالي 6 ساعات استخدام متصل. وتقدر تفحصه بنفسك خلال 48 ساعة قبل ما المبلغ يتحرر.',
          'About 6 hours of use. You can also inspect it yourself for 48 hours before the money is released.',
          "Environ 6 heures d'utilisation. Vous pouvez aussi l'inspecter pendant 48 heures avant le déblocage.",
        ),
        at: '2026-12-14T18:35:00.000Z',
      },
    ],
  },
];

export const laptopModels: LaptopModel[] = [
  {
    id: 'mbp-13-2019',
    name: 'MacBook Pro 13" 2019',
    ramType: L('LPDDR3 مدمجة (غير قابلة للترقية)', 'LPDDR3 soldered (not upgradeable)', 'LPDDR3 soudée (non évolutive)'),
    maxRam: '16GB',
    slots: L('لا توجد فتحات ترقية', 'No upgrade slots', "Aucun emplacement d'extension"),
    storage: 'NVMe (Apple proprietary)',
    note: L(
      'الذاكرة ملحومة في اللوحة، فالترقية الوحيدة المتاحة هي التخزين الخارجي أو تغيير SSD في مركز صيانة معتمد.',
      'Memory is soldered to the board, so the only upgrade is external storage or an SSD swap at a certified service centre.',
      "La mémoire est soudée à la carte : la seule évolution possible est un stockage externe ou un changement de SSD en centre agréé.",
    ),
  },
  {
    id: 'thinkpad-t480',
    name: 'Lenovo ThinkPad T480',
    ramType: L('DDR4 SO-DIMM 2400MHz', 'DDR4 SO-DIMM 2400MHz', 'DDR4 SO-DIMM 2400MHz'),
    maxRam: '32GB',
    slots: L('فتحة واحدة (الأخرى ملحومة 8GB غالباً)', 'One slot (the other 8GB is usually soldered)', 'Un emplacement (8 Go souvent soudés)'),
    storage: 'NVMe M.2 2280 / SATA 2.5"',
    note: L(
      'من أفضل الأجهزة للترقية: تقدر ترفع الرام لـ 32GB وتضيف SSD NVMe كبير بدون مشاكل.',
      'One of the easiest to upgrade: 32GB of RAM and a large NVMe SSD both work fine.',
      "L'un des plus simples à faire évoluer : 32 Go de RAM et un grand SSD NVMe sans souci.",
    ),
  },
  {
    id: 'dell-xps-15-9500',
    name: 'Dell XPS 15 9500',
    ramType: L('DDR4 SO-DIMM 2933MHz', 'DDR4 SO-DIMM 2933MHz', 'DDR4 SO-DIMM 2933MHz'),
    maxRam: '64GB',
    slots: L('فتحتان', 'Two slots', 'Deux emplacements'),
    storage: 'NVMe M.2 ×2',
    note: L(
      'الترقية سهلة: فتحتان رام وفتحتان تخزين.',
      'Easy upgrade: two RAM slots and two storage slots.',
      'Mise à niveau facile : deux emplacements RAM et deux pour le stockage.',
    ),
  },
  {
    id: 'hp-pavilion-15',
    name: 'HP Pavilion 15 (2020)',
    ramType: L('DDR4 SO-DIMM 2666MHz', 'DDR4 SO-DIMM 2666MHz', 'DDR4 SO-DIMM 2666MHz'),
    maxRam: '16GB',
    slots: L('فتحة واحدة (+8GB ملحومة)', 'One slot (+8GB soldered)', 'Un emplacement (+8 Go soudés)'),
    storage: 'NVMe M.2 + SATA 2.5"',
    note: L(
      'تقدر تضيف 8GB في الفتحة الفاضية وتضيف SSD SATA بجانب NVMe الموجود.',
      'You can add 8GB in the free slot and a SATA SSD next to the existing NVMe.',
      "Vous pouvez ajouter 8 Go dans l'emplacement libre et un SSD SATA en plus du NVMe existant.",
    ),
  },
  {
    id: 'acer-aspire-5',
    name: 'Acer Aspire 5 A515',
    ramType: L('DDR4 SO-DIMM 2666MHz', 'DDR4 SO-DIMM 2666MHz', 'DDR4 SO-DIMM 2666MHz'),
    maxRam: '32GB',
    slots: L('فتحتان', 'Two slots', 'Deux emplacements'),
    storage: 'NVMe M.2 + SATA 2.5"',
    note: L(
      'ترقية الرام والتخزين سهلة، والجهاز بيستفيد جداً من SSD NVMe في سرعة التشغيل.',
      'RAM and storage are easy to upgrade and an NVMe SSD makes a big difference to boot speed.',
      "RAM et stockage faciles à changer : un SSD NVMe change nettement le démarrage.",
    ),
  },
  {
    id: 'lenovo-ideapad-3',
    name: 'Lenovo IdeaPad 3 15',
    ramType: L('DDR4 SO-DIMM 3200MHz', 'DDR4 SO-DIMM 3200MHz', 'DDR4 SO-DIMM 3200MHz'),
    maxRam: '16GB',
    slots: L('فتحة واحدة (+4GB أو 8GB ملحومة)', 'One slot (+4GB or 8GB soldered)', 'Un emplacement (+4 ou 8 Go soudés)'),
    storage: 'NVMe M.2 + SATA 2.5"',
    note: L(
      'لو الجهاز 4GB فقط، إضافة 8GB في الفتحة هي أرخص ترقية تحسّ بالفرق.',
      'If the laptop has only 4GB, adding 8GB in the free slot is the cheapest upgrade that makes a real difference.',
      "Si l'appareil n'a que 4 Go, ajouter 8 Go dans l'emplacement libre est la mise à niveau la plus rentable.",
    ),
  },
];

export const tradeInBase: Record<Category, number> = {
  laptop: 18000,
  storage: 1500,
  ram: 1200,
  camera: 9000,
  accessory: 500,
};

export const conditionFactor: Record<Condition, number> = {
  new: 1,
  'like-new': 0.8,
  good: 0.62,
  fair: 0.4,
};

export function tradeInEstimate(category: Category, condition: Condition, years: number): number {
  const base = tradeInBase[category] * conditionFactor[condition];
  const age = Math.pow(0.85, Math.max(0, years));
  return Math.round((base * age) / 50) * 50;
}
