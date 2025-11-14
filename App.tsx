import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Category, ShoppingItem } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import CategoryModal from './components/CategoryModal';
import TotalSummary from './components/TotalSummary';
import { PlusIcon, TrashIcon, PencilIcon, CheckIcon, XMarkIcon } from './components/Icons';

const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-1', name: 'Alimentos (Cesta Básica)', items: [
      { id: 'item-al-1', name: 'Arroz Agulhinha (5kg)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-al-2', name: 'Feijão Carioca (1kg)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-al-3', name: 'Açúcar Refinado (1kg)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-al-4', name: 'Sal Refinado (1kg)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-al-5', name: 'Macarrão Espaguete (500g)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-al-6', name: 'Óleo de Soja (900ml)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-al-7', name: 'Café em Pó (500g)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-al-12', name: 'Farinha de Trigo (1kg)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-al-13', name: 'Molho de Tomate Tradicional', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-al-14', name: 'Milho em Conserva', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-15', name: 'Ervilha em Conserva', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-16', name: 'Farinha de Mandioca', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-17', name: 'Caldo de Galinha/Carne', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-18', name: 'Vinagre de Álcool', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-19', name: 'Azeite de Oliva Extra Virgem', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-20', name: 'Biscoito Cream Cracker', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-21', name: 'Biscoito Maizena', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-22', name: 'Achocolatado em Pó', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-23', name: 'Gelatina em Pó', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-24', name: 'Sardinha em Lata', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-25', name: 'Atum em Lata', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-26', name: 'Maionese', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-27', name: 'Ketchup', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-28', name: 'Mostarda', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-29', name: 'Fubá', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-30', name: 'Leite em Pó', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-31', name: 'Aveia em Flocos', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-32', name: 'Mel', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-33', name: 'Palmito', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-al-34', name: 'Azeitona', quantity: 0, unitPrice: 0, isBought: false },
    ],
  },
  {
    id: 'cat-horti', name: 'Hortifruti', items: [
        { id: 'item-hf-1', name: 'Batata (kg)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hf-2', name: 'Tomate (kg)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hf-3', name: 'Cebola (kg)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hf-4', name: 'Alho (cabeça)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hf-5', name: 'Cenoura (kg)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hf-6', name: 'Alface', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hf-7', name: 'Banana (dúzia)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hf-8', name: 'Maçã (kg)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hf-9', name: 'Laranja (kg)', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-10', name: 'Limão', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-11', name: 'Abobrinha', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-12', name: 'Berinjela', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-13', name: 'Pimentão', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-14', name: 'Brócolis', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-15', name: 'Couve-flor', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-16', name: 'Mamão', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-17', name: 'Melão', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-18', name: 'Uva', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-19', name: 'Abacate', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-20', name: 'Cheiro-verde', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-21', name: 'Manga', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-22', name: 'Abacaxi', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-23', name: 'Melancia', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-24', name: 'Couve', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-25', name: 'Espinafre', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-26', name: 'Repolho', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hf-27', name: 'Beterraba', quantity: 0, unitPrice: 0, isBought: false },
    ]
  },
  {
      id: 'cat-padaria', name: 'Padaria & Frios', items: [
        { id: 'item-pd-1', name: 'Pão de Forma', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-pd-2', name: 'Pão Francês', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-pd-4', name: 'Queijo Mussarela (100g)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-pd-5', name: 'Presunto (100g)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-pd-8', name: 'Queijo Prato (100g)', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-pd-9', name: 'Peito de Peru (100g)', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-pd-10', name: 'Salame (100g)', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-pd-11', name: 'Mortadela (100g)', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-pd-12', name: 'Bisnaguinha', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-pd-13', name: 'Torrada', quantity: 0, unitPrice: 0, isBought: false },
      ]
  },
  {
      id: 'cat-congelados', name: 'Congelados & Laticínios', items: [
          { id: 'item-cl-1', name: 'Leite Integral (1L)', quantity: 1, unitPrice: 0, isBought: false },
          { id: 'item-cl-2', name: 'Manteiga/Margarina (250g)', quantity: 1, unitPrice: 0, isBought: false },
          { id: 'item-cl-3', name: 'Iogurte Natural', quantity: 1, unitPrice: 0, isBought: false },
          { id: 'item-cl-4', name: 'Requeijão Cremoso', quantity: 0, unitPrice: 0, isBought: false },
          { id: 'item-cl-5', name: 'Creme de Leite', quantity: 0, unitPrice: 0, isBought: false },
          { id: 'item-cl-6', name: 'Leite Condensado', quantity: 0, unitPrice: 0, isBought: false },
          { id: 'item-cl-7', name: 'Pizza Congelada', quantity: 0, unitPrice: 0, isBought: false },
          { id: 'item-cl-8', name: 'Pão de Queijo Congelado', quantity: 0, unitPrice: 0, isBought: false },
          { id: 'item-cl-9', name: 'Batata Palito Congelada', quantity: 0, unitPrice: 0, isBought: false },
          { id: 'item-cl-10', name: 'Polpa de Fruta', quantity: 0, unitPrice: 0, isBought: false },
          { id: 'item-cl-11', name: 'Lasanha Congelada', quantity: 0, unitPrice: 0, isBought: false },
          { id: 'item-cl-12', name: 'Nuggets de Frango', quantity: 0, unitPrice: 0, isBought: false },
          { id: 'item-cl-13', name: 'Sorvete (pote)', quantity: 0, unitPrice: 0, isBought: false },
          { id: 'item-cl-14', name: 'Queijo Parmesão Ralado', quantity: 0, unitPrice: 0, isBought: false },
      ]
  },
  {
    id: 'cat-acougue', name: 'Açougue & Peixaria', items: [
      { id: 'item-ac-1', name: 'Ovos (dúzia)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-ac-2', name: 'Peito de Frango (kg)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-ac-3', name: 'Bife (kg)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-ac-4', name: 'Carne Moída (kg)', quantity: 1, unitPrice: 0, isBought: false },
      { id: 'item-ac-5', name: 'Linguiça Toscana (kg)', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-ac-6', name: 'Salsicha', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-ac-7', name: 'Bacon (pedaço)', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-ac-8', name: 'Peixe Tilápia (filé)', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-ac-9', name: 'Coração de Frango (kg)', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-ac-10', name: 'Costela Bovina (kg)', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-ac-11', name: 'Salmão (posta)', quantity: 0, unitPrice: 0, isBought: false },
      { id: 'item-ac-12', name: 'Hambúrguer (caixa)', quantity: 0, unitPrice: 0, isBought: false },
    ]
  },
  {
    id: 'cat-2', name: 'Limpeza', items: [
        { id: 'item-li-1', name: 'Detergente Líquido (500ml)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-li-2', name: 'Sabão em Pó (1kg)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-li-3', name: 'Amaciante de Roupas (2L)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-li-4', name: 'Água Sanitária (1L)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-li-5', name: 'Desinfetante (500ml)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-li-6', name: 'Limpador Multiuso', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-li-7', name: 'Álcool 70% (1L)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-li-8', name: 'Esponja de Louça (pacote)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-li-9', name: 'Saco de Lixo (50L)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-li-10', name: 'Papel Toalha', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-li-11', name: 'Lustra Móveis', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-li-12', name: 'Pano de Chão', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-li-13', name: 'Sabão em Barra', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-li-14', name: 'Limpa Vidros', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-li-15', name: 'Palha de Aço', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-li-16', name: 'Tira Manchas', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-li-17', name: 'Inseticida', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-li-18', name: 'Vassoura', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-li-19', name: 'Rodo', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-li-20', name: 'Saponáceo', quantity: 0, unitPrice: 0, isBought: false },
    ],
  },
  {
    id: 'cat-3', name: 'Higiene Pessoal', items: [
        { id: 'item-hp-1', name: 'Sabonete em Barra', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hp-2', name: 'Shampoo', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hp-3', name: 'Condicionador', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hp-4', name: 'Creme Dental', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hp-5', name: 'Escova de Dentes', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hp-6', name: 'Papel Higiênico (4 rolos)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hp-7', name: 'Desodorante Aerosol', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-hp-8', name: 'Fio Dental', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hp-9', name: 'Cotonetes', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hp-10', name: 'Absorvente', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hp-11', name: 'Aparelho de Barbear', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hp-12', name: 'Protetor Solar', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hp-13', name: 'Hidratante Corporal', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hp-14', name: 'Enxaguante Bucal', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hp-15', name: 'Algodão', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hp-16', name: 'Lenços Umedecidos', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-hp-17', name: 'Acetona', quantity: 0, unitPrice: 0, isBought: false },
    ],
  },
  {
    id: 'cat-bebidas', name: 'Bebidas', items: [
        { id: 'item-bb-1', name: 'Água Mineral (1.5L)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-bb-2', name: 'Refrigerante (2L)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-bb-3', name: 'Suco de Caixa (1L)', quantity: 1, unitPrice: 0, isBought: false },
        { id: 'item-bb-4', name: 'Cerveja (lata)', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-bb-5', name: 'Café Solúvel', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-bb-6', name: 'Chá (caixa)', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-bb-7', name: 'Vinho', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-bb-8', name: 'Energético', quantity: 0, unitPrice: 0, isBought: false },
        { id: 'item-bb-9', name: 'Água de Coco (1L)', quantity: 0, unitPrice: 0, isBought: false },
    ]
  },
];

const categoryColors = [
    'from-blue-500 to-indigo-600',
    'from-green-500 to-emerald-600',
    'from-yellow-400 to-amber-500',
    'from-red-500 to-rose-600',
    'from-purple-500 to-violet-600',
    'from-pink-500 to-fuchsia-600',
    'from-sky-500 to-cyan-600',
    'from-orange-500 to-red-600',
];

const CategorySelector: React.FC<{
  category: Category;
  color: string;
  onClick: () => void;
  onDelete: () => void;
  onStartEditing: () => void;
}> = ({ category, color, onClick, onDelete, onStartEditing }) => {
    const categoryTotal = category.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

    return (
        <div className={`relative rounded-xl shadow-lg text-white p-4 flex flex-col justify-between h-36 bg-gradient-to-br ${color} transition-transform transform hover:scale-105 hover:shadow-2xl`}>
            <div className="absolute top-2 right-2 flex gap-1">
                <button onClick={(e) => { e.stopPropagation(); onStartEditing(); }} className="p-1.5 bg-black/20 rounded-full hover:bg-black/40 transition-colors" aria-label={`Editar ${category.name}`}><PencilIcon className="w-4 h-4"/></button>
                <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1.5 bg-black/20 rounded-full hover:bg-black/40 transition-colors" aria-label={`Excluir ${category.name}`}><TrashIcon className="w-4 h-4"/></button>
            </div>
            <button onClick={onClick} className="text-left w-full h-full flex flex-col justify-between">
                <h3 className="text-xl font-bold">{category.name}</h3>
                <div className="text-right">
                    <span className="text-lg font-semibold">{currencyFormatter.format(categoryTotal)}</span>
                </div>
            </button>
        </div>
    );
};

const EditableCategorySelector: React.FC<{
    category: Category;
    onSave: (newName: string) => void;
    onCancel: () => void;
}> = ({ category, onSave, onCancel }) => {
    const [name, setName] = useState(category.name);

    const handleSave = () => {
        if (name.trim()) {
            onSave(name.trim());
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleSave();
        else if (e.key === 'Escape') onCancel();
    };

    return (
        <div className="relative rounded-xl shadow-lg bg-slate-200 p-4 flex flex-col justify-center h-36">
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleSave}
                className="w-full p-2 border border-blue-400 rounded-md shadow-sm text-slate-800 font-bold text-xl"
                autoFocus
            />
             <div className="absolute top-2 right-2 flex gap-1">
                <button onClick={handleSave} className="p-1.5 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors"><CheckIcon className="w-4 h-4"/></button>
                <button onClick={onCancel} className="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"><XMarkIcon className="w-4 h-4"/></button>
            </div>
        </div>
    );
};


function App() {
  const [categories, setCategories] = useLocalStorage<Category[]>('shopping-list', INITIAL_CATEGORIES);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [showHiddenItems, setShowHiddenItems] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);

  const currencyFormatter = useMemo(() => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }), []);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      const newCategory: Category = {
        id: `cat-${crypto.randomUUID()}`,
        name: newCategoryName.trim(),
        items: [],
      };
      setCategories(prev => [...prev, newCategory]);
      setNewCategoryName('');
    }
  };

  const handleUpdateCategoryName = useCallback((id: string, newName: string) => {
    setCategories(prev => prev.map(cat => cat.id === id ? { ...cat, name: newName } : cat));
    setEditingCategoryId(null);
  }, [setCategories]);

  const handleDeleteCategory = useCallback((id: string) => {
    if (window.confirm("Tem certeza que deseja excluir esta categoria e todos os seus itens?")) {
        setCategories(prev => prev.filter(cat => cat.id !== id));
    }
  }, [setCategories]);

  const handleAddItem = useCallback((categoryId: string, itemName: string) => {
    const newItem: ShoppingItem = {
      id: `item-${crypto.randomUUID()}`,
      name: itemName,
      quantity: 1,
      unitPrice: 0,
      isBought: false,
    };
    setCategories(prev => {
        const newCategories = prev.map(cat =>
          cat.id === categoryId
            ? { ...cat, items: [...cat.items, newItem] }
            : cat
        );
        // Also update the selected category state if it's open
        const updatedSelected = newCategories.find(c => c.id === categoryId) || null;
        setSelectedCategory(updatedSelected);
        return newCategories;
    });
  }, [setCategories]);

  const handleUpdateItem = useCallback((categoryId: string, itemId: string, updates: Partial<ShoppingItem>) => {
    setCategories(prev => {
        const newCategories = prev.map(cat => {
            if (cat.id !== categoryId) return cat;
            
            const updatedItems = cat.items.map(item => {
                if (item.id === itemId) {
                    const updatedItem = { ...item, ...updates };
                    if (updatedItem.quantity > 0 && updatedItem.unitPrice > 0 && !item.isBought) {
                        updatedItem.isBought = true;
                    }
                    return updatedItem;
                }
                return item;
            });

            return { ...cat, items: updatedItems };
        });
        
        const updatedSelected = newCategories.find(c => c.id === categoryId) || null;
        setSelectedCategory(updatedSelected);
        return newCategories;
    });
  }, [setCategories]);

  const handleDeleteItem = useCallback((categoryId: string, itemId: string) => {
    setCategories(prev => {
        const newCategories = prev.map(cat =>
          cat.id === categoryId
            ? { ...cat, items: cat.items.filter(item => item.id !== itemId) }
            : cat
        );
        const updatedSelected = newCategories.find(c => c.id === categoryId) || null;
        setSelectedCategory(updatedSelected);
        return newCategories;
    });
  }, [setCategories]);

  const handleToggleItemBought = useCallback((categoryId: string, itemId: string) => {
    setCategories(prev => {
        const newCategories = prev.map(cat => {
            if (cat.id !== categoryId) return cat;
            const updatedItems = cat.items.map(item =>
                item.id === itemId ? { ...item, isBought: !item.isBought } : item
            );
            return { ...cat, items: updatedItems };
        });
        const updatedSelected = newCategories.find(c => c.id === categoryId) || null;
        setSelectedCategory(updatedSelected);
        return newCategories;
    });
  }, [setCategories]);

  const totalCost = useMemo(() => {
    return categories.reduce((total, category) => {
      return total + category.items.reduce((categoryTotal, item) => {
        return categoryTotal + (item.quantity * item.unitPrice);
      }, 0);
    }, 0);
  }, [categories]);

  useEffect(() => {
    if (selectedCategory) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto' };
  }, [selectedCategory])

  return (
    <div className="min-h-screen">
      <div className="fixed top-6 right-1 text-sm text-slate-400 font-mono opacity-50 pointer-events-none z-50 transform -rotate-45">
        By CAMPOS
      </div>
      
      <header className="bg-slate-800 text-white shadow-lg">
        <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight">Lista de Compras Inteligente</h1>
          <p className="text-slate-300 mt-1">Sua lista de supermercado, organizada e sem estresse.</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8 px-4 pb-12">
        <TotalSummary total={totalCost} currencyFormatter={currencyFormatter} />

        <div className="mb-6 text-right">
            <button
                onClick={() => setShowHiddenItems(prev => !prev)}
                className="px-4 py-2 bg-white border border-slate-300 text-slate-700 font-semibold rounded-md shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            >
                {showHiddenItems ? 'Ocultar itens comprados/zerados' : 'Mostrar todos os itens'}
            </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8">
            {categories.map((category, index) => 
                editingCategoryId === category.id ? (
                    <EditableCategorySelector 
                        key={category.id}
                        category={category}
                        onSave={(newName) => handleUpdateCategoryName(category.id, newName)}
                        onCancel={() => setEditingCategoryId(null)}
                    />
                ) : (
                    <CategorySelector 
                        key={category.id}
                        category={category} 
                        color={categoryColors[index % categoryColors.length]}
                        onClick={() => setSelectedCategory(category)}
                        onDelete={() => handleDeleteCategory(category.id)}
                        onStartEditing={() => setEditingCategoryId(category.id)}
                    />
                )
            )}
        </div>

        <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-lg font-semibold mb-3 text-slate-700">Nova Categoria</h3>
             <form onSubmit={handleAddCategory} className="flex gap-2 sm:gap-4">
                <input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="Ex: Congelados, Doces..."
                    className="flex-grow p-2 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
                <button
                    type="submit"
                    className="flex items-center justify-center px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
                    aria-label="Adicionar Categoria"
                >
                    <PlusIcon className="w-5 h-5 sm:mr-2" />
                    <span className="hidden sm:inline">Criar</span>
                </button>
            </form>
        </div>
      </main>

      {selectedCategory && (
        <CategoryModal
            category={selectedCategory}
            onClose={() => setSelectedCategory(null)}
            onAddItem={handleAddItem}
            onUpdateItem={handleUpdateItem}
            onDeleteItem={handleDeleteItem}
            onToggleItemBought={handleToggleItemBought}
            currencyFormatter={currencyFormatter}
            showHiddenItems={showHiddenItems}
        />
      )}
    </div>
  );
}

export default App;
