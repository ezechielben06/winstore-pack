// 📄 src/components/Admin/PackItemSelector.jsx
import { useState } from "react";
import { Plus, Trash2, Check, Package, Search } from "lucide-react";

const PackItemSelector = ({ existingProducts = [], selectedItems = [], onItemsChange, darkMode }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filtrer uniquement les produits (exclure les packs) de la même catégorie / ou tous les produits
  const availableProducts = existingProducts.filter(p => p.category === "product");
  const filtered = availableProducts.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProduct = (product) => {
    // Vérifier si déjà présent
    const existingIndex = selectedItems.findIndex(item => item === product.name || (typeof item === 'object' && item.name === product.name));
    if (existingIndex >= 0) {
      // Incrémenter ou ajouter en double si souhaité, ou ignorer
      // Ici on permet de l'ajouter à nouveau sous forme de tableau ou de liste de chaînes
    }
    const updated = [...selectedItems, product.name];
    onItemsChange(updated);
  };

  const handleRemoveItem = (index) => {
    const updated = selectedItems.filter((_, i) => i !== index);
    onItemsChange(updated);
  };

  const handleAddCustomItem = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      e.preventDefault();
      const updated = [...selectedItems, e.target.value.trim()];
      onItemsChange(updated);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
        Articles composant le pack (Sélectionne dans la liste ou ajoute)
      </label>

      {/* Liste des articles déjà sélectionnés dans le pack */}
      <div className="space-y-1.5">
        {selectedItems.length === 0 ? (
          <div className="p-3 rounded-xl border border-dashed border-gray-300 dark:border-[#2d3748] text-center text-xs text-gray-400">
            Aucun article sélectionné pour ce pack
          </div>
        ) : (
          selectedItems.map((item, index) => {
            const itemName = typeof item === 'object' ? item.name : item;
            return (
              <div
                key={index}
                className={`flex items-center justify-between p-2 rounded-xl border ${
                  darkMode ? "bg-[#2a2a4a] border-[#2d3748] text-white" : "bg-gray-50 border-gray-200 text-gray-800"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-medium">
                  <span className="w-5 h-5 rounded-full bg-gold/20 text-gold flex items-center justify-center text-[10px] font-bold">
                    {index + 1}
                  </span>
                  <span>{itemName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(index)}
                  className="p-1 text-red-400 hover:text-red-600 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Recherche et sélection parmi les produits existants */}
      <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-[#2d3748]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un produit existant..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-8 pr-3 py-1.5 rounded-lg border text-xs ${
              darkMode ? "bg-[#2a2a4a] border-[#2d3748] text-white placeholder-gray-400" : "bg-gray-50 border-gray-200 text-gray-800"
            } focus:border-gold outline-none`}
          />
        </div>

        <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
          {filtered.length === 0 ? (
            <p className="text-[11px] text-gray-400 text-center py-2">Aucun produit trouvé</p>
          ) : (
            filtered.map((prod) => {
              const isSelected = selectedItems.includes(prod.name);
              return (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => !isSelected && handleAddProduct(prod)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg border text-left transition-all ${
                    isSelected
                      ? "opacity-50 cursor-not-allowed bg-gold/5 border-gold/30 text-gold"
                      : darkMode ? "bg-[#1a1a2e] border-[#2d3748] hover:border-gold text-white" : "bg-white border-gray-200 hover:border-gold text-gray-800"
                  }`}
                  disabled={isSelected}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base">{prod.emoji || "✨"}</span>
                    <span className="text-xs truncate">{prod.name}</span>
                  </div>
                  {isSelected ? (
                    <span className="text-[10px] text-gold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Ajouté
                    </span>
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default PackItemSelector;
