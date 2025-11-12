// app/page.tsx
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
// import SearchForm from '@/components/SearchForm';
import SearchForm from '@/components/Searchform';
import VehicleSection from '@/components/VehicleSection';
import TextBanner from '@/components/TextBanner';
import BestSellingSection from '@/components/BestSellingSection';
import BrandSection from '@/components/BrandSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import Footer from '@/components/Footer';
import PopularVehicles from '@/components/PopularVehicles';
import TestimonialsSection from '@/components/Testimonials';
import BlogSection from '@/components/BlogSection';
import FAQSection from '@/components/FAQSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <SearchForm />
      <VehicleSection />
      <TextBanner />
      <BestSellingSection />
      <BrandSection />
      <PopularVehicles/>
      <TestimonialsSection/>
      <WhyChooseUs />
      <BlogSection/>
      <FAQSection/>
      <Footer />
    </main>
  );
}