import React, { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  NEWS_ARTICLES,
  NewsArticle,
  PageId,
  SERVICES,
  TESTIMONIALS,
} from '../data/minhDongData';
import { MediaFrame } from './MediaFrame';

interface ServicesPageProps {
  onNavigate: (page: PageId, prefillSubject?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [monthlyBoxes, setMonthlyBoxes] = useState<number>(1500);
  const [monthlyStraws, setMonthlyStraws] = useState<number>(3000);

  const estimator = useMemo(() => {
    const plasticBoxGrams = 22; // avg foam/PP container weight
    const plasticStrawGrams = 1.5;
    const totalKgSaved = ((monthlyBoxes * plasticBoxGrams + monthlyStraws * plasticStrawGrams) / 1000).toFixed(1);

    const discountRate = monthlyBoxes >= 3000 ? 0.18 : monthlyBoxes >= 1500 ? 0.12 : 0.05;
    const baseCost = monthlyBoxes * 2150 + monthlyStraws * 380;
    const estimatedMonthlyVnd = Math.round(baseCost * (1 - discountRate));

    return {
      totalKgSaved,
      discountPercent: Math.round(discountRate * 100),
      formattedCost: estimatedMonthlyVnd.toLocaleString('vi-VN'),
    };
  }, [monthlyBoxes, monthlyStraws]);

  return (
    <div className="page-enter max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 space-y-16">
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs font-semibold text-[#14452F]">Dịch vụ doanh nghiệp (4 giải pháp)</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111C16]">
          Giải pháp trọn gói giúp doanh nghiệp chuyển đổi xanh dễ dàng
        </h1>
        <p className="text-base text-[#4B5D52]">
          Từ cung ứng sỉ chia đợt, in ấn logo thương hiệu đến thu gom tuần hoàn tại TP. Hồ Chí Minh.
        </p>
      </div>

      {/* 4 Numbered Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((srv) => (
          <article
            key={srv.id}
            className="glass-panel glass-sweep rounded-2xl p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 text-xs text-[#4B5D52]">
                <span className="font-mono font-bold text-sm text-[#14452F]">{srv.number}</span>
                <span>{srv.turnaround}</span>
              </div>

              <h2 className="font-display text-xl font-bold text-[#111C16]">{srv.title}</h2>
              <p className="text-xs font-medium text-[#14452F]">{srv.tagline}</p>
              <p className="text-sm text-[#4B5D52] leading-relaxed">{srv.description}</p>

              <ul className="pt-2 space-y-2 text-sm text-[#111C16]">
                {srv.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E3EAE2] flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[#4B5D52]">{srv.pricingNote}</span>
              <button
                type="button"
                onClick={() => onNavigate('contact', `Tư vấn dịch vụ: ${srv.title}`)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:text-[#0E3322] hover:underline underline-offset-4 cursor-pointer shrink-0"
              >
                <span>Nhận tư vấn</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Calculator: Cost & Plastic Reduction Estimator */}
      <section className="glass-panel rounded-2xl p-7 sm:p-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#14452F]">Công cụ ước tính nhanh</p>
              <h2 className="font-display text-2xl font-bold text-[#111C16]">
                Dự toán chi phí gói sỉ & lượng nhựa cắt giảm mỗi tháng
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm font-medium text-[#111C16] mb-2">
                  <label htmlFor="boxes-slider">Số lượng hộp bã mía / tô giấy mỗi tháng</label>
                  <span className="font-mono font-bold text-[#14452F] tabular-nums">
                    {monthlyBoxes.toLocaleString('vi-VN')} cái
                  </span>
                </div>
                <input
                  id="boxes-slider"
                  type="range"
                  min={500}
                  max={6000}
                  step={250}
                  value={monthlyBoxes}
                  onChange={(e) => setMonthlyBoxes(Number(e.target.value))}
                  className="w-full accent-[#14452F] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium text-[#111C16] mb-2">
                  <label htmlFor="straws-slider">Số lượng ống hút cỏ bàng / gạo mỗi tháng</label>
                  <span className="font-mono font-bold text-[#14452F] tabular-nums">
                    {monthlyStraws.toLocaleString('vi-VN')} ống
                  </span>
                </div>
                <input
                  id="straws-slider"
                  type="range"
                  min={1000}
                  max={10000}
                  step={500}
                  value={monthlyStraws}
                  onChange={(e) => setMonthlyStraws(Number(e.target.value))}
                  className="w-full accent-[#14452F] cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#14452F] text-white p-6 sm:p-7 space-y-5">
            <div className="grid grid-cols-2 gap-4 pb-5 border-b border-white/15 tabular-nums">
              <div>
                <p className="text-xs text-[#C5DEC9]">Nhựa dùng 1 lần cắt giảm</p>
                <p className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  {estimator.totalKgSaved} kg
                </p>
                <p className="text-xs text-[#C5DEC9] mt-0.5">mỗi tháng</p>
              </div>
              <div>
                <p className="text-xs text-[#C5DEC9]">Mức chiết khấu sỉ</p>
                <p className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  -{estimator.discountPercent}%
                </p>
                <p className="text-xs text-[#C5DEC9] mt-0.5">theo sản lượng</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-[#C5DEC9]">Ngân sách dự kiến sau chiết khấu</p>
              <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums mt-1">
                {estimator.formattedCost}đ{' '}
                <span className="text-sm font-normal text-[#C5DEC9]">/ tháng</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate(
                  'contact',
                  `Yêu cầu báo giá gói ${monthlyBoxes} hộp + ${monthlyStraws} ống hút/tháng`
                )
              }
              className="w-full py-3 px-4 rounded-xl bg-white text-[#111C16] hover:bg-[#ECF1EC] text-sm font-bold cursor-pointer btn-glass-wipe"
            >
              Chốt báo giá theo dự toán này
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

interface NewsPageProps {
  onSelectArticle: (article: NewsArticle) => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ onSelectArticle }) => {
  const [category, setCategory] = useState<'Tất cả' | NewsArticle['category']>('Tất cả');
  const categories: ('Tất cả' | NewsArticle['category'])[] = [
    'Tất cả',
    'Xu hướng xanh',
    'Hướng dẫn',
    'Hoạt động Minh Đông',
  ];

  const items =
    category === 'Tất cả'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === category);

  return (
    <div className="page-enter max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 space-y-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#14452F]">Tin tức & Kiến thức xanh</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111C16]">
            Bài viết chuyên môn & Hoạt động Minh Đông Eco
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Lọc chuyên mục tin tức"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#E7EDE6] rounded-xl self-start"
        >
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((article) => (
          <article
            key={article.id}
            onClick={() => onSelectArticle(article)}
            className="group glass-panel glass-sweep rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
          >
            {article.image ? (
              <MediaFrame src={article.image} alt={article.title} aspectClass="aspect-[16/9]" />
            ) : (
              <div className="aspect-[16/9] bg-gradient-to-br from-[#14452F] to-[#235F43] p-7 flex flex-col justify-between text-white">
                <span className="text-xs text-[#C5DEC9]">{article.category}</span>
                <p className="font-display text-xl sm:text-2xl font-bold leading-snug max-w-md">
                  {article.title}
                </p>
              </div>
            )}

            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5D52]">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h2 className="font-display text-lg sm:text-xl font-bold text-[#111C16] group-hover:text-[#14452F] transition-colors">
                  {article.title}
                </h2>
                <p className="text-sm text-[#4B5D52] leading-relaxed">{article.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-[#E3EAE2] flex items-center justify-between text-xs">
                <span className="text-[#5E6F64]">{article.author}</span>
                <span className="font-semibold text-[#14452F] inline-flex items-center gap-1">
                  Đọc bài viết <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

interface CustomersPageProps {
  onNavigate: (page: PageId, prefillSubject?: string) => void;
}

export const CustomersPage: React.FC<CustomersPageProps> = ({ onNavigate }) => {
  return (
    <div className="page-enter max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 space-y-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#14452F]">Khách hàng & Đánh giá thực tế</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111C16]">
            Hơn 120 thương hiệu F&B và doanh nghiệp đồng hành cùng Minh Đông Eco
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact', 'Đăng ký trở thành đối tác của Minh Đông Eco')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#14452F] hover:bg-[#0E3322] rounded-xl whitespace-nowrap shrink-0 cursor-pointer btn-glass-wipe self-start"
        >
          <span>Trở thành đối tác</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Aggregate Impact Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        <div className="glass-panel rounded-2xl p-5">
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#14452F]">98,4%</p>
          <p className="text-xs text-[#4B5D52] mt-1">Tỷ lệ khách hàng gia hạn hợp đồng quý</p>
        </div>
        <div className="glass-panel rounded-2xl p-5">
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#14452F]">4.9 / 5</p>
          <p className="text-xs text-[#4B5D52] mt-1">Điểm hài lòng về độ bền bao bì</p>
        </div>
        <div className="glass-panel rounded-2xl p-5">
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#14452F]">14,2 tấn</p>
          <p className="text-xs text-[#4B5D52] mt-1">Rác thải nhựa cắt giảm năm 2026</p>
        </div>
        <div className="glass-panel rounded-2xl p-5">
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#14452F]">4 giờ</p>
          <p className="text-xs text-[#4B5D52] mt-1">Thời gian giao trung bình tại TP. HCM</p>
        </div>
      </div>

      {/* Detailed Testimonials with Before / Outcome */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="glass-panel glass-sweep rounded-2xl p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-[#F4F6F3] p-3.5 border border-[#E4EAE3]">
                  <p className="text-xs font-semibold text-[#5E6F64]">Trước khi chuyển đổi</p>
                  <p className="text-xs text-[#111C16] mt-1 leading-relaxed">
                    {item.beforeAfter.before}
                  </p>
                </div>
                <div className="rounded-xl bg-[#EAF2EC] p-3.5 border border-[#D4E3D7]">
                  <p className="text-xs font-semibold text-[#14452F]">Kết quả đạt được</p>
                  <p className="text-xs text-[#111C16] mt-1 leading-relaxed">
                    {item.beforeAfter.outcome}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E3EAE2]">
              <p className="font-display text-sm font-bold text-[#111C16]">{item.name}</p>
              <p className="text-xs text-[#4B5D52]">
                {item.role} · {item.company}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
