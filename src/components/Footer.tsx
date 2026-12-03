import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ALL_PAGE_LINKS, COMPANY_INFO, PageId } from '../data/minhDongData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-[#DCE2DB] bg-white text-[#111C16] mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Legal Summary */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-xl font-bold tracking-tight text-[#111C16] hover:text-[#14452F] transition-colors cursor-pointer"
            >
              {COMPANY_INFO.brandName}
            </button>
            <p className="text-sm font-medium text-[#14452F]">{COMPANY_INFO.legalName}</p>
            <p className="text-sm text-[#4B5D52] leading-relaxed max-w-md">
              {COMPANY_INFO.slogan} Đồng hành cùng doanh nghiệp mới xây dựng hình ảnh thương hiệu
              sạch với chi phí tối ưu tại TP. Hồ Chí Minh.
            </p>
          </div>

          {/* 7 Required Pages Navigation Mirror */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#111C16]">Danh mục trang</h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {ALL_PAGE_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-[#4B5D52] hover:text-[#14452F] hover:underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Exact Contact Information */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#111C16]">Thông tin liên hệ</h3>
            <div className="space-y-2.5 text-sm text-[#4B5D52]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#14452F] shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="hover:text-[#14452F] font-medium tabular-nums transition-colors"
                >
                  {COMPANY_INFO.phoneFormatted}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#14452F] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#14452F] transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="text-xs text-[#5E6F64] pt-1">{COMPANY_INFO.workingHours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E6ECE5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5E6F64]">
          <p>© 2026 {COMPANY_INFO.legalName}. Bảo lưu mọi quyền.</p>
          <p>Showroom & Kho mẫu: 768 Huỳnh Tấn Phát, Tân Thuận, Quận 7, TP. HCM</p>
        </div>
      </div>
    </footer>
  );
};
