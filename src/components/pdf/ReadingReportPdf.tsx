import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import "../../fonts";
import { BarChart } from "./BarChart";
import { PieChart } from "./PieChart";
import { GENRE_COLORS, MONTHS, type Genre } from "../../data/books";
import type { ReportData } from "../../hooks/useReadingReport";

const colors = {
  primary: "#6366f1",
  bg: "#fafafa",
  surface: "#ffffff",
  text: "#1e293b",
  textSecondary: "#64748b",
  border: "#e2e8f0",
};

const s = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: colors.bg,
    fontFamily: "NotoSansJP",
  },
  coverPage: {
    padding: 40,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "NotoSansJP",
  },
  coverYear: {
    fontSize: 64,
    color: "#ffffff",
    fontFamily: "NotoSansJP",
    fontWeight: 700,
    letterSpacing: 4,
  },
  coverTitle: { fontSize: 22, color: "#c7d2fe", marginTop: 8 },
  coverLine: {
    width: 60, height: 2, backgroundColor: "#ffffff",
    marginVertical: 24, opacity: 0.5,
  },
  coverStat: { fontSize: 14, color: "#e0e7ff", marginTop: 6 },
  pageTitle: {
    fontSize: 18, color: colors.primary,
    fontFamily: "NotoSansJP", fontWeight: 700,
    marginBottom: 16, paddingBottom: 8,
    borderBottomWidth: 2, borderBottomColor: colors.primary,
  },
  card: {
    backgroundColor: colors.surface, borderRadius: 6,
    padding: 16, marginBottom: 16,
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  statBox: { alignItems: "center", flex: 1 },
  statNumber: {
    fontSize: 28, color: colors.primary,
    fontFamily: "NotoSansJP", fontWeight: 700,
  },
  statLabel: { fontSize: 9, color: colors.textSecondary, marginTop: 2 },
  tableHeader: {
    flexDirection: "row", backgroundColor: colors.primary,
    borderRadius: 4, paddingVertical: 6, paddingHorizontal: 8, marginBottom: 4,
  },
  tableHeaderText: {
    color: "#ffffff", fontSize: 8,
    fontFamily: "NotoSansJP", fontWeight: 700,
  },
  tableRow: {
    flexDirection: "row", paddingVertical: 5, paddingHorizontal: 8,
    borderBottomWidth: 0.5, borderBottomColor: colors.border,
  },
  tableRowAlt: { backgroundColor: "#f8fafc" },
  tableCell: { fontSize: 8, color: colors.text },
  genreBadge: {
    fontSize: 7, paddingVertical: 1, paddingHorizontal: 4,
    borderRadius: 3, color: "#ffffff",
  },
  stars: { fontSize: 8, color: "#f59e0b" },
  footer: {
    position: "absolute", bottom: 20, left: 40, right: 40,
    flexDirection: "row", justifyContent: "space-between",
  },
  footerText: { fontSize: 7, color: colors.textSecondary },
});

function Stars({ rating }: { rating: number }) {
  return <Text style={s.stars}>{"★".repeat(rating)}{"☆".repeat(5 - rating)}</Text>;
}

function Footer({ page }: { page: number }) {
  return (
    <View style={s.footer} fixed>
      <Text style={s.footerText}>Annual Reading Report 2025</Text>
      <Text style={s.footerText}>{page}</Text>
    </View>
  );
}

type Props = {
  data: ReportData;
};

