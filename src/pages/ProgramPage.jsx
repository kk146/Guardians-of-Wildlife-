import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  FaThLarge,
  FaTable,
  FaArrowRight,
  FaPhoneAlt,
  FaMapMarkedAlt,
  FaSearch,
} from 'react-icons/fa';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { fetchPrograms } from '../redux/actions/programActions';
import LoadingSpinner from '../components/LoadingSpinner';

const PAGE_SIZE = 4;

export default function ProgramPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.programs);

  const [viewMode, setViewMode] = useState('cards');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchPrograms());
  }, [dispatch]);

  const categories = useMemo(() => {
    const unique = new Set(items.map((p) => p.category));
    return ['All', ...Array.from(unique)];
  }, [items]);

  const filteredPrograms = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return items.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.leadAgency.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [items, selectedCategory, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredPrograms.length / PAGE_SIZE));
  const paginatedPrograms = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredPrograms.slice(start, start + PAGE_SIZE);
  }, [filteredPrograms, currentPage]);

  const budgetChartData = useMemo(
    () =>
      items.map((p) => ({
        name: p.title.split(' ').slice(0, 2).join(' '),
        budgetCrores: p.budgetCrores,
        statesCovered: p.statesCovered,
      })),
    [items]
  );

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="rounded-3xl bg-forest-900 px-6 py-10 sm:px-10 text-white shadow-lg">
        <span className="inline-block rounded-full bg-forest-700 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-100">
          Our Work — National Initiatives
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
          Government Wildlife Conservation Programs
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-forest-100/90">
          Explore active national missions protecting wildlife, habitats, and marine ecosystems—
          including our 24/7 Anonymous Wildlife Cruelty &amp; Rescue Helpline. Click any program to
          open its detailed report page.
        </p>
      </div>

      {loading && <LoadingSpinner label="Loading government programs..." />}

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Program Analytics Chart */}
          <section className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-forest-900">
              Annual Conservation Allocation by Program (₹ Crores)
            </h2>
            <p className="text-xs text-slate-500">
              Public funding allocated across flagship wildlife protection and rescue missions
            </p>
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={budgetChartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="budgetCrores" name="Budget (₹ Cr)" fill="#40916c" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Controls: Search, Category Filter, Cards/Table Toggle */}
          <section className="space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 max-w-md">
                <FaSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search programs or lead agencies..."
                  aria-label="Search conservation programs"
                  className="input-field pl-10"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">View:</span>
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  aria-pressed={viewMode === 'cards'}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                    viewMode === 'cards'
                      ? 'bg-forest-800 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-forest-50'
                  }`}
                >
                  <FaThLarge /> Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  aria-pressed={viewMode === 'table'}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                    viewMode === 'table'
                      ? 'bg-forest-800 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-forest-50'
                  }`}
                >
                  <FaTable /> Table
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    selectedCategory === cat
                      ? 'bg-forest-800 text-white'
                      : 'border border-forest-200 bg-white text-forest-800 hover:bg-forest-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </section>

          {/* Cards or Table View */}
          {viewMode === 'cards' ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {paginatedPrograms.map((program) => (
                <article
                  key={program.id}
                  className="card-hover flex flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-sm"
                >
                  <img
                    src={program.image}
                    alt={program.title}
                    className="h-48 w-full object-cover"
                    loading="lazy"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-forest-100 px-3 py-1 text-xs font-bold text-forest-800">
                        {program.category}
                      </span>
                      <span className="text-xs font-semibold text-amberAlert-600">
                        {program.status}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold text-forest-900">
                      {program.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-slate-600">
                      {program.shortDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <FaMapMarkedAlt className="text-forest-600" />
                        {program.statesCovered} States
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FaPhoneAlt className="text-forest-600" />
                        {program.helpline}
                      </span>
                      <span>
                        Budget: <strong>₹{program.budgetCrores} Cr</strong>
                      </span>
                    </div>
                    <div className="mt-5">
                      <Link to={`/programs/${program.id}`} className="btn-primary w-full">
                        View Detailed Program Page <FaArrowRight />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-forest-100 bg-white shadow-sm">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-forest-50 text-xs uppercase text-forest-900">
                  <tr>
                    <th className="px-5 py-3.5 font-bold">Program</th>
                    <th className="px-5 py-3.5 font-bold">Category</th>
                    <th className="px-5 py-3.5 font-bold">States</th>
                    <th className="px-5 py-3.5 font-bold">Budget (₹ Cr)</th>
                    <th className="px-5 py-3.5 font-bold">Helpline</th>
                    <th className="px-5 py-3.5 font-bold">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedPrograms.map((program) => (
                    <tr key={program.id} className="hover:bg-forest-50/40 transition">
                      <td className="px-5 py-4 font-semibold text-forest-900">{program.title}</td>
                      <td className="px-5 py-4 text-xs text-slate-600">{program.category}</td>
                      <td className="px-5 py-4 text-slate-700">{program.statesCovered}</td>
                      <td className="px-5 py-4 font-semibold text-forest-800">
                        ₹{program.budgetCrores}
                      </td>
                      <td className="px-5 py-4 text-xs font-mono text-slate-600">
                        {program.helpline}
                      </td>
                      <td className="px-5 py-4">
                        <Link
                          to={`/programs/${program.id}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-forest-700 hover:underline"
                        >
                          Open <FaArrowRight className="text-[10px]" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="btn-secondary py-1.5 px-3 text-xs disabled:opacity-40"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-8 w-8 rounded-lg text-xs font-bold transition ${
                    page === currentPage
                      ? 'bg-forest-800 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-forest-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="btn-secondary py-1.5 px-3 text-xs disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
