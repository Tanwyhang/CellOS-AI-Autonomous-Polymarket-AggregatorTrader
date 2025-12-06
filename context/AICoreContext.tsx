"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type RiskLevel = "LOW" | "MODERATE" | "HIGH" | "DEGEN";

export interface CellStrategy {
  riskLevel: RiskLevel;
  focusTopics: string[]; // e.g., ["Trump", "Fed", "Crypto"]
  description: string;
}

export interface Position {
  id: string;
  market: string;
  outcome: string;
  size: number;
  entry: number; // cents
  currentPrice: number; // cents, for ROI calc
}

export interface Cell {
  id: string;
  name: string;
  balance: number; // USDC in Safe
  status: "ACTIVE" | "PAUSED" | "SCANNING";
  strategy: CellStrategy;
  logs: string[];
  positions: Position[];
}

interface AICoreContextType {
  cells: Cell[];
  activeCell: Cell | null;
  activeCellId: string | null;
  createCell: (name: string, strategy: CellStrategy) => void;
  switchCell: (id: string) => void;
  deleteCell: (id: string) => void;
  updateCellStatus: (id: string, status: Cell['status']) => void;
  addLogToCell: (id: string, log: string) => void;
}

const AICoreContext = createContext<AICoreContextType | undefined>(undefined);

const MOCK_CELLS: Cell[] = [
  {
    id: "cell-alpha",
    name: "Alpha Prime",
    balance: 12450.00,
    status: "SCANNING",
    strategy: {
      riskLevel: "MODERATE",
      focusTopics: ["US Election", "Fed Rates"],
      description: "Balanced approach focused on high-volume political markets."
    },
    logs: [
      "[10:42:05] SYSTEM: Initialized Alpha Prime Cell",
      "[10:42:08] DATA: Listening to 'US Election 2024' events",
      "[10:42:15] SCAN: Analyzing sentiment deviation on Trump vs Harris",
      "[10:42:22] ELIZA: Probability drift detected (+2.3%)",
    ],
    positions: [
      { id: "pos-1", market: "US Election 2024", outcome: "TRUMP", size: 4500, entry: 58, currentPrice: 66 },
      { id: "pos-2", market: "Fed Rate Cut Dec", outcome: "YES", size: 2100, entry: 32, currentPrice: 28 }
    ]
  },
  {
    id: "cell-beta",
    name: "Degen Ops",
    balance: 5000.00,
    status: "ACTIVE",
    strategy: {
      riskLevel: "DEGEN",
      focusTopics: ["Memecoins", "Pop Culture"],
      description: "High velocity trading on long-tail markets."
    },
    logs: [
      "[11:01:00] SYSTEM: Initialized Degen Ops Cell",
      "[11:01:05] WARN: High slippage tolerance enabled",
      "[11:02:10] EXEC: Bought 'Pedro Pascal to host SNL' (YES)",
    ],
    positions: [
      { id: "pos-3", market: "Pedro Pascal SNL", outcome: "YES", size: 500, entry: 12, currentPrice: 45 }
    ]
  }
];

export const AICoreProvider = ({ children }: { children: ReactNode }) => {
  const [cells, setCells] = useState<Cell[]>(MOCK_CELLS);
  const [activeCellId, setActiveCellId] = useState<string | null>("cell-alpha");

  const activeCell = cells.find(c => c.id === activeCellId) || null;

  const createCell = (name: string, strategy: CellStrategy) => {
    const newCell: Cell = {
      id: `cell-${Date.now()}`,
      name,
      balance: 0, 
      status: "PAUSED",
      strategy,
      logs: [`[SYSTEM] Cell '${name}' created. Waiting for liquidity.`],
      positions: []
    };
    setCells(prev => [...prev, newCell]);
    setActiveCellId(newCell.id);
  };

  const deleteCell = (id: string) => {
    const currentIndex = cells.findIndex(c => c.id === id);
    const newCells = cells.filter(c => c.id !== id);
    
    setCells(newCells);

    // If the active cell is deleted, determine the new active cell
    if (activeCellId === id) {
       if (newCells.length > 0) {
         // Try to go to the cell above (index - 1), otherwise stay at valid index (which shifts down)
         const newIndex = currentIndex > 0 ? currentIndex - 1 : 0;
         setActiveCellId(newCells[newIndex].id);
       } else {
         setActiveCellId(null);
       }
    }
  };

  const switchCell = (id: string) => {
    setActiveCellId(id);
  };

  const updateCellStatus = (id: string, status: Cell['status']) => {
    setCells(prev => prev.map(cell => 
      cell.id === id ? { ...cell, status } : cell
    ));
  };

  const addLogToCell = (id: string, log: string) => {
    setCells(prev => prev.map(cell => 
      cell.id === id ? { ...cell, logs: [...cell.logs, log] } : cell
    ));
  };

  return (
    <AICoreContext.Provider value={{ 
      cells, 
      activeCell, 
      activeCellId, 
      createCell,
      deleteCell, 
      switchCell,
      updateCellStatus,
      addLogToCell
    }}>
      {children}
    </AICoreContext.Provider>
  );
};

export const useAICore = () => {
  const context = useContext(AICoreContext);
  if (!context) {
    throw new Error("useAICore must be used within an AICoreProvider");
  }
  return context;
};
