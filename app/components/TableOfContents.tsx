"use client";

import { useState, useEffect, useCallback } from "react";

interface TocItem {
    id: string;
    text: string;
    level: number;
}

const tocItems: TocItem[] = [
    { id: "gioi-thieu", text: "Giới Thiệu Tổng Quan", level: 2 },
    { id: "nguon-goc", text: "Nguồn Gốc Lịch Sử", level: 2 },
    { id: "nguyen-tac", text: "Các Nguyên Tắc Nền Tảng", level: 2 },
    { id: "bon-thai-do", text: "Bốn Thái Độ Tiên Quyết", level: 3 },
    { id: "binh-tam", text: "Sự Tự Do Nội Tâm & Bình Tâm", level: 3 },
    { id: "an-ui-sau-kho", text: "Khung Lý Thuyết: An Ủi Và Sầu Khổ", level: 2 },
    { id: "ba-thoi-diem", text: "Ba Thời Điểm Ra Quyết Định", level: 2 },
    { id: "11-buoc", text: "Phân Tích 11 Bước Ra Quyết Định", level: 2 },
    { id: "buoc-1", text: "Bước 1: Xác Định Quyết Định", level: 3 },
    { id: "buoc-2", text: "Bước 2: Định Dạng Đề Xuất", level: 3 },
    { id: "buoc-3", text: "Bước 3: Cầu Nguyện & Tự Do Nội Tâm", level: 3 },
    { id: "buoc-4", text: "Bước 4: Thu Thập Thông Tin", level: 3 },
    { id: "buoc-5", text: "Bước 5: Kiểm Tra Tự Do Nội Tâm", level: 3 },
    { id: "buoc-6", text: "Bước 6: Ủng Hộ Và Phản Đối", level: 3 },
    { id: "buoc-7", text: "Bước 7: Đánh Giá Chính Thức", level: 3 },
    { id: "buoc-8", text: "Bước 8: Chiều Hướng Ý Chí", level: 3 },
    { id: "buoc-9", text: "Bước 9: Xác Chuẩn Bằng An Ủi", level: 3 },
    { id: "buoc-10", text: "Bước 10: Ra Quyết Định", level: 3 },
    { id: "buoc-11", text: "Bước 11: Sống Với Quyết Định", level: 3 },
    { id: "cong-cu-bo-tro", text: "Công Cụ Bổ Trợ: Hồi Tâm & Chiêm Niệm", level: 2 },
    { id: "hoi-tam", text: "Phút Hồi Tâm (Examen)", level: 3 },
    { id: "chiem-niem", text: "Chiêm Niệm I-Nhã", level: 3 },
    { id: "tuong-phan", text: "So Sánh Với Mô Hình Thế Tục", level: 2 },
    { id: "ung-dung", text: "Ứng Dụng Thực Tiễn", level: 2 },
    { id: "nghe-nghiep", text: "Khủng Hoảng & Nghề Nghiệp", level: 3 },
    { id: "hon-nhan", text: "Hôn Nhân & Gia Đình", level: 3 },
    { id: "quan-tri", text: "Quản Trị Tổ Chức", level: 3 },
    { id: "ket-luan", text: "Kết Luận", level: 2 },
    { id: "tai-lieu-tham-khao", text: "Tài Liệu Tham Khảo", level: 2 },
];

export default function TableOfContents() {
    const [activeId, setActiveId] = useState<string>("");
    const [isOpen, setIsOpen] = useState(false);

    const handleClick = useCallback((id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            setIsOpen(false);
        }
    }, []);

    useEffect(() => {
        const headings = tocItems
            .map((item) => document.getElementById(item.id))
            .filter(Boolean) as HTMLElement[];

        if (headings.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => {
                        const rectA = a.boundingClientRect;
                        const rectB = b.boundingClientRect;
                        return rectA.top - rectB.top;
                    });

                if (visible.length > 0) {
                    setActiveId(visible[0].target.id);
                }
            },
            {
                rootMargin: "-80px 0px -60% 0px",
                threshold: 0,
            }
        );

        headings.forEach((h) => observer.observe(h));
        return () => observer.disconnect();
    }, []);

    // Auto-scroll sidebar when activeId changes
    useEffect(() => {
        if (!activeId) return;
        const activeSidebarItem = document.querySelector(`.toc-sidebar [data-id="${activeId}"]`);
        if (activeSidebarItem) {
            activeSidebarItem.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
            });
        }
    }, [activeId]);

    return (
        <>
            {/* Desktop Sidebar */}
            <nav className="toc-sidebar" aria-label="Mục lục">
                <div className="toc-header">
                    <span className="toc-icon">☰</span>
                    <span>Mục Lục</span>
                </div>
                <ul className="toc-list">
                    {tocItems.map((item) => (
                        <li key={item.id} data-id={item.id}>
                            <button
                                onClick={() => handleClick(item.id)}
                                className={`toc-link ${item.level === 3 ? "toc-link-sub" : "toc-link-main"} ${activeId === item.id ? "toc-active" : ""}`}
                            >
                                {item.text}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Mobile Toggle Button */}
            <button
                className="toc-mobile-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Mở mục lục"
            >
                <span>☰</span>
                <span className="toc-mobile-label">Mục lục</span>
            </button>

            {/* Mobile Overlay */}
            {isOpen && (
                <div className="toc-mobile-overlay" onClick={() => setIsOpen(false)}>
                    <nav
                        className="toc-mobile-panel"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="toc-mobile-header">
                            <span className="toc-icon">✝</span>
                            <span>Mục Lục Nội Dung</span>
                            <button
                                className="toc-mobile-close"
                                onClick={() => setIsOpen(false)}
                            >
                                ✕
                            </button>
                        </div>
                        <ul className="toc-list">
                            {tocItems.map((item) => (
                                <li key={item.id}>
                                    <button
                                        onClick={() => handleClick(item.id)}
                                        className={`toc-link ${item.level === 3 ? "toc-link-sub" : "toc-link-main"} ${activeId === item.id ? "toc-active" : ""}`}
                                    >
                                        {item.text}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            )}
        </>
    );
}
