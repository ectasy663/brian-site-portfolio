import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, ArrowRight, Mail } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

const BlogDetail = () => {
    const { slug } = useParams();
    const post = blogPosts.find(p => p.slug === slug);

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0A2C69] text-white">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
                    <Link to="/blog" className="text-blue-400 hover:underline flex items-center justify-center gap-2">
                        <ChevronLeft size={20} /> Back to Blog
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen"
            style={{
                background: "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 10%, #0A2C69 60%, #0A2C69 100%)"
            }}
        >
            {/* HERO SECTION */}
            <section className="pt-32 pb-20 relative overflow-hidden">
                {/* Background Pattern (Subtle dots) - Only visible on blue part */}
                <div className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                        maskImage: 'linear-gradient(to bottom, transparent 40%, black 100%)'
                    }}>
                </div>

                <div className="max-w-6xl mx-auto px-8 md:px-12 relative z-10">
                    <Link to="/blog" className="inline-flex items-center bg-[#0A2C69]/5 hover:bg-[#0A2C69]/10 text-[#0A2C69] px-6 py-2.5 rounded-full mb-12 transition-all font-semibold border border-[#0A2C69]/10 group">
                        <ChevronLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to articles
                    </Link>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="order-2 lg:order-1">
                            <span className="inline-block bg-[#0080FF]/10 text-[#0080FF] px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 border border-[#0080FF]/10">
                                {post.category}
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#0A2C69] mb-8 leading-tight">
                                {post.title}
                            </h1>
                            <div className="flex items-center gap-3 text-slate-500 font-semibold text-lg">
                                <span className="text-[#0A2C69]">By {post.author}</span>
                                <span>•</span>
                                <span>{post.date}</span>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 relative">
                            <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white aspect-[4/3] transform hover:scale-[1.02] transition-transform duration-500">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTENT SECTION */}
            <section className="pb-32">
                <div className="max-w-6xl mx-auto px-8 md:px-12">
                    <div className="grid lg:grid-cols-12 gap-16">
                        {/* Main Content */}
                        <div className="lg:col-span-8 bg-white p-12 md:p-20 rounded-[40px] border border-slate-100 shadow-sm">
                            <div
                                className="prose prose-xl max-w-none text-slate-700 leading-relaxed prose-p:mb-8 prose-headings:text-[#0A2C69] prose-headings:font-bold prose-strong:text-[#0A2C69]"
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 space-y-8">
                            {/* Details Card */}
                            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                                <h3 className="text-xl font-bold text-[#0A2C69] mb-4">Details</h3>
                                <div className="w-full h-[1px] bg-slate-200 mb-6"></div>
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Category</p>
                                        <p className="text-[#0A2C69] font-bold">{post.category}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Published</p>
                                        <p className="text-[#0A2C69] font-bold">{post.date}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Reading Time</p>
                                        <p className="text-[#0A2C69] font-bold">{post.readingTime}</p>
                                    </div>
                                </div>
                            </div>

                            {/* CTA Card */}
                            <div className="bg-[#0028FF] rounded-[32px] p-8 text-white shadow-xl shadow-blue-600/20 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                                <h3 className="text-2xl font-bold mb-4 relative z-10">Need advice?</h3>
                                <p className="text-white/80 mb-10 leading-relaxed relative z-10 text-sm">
                                    Let our experts help you uncover hidden costs in your business.
                                </p>
                                <button className="w-full bg-white text-[#0028FF] py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2 relative z-10 shadow-lg">
                                    Contact Us
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BlogDetail;
