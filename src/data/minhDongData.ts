export type PageId =
  | 'home'
  | 'about'
  | 'products'
  | 'services'
  | 'news'
  | 'customers'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
}

export interface BenefitItem {
  id: string;
  metric: string;
  unit: string;
  title: string;
  description: string;
}

export interface FeatureSpec {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
  spanTwo?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'Bao bì F&B' | 'Đồ dùng cá nhân' | 'Quà tặng doanh nghiệp';
  shortDesc: string;
  fullDesc: string;
  priceText: string;
  unitPriceVnd: number;
  moq: string;
  dimensions: string;
  material: string;
  heatResistance: string;
  compostTime: string;
  image?: string;
  svgVariant?: 'kraft-bowl' | 'plant-straws';
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  turnaround: string;
  pricingNote: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Xu hướng xanh' | 'Hướng dẫn' | 'Hoạt động Minh Đông';
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  image?: string;
  content: string[];
}

export interface CustomerTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  sector: string;
  impactMetric: string;
  quote: string;
  beforeAfter: {
    before: string;
    outcome: string;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HistoryMilestone {
  year: string;
  title: string;
  detail: string;
}

export const COMPANY_INFO = {
  brandName: 'Minh Đông Eco',
  legalName: 'Công ty TNHH Sản Phẩm Xanh Minh Đông',
  slogan: 'Thay thế nhựa dùng một lần bằng vật liệu bản địa phân hủy hoàn toàn.',
  email: 'minhdong.eco@gmail.com',
  phoneRaw: '0329284765',
  phoneFormatted: '0329 284 765',
  address: '768 Huỳnh Tấn Phát, Tân Thuận, Quận 7, TP. Hồ Chí Minh',
  shortAddress: '768 Huỳnh Tấn Phát, Tân Thuận, TP. HCM',
  workingHours: 'Thứ 2 – Thứ 7 · 08:00 – 17:30',
  heroImage: '/src/assets/images/hero_minhdong_eco_1796285164073.jpg',
  aboutImage: '/src/assets/images/about_minhdong_workshop_1796285166300.jpg',
  newsHeroImage: '/src/assets/images/news_green_transition_1796285168824.jpg',
};

export const TOP_NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'Giới thiệu' },
  { id: 'products', label: 'Sản phẩm' },
  { id: 'services', label: 'Dịch vụ' },
  { id: 'news', label: 'Tin tức' },
  { id: 'customers', label: 'Khách hàng' },
];

export const ALL_PAGE_LINKS: NavItem[] = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'about', label: 'Giới thiệu' },
  { id: 'products', label: 'Sản phẩm' },
  { id: 'services', label: 'Dịch vụ' },
  { id: 'news', label: 'Tin tức' },
  { id: 'customers', label: 'Khách hàng' },
  { id: 'contact', label: 'Liên hệ' },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'plastic-free',
    metric: '100%',
    unit: 'Không vi nhựa',
    title: 'An toàn thực phẩm nóng lạnh',
    description:
      'Làm từ bã mía nguyên chất, tre Việt Nam và tinh bột tự nhiên, không thôi nhiễm hóa chất ở nhiệt độ cao.',
  },
  {
    id: 'cost-saving',
    metric: '18–24%',
    unit: 'Tiết kiệm chi phí',
    title: 'Giá xưởng ổn định theo quý',
    description:
      'Nguồn cung trực tiếp từ kho Quận 7 giúp quán cà phê và nhà hàng khóa giá cố định khi ký hợp đồng định kỳ.',
  },
  {
    id: 'thermal-range',
    metric: '-10°C – 120°C',
    unit: 'Dải nhiệt chịu lực',
    title: 'Dùng được trong lò vi sóng',
    description:
      'Kết cấu sợi thực vật ép thủy lực dày dặn, chống thấm dầu mỡ trong 4 giờ mà không bị mềm nhũn.',
  },
  {
    id: 'retention',
    metric: '+32%',
    unit: 'Tỷ lệ khách quay lại',
    title: 'Gia tăng thiện cảm thương hiệu',
    description:
      'Khảo sát từ 40 đối tác F&B tại TP. HCM cho thấy khách hàng ưu tiên đặt lại tại cửa hàng dùng bao bì xanh.',
  },
];

