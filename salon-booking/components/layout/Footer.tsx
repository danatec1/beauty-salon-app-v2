import Link from "next/link";
import { Instagram, Facebook, Youtube } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-neutral-950 text-neutral-300 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand Info */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-bold text-white tracking-tighter mb-6 block">
                            박승철헤어스투디오
                        </Link>
                        <p className="mb-4 text-sm leading-relaxed text-neutral-400">
                            대한민국 대표 헤어살롱 프랜차이즈, 박승철헤어스투디오입니다. <br />
                            고객님의 스타일과 아름다움을 위해 최선을 다합니다.
                        </p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-neutral-400 hover:text-white transition">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-neutral-400 hover:text-white transition">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-neutral-400 hover:text-white transition">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">회사소개</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="#" className="hover:text-white transition">브랜드 소개</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-white transition">CEO 인사말</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-white transition">주요활동</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-white transition">오시는 길</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Support */}
                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">고객지원</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="#" className="hover:text-white transition">공지사항</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-white transition">이벤트</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-white transition">제휴문의</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-white transition">가맹점 문의</Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-neutral-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500">
                    <p>© 2026 Park Seung Chol Hair Studio. All rights reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white transition">개인정보처리방침</Link>
                        <Link href="#" className="hover:text-white transition">이용약관</Link>
                        <Link href="/admin" className="hover:text-white transition">관리자 접속</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
