import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  FaSearch,
  FaHeart,
  FaRegHeart,
  FaPaw,
  FaMapMarkerAlt,
  FaExclamationTriangle,
  FaGlobe,
  FaTimes,
} from 'react-icons/fa';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { fetchWildlife } from '../redux/actions/wildlifeActions';
import { toggleFavoriteSpecies, toggleAdoptedSpecies } from '../redux/actions/userActions';
import LoadingSpinner from '../components/LoadingSpinner';

const CATEGORIES = [
  'All',
  'Endangered Species',
  'Vulnerable',
  'Threatened Species',
  'Imported Species',
  'Extinct',
];

const CHART_COLORS = ['#d65a3b', '#e9c46a', '#2d6a4f', '#264653', '#6c757d'];

const STATUS_BADGE_MAP = {
  'Endangered Species': 'bg-red-100 text-red-800',
  Vulnerable: 'bg-amber-100 text-amber-800',
  'Threatened Species': 'bg-orange-100 text-orange-800',
  'Imported Species': 'bg-sky-100 text-sky-800',
  Extinct: 'bg-slate-200 text-slate-700',
};

export default function WildlifePage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.wildlife);
  const { favoriteSpecies, adoptedSpecies } = useSelector((state) => state.user);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  useEffect(() => {
    dispatch(fetchWildlife());
  }, [dispatch]);

  const filteredSpecies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((animal) => {
      const matchesCategory =
        selectedCategory === 'All' || animal.category === selectedCategory;
      const matchesSearch =
        !q ||
        animal.name.toLowerCase().includes(q) ||
        animal.scientificName.toLowerCase().includes(q) ||
        animal.region.toLowerCase().includes(q) ||
        animal.habitat.toLowerCase().includes(q) ||
        animal.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  const categoryChartData = useMemo(() => {
    const counts = {};
    items.forEach((a) => {
      counts[a.category] = (counts[a.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [items]);

  const populationChartData = useMemo(() => {
    return items
      .filter((a) => a.population > 0 && a.population < 50000)
      .sort((a, b) => b.population - a.population)
      .slice(0, 6)
      .map((a) => ({
        name: a.name.split(' ').slice(0, 2).join(' '),
        population: a.population,
      }));
  }, [items]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Page Header */}
      <div className="rounded-3xl bg-forest-900 px-6 py-10 sm:px-10 text-white shadow-lg">
        <span className="inline-block rounded-full bg-forest-700 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-100">
          Dynamic Biodiversity Registry
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
          Wildlife Species Directory & Conservation Analytics
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-forest-100/90">
          Explore endangered, vulnerable, threatened, newly imported, and historically extinct
          species. Filter by category, search by region or habitat, and bookmark species to your
          personal conservation list.
        </p>
      </div>

      {loading && <LoadingSpinner label="Fetching wildlife species from API..." />}

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Interactive Analytics Charts */}
          <section
            aria-label="Wildlife Conservation Charts"
            className="grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-forest-900">
                Species Distribution by Conservation Category
              </h2>
              <p className="text-xs text-slate-500">
                Breakdown of profiled native, imported, and extinct species
              </p>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryChartData}
                      dataKey="count"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={82}
                      label
                    >
                      {categoryChartData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={CHART_COLORS[index % CHART_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-forest-900">
                Estimated Wild Population (Key Terrestrial Species)
              </h2>
              <p className="text-xs text-slate-500">
                Latest national census estimates across Indian sanctuaries
              </p>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={populationChartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="population" fill="#2d6a4f" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* Search & Category Filter Controls */}
          <section className="space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 max-w-md">
                <FaSearch
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by species, habitat, state, or category..."
                  aria-label="Search wildlife species"
                  className="input-field pl-10"
                />
              </div>
              <p className="text-sm font-medium text-slate-600">
                Showing <span className="font-bold text-forest-900">{filteredSpecies.length}</span>{' '}
                of {items.length} species
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter wildlife by category">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'bg-forest-800 text-white shadow-sm'
                        : 'bg-white border border-forest-200 text-forest-800 hover:bg-forest-50'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Species Grid */}
          {filteredSpecies.length === 0 ? (
            <div className="rounded-2xl border border-forest-100 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-forest-900">
                No matching wildlife species found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your search query or switching to &ldquo;All&rdquo; categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="btn-secondary mt-4"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSpecies.map((animal) => {
                const isFav = favoriteSpecies.includes(animal.id);
                const isAdopted = adoptedSpecies.some((a) => a.id === animal.id);
                const badgeClass =
                  STATUS_BADGE_MAP[animal.category] || 'bg-forest-100 text-forest-800';

                return (
                  <article
                    key={animal.id}
                    className="card-hover flex flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-sm"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={animal.image}
                        alt={animal.name}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        loading="lazy"
                      />
                      <span
                        className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm ${badgeClass}`}
                      >
                        {animal.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => dispatch(toggleFavoriteSpecies(animal.id))}
                        aria-label={
                          isFav
                            ? `Remove ${animal.name} from favorites`
                            : `Save ${animal.name} to favorites`
                        }
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-amberAlert-500 shadow transition hover:scale-110"
                      >
                        {isFav ? <FaHeart /> : <FaRegHeart />}
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-bold text-forest-900">
                            {animal.name}
                          </h3>
                          <p className="text-xs italic text-slate-500">{animal.scientificName}</p>
                        </div>
                      </div>

                      <p className="mt-3 flex-1 text-sm text-slate-600 line-clamp-3">
                        {animal.summary}
                      </p>

                      <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                        <p className="flex items-center gap-1.5">
                          <FaMapMarkerAlt className="shrink-0 text-forest-600" />
                          <span className="truncate">{animal.region}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <FaGlobe className="shrink-0 text-forest-600" />
                          <span>
                            Origin: <strong>{animal.origin}</strong>
                          </span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <FaPaw className="shrink-0 text-forest-600" />
                          <span>
                            Est. Population:{' '}
                            <strong>
                              {animal.isExtinct ? '0 (Extinct)' : animal.population.toLocaleString()}
                            </strong>
                          </span>
                        </p>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedAnimal(animal)}
                          className="btn-secondary flex-1 py-2 text-xs"
                        >
                          View Profile
                        </button>
                        {!animal.isExtinct && (
                          <button
                            type="button"
                            onClick={() => dispatch(toggleAdoptedSpecies(animal))}
                            className={`flex-1 rounded-lg px-3 py-2 text-xs font-bold transition ${
                              isAdopted
                                ? 'bg-forest-100 text-forest-900'
                                : 'bg-forest-700 text-white hover:bg-forest-800'
                            }`}
                          >
                            {isAdopted ? 'Adopted ✓' : 'Adopt'}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Species Detail Modal */}
      {selectedAnimal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="species-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="relative h-56">
              <img
                src={selectedAnimal.image}
                alt={selectedAnimal.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedAnimal(null)}
                aria-label="Close species profile"
                className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
              >
                <FaTimes />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <span className="rounded-full bg-forest-100 px-3 py-1 text-xs font-bold text-forest-800">
                  {selectedAnimal.status}
                </span>
                <h2 id="species-modal-title" className="mt-2 font-display text-2xl font-extrabold text-forest-900">
                  {selectedAnimal.name}
                </h2>
                <p className="text-sm italic text-slate-500">{selectedAnimal.scientificName}</p>
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{selectedAnimal.summary}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-earth-50 p-4 text-xs">
                <div>
                  <span className="font-bold text-forest-800">Habitat:</span>{' '}
                  {selectedAnimal.habitat}
                </div>
                <div>
                  <span className="font-bold text-forest-800">Key Regions:</span>{' '}
                  {selectedAnimal.region}
                </div>
                <div>
                  <span className="font-bold text-forest-800">Population Trend:</span>{' '}
                  {selectedAnimal.populationTrend}
                </div>
                <div>
                  <span className="font-bold text-forest-800">Legal Protection:</span>{' '}
                  {selectedAnimal.protectionAct}
                </div>
              </div>
              <div>
                <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amberAlert-600">
                  <FaExclamationTriangle /> Primary Threats
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedAnimal.threats.map((threat) => (
                    <span
                      key={threat}
                      className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700"
                    >
                      {threat}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAnimal(null)}
                  className="btn-primary"
                >
                  Close Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
