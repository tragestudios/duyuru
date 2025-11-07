import { Filter } from 'lucide-react';

interface FilterBarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function FilterBar({ selectedCategory, onCategoryChange }: FilterBarProps) {
  const categories = [
    { key: 'tümü', label: 'Tümü' },
    { key: 'güncelleme', label: 'Güncelleme' },
    { key: 'haber', label: 'Haber' },
    { key: 'uyarı', label: 'Uyarı' }
  ];

  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-8 animate-on-load animate-slideInLeft">
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2 text-[#384150] font-semibold">
          <Filter size={20} />
          <span>Filtrele:</span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((category, index) => (
            <button
              key={category.key}
              onClick={() => onCategoryChange(category.key)}
              className={`px-4 py-2 rounded-lg font-medium button-hover animate-on-load animate-fadeInScale ${
                selectedCategory === category.key
                  ? 'bg-[#f7c31f] text-[#384150] shadow-md transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
