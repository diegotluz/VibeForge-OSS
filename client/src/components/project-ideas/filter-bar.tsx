import { Search, Grid3x3, List } from "lucide-react";
import { CATEGORIES, STATUSES } from "@/types/project-idea";

interface FilterBarProps {
  category: string;
  status: string;
  search: string;
  onCategoryChange: (category: string) => void;
  onStatusChange: (status: string) => void;
  onSearchChange: (search: string) => void;
}

export function FilterBar({
  category,
  status,
  search,
  onCategoryChange,
  onStatusChange,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Category Filter */}
        <div className="relative">
          <select
            className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            data-testid="select-category-filter"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            data-testid="select-status-filter"
          >
            <option value="">All Status</option>
            {STATUSES.map((stat) => (
              <option key={stat.value} value={stat.value}>
                {stat.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search ideas..."
            className="bg-slate-800 border border-slate-600 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            data-testid="input-search"
          />
        </div>
        
        <div className="flex items-center space-x-1 bg-slate-800 border border-slate-600 rounded-lg p-1">
          <button 
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            title="Grid View"
            data-testid="button-grid-view"
          >
            <Grid3x3 size={16} />
          </button>
          <button 
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            title="List View"
            data-testid="button-list-view"
          >
            <List size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
