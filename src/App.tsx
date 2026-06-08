import { useState } from "react";
import { BlobProvider } from "@react-pdf/renderer";
import { useReadingReport } from "./hooks/useReadingReport";
import { FilterBar } from "./components/web/FilterBar";
import { StatsCards } from "./components/web/StatsCards";
import { WebBarChart } from "./components/web/WebBarChart";
import { WebPieChart } from "./components/web/WebPieChart";
import { BookTable } from "./components/web/BookTable";
import { ReadingReportPdf } from "./components/pdf/ReadingReportPdf";

const btnBase: React.CSSProperties = {
  padding: "8px 20px",
  border: "none",
  borderRadius: 6,
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
};

function App() {
  const { filters, setFilters, report, MONTHS, GENRE_COLORS } = useReadingReport();
  const [showPdf, setShowPdf] = useState(false);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 16px", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#1e293b", margin: 0 }}>
          2025 Reading Report
        </h1>
        <button
          onClick={() => setShowPdf(true)}
          style={{ ...btnBase, background: "#6366f1", color: "#fff" }}
        >
          PDF出力
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <FilterBar filters={filters} onChange={setFilters} />
        <StatsCards
          totalBooks={report.totalBooks}
          totalPages={report.totalPages}
          avgRating={report.avgRating}
          bestMonth={report.bestMonth}
        />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <WebBarChart data={report.monthly} labels={MONTHS} color="#6366f1" title="月別冊数" />
          <WebBarChart data={report.monthlyPages} labels={MONTHS} color="#10b981" title="月別ページ数" />
        </div>
        <WebPieChart
          data={report.genres.map((g) => ({
            label: g.genre,
            value: g.count,
            color: GENRE_COLORS[g.genre],
          }))}
          title="ジャンル別"
        />
        <BookTable books={report.filteredBooks} />
      </div>

      {showPdf && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100,
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowPdf(false); }}
        >
          <div style={{
            width: "90vw",
            height: "90vh",
            background: "#fff",
            borderRadius: 12,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}>
            <BlobProvider document={<ReadingReportPdf data={report} />}>
              {({ url, loading, error }) => (
                <>
                  <div style={{
                    padding: "12px 16px",
                    borderBottom: "1px solid #e2e8f0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}>
                    <span style={{ fontWeight: 600, color: "#1e293b" }}>
                      {loading ? "PDF生成中..." : "PDF Preview"}
                    </span>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      {url && (
                        <>
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              ...btnBase,
                              background: "#f1f5f9",
                              color: "#475569",
                              textDecoration: "none",
                              fontSize: 13,
                              padding: "6px 14px",
                            }}
                          >
                            新しいタブで開く
                          </a>
                          <a
                            href={url}
                            download="reading-report-2025.pdf"
                            style={{
                              ...btnBase,
                              background: "#6366f1",
                              color: "#fff",
                              textDecoration: "none",
                              fontSize: 13,
                              padding: "6px 14px",
                            }}
                          >
                            ダウンロード
                          </a>
                        </>
                      )}
                      <button
                        onClick={() => setShowPdf(false)}
                        style={{
                          background: "none",
                          border: "none",
                          fontSize: 20,
                          cursor: "pointer",
                          color: "#64748b",
                          padding: "0 4px",
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {loading && (
                      <span style={{ color: "#94a3b8", fontSize: 14 }}>PDFを生成しています...</span>
                    )}
                    {error && (
                      <span style={{ color: "#ef4444", fontSize: 14 }}>エラーが発生しました</span>
                    )}
                    {url && (
                      <iframe
                        src={url}
                        style={{ width: "100%", height: "100%", border: "none" }}
                        title="PDF Preview"
                      />
                    )}
                  </div>
                </>
              )}
            </BlobProvider>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
