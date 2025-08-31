\// app/page.tsx
import { useEffect } from 'react';
import { getHomePage, getStrapiMedia } from '../lib/api';

export default async function HomePage() {
  // Kiểm tra xem Strapi đã được cài đặt và cấu hình chưa
  let homeData;
  let strapiConnected = false;
  
  try {
    const response = await getHomePage();
    homeData = response.data?.attributes;
    strapiConnected = true;
  } catch (error) {
    console.error("Error fetching home data:", error);
    strapiConnected = false;
  }

  // Nếu chưa kết nối được với Strapi, chuyển hướng đến file HTML tĩnh
  if (!strapiConnected) {
    // Sử dụng useEffect để chuyển hướng ở client-side
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p>Redirecting to your website...</p>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.location.href = "/homepage_esg_intelligence_hub.html";`,
          }}
        />
      </div>
    );
  }

  // Nếu đã kết nối được với Strapi, hiển thị dữ liệu từ Strapi
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="container mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{homeData?.heroTitle || "ESG Intelligence Hub"}</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">{homeData?.heroSubtitle || "Transforming businesses through sustainable practices"}</p>
          
          {homeData?.heroImage && (
            <img 
              src={getStrapiMedia(homeData.heroImage)} 
              alt="ESG Hero" 
              className="max-w-4xl mx-auto rounded-lg shadow-lg"
            />
          )}
          
          <div className="mt-10">
            <a 
              href="/contact" 
              className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 mr-4"
            >
              Get Started
            </a>
            <a 
              href="/services" 
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-green-600"
            >
              Our Services
            </a>
          </div>
        </div>
      </section>

      {/* Các section khác */}
    </div>
  );
}
