import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../../../components/Navbar';



export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white font-sans text-gray-900">
            <Navbar/>
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 -z-10"></div>
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
                        We are building the <br />
                        <span className="text-blue-500">future of connection.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Saarcle is not just a platform; it is a movement. We are dedicated to bridging the gap between SaaS professionals and the resources they need to scale.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4 mt-8">
                                <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
                                    <Image src="https://picsum.photos/id/1/400/300" alt="Office" fill className="object-cover" />
                                </div>
                                <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
                                    <Image src="https://picsum.photos/id/20/400/500" alt="Meeting" fill className="object-cover" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
                                    <Image src="https://picsum.photos/id/60/400/500" alt="Working" fill className="object-cover" />
                                </div>
                                <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
                                    <Image src="https://picsum.photos/id/119/400/300" alt="Laptop" fill className="object-cover" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-blue-500 uppercase bg-blue-50 rounded-full">Our Story</div>
                            <h2 className="text-3xl font-bold mb-6">From a small idea to a global community.</h2>
                            <div className="space-y-6 text-gray-500 leading-relaxed">
                                <p>
                                    Founded in 2023, Saarcle started with a simple observation: SaaS founders and professionals were lonely. There were plenty of tools, but no central hub for genuine connection and shared knowledge.
                                </p>
                                <p>
                                    What began as a small Slack channel has grown into a global ecosystem. Today, we support over 10,000 members across 30 countries, providing them with the mentorship, tools, and network they need to succeed.
                                </p>
                                <p>
                                    We believe that when you bring smart people together and give them the right tools, amazing things happen.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
                        <p className="text-gray-500 max-w-xl mx-auto">The principles that guide every decision we make at Saarcle.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Community First", icon: "❤️", desc: "We prioritize the needs of our members above all else. If it doesn't help the community, we don't do it." },
                            { title: "Radical Transparency", icon: "🔍", desc: "We believe in building in public. We share our wins, our losses, and our learnings." },
                            { title: "Continuous Innovation", icon: "🚀", desc: "The SaaS world moves fast. We move faster to keep our members ahead of the curve." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition duration-300">
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl mb-6">{item.icon}</div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div className="max-w-lg">
                            <h2 className="text-3xl font-bold mb-4">Meet the Team</h2>
                            <p className="text-gray-500">The passionate individuals working behind the scenes to make Saarcle possible.</p>
                        </div>
                        <Link href="/careers" className="text-blue-600 font-bold hover:underline flex items-center gap-2">
                            Join the team <span aria-hidden="true">&rarr;</span>
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: "Precious Enoch", role: "Founder & CEO", img: "11" },
                            { name: "Sarah Chen", role: "Head of Product", img: "5" },
                            { name: "Marcus Johnson", role: "Lead Developer", img: "3" },
                            { name: "Emily Davis", role: "Community Manager", img: "9" }
                        ].map((member, i) => (
                            <div key={i} className="group">
                                <div className={`relative h-80 w-full bg-gray-100 rounded-2xl overflow-hidden mb-4 grayscale group-hover:grayscale-0 transition duration-500 `}>
                                    <Image
                                        src={i === 0 ? '/precious.jpg' : `https://i.pravatar.cc/400?img=${member.img}`}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                                <p className="text-blue-500 text-sm font-medium">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto bg-blue-600 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="relative z-10 text-white">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to be part of the story?</h2>
                        <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
                            Join thousands of other professionals who are leveling up their careers with Saarcle.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/signup" className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-100 transition shadow-lg">
                                Join Community
                            </Link>
                            <Link href="/contact" className="px-8 py-4 bg-transparent border border-white text-white font-bold rounded-xl hover:bg-white/10 transition">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="bg-white border-t border-gray-100 py-12 mt-12">
                <div className="max-w-7xl mx-auto px-6 text-center text-gray-400 text-sm">
                    &copy; 2024 Saarcle Inc. All rights reserved.
                </div>
            </footer>
        </main>
    );
}