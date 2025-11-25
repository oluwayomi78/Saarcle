import Link from 'next/link';

const Navbar = () => (
    <nav className="w-full bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-50">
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
            <div className="hidden md:flex gap-8 text-sm font-medium text-gray-500">
                <Link href="/" className="hover:text-blue-600 transition">Home</Link>
                <Link href="/about" className="hover:text-blue-600 transition">About</Link>
                <Link href="/careers" className="text-blue-600 font-semibold">Careers</Link>
            </div>
            <Link href="/login" className="px-6 py-2 border border-blue-500 text-blue-500 rounded-lg font-medium hover:bg-blue-50 transition">
                Log in
            </Link>
        </div>
    </nav>
);

export default function CareersPage() {
    const perks = [
        { title: "Remote First", icon: "🌍", desc: "Work from anywhere in the world. We believe in talent, not time zones." },
        { title: "Competitive Salary", icon: "💰", desc: "We pay top of market because we want the best people on our team." },
        { title: "Health & Wellness", icon: "🏥", desc: "Comprehensive health insurance and a monthly wellness stipend." },
        { title: "Unlimited PTO", icon: "🏖️", desc: "Take the time you need to recharge. We focus on output, not hours." },
        { title: "Learning Budget", icon: "📚", desc: "$1,000 annual budget for courses, books, and conferences." },
        { title: "Home Office Setup", icon: "🖥️", desc: "We provide the latest MacBook Pro and a budget for your home desk." },
    ];

    const jobs = [
        { title: "Senior Frontend Engineer", team: "Engineering", type: "Remote", location: "Global" },
        { title: "Product Designer (UI/UX)", team: "Design", type: "Remote", location: "US / Europe" },
        { title: "Growth Marketing Manager", team: "Marketing", type: "Remote", location: "Global" },
        { title: "Customer Success Lead", team: "Support", type: "Remote", location: "Asia / Pacific" },
    ];

    return (
        <main className="min-h-screen bg-white font-sans text-gray-900">
            <Navbar />

            <section className="relative py-20 md:py-32 overflow-hidden text-center px-6">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-50 rounded-full blur-3xl -z-10 opacity-60"></div>

                <div className="max-w-4xl mx-auto">
                    <div className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-wider text-blue-500 uppercase bg-blue-100 rounded-full">
                        We are hiring
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
                        Do the best work of <br />
                        <span className="text-blue-500">your career.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10">
                        Join a team of ambitious, creative, and kind individuals building the operating system for SaaS communities.
                    </p>
                    <a href="#open-roles" className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">
                        View Open Roles
                    </a>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Why join Saarcle?</h2>
                        <p className="text-gray-500">We take care of our team so they can take care of our community.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {perks.map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="open-roles" className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                        <div>
                            <h2 className="text-3xl font-bold mb-2">Open Positions</h2>
                            <p className="text-gray-500">Find your place at Saarcle.</p>
                        </div>
                        <div className="text-sm font-medium text-gray-400">
                            Showing {jobs.length} open roles
                        </div>
                    </div>

                    <div className="space-y-4">
                        {jobs.map((job, i) => (
                            <div key={i} className="group flex flex-col md:flex-row md:items-center justify-between p-6 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition cursor-pointer">
                                <div className="mb-4 md:mb-0">
                                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition">{job.title}</h3>
                                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                                        <span className="font-medium text-gray-700">{job.team}</span>
                                        <span>•</span>
                                        <span>{job.type}</span>
                                        <span>•</span>
                                        <span>{job.location}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <button className="px-6 py-2 bg-white border border-gray-200 text-gray-700 font-bold rounded-lg group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition">
                                        Apply Now
                                    </button>
                                </div>
                            </div>
                        ))}

                        <div className="p-8 rounded-2xl bg-gray-900 text-white mt-8 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div>
                                <h3 className="text-xl font-bold mb-2">Do not see the right role?</h3>
                                <p className="text-gray-400 text-sm">
                                    We are always looking for talented people. Send us your resume and we will keep you in mind.
                                </p>
                            </div>
                            <Link href="mailto:careers@saarcle.com" className="whitespace-nowrap px-6 py-3 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-100 transition">
                                Email Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="bg-white border-t border-gray-100 py-12">
                <div className="max-w-7xl mx-auto px-6 text-center text-gray-400 text-sm">
                    &copy; 2024 Saarcle Inc. All rights reserved.
                </div>
            </footer>
        </main>
    );
}