export function ReadingReportPdf({ data }: Props) {
  const {
    filteredBooks, totalBooks, totalPages, avgRating,
    bestMonth, favGenre, monthly, monthlyPages, genres,
  } = data;

  return (
    <Document title="2025 Annual Reading Report" author="Reading Tracker">
      <Page size="A4" style={s.coverPage}>
        <Text style={s.coverYear}>2025</Text>
        <Text style={s.coverTitle}>Annual Reading Report</Text>
        <View style={s.coverLine} />
        <Text style={s.coverStat}>{totalBooks} books read</Text>
        <Text style={s.coverStat}>{totalPages.toLocaleString()} pages turned</Text>
        <Text style={s.coverStat}>Average rating: {avgRating} / 5</Text>
      </Page>

      <Page size="A4" style={s.page}>
        <Text style={s.pageTitle}>Overview</Text>
        <View style={[s.card, s.row]}>
          <View style={s.statBox}>
            <Text style={s.statNumber}>{totalBooks}</Text>
            <Text style={s.statLabel}>Total Books</Text>
          </View>
          <View style={s.statBox}>
            <Text style={s.statNumber}>{totalPages.toLocaleString()}</Text>
            <Text style={s.statLabel}>Total Pages</Text>
          </View>
          <View style={s.statBox}>
            <Text style={s.statNumber}>{avgRating}</Text>
            <Text style={s.statLabel}>Avg Rating</Text>
          </View>
          <View style={s.statBox}>
            <Text style={s.statNumber}>{bestMonth}</Text>
            <Text style={s.statLabel}>Best Month</Text>
          </View>
        </View>
        <View style={s.card}>
          <BarChart data={monthly} labels={MONTHS} title="Monthly Books Read" barColor={colors.primary} />
        </View>
        <View style={s.card}>
          <BarChart data={monthlyPages} labels={MONTHS} title="Monthly Pages Read" barColor="#10b981" height={200} />
        </View>
      </Page>

      <Page size="A4" style={s.page}>
        <Text style={s.pageTitle}>Genre Breakdown</Text>
        <View style={s.card}>
          <PieChart
            data={genres.map((g) => ({
              label: g.genre, value: g.count, color: GENRE_COLORS[g.genre],
            }))}
            size={180}
            title={`Favorite Genre: ${favGenre}`}
          />
        </View>
        <Text style={[s.pageTitle, { marginTop: 16 }]}>Top Rated Books</Text>
        <View style={s.card}>
          {filteredBooks
            .filter((b) => b.rating === 5)
            .map((b, i) => (
              <View key={i} style={[s.tableRow, i % 2 === 1 && s.tableRowAlt, { alignItems: "center" }]}>
                <Text style={[s.tableCell, { width: "50%" }]}>{b.title}</Text>
                <Text style={[s.tableCell, { width: "25%", color: colors.textSecondary }]}>{b.author}</Text>
                <View style={{ width: "12%" }}>
                  <Text style={[s.genreBadge, { backgroundColor: GENRE_COLORS[b.genre as Genre] }]}>{b.genre}</Text>
                </View>
                <Text style={[s.tableCell, { width: "13%", textAlign: "right" }]}>{MONTHS[b.month - 1]}</Text>
              </View>
            ))}
        </View>
        <Footer page={3} />
      </Page>

      <Page size="A4" style={s.page}>
        <Text style={s.pageTitle}>All Books</Text>
        <View style={s.tableHeader}>
          <Text style={[s.tableHeaderText, { width: "5%" }]}>#</Text>
          <Text style={[s.tableHeaderText, { width: "32%" }]}>Title</Text>
          <Text style={[s.tableHeaderText, { width: "22%" }]}>Author</Text>
          <Text style={[s.tableHeaderText, { width: "12%" }]}>Genre</Text>
          <Text style={[s.tableHeaderText, { width: "8%" }]}>Pages</Text>
          <Text style={[s.tableHeaderText, { width: "8%" }]}>Month</Text>
          <Text style={[s.tableHeaderText, { width: "13%" }]}>Rating</Text>
        </View>
        {filteredBooks.map((b, i) => (
          <View key={i} style={[s.tableRow, i % 2 === 1 && s.tableRowAlt]}>
            <Text style={[s.tableCell, { width: "5%", color: colors.textSecondary }]}>{i + 1}</Text>
            <Text style={[s.tableCell, { width: "32%" }]}>{b.title}</Text>
            <Text style={[s.tableCell, { width: "22%", color: colors.textSecondary }]}>{b.author}</Text>
            <View style={{ width: "12%" }}>
              <Text style={[s.genreBadge, { backgroundColor: GENRE_COLORS[b.genre as Genre] }]}>{b.genre}</Text>
            </View>
            <Text style={[s.tableCell, { width: "8%", textAlign: "right" }]}>{b.pages}</Text>
            <Text style={[s.tableCell, { width: "8%", textAlign: "right" }]}>{MONTHS[b.month - 1]}</Text>
            <View style={{ width: "13%" }}>
              <Stars rating={b.rating} />
            </View>
          </View>
        ))}
        <Footer page={4} />
      </Page>
    </Document>
  );
}
