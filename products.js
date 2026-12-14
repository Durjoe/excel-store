// ===== দোকানের সেটিংস (এখানে আপনার নিজের তথ্য বসান) =====
const SETTINGS = {
  storeName: "Excel Store BD",
  tagline: "তৈরি Excel প্রজেক্ট, কিনুন সহজে বিকাশ / নগদ / রকেটে",
  whatsapp: "8801XXXXXXXXX",   // আপনার WhatsApp নম্বর, শুরুতে 880 দিয়ে, + বা 0 ছাড়া
  payment: {
    bkash:  "01XXXXXXXXX",     // বিকাশ পার্সোনাল নম্বর
    nagad:  "01XXXXXXXXX",     // নগদ পার্সোনাল নম্বর
    rocket: "01XXXXXXXXXX"     // রকেট নম্বর
  }
};

// ===== প্রোডাক্টের তালিকা =====
const PRODUCTS = [
  { id: 1,  name: "Stock Inventory Management",        price: 999,  desc: "পণ্য কেনা, বিক্রি ও বর্তমান স্টকের হিসাব এক জায়গায়।" },
  { id: 2,  name: "Salary & Payroll Sheet",            price: 799,  desc: "কর্মীদের বেতন, ভাতা ও কর্তনের স্বয়ংক্রিয় হিসাব।" },
  { id: 3,  name: "Salary TDS / Income Tax Calculator", price: 699,  desc: "বাংলাদেশের নিয়মে বেতনের আয়কর ও TDS হিসাব।" },
  { id: 4,  name: "Employee Attendance Tracker",       price: 499,  desc: "মাসিক উপস্থিতি, ছুটি ও দেরির রিপোর্ট।" },
  { id: 5,  name: "Invoice & Sales Tracker",           price: 699,  desc: "ইনভয়েস তৈরি এবং বিক্রির রেকর্ড রাখুন।" },
  { id: 6,  name: "Student Result / Marksheet",        price: 599,  desc: "নম্বর বসালেই মোট, গ্রেড ও মেধাক্রম বের হবে।" },
  { id: 7,  name: "Daily Income-Expense / Cash Book",  price: 299,  desc: "প্রতিদিনের আয়-ব্যয়ের ক্যাশবুক।" },
  { id: 8,  name: "Customer Baki (Due) Khata",         price: 499,  desc: "কাস্টমারের বাকি ও জমার হিসাব।" },
  { id: 9,  name: "Monthly Budget Tracker",            price: 199,  desc: "মাসের বাজেট ও খরচের হিসাব রাখুন।" },
  { id: 10, name: "Shop Sales & Profit Dashboard",     price: 1299, desc: "দোকানের বিক্রি ও লাভ-ক্ষতির ড্যাশবোর্ড।" }
];
