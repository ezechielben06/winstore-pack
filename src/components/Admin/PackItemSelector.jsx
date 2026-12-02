// 📄 src/components/Admin/PackItemSelector.jsx
import { useState } from "react";
import { Plus, Trash2, Check, Search, Image as ImageIcon } from "lucide-react";

// Résout un chemin d'image
const getImagePath = (image) => {
  if (!image) return null;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  if (image.startsWith("/")) return image;
  if (image.startsWith("images/")) return `/${image}`;
  return `/images/${image}`;
};

const PackItemSelector = ({ existingProducts = [], selectedItems = [], onItemsChange, darkMode }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const availableProducts = existingProducts.filter(p => p.category === "product");
  const filtered = availableProducts.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProduct = (product) => {
    const updated = [...selectedItems, product.name];
    onItemsChange(updated);
  };

  const handleRemoveItem = (index) => {
    const updated = selectedItems.filter((_, i) => i !== index);
    onItemsChange(updated);
  };

  return (
    <div className="space-y-3">
      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
        Articles composant le pack (Sélectionne dans la liste)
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
            // Retrouver le produit correspondant pour afficher son image
            const matchedProd = availableProducts.find(p => p.name === itemName);
            const imageUrl = matchedProd ? getImagePath(matchedProd.image) : null;

            return (
              <div
                key={index}
                className={`flex items-center justify-between p-2 rounded-xl border ${
                  darkMode ? "bg-[#2a2a4a] border-[#2d3748] text-white" : "bg-gray-50 border-gray-200 text-gray-800"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Miniature produit */}
                  <div className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-[#1a1a2e] overflow-hidden flex-shrink-0 flex items-center justify-center">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={itemName}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <ImageIcon className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  <span className="text-xs font-medium truncate">{itemName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(index)}
                  className="p-1 text-red-400 hover:text-red-600 rounded-lg transition-colors flex-shrink-0"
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

        <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
          {filtered.length === 0 ? (
            <p className="text-[11px] text-gray-400 text-center py-2">Aucun produit trouvé</p>
          ) : (
            filtered.map((prod) => {
              const isSelected = selectedItems.includes(prod.name);
              const imageUrl = getImagePath(prod.image);

              return (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => !isSelected && handleAddProduct(prod)}
                  className={`w-full flex items-center justify-between p-2 rounded-xl border text-left transition-all ${
                    isSelected
                      ? "opacity-50 cursor-not-allowed bg-gold/5 border-gold/30 text-gold"
                      : darkMode ? "bg-[#1a1a2e] border-[#2d3748] hover:border-gold text-white" : "bg-white border-gray-200 hover:border-gold text-gray-800"
                  }`}
                  disabled={isSelected}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {/* Miniature image produit */}
                    <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-[#2a2a4a] overflow-hidden flex-shrink-0 flex items-center justify-center">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={prod.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <ImageIcon className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium truncate">{prod.name}</p>
                      <p className="text-[10px] text-gray-400">{prod.price ? `${prod.price.toLocaleString()} FCFA` : ""}</p>
                    </div>
                  </div>
                  {isSelected ? (
                    <span className="text-[10px] text-gold flex items-center gap-1 flex-shrink-0">
                      <Check className="w-3 h-3" /> Ajouté
                    </span>
                  ) : (
                    <Plus className="w-4 h-4 text-gold flex-shrink-0" />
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
