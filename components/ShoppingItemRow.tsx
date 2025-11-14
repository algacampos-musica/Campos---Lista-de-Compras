import React, { useState, useEffect } from 'react';
import { ShoppingItem } from '../types';
import { TrashIcon, PencilIcon, CheckIcon, XMarkIcon } from './Icons';

interface ShoppingItemRowProps {
  item: ShoppingItem;
  onUpdate: (id: string, updates: Partial<ShoppingItem>) => void;
  onDelete: (id: string) => void;
  onToggleBought: (id: string) => void;
  currencyFormatter: Intl.NumberFormat;
  index: number;
  items: ShoppingItem[];
  onFocusNewItemInput: () => void;
}

const ShoppingItemRow: React.FC<ShoppingItemRowProps> = ({ item, onUpdate, onDelete, onToggleBought, currencyFormatter, index, items, onFocusNewItemInput }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(item.name);
  const [displayPrice, setDisplayPrice] = useState(
    item.unitPrice > 0 ? item.unitPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : ''
  );

  useEffect(() => {
    setDisplayPrice(item.unitPrice > 0 ? item.unitPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '');
  }, [item.unitPrice]);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const quantity = parseInt(value, 10);
    onUpdate(item.id, { quantity: isNaN(quantity) || quantity < 0 ? 0 : quantity });
  };
  
  const handlePriceInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const sanitizedValue = value.replace(/[^0-9,.]/g, '').replace('.', ',');
    const parts = sanitizedValue.split(',');
    const finalValue = parts.length > 2 ? `${parts[0]},${parts.slice(1).join('')}` : sanitizedValue;
    setDisplayPrice(finalValue);
  };

  const handlePriceInputBlur = () => {
    const value = displayPrice.replace(',', '.');
    let numericValue = parseFloat(value);
    
    if (isNaN(numericValue)) {
      numericValue = 0;
    }
    
    onUpdate(item.id, { unitPrice: numericValue });
    setDisplayPrice(numericValue > 0 ? numericValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '');
  };

  const handleNameUpdate = () => {
    if (editedName.trim() && editedName.trim() !== item.name) {
      onUpdate(item.id, { name: editedName.trim() });
    }
    setIsEditing(false);
  };
  
  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleNameUpdate();
    } else if (e.key === 'Escape') {
      setEditedName(item.name);
      setIsEditing(false);
    }
  };
  
  const handleNumericInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();

    const currentInput = e.currentTarget;
    const isQuantityInput = currentInput.id.startsWith('quantity-');
    
    if (isQuantityInput) {
        document.getElementById(`price-${item.id}`)?.focus();
    } else { // Is price input
        if (index === items.length - 1) {
            onFocusNewItemInput();
        } else {
            const nextItem = items[index + 1];
            if (nextItem) {
                document.getElementById(`quantity-${nextItem.id}`)?.focus();
            }
        }
    }
  };

  const subtotal = item.quantity * item.unitPrice;
  const nameClasses = `font-medium text-slate-700 ${item.isBought ? 'line-through' : ''}`;

  return (
    <div className={`grid grid-cols-[auto_minmax(0,2fr)_minmax(0,3fr)_minmax(0,2fr)_auto] md:grid-cols-[auto_4fr_2fr_3fr_2fr_1fr] gap-x-2 md:gap-x-4 gap-y-2 items-center py-3 border-b border-slate-200 last:border-b-0 transition-opacity duration-300 ${item.isBought ? 'opacity-50' : ''}`}>
      {/* Checkbox: Col 1, spans 2 rows on mobile */}
      <div className="row-span-2 md:row-span-1 flex items-center justify-center self-start pt-2 md:pt-0 md:self-center">
        <input
            type="checkbox"
            checked={item.isBought}
            onChange={() => onToggleBought(item.id)}
            className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            aria-label={`Marcar ${item.name} como comprado`}
        />
      </div>

      {/* Item Name: Col 2-4 on mobile, row 1. Col 2 on desktop */}
      <div className={`col-start-2 col-span-3 md:col-span-1 ${nameClasses}`}>
          {isEditing ? (
              <input
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                onKeyDown={handleEditorKeyDown}
                onBlur={handleNameUpdate}
                className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                autoFocus
              />
          ) : (
            <span>{item.name}</span>
          )}
      </div>
      
      {/* Quantity: Col 2 on mobile, row 2. Col 3 on desktop. */}
      <div className="col-start-2 row-start-2 md:col-start-auto md:row-start-auto">
          <input
            id={`quantity-${item.id}`}
            type="number"
            value={item.quantity > 0 ? item.quantity : ''}
            onChange={handleQuantityChange}
            onKeyDown={handleNumericInputKeyDown}
            onFocus={(e) => e.target.select()}
            min="0"
            placeholder="0"
            className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            aria-label={`Quantidade para ${item.name}`}
          />
      </div>

      {/* Unit Price: Col 3 on mobile, row 2. Col 4 on desktop. */}
      <div className="col-start-3 row-start-2 md:col-start-auto md:row-start-auto">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-sm">R$</span>
            <input
              id={`price-${item.id}`}
              type="text"
              value={displayPrice}
              onChange={handlePriceInputChange}
              onKeyDown={handleNumericInputKeyDown}
              onBlur={handlePriceInputBlur}
              placeholder="Preço"
              className="w-full p-2 pl-9 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              aria-label={`Preço unitário para ${item.name}`}
            />
          </div>
      </div>

      {/* Subtotal: Col 4 on mobile, row 2. Col 5 on desktop. */}
      <div className="col-start-4 row-start-2 md:col-start-auto md:row-start-auto text-right font-semibold text-slate-800 self-center">
          <span className="text-xs font-normal text-slate-500 md:hidden">Total: </span>
          {currencyFormatter.format(subtotal)}
      </div>

      {/* Actions: Col 5 on mobile, row 1. Col 6 on desktop. */}
      <div className="col-start-5 row-start-1 md:col-start-auto md:row-start-auto flex justify-end">
          {isEditing ? (
              <div className="flex items-center">
                  <button onClick={handleNameUpdate} className="p-2 text-green-600 hover:bg-green-100 rounded-full" aria-label="Confirmar alteração"><CheckIcon className="w-5 h-5"/></button>
                  <button onClick={() => { setIsEditing(false); setEditedName(item.name); }} className="p-2 text-red-600 hover:bg-red-100 rounded-full" aria-label="Cancelar alteração"><XMarkIcon className="w-5 h-5"/></button>
              </div>
          ) : (
              <div className="flex items-center">
                  <button onClick={() => setIsEditing(true)} className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-100 rounded-full" aria-label={`Editar ${item.name}`}><PencilIcon className="w-5 h-5"/></button>
                  <button onClick={() => onDelete(item.id)} className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-100 rounded-full" aria-label={`Excluir ${item.name}`}><TrashIcon className="w-5 h-5"/></button>
              </div>
          )}
      </div>
    </div>
  );
};

export default ShoppingItemRow;