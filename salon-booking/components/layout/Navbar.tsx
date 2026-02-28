"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white text-neutral-900 shadow-md py-4" : "bg-transparent text-white py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="text-2xl font-bold tracking-tighter">
                            박승철헤어스투디오
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link href="#about" className="hover:opacity-70 transition">
                            브랜드 소개
                        </Link>
                        <Link href="#style" className="hover:opacity-70 transition">
                            스타일북
                        </Link>
                        <Link href="#designers" className="hover:opacity-70 transition">
                            디자이너
                        </Link>
                        <Link
                            href="/booking"
                            className={`px-6 py-2 rounded-full font-medium transition ${isScrolled
                                    ? "bg-neutral-900 text-white hover:bg-neutral-800"
                                    : "bg-white text-neutral-900 hover:bg-neutral-100"
                                }`}
                        >
                            예약하기
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="focus:outline-none"
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white text-neutral-900 absolute top-full left-0 w-full shadow-lg">
                    <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                        <Link
                            href="#about"
                            className="block px-3 py-3 font-medium border-b border-neutral-100"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            브랜드 소개
                        </Link>
                        <Link
                            href="#style"
                            className="block px-3 py-3 font-medium border-b border-neutral-100"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            스타일북
                        </Link>
                        <Link
                            href="#designers"
                            className="block px-3 py-3 font-medium border-b border-neutral-100"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            디자이너
                        </Link>
                        <Link
                            href="/booking"
                            className="block mt-4 px-3 py-3 text-center bg-neutral-900 text-white font-medium rounded-md"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            예약하기
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
