export type NavLink = {
  label: string;
  href: string;
};

export type Category = {
  id: string;
  title: string;
  count: string;
  image: string;
};

export type Product = {
  id: string;
  title: string;
  price: string;
  image: string;
};

export type FooterColumn = {
  title: string;
  links: NavLink[];
};

export const navLinks: NavLink[] = [
  { label: 'خانه', href: '/' },
  { label: 'مجموعه', href: '/collections' },
  { label: 'درباره ما', href: '/about' },
  { label: 'تماس', href: '/contact' },
];

export const categories: Category[] = [
  { id: 'ring', title: 'انگشتر', count: '۲۴ مدل', image: '/images/category-1.svg' },
  { id: 'necklace', title: 'گردنبند', count: '۱۸ مدل', image: '/images/category-2.svg' },
  { id: 'bracelet', title: 'دستبند', count: '۱۲ مدل', image: '/images/category-3.svg' },
  { id: 'earring', title: 'گوشواره', count: '۲۱ مدل', image: '/images/category-4.svg' },
];

export const products: Product[] = [
  { id: 'p1', title: 'انگشتر آوین', price: '۲٬۴۰۰٬۰۰۰ تومان', image: '/images/product-1.svg' },
  { id: 'p2', title: 'گردنبند ماه', price: '۳٬۹۰۰٬۰۰۰ تومان', image: '/images/product-2.svg' },
  { id: 'p3', title: 'دستبند رخ', price: '۲٬۸۵۰٬۰۰۰ تومان', image: '/images/product-3.svg' },
  { id: 'p4', title: 'گوشوارهٔ نیلا', price: '۱٬۹۵۰٬۰۰۰ تومان', image: '/images/product-4.svg' },
  { id: 'p5', title: 'انگشتر سایه', price: '۳٬۱۰۰٬۰۰۰ تومان', image: '/images/product-5.svg' },
];

export const galleryImages: string[] = [
  '/images/category-2.svg',
  '/images/product-3.svg',
  '/images/product-4.svg',
  '/images/category-3.svg',
];

export const processSteps: string[] = [
  'طراحی دستی هر قطعه پیش از ساخت',
  'انتخاب سنگ و فلز با بررسی کیفیت',
  'ساخت در کارگاه داخلی با شمارهٔ سریال',
  'بسته‌بندی و ارسال با ضمانت بازگشت',
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'دسته‌بندی‌ها',
    links: [
      { label: 'انگشتر', href: '/collections/rings' },
      { label: 'گردنبند', href: '/collections/necklaces' },
      { label: 'دستبند', href: '/collections/bracelets' },
      { label: 'گوشواره', href: '/collections/earrings' },
    ],
  },
  {
    title: 'خدمات مشتریان',
    links: [
      { label: 'پیگیری سفارش', href: '/orders' },
      { label: 'شرایط ارسال', href: '/shipping' },
      { label: 'بازگشت کالا', href: '/returns' },
      { label: 'سوالات متداول', href: '/faq' },
    ],
  },
  {
    title: 'دربارهٔ Br gold collection',
    links: [
      { label: 'داستان ما', href: '/about' },
      { label: 'کارگاه ساخت', href: '/craft' },
      { label: 'تماس با ما', href: '/contact' },
      { label: 'فرصت‌های شغلی', href: '/careers' },
    ],
  },
];
