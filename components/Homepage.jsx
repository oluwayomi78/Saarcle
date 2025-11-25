import Image from 'next/image';

const SectionHeader = ({ title, highlight }) => (
    <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {title} <span className="text-blue-500">{highlight}</span>
        </h2>
    </div>
);

export default function Home() {
    return (
        <main className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden">
            <section className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                <SectionHeader title="About" highlight="Saarcle" />
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold">Building a Stronger SaaS Community</h3>
                        <p className="text-gray-500 leading-relaxed">
                            Saarcle is a thriving community dedicated to bringing together SaaS professionals, enthusiasts, and innovators from around the globe. Our mission is to create an exclusive platform where individuals can connect.
                        </p>

                        <div className="space-y-4">
                            <div>
                                <h4 className="font-bold text-lg mb-2">Our Mission</h4>
                                <p className="text-sm text-gray-500">At Saarcle, our mission is to create a vibrant and supportive community where SaaS-minded people can connect, learn, and grow together.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-lg mb-2">Our Vision</h4>
                                <p className="text-sm text-gray-500">We believe that by fostering collaboration and providing resources, we can empower our members to thrive in the ever-evolving landscape.</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="w-full h-80 md:h-96 relative rounded-2xl overflow-hidden shadow-lg">
                            <Image
                                src="https://fastly.picsum.photos/id/1015/800/600.jpg?hmac=2EsmxyzSuZEMe9i1CD36XB4uiREBnbAGRMcVRd2iP1s" // Placeholder for team image
                                alt="Saarcle Team collaboration"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'Active Users', value: '10K+' },
                                { label: 'Companies', value: '500+' },
                                { label: 'Resources', value: '2K+' },
                                { label: 'Countries', value: '30+' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm text-center">
                                    <div className="text-2xl font-bold text-blue-600">{stat.value}</div>
                                    <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-20 bg-gray-50/50">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <SectionHeader title="Join" highlight="Community" />

                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h3 className="text-2xl font-bold mb-4">Building a Stronger SaaS Community</h3>
                            <p className="text-gray-500 mb-8">
                                Connect with like-minded individuals, share your journey, and get feedback from industry experts in real-time.
                            </p>
                            <button className="px-8 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition shadow-lg shadow-blue-500/20 mb-8">
                                Join our Community
                            </button>
                            <div className="flex items-center gap-4">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <div key={i} className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-100">
                                            <Image
                                                src={`https://i.pravatar.cc/150?img=${i + 10}`}
                                                alt={`Member ${i}`}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                                <p className="text-sm text-gray-500 font-medium">Join with more than 10k people</p>
                            </div>
                        </div>

                        <div className="relative w-full h-80 flex items-center justify-center">
                            <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-contain bg-no-repeat bg-center opacity-10"></div>
                            <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-blue-500 rounded-full animate-ping"></div>
                            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-blue-500 rounded-full animate-ping delay-75"></div>
                            <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-blue-500 rounded-full animate-ping delay-150"></div>
                            <div className="z-10 bg-white px-4 py-2 rounded-full shadow-lg text-sm font-bold text-blue-600">Global Reach</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                <SectionHeader title="Membership" highlight="Benefits" />
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { title: "Exclusive Resources", icon: "📚" },
                        { title: "Networking Opportunities", icon: "🤝" },
                        { title: "Personalized Support", icon: "💡" }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-gray-50 p-8 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 cursor-pointer group">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Saarcle is a thriving community dedicated to bringing together SaaS professionals and innovators from around the globe.
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-20 bg-gray-50/30">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <SectionHeader title="Latest" highlight="Blogs" />

                    <div className="grid md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all">
                                <div className="h-48 w-full relative bg-gray-100">
                                    <Image
                                        src={`https://picsum.photos/id/${i + 40}/400/250`} 
                                        alt="Blog Thumbnail"
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-md text-xs font-bold text-blue-600 uppercase">SaaS</div>
                                </div>

                                <div className="p-6">
                                    <div className="text-xs text-gray-400 mb-3">18 May, 2024</div>
                                    <h3 className="font-bold text-lg mb-3 group-hover:text-blue-500 transition-colors line-clamp-2">Building a Stronger SaaS Community together</h3>
                                    <p className="text-sm text-gray-500 mb-6 line-clamp-2">
                                        Saarcle is a thriving community dedicated to bringing together SaaS professionals to share insights.
                                    </p>
                                    <div className="flex items-center gap-3">
                                        {/* Author Avatar using next/image */}
                                        <div className="relative w-8 h-8 rounded-full overflow-hidden bg-gray-100">
                                            <Image
                                                src={`https://i.pravatar.cc/150?img=${i + 30}`} // Placeholder author avatar
                                                alt="Author avatar"
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold">Precious Enoch</div>
                                            <div className="text-xs text-gray-400">Author</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-20 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                <SectionHeader title="User's" highlight="Testimonials" />
                <div className="grid md:grid-cols-2 gap-8">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition">
                            <div className="flex gap-1 text-yellow-400 mb-4">★★★★★</div>
                            <p className="text-gray-600 italic mb-6 leading-relaxed">
                                Saarcle is a thriving community dedicated to bringing together SaaS professionals, enthusiasts, and innovators from around the globe. Highly recommended!
                            </p>
                            <div className="flex items-center gap-3">
                                {/* User Avatar using next/image */}
                                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                                    <Image
                                        src={`https://i.pravatar.cc/150?img=${i + 55}`} // Placeholder user avatar
                                        alt="User avatar"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <div className="font-bold text-sm">Precious Enoch</div>
                                    <div className="text-xs text-gray-400">Happy User</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-12 px-6">
                <div className="max-w-7xl mx-auto bg-blue-600 rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full translate-x-1/3 -translate-y-1/3 blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/3 translate-y-1/3 blur-2xl"></div>
                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="text-white max-w-lg text-center lg:text-left">
                            <h3 className="text-2xl md:text-3xl font-bold mb-2">Subscribe to Our Newsletter</h3>
                            <p className="text-blue-100 text-sm">Join our thriving community dedicated to bringing together SaaS professionals.</p>
                        </div>
                        <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-6 py-3 rounded-lg bg-blue-700/50 border border-blue-500 text-white placeholder-blue-300 focus:outline-none focus:bg-blue-800/50 transition w-full sm:w-80"
                                suppressHydrationWarning={true}
                            />
                            <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition shadow-md">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-200 mt-12">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <div className="grid md:grid-cols-4 gap-12 mb-16">
                        <div className="md:col-span-1">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-8 h-8 text-blue-500">
                                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="50" cy="50" r="50" fill="currentColor" />
                                        <circle cx="50" cy="50" r="35" stroke="white" strokeWidth="6" />
                                        <circle cx="50" cy="50" r="18" fill="white" />
                                    </svg>
                                </div>
                                <span className="font-bold text-xl tracking-wide uppercase text-gray-900">Saarcle</span>
                            </div>
                            <p className="text-sm text-gray-500 mb-6">
                                Saarcle is a thriving community dedicated to bringing together SaaS.
                            </p>
                            <div className="flex gap-4">
                                {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 bg-gray-200 rounded-full hover:bg-blue-500 transition-colors cursor-pointer"></div>)}
                            </div>
                        </div>

                        {['About', 'Links', 'Resources'].map((header, idx) => (
                            <div key={idx}>
                                <h4 className="font-bold mb-6 text-gray-900">{header}</h4>
                                <ul className="space-y-4 text-sm text-gray-500">
                                    {['Community', 'Membership', 'Resources', 'Contact'].map(link => (
                                        <li key={link}><a href="#" className="hover:text-blue-500 transition-colors">{link}</a></li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-400">
                        Copyright © 2024 Saarcle. All rights reserved.
                    </div>
                </div>
            </footer>
        </main>
    );
}