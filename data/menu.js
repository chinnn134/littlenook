/**
 * ============================================================
 * LITTLE NOOK HỘI AN — CẤU HÌNH & THỰC ĐƠN (CONFIG & MENU)
 * ============================================================
 * Bạn có thể dễ dàng chỉnh sửa số WhatsApp, thông tin quán,
 * tên món, giá tiền và đường dẫn hình ảnh tại file này.
 */

window.LITTLENOOK_CONFIG = {
  brandName: "Little Nook",
  taglineVi: "Hội An · Brunch & Coffee",
  taglineEn: "Hội An · Brunch & Coffee",

  // Số WhatsApp nhận đơn (định dạng quốc tế, bỏ dấu + và số 0 đầu)
  // Ví dụ: +84 789 823 801 -> "84789823801"
  whatsappNumber: "84789823801",
  displayPhone: "+84 789 823 801",

  address: "362/7/3 Cửa Đại, Cẩm Châu, Hội An, Quảng Nam",
  googleMapsUrl:
    "https://www.google.com/maps/place/Little+Nook+H%E1%BB%99i+An/@15.8838556,108.3444322,17z/data=!3m1!4b1!4m6!3m5!1s0x31420d29dc18959b:0xddc8c3ece94797b5!8m2!3d15.8838556!4d108.3470071!16s%2Fg%2F11ldkm3lp3",

  hours: {
    vi: "Thứ 2 – Thứ 6: 07:30 – 16:00  |  Thứ 7 – CN: 07:30 – 16:30",
    en: "Mon – Fri: 07:30 – 16:00  |  Sat – Sun: 07:30 – 16:30",
  },

  currency: "₫",
};

window.LITTLENOOK_CATEGORIES = [
  { id: "all", vi: "Tất cả", en: "All" },
  { id: "brunch", vi: "Brunch & Toast", en: "Brunch & Toast" },
  { id: "bagels", vi: "Bagels", en: "Bagels" },
  { id: "bowls", vi: "Granola & Bowls", en: "Granola & Bowls" },
  { id: "coffee", vi: "Cà phê & Đồ uống", en: "Coffee & Drinks" },
  { id: "treats", vi: "Bánh ngọt", en: "Sweet Treats" },
];

/**
 * Danh sách món mẫu (tham khảo từ Little Nook Hội An).
 * Giá tiền đang để mẫu (VND) — bạn có thể cập nhật lại giá & ảnh thật sau.
 */
