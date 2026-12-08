export const initialCars = [
  {
    id: 'camry',
    name: 'تويوتا كامري',
    year: 2023,
    category: 'سيدان',
    transmission: 'أوتوماتيك',
    seats: 5,
    price: 42,
    fuel: 'إعادة بنفس المستوى',
    delayFee: 10,
    location: 'دمشق · المزة',
    owner: 'مكتب الشام لتأجير السيارات',
    rating: '4.9',
    available: true,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'tucson',
    name: 'هيونداي توسان',
    year: 2024,
    category: 'دفع رباعي',
    transmission: 'أوتوماتيك',
    seats: 5,
    price: 58,
    fuel: 'خزان ممتلئ',
    delayFee: 10,
    location: 'دمشق · أبو رمانة',
    owner: 'مكتب المسار',
    rating: '4.8',
    available: true,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'golf',
    name: 'فولكسفاغن غولف',
    year: 2022,
    category: 'هاتشباك',
    transmission: 'أوتوماتيك',
    seats: 5,
    price: 35,
    fuel: 'إعادة بنفس المستوى',
    delayFee: 6,
    location: 'ريف دمشق · جرمانا',
    owner: 'مكتب الشام لتأجير السيارات',
    rating: '4.7',
    available: true,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85',
  },
]

export const starterMessages = [
  {
    id: 1,
    role: 'office',
    author: 'مكتب الشام',
    time: '11:38',
    text: 'عند الإرجاع لاحظنا خدشاً في الباب الأيمن. أضفنا صورة التسليم وصورة الإرجاع إلى ملف الحالة، ونطلب مراجعة 120 وحدة.',
  },
  {
    id: 2,
    role: 'customer',
    author: 'ليان أحمد',
    time: '11:51',
    text: 'الخدش ظاهر في صورة التسليم قبل استلامي للسيارة. أوافق على رسوم التأخير والوقود المتفق عليها، لكن أعترض على تحميلها هذا الضرر.',
  },
]

export function number(value) {
  return new Intl.NumberFormat('en-US').format(value)
}
