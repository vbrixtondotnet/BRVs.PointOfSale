import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';
import {initialInventory, type InventoryItem} from '../data/inventory';

function cloneInitialInventory(): InventoryItem[] {
  return initialInventory.map(item => ({...item}));
}

interface InventoryDraftContextValue {
  items: InventoryItem[];
  isDirty: boolean;
  getItems: () => InventoryItem[];
  updateQtyEnd: (id: string, value: number) => void;
  initializeItems: (loaded: InventoryItem[]) => void;
  resetItems: () => void;
}

const InventoryDraftContext = createContext<InventoryDraftContextValue | null>(
  null,
);

export function InventoryDraftProvider({children}: {children: React.ReactNode}) {
  const initialItems = cloneInitialInventory();
  const [items, setItems] = useState<InventoryItem[]>(initialItems);
  const itemsRef = useRef<InventoryItem[]>(initialItems);
  const baselineRef = useRef<InventoryItem[]>(initialItems);
  const [isDirty, setIsDirty] = useState(false);

  const updateQtyEnd = useCallback((id: string, value: number) => {
    const next = itemsRef.current.map(item =>
      item.id === id ? {...item, qtyEnd: value} : item,
    );
    itemsRef.current = next;
    setItems(next);
    setIsDirty(true);
  }, []);

  const getItems = useCallback(() => itemsRef.current, []);

  const initializeItems = useCallback((loaded: InventoryItem[]) => {
    const next = loaded.map(item => ({...item}));
    const baseline = loaded.map(item => ({...item}));
    itemsRef.current = next;
    baselineRef.current = baseline;
    setItems(next);
    setIsDirty(false);
  }, []);

  const resetItems = useCallback(() => {
    const next = baselineRef.current.map(item => ({...item}));
    itemsRef.current = next;
    setItems(next);
    setIsDirty(false);
  }, []);

  const value = useMemo(
    () => ({items, isDirty, getItems, updateQtyEnd, initializeItems, resetItems}),
    [items, isDirty, getItems, updateQtyEnd, initializeItems, resetItems],
  );

  return (
    <InventoryDraftContext.Provider value={value}>
      {children}
    </InventoryDraftContext.Provider>
  );
}

export function useInventoryDraft(): InventoryDraftContextValue {
  const context = useContext(InventoryDraftContext);
  if (!context) {
    throw new Error('useInventoryDraft must be used within InventoryDraftProvider');
  }
  return context;
}