window.LITTLENOOK_MENU = [
  {
    id: "pesto-eggs-sourdough",
    category: "brunch",
    badge: { vi: "Được yêu thích", en: "Best Seller" },
    name: {
      vi: "Pesto Eggs Sourdough",
      en: "Pesto Eggs on Sourdough",
    },
    description: {
      vi: "Trứng ốp la sốt pesto nhà làm trên bánh mì sourdough nướng giòn, rau mầm & cà chua bi.",
      en: "Homemade basil pesto eggs over toasted artisanal sourdough with microgreens & roasted cherry tomatoes.",
    },
    price: 115000,
    image: "images/brunch-pesto-eggs.jpg",
  },
  {
    id: "spicy-egg-toast",
    category: "brunch",
    badge: null,
    name: {
      vi: "Spicy Egg Toast",
      en: "Spicy Egg Toast",
    },
    description: {
      vi: "Bánh mì sourdough phết bơ, trứng chần sốt mè cay nhẹ và rau xanh tươi mát.",
      en: "Toasted sourdough topped with soft eggs, spiced sesame drizzle, and fresh garden greens.",
    },
    price: 110000,
    image: "images/brunch-pesto-eggs.jpg",
  },
  {
    id: "pesto-focaccia",
    category: "brunch",
    badge: { vi: "Mới", en: "Chef's Pick" },
    name: {
      vi: "Pesto Focaccia",
      en: "Homemade Pesto Focaccia",
    },
    description: {
      vi: "Bánh mì Focaccia nướng thơm lừng với sốt pesto húng quế, phô mai & cà chua nướng.",
      en: "Warm herb focaccia layered with house pesto, melted cheese, and sun-kissed tomatoes.",
    },
    price: 120000,
    image: "images/brunch-pesto-eggs.jpg",
  },
  {
    id: "beb-bagel",
    category: "bagels",
    badge: { vi: "Đặc trưng", en: "Signature" },
    name: {
      vi: "B.E.B Breakfast Bagel",
      en: "B.E.B Breakfast Bagel",
    },
    description: {
      vi: "Bagel nướng giòn kẹp phô mai kem thảo mộc, trứng chiên mềm và rau xanh.",
      en: "Toasted breakfast bagel with house herb cream cheese, folded egg, and crisp greens.",
    },
    price: 105000,
    image: "images/brunch-bagel.jpg",
  },
  {
    id: "pork-patty-bagel",
    category: "bagels",
    badge: null,
    name: {
      vi: "Bagel Thịt Băm Thảo Mộc",
      en: "Seasoned Pork Patty Bagel",
    },
    description: {
      vi: "Bagel kẹp thịt heo băm ướp gia vị đặc biệt, trứng và sốt kem thảo mộc.",
      en: "Savory well-seasoned pork patty bagel with egg and creamy herb dressing.",
    },
    price: 115000,
    image: "images/brunch-bagel.jpg",
  },
  {
    id: "berry-granola-bowl",
    category: "bowls",
    badge: { vi: "Lành mạnh", en: "Healthy" },
    name: {
      vi: "Berry Granola Bowl",
      en: "Berry Granola Bowl",
    },
    description: {
      vi: "Sữa chua Hy Lạp cùng granola nướng giòn, trái cây tươi theo mùa và dừa nạo.",
      en: "Creamy yogurt topped with crunchy homemade granola, fresh berries, tropical fruit & toasted coconut.",
    },
    price: 95000,
    image: "images/bowl-granola.jpg",
  },
  {
    id: "smoothie-bowl",
    category: "bowls",
    badge: null,
    name: {
      vi: "Tropical Smoothie Bowl",
      en: "Fresh Fruit Smoothie Bowl",
    },
    description: {
      vi: "Sinh tố trái cây nhiệt đới sánh mịn kèm hạt chia, granola và trái cây tươi.",
      en: "Chilled tropical fruit smoothie base finished with granola, chia seeds & seasonal fruit.",
    },
    price: 98000,
    image: "images/bowl-granola.jpg",
  },
  {
    id: "salted-cream-coffee",
    category: "coffee",
    badge: { vi: "Best Seller", en: "Best Seller" },
    name: {
      vi: "Cà Phê Kem Muối",
      en: "Salted Cream Coffee",
    },
    description: {
      vi: "Cà phê phin đậm đà kết hợp lớp kem muối béo mịn, cân bằng vị mặn ngọt.",
      en: "Rich Vietnamese espresso topped with velvety salted cream foam.",
    },
    price: 55000,
    image: "images/coffee-salted-cream.jpg",
  },
  {
    id: "coconut-coffee",
    category: "coffee",
    badge: null,
    name: {
      vi: "Cà Phê Cốt Dừa",
      en: "Coconut Coffee",
    },
    description: {
      vi: "Cốt dừa xay mát lạnh hòa quyện cùng cà phê rang xay thơm lừng.",
      en: "Blended chilled coconut cream swirled with freshly brewed Vietnamese coffee.",
    },
    price: 60000,
    image: "images/coffee-salted-cream.jpg",
  },
  {
    id: "cinnamon-cappuccino",
    category: "coffee",
    badge: null,
    name: {
      vi: "Cappuccino Quế",
      en: "Cinnamon Cappuccino",
    },
    description: {
      vi: "Espresso chuẩn vị cùng bọt sữa mịn và hương quế ấm áp.",
      en: "Double espresso with silky steamed milk and a warm dusting of cinnamon.",
    },
    price: 60000,
    image: "images/coffee-salted-cream.jpg",
  },
  {
    id: "matcha-latte",
    category: "coffee",
    badge: null,
    name: {
      vi: "Matcha Latte",
      en: "Ceremonial Matcha Latte",
    },
    description: {
      vi: "Trà xanh Matcha Nhật Bản đánh tay cùng sữa tươi thanh mát (Nóng/Đá).",
      en: "Hand-whisked Japanese matcha served over fresh milk (Iced or Hot).",
    },
    price: 65000,
    image: "images/coffee-salted-cream.jpg",
  },
  {
    id: "choco-banana-cake",
    category: "treats",
    badge: { vi: "Nhà làm", en: "Homemade" },
    name: {
      vi: "Bánh Chuối Socola",
      en: "Choco-Banana Cake",
    },
    description: {
      vi: "Bánh chuối nướng ẩm mềm hòa quyện socola đen đậm vị, ít ngọt.",
      en: "Moist homemade banana loaf studded with dark chocolate chunks.",
    },
    price: 55000,
    image: "images/brunch-pesto-eggs.jpg",
  },
];
