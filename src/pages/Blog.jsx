import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

const Blog = () => {
    const featuredPost = {
        ...blogPosts[0],
        tag: "Latest Insight"
    };

    return (
        /* Seamless Background: Top white se start hokar middle tak blue blend hoga, phir neeche tak solid blue rahega */
        <div className="min-h-screen pt-24 md:pt-32 pb-12 md:pb-10 bg-[#0A2C69] bg-no-repeat"
            style={{
                background: "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 10%, #0A2C69 60%, #0A2C69 100%)"
            }}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* --- HERO SECTION --- */}
                <header className="mb-20">
                    <div className="flex justify-center mb-8">
                        <span className="bg-[#0A2C69]/10 backdrop-blur-sm text-[#0A2C69] px-6 py-2 rounded-full text-sm font-medium border border-[#0A2C69]/20">
                            Founded on Trust & Measurable Results
                        </span>
                    </div>

                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-6xl font-bold text-[#0A2C69] mb-6">
                            <span className="font-sans text-[#0A2C69]/40 font-normal mr-2">Insights &</span>
                            <span className="font-['Instrument_Serif'] italic font-normal">Resources.</span>
                        </h1>
                        <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto">
                            Practical wisdom and industry-leading strategy to help your business stay lean and scale fast.
                        </p>
                    </div>

                    {/* Featured Post */}
                    <Link to={`/blog/${featuredPost.slug}`} className="block bg-white rounded-[32px] shadow-2xl overflow-hidden max-w-5xl mx-auto border border-slate-100 group transition-all hover:shadow-blue-500/10 hover:shadow-3xl">
                        <div className="grid md:grid-cols-2">
                            <div className="p-8 md:p-12 flex flex-col justify-between">
                                <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 block">
                                        {featuredPost.tag}
                                    </span>
                                    <h2 className="text-3xl lg:text-4xl font-bold text-[#0A2C69] mb-6 leading-tight group-hover:text-[#0080FF] transition-colors">
                                        {featuredPost.title}
                                    </h2>
                                    <p className="text-slate-600 text-base lg:text-lg leading-relaxed mb-8 line-clamp-3">
                                        {featuredPost.excerpt}
                                    </p>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                                        <span className="text-slate-900">By {featuredPost.author}</span>
                                        <span>•</span>
                                        <span>{featuredPost.category}</span>
                                    </div>
                                    <div className="p-3 bg-slate-50 rounded-full text-slate-900 group-hover:bg-[#0080FF] group-hover:text-white transition-all">
                                        <ArrowUpRight size={24} />
                                    </div>
                                </div>
                            </div>
                            <div className="h-64 md:h-auto overflow-hidden">
                                <img src={featuredPost.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="feature" />
                            </div>
                        </div>
                    </Link>
                </header>

                {/* --- NEWSLETTER SECTION --- */}
                <section className="mb-24">
                    <div className="bg-white/10 backdrop-blur-xl rounded-[32px] p-8 md:p-12 border border-white/20 shadow-xl">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug">
                                Subscribe to Our Newsletter <br /> for daily Insight
                            </h3>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <input
                                    type="email"
                                    placeholder="Enter Your Email"
                                    className="flex-1 px-8 py-4 rounded-full bg-white text-gray-900 focus:outline-none text-lg"
                                />
                                <button className="bg-[#0080FF] hover:bg-white hover:text-[#0080FF] text-white px-10 py-4 rounded-full font-bold transition-all text-lg">
                                    Join Now
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- BLOG GRID --- */}
                <section className="pb-20">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {blogPosts.map((post, index) => (
                            <Link to={`/blog/${post.slug}`} key={index} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-3 transition-all duration-500 group">
                                <div className="h-56 overflow-hidden">
                                    <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="blog" />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-xl font-bold text-[#0A2C69] mb-4 group-hover:text-[#0080FF] transition-colors leading-tight">
                                        {post.title}
                                    </h3>
                                    <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-100">
                                        <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wider">
                                            <span className="font-bold text-slate-800">{post.author}</span>
                                            <span>•</span>
                                            <span>{post.category}</span>
                                        </div>
                                        <ArrowUpRight size={18} className="text-slate-300 group-hover:text-[#0080FF]" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="text-center mt-20">
                        <a href="#" className="text-white text-xl font-serif italic hover:opacity-80 transition-opacity border-b-2 border-dotted border-white/30 pb-2">
                            See More Insights
                        </a>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Blog;