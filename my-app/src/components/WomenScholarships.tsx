"use client";

import React, { useMemo, useState } from "react";

type Scholarship = {
  id: string;
  title: string;
  amount: number; // max income eligibility or award amount
  category: string;
  qualification: string;
  link: string;
  source?: string;
};

const SCHOLARSHIPS: Scholarship[] = [
  {
    id: "1",
    title: "Karnataka State Scholarship for Women",
    amount: 50000,
    category: "State",
    qualification: "Undergraduate",
    link: "https://karnataka.gov.in/scholarships/women",
    source: "Karnataka Govt",
  },
  {
    id: "2",
    title: "Central Assistance for Women in STEM",
    amount: 100000,
    category: "Central",
    qualification: "Postgraduate",
    link: "https://example.org/stem-women/apply",
    source: "MHRD",
  },
  {
    id: "3",
    title: "Scholarship for Girl Students from Minority Communities",
    amount: 40000,
    category: "Central",
    qualification: "Undergraduate",
    link: "https://example.org/minority-scholarships/apply",
    source: "Minority Affairs",
  },
  {
    id: "4",
    title: "AICTE Ladies Scholarship",
    amount: 75000,
    category: "Central",
    qualification: "Diploma",
    link: "https://aicte-india.org/scholarships/ladies",
    source: "AICTE",
  },
  {
    id: "5",
    title: "State Merit Scholarship (Women)",
    amount: 30000,
    category: "State",
    qualification: "Undergraduate",
    link: "https://state.gov/scholarships/merit-women",
    source: "State Edu Dept",
  },
  {
    id: "6",
    title: "Corporate Fellowship for Women Engineers",
    amount: 120000,
    category: "Private",
    qualification: "Postgraduate",
    link: "https://corp.example.com/fellowships/women-engineers",
    source: "Corporate CSR",
  },
  {
    id: "7",
    title: "NGO Support Scholarship for Women",
    amount: 25000,
    category: "NGO",
    qualification: "Undergraduate",
    link: "https://ngo.example.org/scholarships/women",
    source: "HelpingHands NGO",
  },
  {
    id: "8",
    title: "Merit-cum-Means for Women",
    amount: 60000,
    category: "Central",
    qualification: "Undergraduate",
    link: "https://example.org/merit-means-women",
    source: "Scholarship Portal",
  },
  {
    id: "9",
    title: "Women in Research Travel Grant",
    amount: 20000,
    category: "Research",
    qualification: "Postgraduate",
    link: "https://research.example.com/women-travel-grant",
    source: "Research Council",
  },
  {
    id: "10",
    title: "Rural Women Education Aid",
    amount: 15000,
    category: "State",
    qualification: "Undergraduate",
    link: "https://rural.example.com/women-education-aid",
    source: "Rural Welfare",
  },
];

export default function WomenScholarships() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [qualification, setQualification] = useState("");
  const [maxIncome, setMaxIncome] = useState<string>("");
  const [sort, setSort] = useState<"none" | "asc" | "desc">("none");

  const categories = useMemo(() => {
    return Array.from(new Set(SCHOLARSHIPS.map((s) => s.category)));
  }, []);

  const qualifications = useMemo(() => {
    return Array.from(new Set(SCHOLARSHIPS.map((s) => s.qualification)));
  }, []);

  const filtered = useMemo(() => {
    let items = SCHOLARSHIPS.slice();
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter((s) => s.title.toLowerCase().includes(q));
    }
    if (category) items = items.filter((s) => s.category === category);
    if (qualification) items = items.filter((s) => s.qualification === qualification);
    const max = Number(maxIncome || 0);
    if (max > 0) items = items.filter((s) => s.amount <= max);
    if (sort === "asc") items.sort((a, b) => a.amount - b.amount);
    if (sort === "desc") items.sort((a, b) => b.amount - a.amount);
    return items;
  }, [query, category, qualification, maxIncome, sort]);

  return (
    <div>
      <div className="mb-6 grid gap-4 grid-cols-1 md:grid-cols-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search scholarships..."
          className="col-span-1 md:col-span-2 p-2 border rounded"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={qualification}
          onChange={(e) => setQualification(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">All Qualifications</option>
          {qualifications.map((q) => (
            <option key={q} value={q}>
              {q}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-6 flex flex-wrap gap-3 items-center">
        <label className="flex items-center gap-2">
          Max income / award:
          <input
            type="number"
            min={0}
            value={maxIncome}
            onChange={(e) => setMaxIncome(e.target.value)}
            className="p-2 border rounded w-32"
            placeholder="e.g. 50000"
          />
        </label>

        <label className="flex items-center gap-2">
          Sort by amount:
          <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="p-2 border rounded">
            <option value="none">None</option>
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </select>
        </label>

        <div className="ml-auto text-sm text-gray-600">Results: {filtered.length}</div>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <div key={s.id} className="p-4 border rounded shadow-sm bg-white">
            <h3 className="font-semibold text-lg mb-1">{s.title}</h3>
            <div className="text-sm text-gray-600 mb-2">Category: {s.category} • Qualification: {s.qualification}</div>
            <div className="font-medium mb-3">Amount / Max income: ₹{s.amount.toLocaleString()}</div>
            <div className="flex gap-2">
              <a
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
              >
                Apply
              </a>
              {s.source && (
                <a
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 border rounded text-sm"
                >
                  Source
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
