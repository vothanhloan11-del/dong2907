import React, { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { NewsArticle, PageId, ProductItem } from '../data/minhDongData';
import { MediaFrame } from './MediaFrame';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestQuote: (page: PageId, prefillSubject?: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onRequestQuote,
}) => {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1A12]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-panel bg-white/95 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5">
            <MediaFrame
              src={product.image}
              alt={product.name}
              svgVariant={product.svgVariant}
              aspectClass="aspect-[4/3] md:aspect-auto md:h-full"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-7 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#14452F]">{product.category}</p>
                <h2
                  id="product-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#111C16]"
                >
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng chi tiết sản phẩm"
                className="w-10 h-10 rounded-lg border border-[#DCE2DB] flex items-center justify-center text-[#4B5D52] hover:text-[#111C16] hover:bg-[#ECF1EC] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#4B5D52] leading-relaxed">{product.fullDesc}</p>

            <dl className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-[#F4F7F3] border border-[#E3EAE2] text-xs">
              <div>
                <dt className="text-[#5E6F64]">Chất liệu</dt>
                <dd className="font-semibold text-[#111C16] mt-0.5">{product.material}</dd>
              </div>
              <div>
                <dt className="text-[#5E6F64]">Kích thước</dt>
                <dd className="font-semibold text-[#111C16] mt-0.5 tabular-nums">
                  {product.dimensions}
                </dd>
              </div>
              <div>
                <dt className="text-[#5E6F64]">Chịu nhiệt</dt>
                <dd className="font-semibold text-[#111C16] mt-0.5 tabular-nums">
                  {product.heatResistance}
                </dd>
              </div>
              <div>
                <dt className="text-[#5E6F64]">Phân hủy / Tuổi thọ</dt>
                <dd className="font-semibold text-[#111C16] mt-0.5">{product.compostTime}</dd>
              </div>
            </dl>

            <ul className="space-y-2 text-sm text-[#111C16]">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#E3EAE2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display text-xl font-bold text-[#14452F] tabular-nums">
                  {product.priceText}
                </p>
                <p className="text-xs text-[#5E6F64]">{product.moq}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote('contact', `Yêu cầu báo giá & mẫu thử: ${product.name}`);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#14452F] hover:bg-[#0E3322] text-white text-sm font-semibold cursor-pointer btn-glass-wipe"
              >
                <span>Báo giá sản phẩm này</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1A12]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-panel bg-white/95 rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {article.image && (
          <MediaFrame src={article.image} alt={article.title} aspectClass="aspect-[16/9]" />
        )}

        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5D52]">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h2
                id="article-modal-title"
                className="font-display text-2xl font-bold text-[#111C16] leading-snug"
              >
                {article.title}
              </h2>
              <p className="text-xs text-[#5E6F64]">Tác giả: {article.author}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng bài viết"
              className="w-10 h-10 rounded-lg border border-[#DCE2DB] flex items-center justify-center text-[#4B5D52] hover:text-[#111C16] hover:bg-[#ECF1EC] cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4 pt-2 border-t border-[#E3EAE2] text-sm sm:text-base text-[#27362D] leading-relaxed">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
