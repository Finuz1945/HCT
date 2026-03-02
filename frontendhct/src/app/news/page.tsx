"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  thumbnail: string | null;
  created_at: string;
}

interface Category {
  id: number;
  name: string;
  description?: string;
}

export default function NewsPage() {
  const [allNews, setAllNews] = useState<NewsItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  // Fetch data dari API setiap kali component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch news dan categories secara parallel
        const [newsResponse, categoriesResponse] = await Promise.all([
          fetch(`${apiUrl}/api/news`, {
            cache: "no-store",
            headers: {
              "Cache-Control": "no-cache",
            },
          }),
          fetch(`${apiUrl}/api/categories`, {
            cache: "no-store",
            headers: {
              "Cache-Control": "no-cache",
            },
          }),
        ]);

        if (newsResponse.ok) {
          const newsData = await newsResponse.json();
          setAllNews(newsData.data || []);
        }

        if (categoriesResponse.ok) {
          const categoriesData = await categoriesResponse.json();
          setCategories(categoriesData.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [apiUrl]); // Fetch when apiUrl changes

  // Sort news by created_at descending and get latest ones
  const sortedNews = allNews.length > 0 ? [...allNews].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()) : [];

  // Get breaking news (latest one)
  const breakingNews = sortedNews.length > 0 ? sortedNews[0] : null;

  // Get most viewed news (for now, just take first 3 after breaking news)
  const mostViewedNews = sortedNews.length > 1 ? sortedNews.slice(1, 4) : [];

  // Get news for "All About HCT" section
  const aboutHCTNews = sortedNews.length > 0 ? sortedNews.slice(0, 4) : [];

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-golden flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-900 mx-auto mb-4"></div>
            <p className="text-gray-700 text-lg">Memuat berita...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-golden">
        {/* Hero Section with Background Image */}
        <section className="relative h-70 bg-linear-to-r from-gray-900 to-gray-800 bg-cover bg-center overflow-hidden">
          {/* Background Image Placeholder */}
          <Image src="/img/bg-news.png" alt="News Hero Background" layout="fill" objectFit="cover" className="absolute inset-0 z-0" />

          {/* Content */}
          <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Berita Terkini</h1>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">Informasi terbaru dan terkini dari HCT</p>
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <section className="bg-golden py-12 px-4 max-w-7xl mx-auto">
          {/* Breaking News Section */}
          <div className=" grid grid-cols-4 gap-8 mb-12">
            <div className="bg-white rounded-lg p-8 mb-8 col-span-3">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Breaking News</h2>
              <div className="h-2 w-2xs bg-green-600 rounded-xs mb-6" />

              <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                {/* Large Featured News */}
                {breakingNews ? (
                  <div className="md:col-span-2">
                    <div className="bg-gray-300 h-80 rounded-lg shadow-md overflow-hidden relative">
                      {breakingNews.thumbnail ? (
                        <Image src={`${apiUrl}/storage/${breakingNews.thumbnail}`} alt={breakingNews.title} layout="fill" objectFit="cover" unoptimized />
                      ) : (
                        <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                          <span className="text-gray-500">No Image</span>
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-bold mt-4">{breakingNews.title}</h3>
                    <p className="text-gray-600 mt-2">{breakingNews.excerpt}</p>
                  </div>
                ) : (
                  <div className="md:col-span-2 text-center py-10">
                    <p className="text-gray-500">Belum ada berita terkini</p>
                  </div>
                )}
              </div>
            </div>

            {/* Most Views Section */}
            <div className="bg-white rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Viral</h2>
              <div className="h-2 w-1xl bg-green-600 rounded-xs mb-6" />
              <div className="space-y-4">
                {mostViewedNews.length > 0 ? (
                  mostViewedNews.map((news: NewsItem) => (
                    <div key={news.id} className="flex gap-3">
                      <div className="bg-gray-300 w-25 h-25 rounded-lg shrink-0 relative overflow-hidden">
                        {news.thumbnail ? <Image src={`${apiUrl}/storage/${news.thumbnail}`} alt={news.title} layout="fill" objectFit="cover" unoptimized /> : <div className="w-full h-full bg-gray-300"></div>}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-800 line-clamp-2">{news.title}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">Belum ada berita viral</p>
                )}
              </div>
            </div>
          </div>
          {/* Categories Section */}
          <div className="bg-white rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Categories</h2>
            <div className="h-2 w-2xs bg-green-600 rounded-xs mb-6" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category: Category) => (
                <div key={category.id} className="group cursor-pointer">
                  <div className="bg-linear-to-r from-blue-500 to-blue-700 h-32 rounded-lg shadow-md mb-3 group-hover:shadow-lg transition flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{category.name}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center">{category.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* All About HCT Section */}
          <div className="bg-white rounded-lg p-8 mb-8">
            <div className="flex flex-col gap-3 mb-6">
              <h2 className="text-2xl font-bold text-gray-900">All About HCT</h2>
              <div className="h-2 w-2xs bg-green-600 rounded-xs" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {aboutHCTNews.length > 0 ? (
                aboutHCTNews.map((news: NewsItem) => (
                  <div key={news.id} className="group cursor-pointer">
                    <div className="bg-gray-300 h-48 rounded-lg shadow-md mb-3 group-hover:shadow-lg transition overflow-hidden relative">
                      {news.thumbnail ? (
                        <Image src={`${apiUrl}/storage/${news.thumbnail}`} alt={news.title} layout="fill" objectFit="cover" unoptimized />
                      ) : (
                        <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                          <span className="text-gray-500">No Image</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-gray-800">{news.title}</p>
                    {news.excerpt && <p className="text-xs text-gray-600 mt-1 line-clamp-2">{news.excerpt}</p>}
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-10">
                  <p className="text-gray-500">Belum ada berita tentang HCT</p>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-8 mt-8">
              <button className="p-3 bg-white border-2 border-gray-300 rounded-full hover:bg-gray-50 transition">
                <svg className="h-6 w-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button className="p-3 bg-white border-2 border-gray-300 rounded-full hover:bg-gray-50 transition">
                <svg className="h-6 w-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
