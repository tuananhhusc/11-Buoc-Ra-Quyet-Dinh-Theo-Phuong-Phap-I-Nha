export default function HeroSection() {
    return (
        <header className="hero-section">
            <span className="cross-icon">✝</span>
            <h1 className="hero-title">
                Phương Pháp Phân Định I-Nhã
                <br />
                <span className="text-[clamp(1.25rem,3vw,2rem)]">
                    &amp; Quy Trình 11 Bước Ra Quyết Định
                </span>
            </h1>
            <p className="hero-subtitle">
                Báo Cáo Nghiên Cứu Chuyên Sâu
            </p>
            <hr className="hero-divider" />
            <div className="quote-card">
                <blockquote>
                    &ldquo;Con người được tạo dựng để ngợi khen, tôn kính và phụng sự Thiên Chúa,
                    và nhờ đó cứu rỗi linh hồn mình. Mọi sự khác trên mặt đất đều được tạo dựng
                    cho con người, để giúp con người đạt tới cùng đích đã được tạo dựng.&rdquo;
                    <span className="quote-author">Thánh I-Nhã Loyola, Linh Thao [23]</span>
                </blockquote>
            </div>
        </header>
    );
}
