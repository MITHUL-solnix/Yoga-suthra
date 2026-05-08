import Aos from "aos";
import 'aos/dist/aos.css'
import { useEffect } from "react";
import { articles } from "../../data/articles";
import { Link } from "react-router-dom";
import { BsArrowRight, BsCalendar3 } from "react-icons/bs";
import { FaUserCircle } from "react-icons/fa";

const Articles = () => {
    useEffect(() => {
        Aos.init({ duration: 1000 })
    }, [])

    return (
        <div className="bg-[#fcfbf7] min-h-screen">
            {/* Hero Section */}
            <div className="bg-white border-b overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-10">
                    <div data-aos="fade-down" className="flex flex-col items-center text-center">
                        <img
                            src="/images/newyogasuthralogo.jpeg"
                            alt="Yogasuthra logo"
                            className="w-32 h-auto mb-6 shadow-sm rounded-lg"
                        />
                        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight">
                            JOURNAL & <span className="text-[#ED0B5A]">ARTICLES</span>
                        </h1>
                        <p className="max-w-2xl text-lg text-gray-600 leading-relaxed">
                            Deep dive into the wisdom of Sapta Yoga, therapeutic practices, and holistic living guides curated by our masters.
                        </p>
                    </div>
                </div>
                {/* Subtle background decoration */}
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-[#ED0B5A] opacity-[0.03] rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-yellow-400 opacity-[0.05] rounded-full blur-3xl"></div>
            </div>

            {/* Articles Grid */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articles.map((article, index) => (
                        <div
                            key={article.slug}
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col h-full"
                        >
                            {/* Image Container */}
                            <div className="relative overflow-hidden aspect-[16/10]">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute bottom-4 left-4">
                                    <span className="bg-[#ED0B5A] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                                        Wisdom
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4 font-medium uppercase tracking-wider">
                                    <span className="flex items-center gap-1.5"><BsCalendar3 className="text-[#ED0B5A]" /> {article.date}</span>
                                    <span className="flex items-center gap-1.5"><FaUserCircle className="text-[#ED0B5A]" /> By Master</span>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#ED0B5A] transition-colors duration-300 line-clamp-2">
                                    {article.title}
                                </h3>

                                <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                                    {article.excerpt}
                                </p>

                                <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                                    <Link
                                        to={`/articles/${article.slug}`}
                                        className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-[#ED0B5A] transition-colors duration-300"
                                    >
                                        READ ARTICLE <BsArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Articles;