export const FEATURE_SPECS: FeatureSpec[] = [
  {
    id: 'bagasse-fiber',
    code: '01',
    title: 'Công nghệ ép sợi bã mía mật độ cao',
    subtitle: 'Chống thấm dầu nước tự nhiên, phân hủy trong 60–90 ngày',
    description:
      'Tận dụng phế phẩm nông nghiệp từ vùng nguyên liệu Đồng bằng sông Cửu Long, ép nhiệt áp suất cao tạo thành hộp cơm, khay thực phẩm cứng cáp mà không cần tráng màng PE.',
    specs: [
      { label: 'Chứng nhận', value: 'QCVN 12-1:2011/BYT' },
      { label: 'Thời gian ủ hữu cơ', value: '60 – 90 ngày' },
      { label: 'Khả năng chịu nhiệt', value: 'Lên đến 120°C' },
    ],
    spanTwo: true,
  },
  {
    id: 'soy-ink',
    code: '02',
    title: 'In logo mực đậu nành sắc nét',
    subtitle: 'Nhận in từ số lượng ít cho quán khởi nghiệp',
    description:
      'Hỗ trợ thiết kế bố cục tem nhãn và in trực tiếp lên ly giấy, hộp kraft với mực gốc thực vật không mùi, giúp thương hiệu mới nổi bật ngay trên tay khách hàng.',
    specs: [
      { label: 'Số lượng tối thiểu', value: 'Từ 500 sản phẩm' },
      { label: 'Thời gian hoàn thành', value: '5 – 7 ngày làm việc' },
    ],
  },
  {
    id: 'local-fulfillment',
    code: '03',
    title: 'Kho hàng tại Tân Thuận, Quận 7',
    subtitle: 'Giao hỏa tốc trong 4 giờ khu vực nội thành TP. HCM',
    description:
      'Không cần ôm hàng tồn kho số lượng lớn. Doanh nghiệp có thể đặt theo tháng và nhận giao chia đợt ngay từ kho 768 Huỳnh Tấn Phát.',
    specs: [
      { label: 'Giao nội thành HCM', value: 'Trong 4 giờ' },
      { label: 'Bảo quản mẫu thử', value: 'Miễn phí bộ kit 8 món' },
    ],
  },
  {
    id: 'circular-program',
    code: '04',
    title: 'Chu trình thu gom tuần hoàn cho doanh nghiệp',
    subtitle: 'Đồng hành cùng văn phòng và chuỗi sự kiện xanh',
    description:
      'Minh Đông Eco cung cấp thùng phân loại tại chỗ và điều phối thu gom bã hộp, ống hút thực vật sau sự kiện để chuyển về trạm ủ phân hữu cơ.',
    specs: [
      { label: 'Tỷ lệ tái chế hữu cơ', value: '94% khối lượng thu hồi' },
      { label: 'Báo cáo ESG', value: 'Cấp chứng nhận theo quý' },
    ],
    spanTwo: true,
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'hop-com-ba-mia-850ml',
    name: 'Hộp cơm bã mía Minh Đông 850ml',
    category: 'Bao bì F&B',
    shortDesc: 'Thiết kế nắp gài chắc chắn, chống tràn canh và dầu mỡ cho suất ăn mang đi.',
    fullDesc:
      'Hộp cơm bã mía 850ml được sản xuất từ 100% sợi xơ mía tự nhiên, không tẩy trắng bằng Clo. Bề mặt mịn, chịu được dầu nóng 120°C và cấp đông -10°C, phù hợp cho nhà hàng cơm văn phòng, bếp ăn sạch và dịch vụ giao đồ ăn.',
    priceText: '2.150đ / hộp',
    unitPriceVnd: 2150,
    moq: 'Từ 500 hộp (1 thùng)',
    dimensions: '230 × 155 × 70 mm',
    material: '100% sợi bã mía nguyên sinh',
    heatResistance: '-10°C đến 120°C',
    compostTime: '60 – 90 ngày trong đất ẩm',
    image: '/src/assets/images/product_bagasse_box_1796285165210.jpg',
    highlights: [
      'Khóa gài 2 nấc không bung khi shipper vận chuyển',
      'Dùng trực tiếp trong lò vi sóng 3 phút không biến dạng',
      'Không chứa PFAS và nhựa BPA độc hại',
    ],
  },
  {
    id: 'bo-dung-cu-tre-thu-cong',
    name: 'Bộ dao muỗng nĩa & ly tre thủ công',
    category: 'Đồ dùng cá nhân',
    shortDesc: 'Bộ dụng cụ ăn uống cá nhân kèm túi vải canvas mộc và ly tre cách nhiệt.',
    fullDesc:
      'Được chế tác từ tre già trên 4 năm tuổi tại Tây Ninh, xử lý hấp sấy chống ẩm mốc tự nhiên không dùng sơn PU công nghiệp. Bộ sản phẩm gồm muỗng, nĩa, dao, đũa, túi cuộn vải bố hữu cơ và ly tre lõi inox 304.',
    priceText: '165.000đ / bộ',
    unitPriceVnd: 165000,
    moq: 'Từ 20 bộ (hỗ trợ khắc laser logo)',
    dimensions: 'Túi cuộn 220 × 65 mm · Ly 380ml',
    material: 'Tre tự nhiên & vải canvas mộc',
    heatResistance: '0°C đến 95°C',
    compostTime: 'Thân tre tái sử dụng trên 3 năm',
    image: '/src/assets/images/product_bamboo_kit_1796285164879.jpg',
    highlights: [
      'Khắc laser tên thương hiệu miễn phí từ 50 bộ',
      'Phù hợp làm quà tặng nhân viên và khách hàng doanh nghiệp',
      'Vải canvas giặt sạch dễ dàng, không sờn chỉ',
    ],
  },
  {
    id: 'binh-thuy-tinh-vo-ban',
    name: 'Bình thủy tinh Borosilicate bọc vỏ bần',
    category: 'Quà tặng doanh nghiệp',
    shortDesc: 'Bình nước chịu sốc nhiệt 550ml nắp tre tự nhiên kèm ống hút thực vật.',
    fullDesc:
      'Thân bình sử dụng thủy tinh Borosilicate cao cấp nhẹ và trong suốt, kết hợp lớp áo bảo vệ từ vỏ cây bần (cork) giúp cầm chắc tay, chống trơn trượt và hạn chế đổ mồ hôi khi đựng nước đá.',
    priceText: '148.000đ / bình',
    unitPriceVnd: 148000,
    moq: 'Từ 30 bình',
    dimensions: 'Ø 72 × 225 mm · Dung tích 550ml',
    material: 'Thủy tinh Borosilicate, vỏ bần, nắp tre',
    heatResistance: '-20°C đến 150°C',
    compostTime: 'Tái sử dụng lâu dài, thủy tinh tái chế 100%',
    image: '/src/assets/images/product_glass_bottle_1796285164894.jpg',
    highlights: [
      'Ron silicone đạt chuẩn thực phẩm chống rỉ nước tuyệt đối',
      'In lụa hoặc khắc thương hiệu lên nắp tre tinh tế',
      'Đóng gói hộp giấy Kraft chống sốc sẵn sàng trao tặng',
    ],
  },
  {
    id: 'to-giay-kraft-750ml',
    name: 'Tô giấy Kraft 2 lớp nắp sinh học 750ml',
    category: 'Bao bì F&B',
    shortDesc: 'Tô đựng salad, bún trộn, cháo nóng với lớp phủ gốc nước PLA tự hủy.',
    fullDesc:
      'Giấy Kraft định lượng 320gsm đạt chứng nhận rừng bền vững FSC, tráng lớp màng sinh học gốc ngô (PLA) thay thế hoàn toàn nhựa PE truyền thống. Phù hợp cho chuỗi đồ ăn healthy và món nước mang về.',
    priceText: '2.400đ / tô',
    unitPriceVnd: 2400,
    moq: 'Từ 500 tô (kèm nắp)',
    dimensions: 'Ø 150 × 62 mm · Dung tích 750ml',
    material: 'Giấy Kraft FSC + màng phủ sinh học PLA',
    heatResistance: '0°C đến 100°C',
    compostTime: '90 – 120 ngày trong điều kiện ủ công nghiệp',
    svgVariant: 'kraft-bowl',
    highlights: [
      'Miệng tô cuộn tròn giữ nắp khít, không rò rỉ nước sốt',
      'Giữ nhiệt lâu hơn 20% so với tô nhựa mỏng',
      'Bề mặt giấy nâu tự nhiên tôn màu sắc món ăn',
    ],
  },
  {
    id: 'ong-hut-co-bang-gao',
    name: 'Ống hút cỏ bàng & tinh bột gạo tự hủy',
    category: 'Bao bì F&B',
    shortDesc: 'Không mềm rã trong đồ uống lạnh suốt 4 giờ, đóng gói giấy từng chiếc.',
    fullDesc:
      'Sản xuất từ cỏ bàng vùng Đồng Tháp Mười và tinh bột gạo Việt Nam, giữ nguyên độ cứng trong nước đá hoặc trà sữa suốt nhiều giờ liền, sau đó tự phân hủy hoàn toàn trong môi trường tự nhiên.',
    priceText: '380đ / ống',
    unitPriceVnd: 380,
    moq: 'Từ 2.000 ống (4 hộp)',
    dimensions: 'Ø 6–12 mm × dài 200 mm',
    material: 'Cỏ bàng tự nhiên & tinh bột gạo thực phẩm',
    heatResistance: '0°C đến 50°C',
    compostTime: '30 – 45 ngày ngoài tự nhiên',
    svgVariant: 'plant-straws',
    highlights: [
      'Có cỡ Ø 6mm cho cà phê và Ø 12mm cho trà sữa trân châu',
      'Đóng màng bọc giấy vệ sinh cho từng ống theo yêu cầu',
      'Hoàn toàn không có mùi nhựa hay vị lạ',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'wholesale-supply',
    number: '01.',
    title: 'Cung ứng bao bì sinh học sỉ cho chuỗi F&B & Khách sạn',
    tagline: 'Ổn định nguồn hàng, chiết khấu bậc thang theo sản lượng tháng',
    description:
      'Đảm bảo tồn kho dự phòng riêng cho từng đối tác tại kho Quận 7. Hỗ trợ giao hàng chia nhiều đợt trong tuần để tối ưu diện tích mặt bằng cho các quán vừa và nhỏ.',
    deliverables: [
      'Khóa giá cố định trong 6 tháng cho hợp đồng định kỳ',
      'Giao hàng hỏa tốc trong 4 giờ tại TP. Hồ Chí Minh',
      'Đổi trả miễn phí 100% nếu lỗi kỹ thuật từ nhà sản xuất',
    ],
    turnaround: 'Giao trong ngày tại TP. HCM',
    pricingNote: 'Chiết khấu 12% – 24% theo sản lượng',
  },
  {
    id: 'eco-branding-print',
    number: '02.',
    title: 'Thiết kế & In ấn thương hiệu trên vật liệu xanh',
    tagline: 'Mực in gốc đậu nành an toàn thực phẩm, không mùi hóa chất',
    description:
      'Đội ngũ thiết kế hỗ trợ chuyển đổi logo sang bố cục phù hợp bề mặt giấy Kraft, nắp tre hoặc vỏ hộp bã mía, giúp doanh nghiệp mới xây dựng nhận diện chuyên nghiệp với chi phí tối ưu.',
    deliverables: [
      'Miễn phí lên mockup 2D/3D trên sản phẩm thực tế',
      'In flexo 1–4 màu sắc nét bằng mực đậu nành',
      'Nhận đơn số lượng linh hoạt từ 500 sản phẩm',
    ],
    turnaround: '5 – 7 ngày làm việc',
    pricingNote: 'Miễn phí thiết kế cho đơn hàng đầu tiên',
  },
  {
    id: 'green-transition-consulting',
    number: '03.',
    title: 'Tư vấn lộ trình chuyển đổi xanh cho doanh nghiệp mới',
    tagline: 'Cân bằng giữa ngân sách vận hành và mục tiêu giảm rác thải nhựa',
    description:
      'Phân tích danh mục vật tư tiêu hao hiện tại của cửa hàng hoặc văn phòng, đề xuất phương án thay thế từng phần giúp không tăng đột biến chi phí giá vốn món ăn.',
    deliverables: [
      'Bảng so sánh chi phí giữa bao bì nhựa và bao bì sinh học',
      'Gửi miễn phí bộ 8 sản phẩm mẫu dùng thử thực tế',
      'Tài liệu truyền thông "Cửa hàng xanh" trưng bày tại quầy',
    ],
    turnaround: 'Tư vấn trong 24 giờ',
    pricingNote: 'Miễn phí hoàn toàn cho doanh nghiệp mới',
  },
  {
    id: 'circular-composting',
    number: '04.',
    title: 'Thu gom & Ủ phân hữu cơ tuần hoàn sau sự kiện',
    tagline: 'Khép kín vòng đời sản phẩm từ bàn ăn trở về đất sạch',
    description:
      'Cung cấp trạm phân loại rác sinh học tại hội thảo, lễ hội hoặc tòa nhà văn phòng ở TP. HCM, sau đó vận chuyển bã hộp và ly đã dùng về đối tác ủ phân vi sinh.',
    deliverables: [
      'Cho mượn thùng phân loại kèm bảng hướng dẫn trực quan',
      'Thu gom tận nơi ngay sau khi kết thúc sự kiện',
      'Cấp báo cáo khối lượng rác nhựa đã cắt giảm thực tế',
    ],
    turnaround: 'Theo lịch sự kiện / hàng tuần',
    pricingNote: 'Báo giá theo quy mô người tham dự',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'fnb-tphcm-chuyen-doi-xanh-2026',
    title: 'Xu hướng bao bì bã mía tại các chuỗi cà phê Quận 7 và TP. Hồ Chí Minh',
    category: 'Xu hướng xanh',
    date: '18 Tháng 11, 2026',
    readTime: '4 phút đọc',
    author: 'Ban Biên Tập Minh Đông Eco',
    excerpt:
      'Hơn 65% khách hàng trẻ tại TP. HCM sẵn sàng ưu tiên thương hiệu đồ uống sử dụng ly giấy sinh học và ống hút thực vật dù giá thành chênh nhẹ.',
    image: '/src/assets/images/news_green_transition_1796285168824.jpg',
    content: [
      'Trong hai năm trở lại đây, làn sóng tiêu dùng bền vững tại TP. Hồ Chí Minh không còn dừng ở khẩu hiệu mà đã trở thành tiêu chí lựa chọn quán quen của nhân viên văn phòng và sinh viên.',
      'Tại khu vực Quận 7 và dọc trục đường Huỳnh Tấn Phát – Nguyễn Thị Thập, nhiều cửa hàng đồ uống mới mở đã chọn bao bì bã mía và ly giấy phủ màng sinh học PLA ngay từ ngày khai trương để tạo dấu ấn thương hiệu sạch.',
      'Thay vì chuyển đổi toàn bộ cùng lúc gây áp lực tài chính, các chuyên gia khuyến nghị doanh nghiệp mới nên bắt đầu từ 3 vật dụng có tần suất cao nhất: ống hút thực vật, hộp đựng món nóng và túi giấy giao hàng.',
      'Minh Đông Eco hiện đồng hành cùng hơn 80 cửa hàng vừa và nhỏ bằng chính sách chia nhỏ đợt giao hàng từ kho Tân Thuận, giúp chủ quán kiểm soát dòng tiền mà vẫn đảm bảo trải nghiệm xanh cho thực khách.',
    ],
  },
  {
    id: 'phan-biet-ba-mia-va-xop-nhua',
    title: 'Cách phân biệt hộp bã mía đạt chuẩn an toàn thực phẩm và hộp xốp pha tạp',
    category: 'Hướng dẫn',
    date: '09 Tháng 11, 2026',
    readTime: '5 phút đọc',
    author: 'Kỹ sư Vật liệu Trần Minh Tâm',
    excerpt:
      'Nhận biết nhanh độ an toàn của bao bì sinh học qua vân sợi tự nhiên, mùi hương khi gặp nước nóng và giấy kiểm định QCVN.',
    image: '/src/assets/images/product_bagasse_box_1796285165210.jpg',
    content: [
      'Trên thị trường hiện nay xuất hiện không ít loại hộp gắn mác "tự hủy" nhưng thực chất là nhựa PS hoặc PP pha bột đá, chỉ vỡ vụn thành vi nhựa chứ không phân hủy sinh học.',
      'Khi kiểm tra hộp bã mía thật từ Minh Đông Eco, bạn sẽ quan sát thấy mặt ngoài và mặt trong có kết cấu vân xơ mịn tự nhiên, màu trắng ngà hoặc nâu nhạt đồng nhất của sợi mía, không bóng loáng như nhựa.',
      'Thử nghiệm đơn giản tại quán: rót nước sôi 95°C vào hộp và đậy nắp trong 5 phút. Hộp bã mía chuẩn hoàn toàn không tỏa mùi nhựa khét, đáy hộp giữ độ cứng ổn định và không bị biến dạng.',
      'Ngoài ra, đơn vị cung ứng uy tín luôn cung cấp đầy đủ phiếu kiểm nghiệm QCVN 12-1:2011/BYT về an toàn vệ sinh thực phẩm đối với bao bì tiếp xúc trực tiếp.',
    ],
  },
  {
    id: 'khai-truong-showroom-tan-thuan',
    title: 'Minh Đông Eco mở rộng kho mẫu và khu trải nghiệm tại 768 Huỳnh Tấn Phát',
    category: 'Hoạt động Minh Đông',
    date: '27 Tháng 10, 2026',
    readTime: '3 phút đọc',
    author: 'Phòng Truyền Thông Minh Đông',
    excerpt:
      'Khách hàng doanh nghiệp có thể đến trực tiếp văn phòng tại Tân Thuận, Quận 7 để kiểm tra độ chịu nhiệt và nhận bộ mẫu thử miễn phí.',
    image: '/src/assets/images/about_minhdong_workshop_1796285166300.jpg',
    content: [
      'Nhằm rút ngắn thời gian giao nhận cho các đối tác F&B và doanh nghiệp tại khu Nam Sài Gòn, Minh Đông Eco chính thức đưa vào vận hành khu trưng bày và kho trung chuyển mới tại 768 Huỳnh Tấn Phát, Tân Thuận, Quận 7.',
      'Tại đây, chủ quán ăn, quán cà phê và bộ phận thu mua doanh nghiệp có thể cầm trực tiếp hơn 35 mẫu hộp bã mía, tô giấy Kraft, bình thủy tinh và bộ đồ dùng tre thủ công trước khi đặt hàng.',
      'Đặc biệt, các startup mới thành lập sẽ được tư vấn thiết kế tem nhãn nhận diện miễn phí và hỗ trợ giao hàng chia đợt ngay trong ngày.',
    ],
  },
  {
    id: 'toi-uu-chi-phi-bao-bi-cho-startup-fb',
    title: 'Bài toán chi phí: Chuyển sang bao bì xanh có làm tăng giá bán món ăn?',
    category: 'Hướng dẫn',
    date: '14 Tháng 10, 2026',
    readTime: '4 phút đọc',
    author: 'Lê Ngọc Phương Anh',
    excerpt:
      'Phân tích số liệu thực tế từ 25 quán ăn tại TP. HCM cho thấy chi phí tăng chỉ 450đ/phần ăn nhưng giúp tăng 28% đơn hàng đặt qua ứng dụng.',
    content: [
      'Rào cản lớn nhất khiến các doanh nghiệp mới e ngại bao bì thân thiện môi trường là lo sợ giá vốn bị đẩy lên cao, khó cạnh tranh trong giai đoạn đầu ra mắt.',
      'Theo thống kê trên 25 khách hàng của Minh Đông Eco trong 6 tháng qua, mức chênh lệch giữa hộp xốp thường và hộp bã mía 850ml khi đặt gói định kỳ chỉ rơi vào khoảng 450đ – 700đ mỗi phần ăn.',
      'Ngược lại, tỷ lệ đánh giá 5 sao trên các ứng dụng giao đồ ăn tăng rõ rệt nhờ hộp thức ăn sạch sẽ, giữ nguyên hương vị không ám mùi nhựa và tạo cảm giác cao cấp cho món ăn.',
      'Khi kết hợp với chương trình không lấy bộ muỗng nĩa mặc định cho khách ăn tại nhà, quán còn tiết kiệm thêm khoảng 300đ/đơn hàng, gần như bù đắp hoàn toàn chi phí chuyển đổi xanh.',
    ],
  },
];

export const TESTIMONIALS: CustomerTestimonial[] = [
  {
    id: 'khach-hang-1',
    name: 'Nguyễn Hoàng Nam',
    role: 'Nhà sáng lập',
    company: 'Chuỗi Cà Phê Bến Cảng (4 chi nhánh)',
    location: 'Quận 7, TP. HCM',
    sector: 'Cà phê & Đồ uống',
    impactMetric: 'Giảm 14.500 ly nhựa / tháng',
    quote:
      'Từ ngày chuyển sang tô giấy Kraft và ống hút cỏ bàng của Minh Đông Eco, khách văn phòng ở Tân Thuận phản hồi rất tích cực. Kho ở ngay Huỳnh Tấn Phát nên gọi buổi sáng là trưa có hàng, không lo đứt nguồn vào cuối tuần.',
    beforeAfter: {
      before: 'Tốn diện tích lưu kho và hay thiếu ống hút giờ cao điểm',
      outcome: 'Giao hàng 4 giờ nội thành, tiết kiệm 19% chi phí đóng gói theo quý',
    },
  },
  {
    id: 'khach-hang-2',
    name: 'Trần Thị Mỹ Duyên',
    role: 'Quản lý Vận hành',
    company: 'Bếp Cơm Nhà Lành',
    location: 'Quận 4, TP. HCM',
    sector: 'Ẩm thực & Giao nhận',
    impactMetric: '+29% đơn hàng quay lại sau 3 tháng',
    quote:
      'Trước đây dùng hộp nhựa mỏng giao cơm nóng khách hay phàn nàn bị mềm nắp và có mùi. Hộp bã mía 850ml của Minh Đông giữ nhiệt tốt, nắp gài chắc chắn nên tỷ lệ đổ tràn giảm hẳn về 0.',
    beforeAfter: {
      before: '3,5% đơn giao xa bị bung nắp hoặc ám mùi nhựa khi gặp canh nóng',
      outcome: '0% sự cố rò rỉ trong 4 tháng liên tiếp, điểm đánh giá tăng lên 4.9/5',
    },
  },
  {
    id: 'khach-hang-3',
    name: 'Phạm Quốc Huy',
    role: 'Trưởng phòng Nhân sự',
    company: 'Công ty Công nghệ Nam Việt',
    location: 'Phú Mỹ Hưng, Quận 7',
    sector: 'Quà tặng Doanh nghiệp',
    impactMetric: '220 bộ quà tặng không rác thải nhựa',
    quote:
      'Chúng tôi đặt 220 bộ bình thủy tinh vỏ bần và bộ dao muỗng tre khắc logo làm quà chào đón nhân viên mới. Sản phẩm hoàn thiện tinh xảo, đóng gói giấy Kraft rất chỉn chu và đúng tiến độ chỉ sau 6 ngày.',
    beforeAfter: {
      before: 'Tặng bình nhựa và túi nilon ít được nhân viên tái sử dụng hàng ngày',
      outcome: '92% nhân viên mang bình thủy tinh và bộ tre đi làm mỗi ngày',
    },
  },
  {
    id: 'khach-hang-4',
    name: 'Lê Thảo Nguyên',
    role: 'Chủ đầu tư',
    company: 'Tiệm Bánh & Trà Thảo Mộc Sớm Mai',
    location: 'Quận 1, TP. HCM',
    sector: 'Bánh ngọt & Trà chiều',
    impactMetric: 'Cắt giảm 100% hộp nhựa dùng 1 lần',
    quote:
      'Là doanh nghiệp mới thành lập với ngân sách hạn chế, tôi rất trân trọng việc Minh Đông Eco hỗ trợ in logo mực đậu nành từ số lượng nhỏ 500 cái mà không thu thêm phí thiết kế.',
    beforeAfter: {
      before: 'Bị các xưởng lớn từ chối đơn in bao bì dưới 5.000 sản phẩm',
      outcome: 'Sở hữu bộ nhận diện hộp & ly in riêng ngay từ tuần khai trương',
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Doanh nghiệp mới mở có thể đặt số lượng ít hoặc nhận mẫu thử trước không?',
    answer:
      'Có. Minh Đông Eco hiểu rõ khó khăn ngân sách của doanh nghiệp mới thành lập, nên hỗ trợ đơn hàng khởi điểm chỉ từ 500 sản phẩm cho bao bì F&B và 20 bộ cho quà tặng tre/thủy tinh. Bạn có thể đăng ký nhận bộ 8 mẫu thử miễn phí tại 768 Huỳnh Tấn Phát hoặc qua điện thoại 0329 284 765.',
  },
  {
    id: 'faq-2',
    question: 'Bao bì bã mía có đựng được đồ ăn nóng nhiều dầu mỡ hoặc cho vào lò vi sóng không?',
    answer:
      'Hoàn toàn được. Hộp bã mía Minh Đông ép mật độ cao chịu nhiệt từ -10°C đến 120°C, không thấm dầu và nước canh trong 4 giờ, sử dụng an toàn trong lò vi sóng từ 2–3 phút mà không sinh ra chất độc hại.',
  },
  {
    id: 'faq-3',
    question: 'Thời gian giao hàng tại TP. Hồ Chí Minh và các tỉnh mất bao lâu?',
    answer:
      'Với đơn hàng có sẵn tại kho 768 Huỳnh Tấn Phát, Tân Thuận, Quận 7, chúng tôi giao hỏa tốc trong vòng 4 giờ tại khu vực nội thành TP. Hồ Chí Minh. Đơn hàng đi các tỉnh lân cận từ 1–2 ngày làm việc; đơn in logo theo yêu cầu hoàn thiện trong 5–7 ngày.',
  },
  {
    id: 'faq-4',
    question: 'Sản phẩm của Minh Đông Eco mất bao lâu để phân hủy hoàn toàn ngoài môi trường?',
    answer:
      'Ống hút cỏ bàng và bột gạo phân hủy trong 30–45 ngày. Hộp bã mía phân hủy hoàn toàn thành mùn hữu cơ trong 60–90 ngày trong điều kiện đất ẩm tự nhiên, không để lại vi nhựa.',
  },
  {
    id: 'faq-5',
    question: 'Minh Đông Eco có xuất hóa đơn VAT và cung cấp giấy chứng nhận an toàn thực phẩm không?',
    answer:
      'Có. Tất cả đơn hàng doanh nghiệp đều có đầy đủ hóa đơn giá trị gia tăng (VAT), hợp đồng cung ứng và bản sao phiếu kiểm nghiệm đạt chuẩn QCVN 12-1:2011/BYT.',
  },
];

export const ABOUT_HISTORY: HistoryMilestone[] = [
  {
    year: '2023',
    title: 'Khởi nguồn từ nghiên cứu vật liệu nông nghiệp',
    detail:
      'Nhóm sáng lập bắt đầu thử nghiệm tận dụng bã mía và cỏ bàng tại khu vực Đồng bằng sông Cửu Long nhằm tìm giải pháp thay thế hộp xốp giá rẻ nhưng độc hại.',
  },
  {
    year: '2024',
    title: 'Thành lập Minh Đông Eco tại Quận 7, TP. HCM',
    detail:
      'Đặt trụ sở và kho trung chuyển đầu tiên tại 768 Huỳnh Tấn Phát, Phường Tân Thuận, cung cấp bao bì sinh học cho 25 quán ăn và cà phê địa phương.',
  },
  {
    year: '2025',
    title: 'Ra mắt xưởng in mực đậu nành & dòng quà tặng tre',
    detail:
      'Mở rộng dịch vụ in ấn thương hiệu cho doanh nghiệp mới với đơn tối thiểu nhỏ, đồng thời đưa dòng bình thủy tinh vỏ bần vào danh mục quà tặng doanh nghiệp.',
  },
  {
    year: '2026',
    title: 'Hơn 120 đối tác F&B & văn phòng đồng hành xanh',
    detail:
      'Vượt mốc 1,8 triệu sản phẩm nhựa dùng một lần được thay thế tại TP. Hồ Chí Minh và triển khai chương trình thu gom ủ phân hữu cơ tuần hoàn.',
  },
];
