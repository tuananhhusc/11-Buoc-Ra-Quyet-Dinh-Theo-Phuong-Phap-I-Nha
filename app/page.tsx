import HeroSection from "./components/HeroSection";
import ContentPart1 from "./components/ContentPart1";
import ContentPart2 from "./components/ContentPart2";
import ContentPart3 from "./components/ContentPart3";
import ContentPart4 from "./components/ContentPart4";
import ContentPart5 from "./components/ContentPart5";
import ContentPart6 from "./components/ContentPart6";
import ContentConclusion from "./components/ContentConclusion";
import ReferencesAPA from "./components/ReferencesAPA";
import TableOfContents from "./components/TableOfContents";

export default function Home() {
  return (
    <div className="page-layout">
      <TableOfContents />

      <div className="page-content">
        <main>
          <HeroSection />

          <article className="prose prose-base sm:prose-lg prose-stone max-w-3xl mx-auto px-4 sm:px-6 pb-16">
            <ContentPart1 />
            <ContentPart2 />
            <ContentPart3 />
            <ContentPart4 />
            <ContentPart5 />
            <ContentPart6 />
            <ContentConclusion />
            <ReferencesAPA />
          </article>

          <footer className="site-footer">
            <span className="cross-footer">✝</span>
            <p>
              Ad Maiorem Dei Gloriam, Để Vinh Danh Thiên Chúa Hơn
            </p>
            <p>
              © {new Date().getFullYear()} • Báo Cáo Nghiên Cứu Chuyên Sâu
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
