import { useState } from 'react';
import { NewsArticle, PageId, ProductItem } from './data/minhDongData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage, ProductsPage } from './components/AboutAndProductsPages';
import {
  CustomersPage,
  NewsPage,
  ServicesPage,
} from './components/ServicesNewsCustomersPages';
import { ContactPage } from './components/ContactPage';
import { ArticleModal, ProductModal } from './components/Modals';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [prefillSubject, setPrefillSubject] = useState<string | undefined>(undefined);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const handleNavigate = (page: PageId, subject?: string) => {
    setActivePage(page);
    if (subject) {
      setPrefillSubject(subject);
    } else if (page !== 'contact') {
      setPrefillSubject(undefined);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F5] text-[#111C16] relative overflow-x-hidden">
      {/* Subtle architectural ambient backdrop gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(20,69,47,0.08),transparent)]"
      />

      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1 relative z-10">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        )}
        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {activePage === 'products' && (
          <ProductsPage
            onSelectProduct={(p) => setSelectedProduct(p)}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {activePage === 'news' && (
          <NewsPage onSelectArticle={(a) => setSelectedArticle(a)} />
        )}
        {activePage === 'customers' && <CustomersPage onNavigate={handleNavigate} />}
        {activePage === 'contact' && <ContactPage prefillSubject={prefillSubject} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={handleNavigate}
      />
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}
