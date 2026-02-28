import BookingCalendar from "../../components/BookingCalendar";

export default function BookingPage() {
    return (
        <main className="min-h-screen bg-neutral-50 py-12 px-4 mt-20">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-2">예약하기</h1>
                    <p className="text-neutral-600">원하시는 날짜와 시간을 선택해 주세요.</p>
                </header>

                <BookingCalendar />
            </div>
        </main>
    );
}
