import { useMemo, useState } from 'react';
import { Info, Search, X } from 'lucide-react';
import { TEST_CATEGORIES } from '../../data/demoData';
import { useLab } from '../../context/LabContext';
import TestCard from '../../components/ui/TestCard';

export default function Tests() {
  const { tests } = useLab();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTests = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tests.filter((test) => {
      const matchesCategory = selectedCategory === 'All' || test.category === selectedCategory;
      const matchesQuery =
        !query ||
        test.name.toLowerCase().includes(query) ||
        (test.description || '').toLowerCase().includes(query) ||
        test.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [tests, searchQuery, selectedCategory]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
          Tests &amp; Health Packages
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600">
          Select any test or package to book a lab visit or home sample collection.
        </p>

        {/* Sample List Banner */}
        <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-2xl bg-amber-50/80 backdrop-blur-md border border-amber-200/80 text-amber-900 text-xs sm:text-sm">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="font-medium">
            Sample List — Test names &amp; prices are demo placeholders.
          </p>
        </div>
      </div>

      {/* Search & Category Filters */}
      <div className="space-y-3.5 mb-6">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tests (e.g., CBC, Thyroid, Sugar, Lipid)..."
            aria-label="Search tests and packages"
            className="w-full min-h-[48px] pl-11 pr-10 py-3 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/80 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:bg-white/90 focus:ring-2 focus:ring-medical-600 transition text-sm sm:text-base shadow-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200/60"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {TEST_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  active
                    ? 'glass-btn-primary'
                    : 'bg-white/65 backdrop-blur-md border border-white/75 text-slate-700 hover:bg-white/90'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredTests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTests.map((test) => (
            <TestCard key={test.id} test={test} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 px-4 rounded-2xl bg-slate-50 border border-slate-200">
          <p className="font-semibold text-slate-800 text-base">No matching tests found</p>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search or selecting a different category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl bg-medical-700 text-white font-semibold text-sm hover:bg-medical-800 transition"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
