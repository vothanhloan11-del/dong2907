import React, { useEffect, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS } from '../data/minhDongData';

interface ContactPageProps {
  prefillSubject?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ prefillSubject }) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    interest: prefillSubject || PRODUCTS[0].name,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (prefillSubject) {
      setForm((prev) => ({ ...prev, interest: prefillSubject }));
    }
  }, [prefillSubject]);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Vui lòng nhập họ tên hoặc tên doanh nghiệp (ít nhất 2 ký tự).';
    }
    const cleanPhone = form.phone.replace(/\s+/g, '');
    if (!/^(0|\+84)[0-9]{9,10}$/.test(cleanPhone)) {
      nextErrors.phone = 'Số điện thoại Việt Nam chưa hợp lệ (ví dụ: 0329284765).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Địa chỉ email chưa đúng định dạng (ví dụ: ten@congty.com).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Vui lòng mô tả sơ lược nhu cầu sản phẩm hoặc số lượng dự kiến.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setForm({
      fullName: '',
      phone: '',
      email: '',
      interest: PRODUCTS[0].name,
      message: '',
    });
  };

  return (
    <div className="page-enter max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 space-y-12">
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs font-semibold text-[#14452F]">Liên hệ Minh Đông Eco</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111C16]">
          Kết nối trực tiếp với văn phòng & kho hàng Quận 7
        </h1>
        <p className="text-base text-[#4B5D52]">
          Đội ngũ tư vấn phản hồi trong vòng 30 phút giờ hành chính hoặc đón tiếp trực tiếp tại
          showroom Tân Thuận.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Coordinates & Map Visualization */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel glass-sweep rounded-2xl p-6 sm:p-7 space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-[#111C16]">
                {COMPANY_INFO.legalName}
              </h2>
              <p className="text-xs text-[#4B5D52] mt-1">{COMPANY_INFO.workingHours}</p>
            </div>

            <div className="space-y-4 text-sm">
              {/* Address */}
              <div className="flex items-start justify-between gap-3 pt-3 border-t border-[#E3EAE2]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#14452F] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#5E6F64]">Địa chỉ văn phòng & kho mẫu</p>
                    <p className="font-medium text-[#111C16] mt-0.5">{COMPANY_INFO.address}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('address', COMPANY_INFO.address)}
                  aria-label="Sao chép địa chỉ"
                  className="p-2 rounded-lg text-[#4B5D52] hover:text-[#14452F] hover:bg-[#ECF1EC] cursor-pointer shrink-0 transition-colors"
                >
                  {copiedField === 'address' ? (
                    <Check className="w-4 h-4 text-[#14452F]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-start justify-between gap-3 pt-3 border-t border-[#E3EAE2]">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#14452F] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#5E6F64]">Điện thoại tư vấn & đặt hàng</p>
                    <a
                      href={`tel:${COMPANY_INFO.phoneRaw}`}
                      className="font-semibold text-[#14452F] hover:underline tabular-nums mt-0.5 inline-block"
                    >
                      {COMPANY_INFO.phoneFormatted}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', COMPANY_INFO.phoneRaw)}
                  aria-label="Sao chép số điện thoại"
                  className="p-2 rounded-lg text-[#4B5D52] hover:text-[#14452F] hover:bg-[#ECF1EC] cursor-pointer shrink-0 transition-colors"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-[#14452F]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Email */}
              <div className="flex items-start justify-between gap-3 pt-3 border-t border-[#E3EAE2]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#14452F] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#5E6F64]">Email tiếp nhận báo giá</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-semibold text-[#14452F] hover:underline mt-0.5 inline-block"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', COMPANY_INFO.email)}
                  aria-label="Sao chép địa chỉ email"
                  className="p-2 rounded-lg text-[#4B5D52] hover:text-[#14452F] hover:bg-[#ECF1EC] cursor-pointer shrink-0 transition-colors"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#14452F]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Crisp Architectural Vector District Card */}
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E3EAE2] flex items-center justify-between text-xs text-[#4B5D52]">
              <span className="font-semibold text-[#111C16]">Bản đồ khu vực Tân Thuận</span>
              <span>Quận 7 · TP. Hồ Chí Minh</span>
            </div>
            <div className="bg-[#EEF3EE] p-4">
              <svg
                viewBox="0 0 420 210"
                className="w-full h-auto rounded-xl"
                role="img"
                aria-label="Sơ đồ vị trí 768 Huỳnh Tấn Phát, Tân Thuận, Quận 7, TP. Hồ Chí Minh"
              >
                <rect width="420" height="210" fill="#F4F7F3" rx="10" />
                {/* Saigon river bend */}
                <path
                  d="M320 0 C310 75, 360 130, 355 210 L420 210 L420 0 Z"
                  fill="#D6E6DF"
                />
                {/* Arterial roads */}
                <path d="M25 65 L320 58" stroke="#DCE2DB" strokeWidth="7" strokeLinecap="round" />
                <path d="M165 10 L215 200" stroke="#C7D3C6" strokeWidth="11" strokeLinecap="round" />
                <path d="M40 148 L335 142" stroke="#DCE2DB" strokeWidth="6" strokeLinecap="round" />
                {/* Road labels */}
                <text x="198" y="34" fill="#4B5D52" fontSize="9.5" fontWeight="600">
                  Cầu Tân Thuận
                </text>
                <text
                  x="130"
                  y="112"
                  fill="#14452F"
                  fontSize="10"
                  fontWeight="700"
                  transform="rotate(77 185 112)"
                >
                  Đ. Huỳnh Tấn Phát
                </text>
                <text x="48" y="54" fill="#5E6F64" fontSize="9">
                  Khu chế xuất Tân Thuận
                </text>
                {/* Location Pin */}
                <circle cx="192" cy="112" r="20" fill="#14452F" fillOpacity="0.14" />
                <circle cx="192" cy="112" r="8" fill="#14452F" stroke="#FFFFFF" strokeWidth="2.5" />
                {/* Label Box */}
                <rect
                  x="212"
                  y="90"
                  width="174"
                  height="44"
                  rx="8"
                  fill="#FFFFFF"
                  stroke="#D3DDD2"
                />
                <text x="223" y="108" fill="#111C16" fontSize="10.5" fontWeight="700">
                  Minh Đông Eco · Số 768
                </text>
                <text x="223" y="124" fill="#4B5D52" fontSize="9.5">
                  Huỳnh Tấn Phát, Tân Thuận
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Right: Validated Contact & Quote Form */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#E6F2EA] text-[#14452F] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#111C16]">
                Đã tiếp nhận yêu cầu của bạn
              </h2>
              <p className="text-sm sm:text-base text-[#4B5D52] max-w-md mx-auto leading-relaxed">
                Cảm ơn <strong className="text-[#111C16]">{form.fullName}</strong>. Minh Đông Eco sẽ
                gửi báo giá chi tiết tới <strong className="text-[#111C16]">{form.email}</strong>{' '}
                hoặc liên hệ qua số <strong className="text-[#111C16]">{form.phone}</strong> trong
                vòng 30 phút.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-xl bg-[#ECF1EC] hover:bg-[#DCE7DD] text-sm font-semibold text-[#14452F] cursor-pointer transition-colors"
                >
                  Gửi thêm yêu cầu khác
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-bold text-[#111C16]">
                  Biểu mẫu liên hệ & nhận báo giá
                </h2>
                <p className="text-sm text-[#4B5D52]">
                  Điền thông tin để nhận bảng giá sỉ hoặc hẹn giao bộ 8 sản phẩm mẫu miễn phí.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#111C16] mb-1.5"
                  >
                    Họ tên / Tên cửa hàng *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Ví dụ: Nguyễn Minh Anh"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-[#111C16] focus:outline-none focus:ring-2 focus:ring-[#14452F] ${
                      errors.fullName ? 'border-[#B42318]' : 'border-[#D4DDD3]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#B42318] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-[#111C16] mb-1.5"
                  >
                    Số điện thoại *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="Ví dụ: 0329284765"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-[#111C16] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#14452F] ${
                      errors.phone ? 'border-[#B42318]' : 'border-[#D4DDD3]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#B42318] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#111C16] mb-1.5"
                  >
                    Email nhận báo giá *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="Ví dụ: minhdong.eco@gmail.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-[#111C16] focus:outline-none focus:ring-2 focus:ring-[#14452F] ${
                      errors.email ? 'border-[#B42318]' : 'border-[#D4DDD3]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#B42318] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-xs font-semibold text-[#111C16] mb-1.5"
                  >
                    Sản phẩm / Dịch vụ quan tâm
                  </label>
                  <input
                    id="contact-interest"
                    type="text"
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D4DDD3] text-sm text-[#111C16] focus:outline-none focus:ring-2 focus:ring-[#14452F]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#111C16] mb-1.5"
                >
                  Nội dung yêu cầu & số lượng dự kiến *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Mô tả loại hộp/ly cần báo giá, số lượng dự kiến mỗi tháng hoặc yêu cầu in logo..."
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-[#111C16] focus:outline-none focus:ring-2 focus:ring-[#14452F] ${
                    errors.message ? 'border-[#B42318]' : 'border-[#D4DDD3]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#B42318] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#5E6F64]">
                  Thông tin được bảo mật và chỉ dùng để gửi báo giá Minh Đông Eco.
                </p>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-xl bg-[#14452F] hover:bg-[#0E3322] text-white text-sm font-semibold cursor-pointer btn-glass-wipe whitespace-nowrap"
                >
                  Gửi yêu cầu liên hệ
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
