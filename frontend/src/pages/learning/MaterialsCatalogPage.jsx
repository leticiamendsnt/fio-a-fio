import React, { useState } from 'react';
import { MaterialCard } from '../../components/learning/MaterialCard';
import { SearchInput } from '../../components/ui/SearchInput';
import { PageHeader } from '../../components/ui/PageHeader';
import { EmptyState } from '../../components/ui/EmptyState';
import { getMaterials } from '../../services/api';
import { useApiData } from '../../hooks/useApiData';
import { BookOpen } from 'lucide-react';

export const MaterialsCatalogPage = () => {
  const { data: materials = [] } = useApiData('materials', getMaterials);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedType, setSelectedType] = useState('Todos');

  const categories = ['Todas', 'Vestuário', 'Pontos & Técnicas', 'Amigurumi', 'Guia Técnico'];
  const types = ['Todos', 'Revista', 'Gráfico', 'Receita', 'Apostila'];

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch = material.title.toLowerCase().includes(search.toLowerCase()) ||
                          material.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'Todas' || material.category === selectedCategory;
    const matchesType = selectedType === 'Todos' || (material.type && material.type.toLowerCase() === selectedType.toLowerCase());
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Biblioteca de Conhecimento"
        title="Materiais Gratuitos"
        subtitle="Baixe revistas em PDF, gráficos vetoriais, receitas de amigurumi e apostilas para aprimorar suas habilidades no crochê."
        icon={BookOpen}
        variant="purple"
      />

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="w-full sm:w-80">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Buscar material em PDF ou gráfico..."
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center w-full sm:w-auto">
          {/* Filtro por Categoria */}
          <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 no-scrollbar items-center">
            <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mr-1">Categoria:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#B94F70] text-white shadow-2xs'
                    : 'bg-white text-[#251D20] hover:bg-[#F6DDE5] border border-[#E8CCD4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Linha de Filtro por Tipo de Material (EAP 1.4.3 / 1.5.3) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Tipo:</span>
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              selectedType === type
                ? 'bg-purple-700 text-white shadow-2xs'
                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border border-zinc-200'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {filteredMaterials.length === 0 ? (
        <EmptyState
          title="Nenhum material encontrado"
          description="Tente buscar por termos diferentes ou redefina os filtros selecionados."
          action={
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('Todas');
                setSelectedType('Todos');
              }}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-all"
            >
              Limpar Filtros
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMaterials.map((material) => (
            <MaterialCard key={material.id} material={material} />
          ))}
        </div>
      )}
    </div>
  );
};
