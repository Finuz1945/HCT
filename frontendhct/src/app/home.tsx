"use client";

import Link from "next/link";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import { useState, useRef, useEffect } from "react";

type News = {
  id: number;
  title: string;
  slug?: string;
  category?: { id: number; name: string };
  category_id?: number;
  categories?: Array<{ id: number; name: string }>;
  author?: { id: number; name: string };
  author_id?: number;
  published_at: string | null;
  created_at?: string;
  status?: string;
  content?: string;
  thumbnail?: string;
  excerpt?: string;
  tags?: Array<{ id: number; name: string }>;
};

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const touchStartRef = useRef(0);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    const fetchNews = async () => {
      if (!apiUrl) {
        setLoading(false);
        return;
      }

      try {
        const url = `${apiUrl}/api/news`;
        const res = await fetch(url, {
          cache: "no-store",
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-cache",
          },
        });
        if (!res.ok) throw new Error(`Failed to fetch news`);

        const json = await res.json();
        const data = json.data && Array.isArray(json.data) ? json.data : Array.isArray(json) ? json : [];

        // Sort by created_at or published_at, descending (latest first)
        const sortedNews = data
          .sort((a: News, b: News) => {
            const dateA = new Date(a.created_at || a.published_at || 0).getTime();
            const dateB = new Date(b.created_at || b.published_at || 0).getTime();
            return dateB - dateA;
          })
          .slice(0, 10); // Limit to 10 recent news

        setNews(sortedNews);
      } catch (error) {
        console.error("Error fetching news:", error);
        setNews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [apiUrl]);

  const displayNews = news;

  const handlePrev = () => {
    if (displayNews.length === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? displayNews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (displayNews.length === 0) return;
    setCurrentIndex((prev) => (prev === displayNews.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEnd = e.changedTouches[0].clientX;
    const touchDistance = touchStartRef.current - touchEnd;

    if (touchDistance > 50) {
      handleNext();
    }
    if (touchDistance < -50) {
      handlePrev();
    }
  };

  // const getVisibleItems = () => {
  //   return [newsData[currentIndex], newsData[(currentIndex + 1) % newsData.length], newsData[(currentIndex + 2) % newsData.length]];
  // };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-linear-to-b from-gray-50 to-white">
        {/* Hero Section */}
        <section className="mx-auto px-4 py-40 sm:px-6 lg:px-8 bg-[url('/img/bg-home.webp')] bg-cover bg-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 py-12">
              <h1 className="text-7xl md:text-5xl font-bold text-white">
                Lorem ipsum <span className="text-green-600">dolor sit amet.</span>
              </h1>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="mx-auto flex items-center text-black max-w-7xl px-4 py-20 sm:px-6 lg:px-8 gap-10">
          <div>
            <h2 className="text-4xl font-semibold mb-3">Lorem ipsum dolor.</h2>
            <p>
              Lorem ipsum dictumst nunc quis netus senectus ac sit pellentesque dignissim adipiscing sagittis vivamus in faucibus neque justo vitae molestie et pellentesque ornare molestie nulla pulvinar eget eros volutpat dignissim aliquet
              metus auctor tincidunt cursus.
            </p>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-20 md:grid-cols-2 text-center">
              <div>
                <p className="text-4xl font-bold text-green-600">700+</p>
                <p className="text-gray-600 mt-2">Clients Worldwide</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-green-600">10+</p>
                <p className="text-gray-600 mt-2">Projects Completed</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-green-600">80+</p>
                <p className="text-gray-600 mt-2">Expert Team Members</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-green-600">150+</p>
                <p className="text-gray-600 mt-2">Years of Experience</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section - News Carousel */}
        <section className="bg-golden py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-16">
              <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">Berita Terkini</h2>
              <p className="text-white text-lg">Ikuti perkembangan terbaru dari kami dengan berita dan update eksklusif setiap minggu.</p>
            </div>

            {/* Carousel Container */}
            <div className="relative px-4 md:px-12" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
              {/* News Cards */}
              {displayNews.length > 0 ? (
                <>
                  <div className="overflow-hidden rounded-2xl">
                    <div
                      className="flex gap-6"
                      style={{
                        transform: `translateX(-${currentIndex * 100}%)`,
                        width: `${displayNews.length * 100}%`,
                      }}
                    >
                      {displayNews.map((item: News) => {
                        const date = item.published_at
                          ? new Date(item.published_at).toLocaleDateString("id-ID", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : "";
                        const description = item.excerpt || item.content?.substring(0, 150) || "Berita terbaru dari kami";

                        // Build thumbnail URL
                        const thumbnailUrl = item.thumbnail ? (item.thumbnail.startsWith("http") ? item.thumbnail : `${apiUrl}/storage/${item.thumbnail}`) : null;

                        return (
                          <div key={item.id} className="shrink-0 w-full group cursor-pointer">
                            {/* Card with Image Background */}
                            <div
                              className="rounded-2xl overflow-hidden h-96 md:h-96 flex flex-col justify-between p-8 relative shadow-2xl hover:shadow-2xl bg-cover bg-center"
                              style={{
                                backgroundImage: thumbnailUrl ? `url(${thumbnailUrl})` : "linear-gradient(to bottom right, rgb(31, 41, 55), rgb(0, 0, 0))",
                              }}
                            >
                              {/* Overlay */}
                              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-all duration-300" />

                              {/* Top Content */}
                              <div className="relative z-10 flex justify-between items-start">
                                <span className="bg-white/20 backdrop-blur-sm text-white text-xs md:text-sm px-4 py-2 rounded-full font-semibold">{date}</span>
                              </div>

                              {/* Bottom Content */}
                              <div className="relative z-10 space-y-3">
                                <h3 className="text-white text-2xl md:text-3xl font-bold line-clamp-3 leading-tight">{item.title}</h3>
                                <p className="text-white/90 text-sm md:text-base line-clamp-2">{description}</p>
                                <div className="pt-2 inline-flex items-center gap-2 text-white group-hover:gap-3 transition-all">
                                  <span className="text-sm font-semibold">Baca Selengkapnya</span>
                                  <span className="text-lg">→</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-between gap-4 mt-8 px-0">
                    <button
                      onClick={handlePrev}
                      className="p-3 md:p-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full cursor-pointer transition-all duration-300 transform hover:scale-110 shadow-lg"
                      aria-label="Previous news"
                    >
                      <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>

                    {/* Dots Indicator */}
                    <div className="flex gap-2 mx-auto">
                      {displayNews.map((_: News, idx: number) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentIndex(idx)}
                          className={`h-3 rounded-full cursor-pointer transition-all duration-300 ${idx === currentIndex ? "bg-white w-8" : "bg-white/50 hover:bg-white/70 w-3"}`}
                          aria-label={`Go to news ${idx + 1}`}
                        />
                      ))}
                    </div>

                    <button
                      onClick={handleNext}
                      className="p-3 md:p-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 cursor-pointer text-white rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
                      aria-label="Next news"
                    >
                      <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* Counter */}
                  <div className="text-center mt-6">
                    <p className="text-white text-sm">
                      <span className="font-bold text-lg">{currentIndex + 1}</span> / <span className="text-white/70">{displayNews.length}</span>
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center py-20">
                  <p className="text-white text-lg">{loading ? "Memuat berita..." : "Tidak ada berita tersedia"}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section with Card */}
        <section className="bg-white text-black py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Card Container */}
            <div className="bg-linear-to-r from-blue-50 to-blue-100 rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                {/* Left Content */}
                <div className="p-12 md:p-16 flex flex-col justify-center">
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Ready to Get Started?</h2>
                  <p className="text-lg text-gray-700 mb-8 leading-relaxed">Join hundreds of companies that trust HCT for their testing and certification needs. Our expert team is ready to help you achieve your goals.</p>
                  <div className="flex gap-4 flex-wrap">
                    <Link href="/login" className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition shadow-md">
                      Login Now
                    </Link>
                    <Link href="/contact" className="px-8 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition">
                      Contact Us
                    </Link>
                  </div>
                </div>

                {/* Right Image */}
                <div className="hidden md:flex items-center justify-center p-8 bg-linear-to-br from-blue-400 to-blue-600">
                  <div className="w-full h-80 bg-white rounded-lg shadow-lg flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-4">🚀</div>
                      <p className="text-xl font-bold text-gray-800">HCT Solutions</p>
                      <p className="text-gray-600 mt-2">Professional Testing & Certification</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
