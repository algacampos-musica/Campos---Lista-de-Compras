import React, { useState, useRef } from 'react';
import { Category, ShoppingItem } from '../types';
import ShoppingItemRow from './ShoppingItemRow';
import { PlusIcon, XMarkIcon } from './Icons';

interface CategoryModalProps {
  category: Category;
  onClose: () => void;
  onAddItem: (categoryId: string, itemName:string) => void;
  onUpdateItem: (categoryId: string, itemId: string, updates: Partial<ShoppingItem>) => void;
  onDeleteItem: (categoryId: string, itemId: string) => void;
  onToggleItemBought: (categoryId: string, itemId: string) => void;
  currencyFormatter: Intl.NumberFormat;
  showHiddenItems: boolean;
}

const CategoryModal: React.FC<CategoryModalProps> = ({
  category,
  onClose,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
  onToggleItemBought,
  currencyFormatter,
  showHiddenItems,
}) => {
  const [newItemName, setNewItemName] = useState('');
  const newItemInputRef = useRef<HTMLInputElement>(null);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemName.trim()) {
      onAddItem(category.id, newItemName.trim());
      setNewItemName('');
    }
  };
  
  const handleFocusNewItemInput = () => {
    newItemInputRef.current?.focus();
  };

  const itemsToShow = showHiddenItems
    ? category.items
    : category.items.filter(item => item.quantity > 0 && !item.isBought);
    
  const categoryTotal = category.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);

  return (
    <div 
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[90vh] animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center rounded-t-xl">
          <h2 className="text-xl font-bold text-slate-800">{category.name}</h2>
          <div className="flex items-center gap-4">
             <span className="font-semibold text-slate-600">{currencyFormatter.format(categoryTotal)}</span>
             <button
                onClick={onClose}
                className="p-1 text-slate-500 hover:text-red-600 hover:bg-red-100 rounded-full transition-colors duration-200"
                aria-label={`Fechar lista ${category.name}`}
            >
                <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Items List (Scrollable) */}
        <div className="p-4 overflow-y-auto">
          {itemsToShow.length > 0 && (
             <div className="hidden md:grid grid-cols-[auto_4fr_2fr_3fr_2fr_1fr] gap-4 pb-2 border-b-2 border-slate-200 mb-2 font-semibold text-sm text-slate-500 sticky top-0 bg-white z-10">
                <div className="col-start-2">Item</div>
                <div>Quantidade</div>
                <div>Preço Unit.</div>
                <div className="text-right">Subtotal</div>
                <div></div>
            </div>
          )}
          {itemsToShow.map((item, index) => (
            <ShoppingItemRow
              key={item.id}
              item={item}
              onUpdate={(itemId, updates) => onUpdateItem(category.id, itemId, updates)}
              onDelete={(itemId) => onDeleteItem(category.id, itemId)}
              onToggleBought={(itemId) => onToggleItemBought(category.id, itemId)}
              currencyFormatter={currencyFormatter}
              index={index}
              items={itemsToShow}
              onFocusNewItemInput={handleFocusNewItemInput}
            />
          ))}
          {itemsToShow.length === 0 && category.items.length > 0 && !showHiddenItems && (
              <p className="text-center text-slate-500 py-4">Todos os itens estão ocultos. Clique em "Mostrar todos os itens" para vê-los.</p>
          )}
          {category.items.length === 0 && (
            <p className="text-center text-slate-500 py-4">Nenhum item nesta categoria.</p>
          )}
        </div>

        {/* Add Item Form */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 rounded-b-xl">
          <form onSubmit={handleAddItem} className="flex gap-2 sm:gap-4">
            <input
              ref={newItemInputRef}
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              placeholder="Adicionar novo item..."
              className="flex-grow p-2 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            <button
              type="submit"
              className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
              aria-label="Adicionar item"
            >
              <PlusIcon className="w-5 h-5 sm:mr-2" />
              <span className="hidden sm:inline">Adicionar</span>
            </button>
          </form>
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slide-up {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default CategoryModal;