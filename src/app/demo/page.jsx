import Link from 'next/link';

const SimpleNavbar = () => (
    <nav className="w-full bg-white border-b border-gray-100 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
            <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 text-blue-500">
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="50" fill="currentColor" />
                        <circle cx="50" cy="50" r="35" stroke="white" strokeWidth="6" />
                        <circle cx="50" cy="50" r="18" fill="white" />
                    </svg>
                </div>
                <span className="font-bold text-xl tracking-wide uppercase text-gray-900">Saarcle</span>
            </Link>
            <Link href="/signup" className="px-6 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition">
                Get Started
            </Link>
        </div>
    </nav>
);

export default function DemoPage() {
    return (
        <main className="min-h-screen bg-white font-sans text-gray-900">
            <SimpleNavbar />

            <section className="bg-gray-50 py-16 md:py-24 text-center px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-wider text-blue-500 uppercase bg-blue-100 rounded-full">
                        Product Tour
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                        See how Saarcle brings <span className="text-blue-500">teams together.</span>
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Watch our 2-minute walkthrough to learn how to manage communities, track engagement, and scale your SaaS networking.
                    </p>
                </div>
            </section>

            <section className="relative -mt-12 md:-mt-20 px-6 pb-20">
                <div className="max-w-5xl mx-auto">
                    <div className="relative aspect-video bg-gray-900 rounded-2xl shadow-2xl overflow-hidden group cursor-pointer border-4 border-white">

                        <div className="absolute inset-0 bg-gray-800 flex items-center justify-center group-hover:bg-gray-700 transition duration-500">
                            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-tr from-blue-900/40 to-transparent"></div>

                            <div className="relative z-10 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/30">
                                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                </div>
                            </div>

                            <p className="absolute bottom-8 text-white font-medium tracking-wide opacity-80 group-hover:opacity-100 transition">Click to Watch Demo</p>
                        </div>


                        <iframe
                            className="w-full h-full"
                            src="https://youtu.be/vgULvFKqJjk?si=8grw6OnSU1EnCJmu"
                            title="Product Demo"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                    <div className="mt-8 grid md:grid-cols-3 gap-8">
                        <div className="md:col-span-2">
                            <h3 className="text-2xl font-bold mb-4">What is in this demo?</h3>
                            <ul className="space-y-4">
                                {[
                                    { time: "0:00", title: "Introduction to the Dashboard", desc: "A quick overview of the main interface." },
                                    { time: "0:45", title: "Managing Memberships", desc: "How to add, remove, and track member tiers." },
                                    { time: "1:20", title: "Analytics & Reporting", desc: "Deep dive into engagement metrics and growth charts." },
                                ].map((chapter, i) => (
                                    <li key={i} className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition border border-transparent hover:border-gray-100">
                                        <span className="text-blue-500 font-mono font-bold">{chapter.time}</span>
                                        <div>
                                            <h4 className="font-bold text-gray-900">{chapter.title}</h4>
                                            <p className="text-sm text-gray-500">{chapter.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 h-fit">
                            <h4 className="font-bold text-lg mb-2 text-blue-900">Ready to try it?</h4>
                            <p className="text-blue-700/80 text-sm mb-6">Get full access to all features for 14 days. No credit card required.</p>
                            <div className="space-y-3">
                                <Link href="/signup" className="block w-full py-3 bg-blue-600 text-white text-center font-bold rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">
                                    Start Free Trial
                                </Link>
                                <Link href="/contact" className="block w-full py-3 bg-white text-blue-600 text-center font-bold rounded-lg border border-blue-200 hover:bg-blue-50 transition">
                                    Book Sales Call
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 border-t border-gray-100">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        {[
                            { q: "Is the demo environment live?", a: "Yes, the features shown in the video are live and available in our Pro plan immediately." },
                            { q: "Can I invite my team?", a: "Absolutely. Saarcle is built for collaboration. You can invite unlimited team members during the trial." },
                            { q: "Do I need technical skills?", a: "No code required. Our platform is drag-and-drop friendly." }
                        ].map((item, i) => (
                            <div key={i} className="pb-6 border-b border-gray-100 last:border-0">
                                <h4 className="font-bold text-lg mb-2">{item.q}</h4>
                                <p className="text-gray-500">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <footer className="py-8 text-center text-sm text-gray-400 border-t border-gray-100">
                &copy; 2024 Saarcle Inc. All rights reserved.
            </footer>
        </main>
    );
}