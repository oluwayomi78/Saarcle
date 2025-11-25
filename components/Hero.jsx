import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
    return (
        <section className="relative w-full bg-white overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    <div className="flex flex-col items-start">
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold tracking-wide mb-6">
                            <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
                            Community First
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                            Connect, Grow, and <br className="hidden lg:block" />
                            <span className="text-blue-500">Thrive Together.</span>
                        </h1>

                        <p className="text-lg text-gray-500 mb-8 max-w-lg leading-relaxed">
                            Saarcle is the ultimate platform for professionals to share resources,
                            unlock memberships, and build meaningful connections in real-time.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <Link
                                href="/signup"
                                className="px-8 py-4 bg-blue-500 text-white font-medium rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/25 text-center"
                            >
                                Get Started
                            </Link>
                            <Link
                                href="/demo"
                                className="px-8 py-4 bg-white text-gray-700 border border-gray-200 font-medium rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                            >
                                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Watch Demo
                            </Link>
                        </div>

                        <div  className="mt-8 text-sm text-gray-400 flex items-center gap-2">
                            <span className="flex -space-x-2">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div
                                            key={i}
                                            className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-100"
                                        >
                                            <Image
                                                src={`https://i.pravatar.cc/150?img=${i + 10}`}
                                                alt={`Member ${i}`}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>

                            </span>
                            Trusted by 10,000+ community members
                        </div>
                    </div>

                    <div className="relative lg:h-[500px] w-full flex items-center justify-center">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50/50 rounded-full blur-3xl -z-10"></div>

                        <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 rotate-3 hover:rotate-0 transition-transform duration-500 ease-out">
                            <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-500">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                    </div>
                                    <div>
                                        <div className="h-2 w-24 bg-gray-800 rounded mb-1"></div>
                                        <div className="h-2 w-16 bg-gray-300 rounded"></div>
                                    </div>
                                </div>
                                <div className="h-8 w-20 bg-blue-500 rounded-lg text-center text-white flex items-center justify-center text-sm font-semi">
                                    following
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="h-32 w-full bg-gray-50 rounded-xl border border-gray-100"></div>
                                <div className="flex gap-4">
                                    <div className="h-24 w-1/2 bg-gray-50 rounded-xl"></div>
                                    <div className="h-24 w-1/2 bg-gray-50 rounded-xl"></div>
                                </div>
                            </div>

                            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce-slow">
                                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-500">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <div>
                                    <div className="text-xs text-gray-400">New Member</div>
                                    <div className="text-sm font-bold text-gray-800">+24 Joined</div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}