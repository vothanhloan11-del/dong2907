import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ABOUT_HISTORY,
  COMPANY_INFO,
  PageId,
  PRODUCTS,
  ProductItem,
} from '../data/minhDongData';
import { MediaFrame } from './MediaFrame';

interface AboutPageProps {
  onNavigate: (page: PageId, prefillSubject?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="page-enter max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 space-y-20">
      {/* Page Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-[#14452F]">Giới thiệu doanh nghiệp</p>
            <h1
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111C16] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Khởi đầu từ khát vọng đưa vật liệu xanh vào từng bữa ăn Việt
            </h1>
            <p className="text-base text-[#4B5D52] leading-relaxed">
              {COMPANY_INFO.legalName} ({COMPANY_INFO.brandName}) được thành lập tại Quận 7, TP.
              Hồ Chí Minh với mục tiêu giúp các doanh nghiệp mới tiếp cận bao bì phân hủy sinh học
              chất lượng cao mà không gặp rào cản về số lượng đặt hàng tối thiểu hay giá thành.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#DCE2DB] tabular-nums">
            <div>
              <p className="font-display text-2xl font-bold text-[#14452F]">1,8 triệu+</p>
              <p className="text-xs text-[#4B5D52] mt-0.5">Sản phẩm nhựa đã thay thế</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#14452F]">120+</p>
              <p className="text-xs text-[#4B5D52] mt-0.5">Đối tác F&B & Doanh nghiệp</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#14452F]">4 giờ</p>
              <p className="text-xs text-[#4B5D52] mt-0.5">Giao hàng nội thành HCM</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#DCE2DB] min-h-[300px]">
          <img
            src={COMPANY_INFO.aboutImage}
            alt="Showroom và kho mẫu bao bì sinh học Minh Đông Eco tại Tân Thuận, Quận 7"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Tầm nhìn & Sứ mệnh */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="glass-panel glass-sweep rounded-2xl p-7 sm:p-8 space-y-3">
          <p className="text-xs font-semibold text-[#14452F]">Tầm nhìn</p>
          <h2 className="font-display text-2xl font-bold text-[#111C16]">
            Trở thành đối tác cung ứng vật liệu sinh học tin cậy hàng đầu tại khu vực phía Nam
          </h2>
          <p className="text-sm sm:text-base text-[#4B5D52] leading-relaxed">
            Đến năm 2030, Minh Đông Eco hướng tới mạng lưới cung ứng tuần hoàn giúp hơn 1.000 doanh
            nghiệp vừa và nhỏ tại Việt Nam chuyển đổi hoàn toàn khỏi nhựa và xốp dùng một lần, nâng
            cao giá trị nông sản phụ phẩm bản địa như bã mía, tre và cỏ bàng.
          </p>
        </article>

        <article className="glass-panel glass-sweep rounded-2xl p-7 sm:p-8 space-y-3">
          <p className="text-xs font-semibold text-[#14452F]">Sứ mệnh</p>
          <h2 className="font-display text-2xl font-bold text-[#111C16]">
            Cân bằng giữa trách nhiệm môi trường và bài toán kinh tế của doanh nghiệp
          </h2>
          <p className="text-sm sm:text-base text-[#4B5D52] leading-relaxed">
            Chúng tôi không chỉ bán sản phẩm xanh mà còn thiết kế quy trình cung ứng linh hoạt: chia
            nhỏ đơn hàng, hỗ trợ thiết kế nhận diện miễn phí và giao hỏa tốc từ 768 Huỳnh Tấn Phát,
            giúp thương hiệu mới tự tin phục vụ khách hàng bằng bao bì an toàn nhất.
          </p>
        </article>
      </section>

      {/* Lịch sử hình thành */}
      <section className="space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#14452F]">Lịch sử hình thành</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111C16]">
            Hành trình phát triển của Minh Đông Eco
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ABOUT_HISTORY.map((step) => (
            <div
              key={step.year}
              className="glass-panel glass-sweep rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <span className="font-mono text-sm font-semibold text-[#14452F] tabular-nums">
                  Năm {step.year}
                </span>
                <h3 className="font-display text-base font-bold text-[#111C16]">{step.title}</h3>
                <p className="text-sm text-[#4B5D52] leading-relaxed">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Giá trị cốt lõi & CTA */}
      <section className="glass-panel rounded-2xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-4 max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-[#111C16]">
            Cam kết minh bạch nguồn gốc & tiêu chuẩn kiểm định
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#4B5D52]">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" />
              <span>100% không pha nhựa PP/PE trong hộp bã mía</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" />
              <span>Ưu tiên nguyên liệu nông nghiệp Đồng bằng sông Cửu Long</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" />
              <span>Đầy đủ chứng từ kiểm nghiệm QCVN 12-1:2011/BYT</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" />
              <span>Đón tiếp tham quan & thử mẫu trực tiếp tại Tân Thuận</span>
            </li>
          </ul>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact', 'Đặt lịch tham quan showroom & nhận mẫu thử')}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#0E3322] rounded-xl whitespace-nowrap shrink-0 cursor-pointer btn-glass-wipe"
        >
          <span>Đặt lịch hẹn tại Quận 7</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};

interface ProductsPageProps {
  onSelectProduct: (product: ProductItem) => void;
  onNavigate: (page: PageId, prefillSubject?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onSelectProduct, onNavigate }) => {
  const [filter, setFilter] = useState<'Tất cả' | ProductItem['category']>('Tất cả');

  const categories: ('Tất cả' | ProductItem['category'])[] = [
    'Tất cả',
    'Bao bì F&B',
    'Đồ dùng cá nhân',
    'Quà tặng doanh nghiệp',
  ];

  const filteredProducts =
    filter === 'Tất cả' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <div className="page-enter max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 space-y-12">
      {/* Header + Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#14452F]">Danh mục sản phẩm (5 dòng chủ lực)</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111C16]">
            Sản phẩm thân thiện môi trường Minh Đông Eco
          </h1>
          <p className="text-base text-[#4B5D52]">
            Chọn sản phẩm để xem thông số chịu nhiệt, kích thước và yêu cầu báo giá theo số lượng.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Lọc danh mục sản phẩm"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#E7EDE6] rounded-xl self-start"
        >
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[#111C16] shadow-sm font-semibold'
                    : 'text-[#4B5D52] hover:text-[#111C16]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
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

            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-[#4B5D52]">
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{product.moq}</span>
                </div>

                <h2 className="font-display text-lg font-bold text-[#111C16] group-hover:text-[#14452F] transition-colors">
                  {product.name}
                </h2>

                <p className="text-sm text-[#4B5D52] leading-relaxed">{product.shortDesc}</p>

                <dl className="pt-2 grid grid-cols-2 gap-2 text-xs text-[#4B5D52]">
                  <div>
                    <dt className="text-[#65776C]">Chịu nhiệt</dt>
                    <dd className="font-medium text-[#111C16] tabular-nums">
                      {product.heatResistance}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#65776C]">Kích thước</dt>
                    <dd className="font-medium text-[#111C16] tabular-nums">{product.dimensions}</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-[#E3EAE2] flex items-center justify-between">
                <span className="font-display text-base font-bold text-[#14452F] tabular-nums">
                  {product.priceText}
                </span>
                <span className="text-xs font-semibold text-[#111C16] group-hover:text-[#14452F] inline-flex items-center gap-1">
                  Xem chi tiết <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Sample Kit Callout */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-display text-lg font-bold text-[#111C16]">
            Cần kiểm tra trực tiếp chất lượng trước khi đặt số lượng lớn?
          </h3>
          <p className="text-sm text-[#4B5D52]">
            Minh Đông Eco gửi miễn phí bộ mẫu thử gồm 5 dòng sản phẩm trên tại TP. Hồ Chí Minh.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact', 'Đăng ký nhận bộ mẫu thử 5 sản phẩm')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#0E3322] rounded-xl whitespace-nowrap shrink-0 cursor-pointer btn-glass-wipe"
        >
          <span>Đăng ký nhận mẫu</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
