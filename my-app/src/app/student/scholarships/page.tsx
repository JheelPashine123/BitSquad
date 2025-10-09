import dynamic from "next/dynamic";

const WomenScholarships = dynamic(() => import("../../../components/WomenScholarships"), { ssr: false });

export default function ScholarshipsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-6">Scholarships</h1>
      <WomenScholarships />
    </div>
  );
}
