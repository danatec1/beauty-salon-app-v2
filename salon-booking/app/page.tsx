import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, Clock, MapPin } from "lucide-react";

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen w-full font-sans bg-white">
            {/* Hero Section */}
            <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
                {/* Background Overlay for better text readability */}
                <div className="absolute inset-0 bg-neutral-900/40 z-10" />

                {/* Background Image using Unsplash placeholder */}
                <div className="absolute inset-0 w-full h-full">
                    <img
                        src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2938&auto=format&fit=crop"
                        alt="Hair Salon Background"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Hero Content */}
                <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
                    <span className="uppercase tracking-[0.3em] text-white/80 font-semibold mb-4 text-sm md:text-base">
                        Premium Hair Salon
                    </span>
                    <h1 className="text-5xl md:text-7xl font-light text-white mb-6 tracking-tight leading-tight">
                        당신의 새로운 변화,<br />
                        <span className="font-semibold italic">박승철헤어스투디오</span>
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl font-light">
                        최고의 디자이너들이 선사하는 프리미엄 헤어 스타일링을 경험하세요.
                    </p>
                    <Link
                        href="/booking"
                        className="group inline-flex items-center justify-center space-x-2 bg-white text-neutral-900 px-8 py-4 rounded-full font-medium text-lg transition-transform hover:scale-105 shadow-xl hover:shadow-2xl"
                    >
                        <span>예약하기</span>
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>

            {/* Brand Story Section */}
            <section id="about" className="py-24 px-4 bg-white text-neutral-900">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1 flex justify-center">
                        <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1521590832167-7bfc62046349?q=80&w=2940&auto=format&fit=crop"
                                alt="Salon Interior"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter">
                            A Culture of <span className="text-neutral-500 italic font-light">Elegance</span>
                        </h2>
                        <div className="h-1 w-20 bg-neutral-900 mb-8" />
                        <p className="text-lg text-neutral-600 mb-6 leading-relaxed font-light">
                            1981년 첫 오픈 이래 대한민국 미용업계를 선도해 온 박승철헤어스투디오는 고객 한 분 한 분의 감성과 라이프스타일을 담은 스타일을 제안합니다.
                        </p>
                        <p className="text-lg text-neutral-600 mb-10 leading-relaxed font-light">
                            단순한 스타일의 변화를 넘어, 고객님의 일상에 자신감과 특별함을 선사하는 프리미엄 뷰티 서비스를 약속드립니다.
                        </p>
                        <Link
                            href="/about"
                            className="inline-flex items-center space-x-2 text-neutral-900 font-medium border-b border-neutral-900 pb-1 hover:text-neutral-500 hover:border-neutral-500 transition-colors"
                        >
                            <span>브랜드 스토리 더보기</span>
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Style Book Section */}
            <section id="style" className="py-24 bg-neutral-50 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="uppercase tracking-widest text-neutral-500 font-semibold text-sm mb-2 block">
                            Lookbook
                        </span>
                        <h2 className="text-4xl font-bold text-neutral-900 tracking-tighter">
                            2026 트렌드 스타일
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Build Perm",
                                desc: "자연스럽고 풍성한 볼륨감",
                                img: "https://images.unsplash.com/photo-1501699169021-3759ee435d66?q=80&w=2835&auto=format&fit=crop",
                            },
                            {
                                title: "Ash Brown Color",
                                desc: "고급스러운 애쉬톤의 매력",
                                img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=2600&auto=format&fit=crop",
                            },
                            {
                                title: "Layered Cut",
                                desc: "가볍고 세련된 레이어드",
                                img: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=2787&auto=format&fit=crop",
                            },
                        ].map((style, idx) => (
                            <div key={idx} className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer">
                                <img
                                    src={style.img}
                                    alt={style.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                    <h3 className="text-2xl font-medium text-white mb-2">{style.title}</h3>
                                    <p className="text-neutral-300 font-light">{style.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <button className="px-8 py-3 border border-neutral-900 text-neutral-900 rounded-full hover:bg-neutral-900 hover:text-white transition-colors">
                            스타일북 더보기
                        </button>
                    </div>
                </div>
            </section>

            {/* Info Banner Section */}
            <section className="bg-neutral-900 text-white py-20 px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-neutral-700">
                    <div className="flex flex-col items-center justify-center pt-8 md:pt-0">
                        <Star className="w-10 h-10 mb-4 text-neutral-400" />
                        <h3 className="text-xl font-medium mb-2">프리미엄 서비스</h3>
                        <p className="text-neutral-400 font-light">최고급 제품과 맞춤 케어</p>
                    </div>
                    <div className="flex flex-col items-center justify-center pt-8 md:pt-0">
                        <Clock className="w-10 h-10 mb-4 text-neutral-400" />
                        <h3 className="text-xl font-medium mb-2">운영 시간</h3>
                        <p className="text-neutral-400 font-light">매일 10:00 - 20:00</p>
                    </div>
                    <div className="flex flex-col items-center justify-center pt-8 md:pt-0">
                        <MapPin className="w-10 h-10 mb-4 text-neutral-400" />
                        <h3 className="text-xl font-medium mb-2">오시는 길</h3>
                        <p className="text-neutral-400 font-light">서울 강남구 테헤란로 123</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
