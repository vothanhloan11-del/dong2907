import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Check,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  BENEFITS,
  COMPANY_INFO,
  FAQS,
  FEATURE_SPECS,
  PageId,
  PRODUCTS,
  ProductItem,
  SERVICES,
  TESTIMONIALS,
} from '../data/minhDongData';
import { MediaFrame } from './MediaFrame';

interface HomePageProps {
  onNavigate: (page: PageId, prefillSubject?: string) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProduct }) => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="page-enter space-y-20 md:space-y-28">
      {/* 1. HERO SECTION */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 md:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Text Carrier */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-medium text-[#14452F] tracking-tight">
                {COMPANY_INFO.legalName} · Quận 7, TP. HCM
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#111C16] leading-[1.12]"
                style={{
                  fontSize: 'clamp(2.25rem, 3.7vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Bao bì sinh học và vật dụng xanh cho doanh nghiệp hiện đại
              </h1>

              <p className="text-base sm:text-lg text-[#4B5D52] leading-relaxed max-w-[54ch]">
                {COMPANY_INFO.slogan} Hỗ trợ doanh nghiệp mới chuyển đổi sang hộp bã mía, đồ dùng
                tre và ly giấy an toàn với ngân sách khởi điểm linh hoạt.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Đăng ký nhận bộ 8 mẫu thử miễn phí')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#0E3322] rounded-xl cursor-pointer btn-glass-wipe focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14452F]"
                >
                  <span>Nhận báo giá & mẫu thử</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#14452F] hover:text-[#0E3322] hover:underline underline-offset-4 cursor-pointer transition-colors"
                >
                  <span>Xem danh mục sản phẩm</span>
                </button>
              </div>
            </div>

            {/* Quiet Unboxed Regional Trust Markers */}
            <div className="mt-8 pt-6 border-t border-[#DCE2DB] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#4B5D52]">
              <span>768 Huỳnh Tấn Phát, Tân Thuận</span>
              <span aria-hidden="true">·</span>
              <span>Giao nội thành TP. HCM trong 4 giờ</span>
              <span aria-hidden="true">·</span>
              <span>Đạt chuẩn QCVN 12-1:2011/BYT</span>
            </div>
          </div>

          {/* Right Dominant Visual + Frosted Glass Sweep Card */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-[#DCE2DB] bg-[#E8EFE8] min-h-[340px] lg:min-h-[480px] group">
            <img
              src={COMPANY_INFO.heroImage}
              alt="Không gian trưng bày bao bì bã mía, bình thủy tinh và bộ dụng cụ tre Minh Đông Eco"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            />
            {/* Measured gradient scrim for WCAG AA contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0D1E14]/75 via-[#0D1E14]/15 to-transparent pointer-events-none"
            />

            {/* Floating Glassmorphism Panel with Sweeping Specular Light */}
            <div className="absolute left-4 right-4 bottom-4 sm:left-6 sm:right-6 sm:bottom-6 rounded-xl glass-panel glass-sweep-auto p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#14452F]">
                    Giải pháp tối ưu cho thương hiệu mới
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-[#111C16] mt-0.5">
                    Đơn khởi điểm từ 500 sản phẩm · In logo mực đậu nành
                  </p>
                </div>
                <div className="flex items-center gap-5 shrink-0 tabular-nums">
                  <div>
                    <p className="font-display text-xl font-bold text-[#14452F]">90 ngày</p>
                    <p className="text-xs text-[#4B5D52]">Phân hủy sinh học</p>
                  </div>
                  <div className="w-px h-8 bg-[#DCE2DB]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-xl font-bold text-[#14452F]">120+</p>
                    <p className="text-xs text-[#4B5D52]">Đối tác F&B</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LỢI ÍCH (BENEFITS) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#14452F]">Lợi ích thiết thực</p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111C16]"
              style={{ textWrap: 'balance' }}
            >
              Chuyển đổi xanh không làm tăng áp lực chi phí cho doanh nghiệp mới
            </h2>
          </div>
          <p className="text-sm text-[#4B5D52] max-w-sm">
            Mỗi dòng sản phẩm đều được tối ưu độ bền cơ học và mức giá sỉ giúp cửa hàng vận hành ổn
            định ngay từ tháng đầu tiên.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((item) => (
            <article
              key={item.id}
              className="glass-panel glass-sweep rounded-2xl p-6 flex flex-col justify-between transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#E3EAE2]">
                  <span className="font-display text-3xl font-bold text-[#14452F] tabular-nums">
                    {item.metric}
                  </span>
                  <span className="text-xs font-medium text-[#4B5D52]">{item.unit}</span>
                </div>
                <h3 className="font-display text-base font-bold text-[#111C16] pt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4B5D52] leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. TÍNH NĂNG & NĂNG LỰC (ASMMETRIC BENTO GRID WITH GLASS SWEEP) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="space-y-2 max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#14452F]">Tính năng & Năng lực cung ứng</p>
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111C16]"
            style={{ textWrap: 'balance' }}
          >
            Vật liệu bản địa đạt chuẩn kiểm định kết hợp dịch vụ giao nhận linh hoạt
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {FEATURE_SPECS.map((feat) => (
            <div
              key={feat.id}
              className={`glass-panel glass-sweep rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                feat.spanTwo ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[#4B5D52]">
                  <span className="font-mono font-semibold text-[#14452F]">{feat.code}.</span>
                  <span aria-hidden="true">·</span>
                  <span>{feat.subtitle}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#111C16]">{feat.title}</h3>
                <p className="text-sm text-[#4B5D52] leading-relaxed max-w-2xl">
                  {feat.description}
                </p>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E3EAE2]">
                {feat.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs text-[#5E6F64]">{spec.label}</dt>
                    <dd className="text-sm font-semibold text-[#111C16] mt-0.5 tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SẢN PHẨM & DỊCH VỤ TIÊU BIỂU */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold text-[#14452F]">Sản phẩm nổi bật</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111C16]">
              Danh mục bao bì & đồ dùng thân thiện môi trường
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#14452F] hover:text-[#0E3322] hover:underline underline-offset-4 cursor-pointer shrink-0"
          >
            <span>Xem tất cả 5 sản phẩm</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTS.slice(0, 3).map((product) => (
            <article
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="group glass-panel glass-sweep rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
            >
              <MediaFrame
                src={product.image}
                alt={product.name}
                svgVariant={product.svgVariant}
                aspectClass="aspect-[4/3]"
              />
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#4B5D52]">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{product.moq}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111C16] group-hover:text-[#14452F] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#4B5D52] leading-relaxed">{product.shortDesc}</p>
                </div>

                <div className="pt-4 border-t border-[#E3EAE2] flex items-center justify-between">
                  <span className="font-display text-base font-bold text-[#14452F] tabular-nums">
                    {product.priceText}
                  </span>
                  <span className="text-xs font-semibold text-[#111C16] group-hover:text-[#14452F] inline-flex items-center gap-1">
                    Chi tiết <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Services Quick Strip */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#14452F]">Dịch vụ đồng hành B2B</p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111C16]">
              4 giải pháp từ cung ứng sỉ, in mực đậu nành đến thu gom tuần hoàn
            </h3>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm text-[#4B5D52]">
              {SERVICES.map((srv) => (
                <span key={srv.id} className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#14452F]" />
                  <span>{srv.title.split(' cho ')[0]}</span>
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#14452F] bg-[#ECF1EC] hover:bg-[#DCE7DD] rounded-xl whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <span>Khám phá 4 dịch vụ</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 5. KHÁCH HÀNG PHẢN HỒI (ADJACENT SOCIAL PROOF) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#14452F]">Khách hàng tin dùng</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111C16]">
              Hiệu quả thực tế từ các đối tác tại TP. Hồ Chí Minh
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('customers')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#14452F] hover:text-[#0E3322] hover:underline underline-offset-4 cursor-pointer shrink-0"
          >
            <span>Xem thêm phản hồi</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.slice(0, 2).map((item) => (
            <article key={item.id} className="glass-panel glass-sweep rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5D52]">
                <span>
                  {item.sector} · {item.location}
                </span>
                <span className="font-semibold text-[#14452F] tabular-nums">
                  {item.impactMetric}
                </span>
              </div>
              <blockquote className="text-base text-[#111C16] leading-relaxed">
                “{item.quote}”
              </blockquote>
              <div className="pt-4 border-t border-[#E3EAE2] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-bold text-[#111C16]">{item.name}</p>
                  <p className="text-xs text-[#4B5D52]">
                    {item.role} · {item.company}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. CTA CHUYỂN ĐỔI */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="relative rounded-2xl overflow-hidden bg-[#14452F] text-white p-8 sm:p-12 glass-sweep-auto">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-medium text-[#C5DEC9]">
                Hỗ trợ doanh nghiệp mới thành lập
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Nhận ngay bộ 8 sản phẩm mẫu miễn phí & bảng giá sỉ trong 24 giờ
              </h2>
              <p className="text-sm sm:text-base text-[#D8E7DA] max-w-2xl leading-relaxed">
                Ghé trực tiếp văn phòng tại {COMPANY_INFO.address} hoặc gửi thông tin để đội ngũ
                Minh Đông Eco tư vấn danh mục phù hợp với ngân sách quán của bạn.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#E5F0E7]">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Phone className="w-4 h-4" /> {COMPANY_INFO.phoneFormatted}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-4 h-4" /> {COMPANY_INFO.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> 768 Huỳnh Tấn Phát, Tân Thuận
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('contact', 'Yêu cầu báo giá & bộ mẫu thử miễn phí')}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold text-[#111C16] bg-white hover:bg-[#ECF1EC] rounded-xl cursor-pointer btn-glass-wipe whitespace-nowrap"
              >
                <span>Gửi yêu cầu ngay</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ (CÂU HỎI THƯỜNG GẶP) */}
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 pb-6">
        <div className="space-y-2 mb-8">
          <p className="text-xs font-semibold text-[#14452F]">Giải đáp thắc mắc</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111C16]">
            Câu hỏi thường gặp (FAQ)
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="glass-panel rounded-xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14452F]"
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-[#111C16]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#14452F] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-[#4B5D52] leading-relaxed border-t border-[#E9EFE8]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
