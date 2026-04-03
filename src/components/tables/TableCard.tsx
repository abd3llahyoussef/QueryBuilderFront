'use client';

import React from 'react';
import { Table, Field } from '@/src/store/tableSlice';
import { Table as TableIcon, Plus, Hash, Type, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TableCardProps {
  table: Table;
  onAddField: (tableId: number) => void;
  onSelectField: (field: Field) => void;
  selectedFields: number[];
}

export default function TableCard({ table, onAddField, onSelectField, selectedFields }: TableCardProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card bg-base-200 shadow-xl border border-base-300 hover:border-primary/30 transition-all hover:shadow-2xl group"
    >
      <div className="card-body p-5">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-content transition-colors">
              <TableIcon className="w-5 h-5" />
            </div>
            <h3 className="card-title text-lg font-bold text-base-content">{table.name}</h3>
          </div>
          <button 
            onClick={() => onAddField(table.id)}
            className="btn btn-ghost btn-xs btn-circle hover:bg-primary/20 hover:text-primary transition-all"
            title="Add Field"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <AnimatePresence>
            {table.fields?.length > 0 ? (
              table.fields.map((field) => (
                <motion.div 
                  key={field.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all ${
                    selectedFields.includes(field.id) 
                      ? 'bg-primary/20 border-primary/30 border' 
                      : 'bg-base-100 hover:bg-base-300 border-transparent border'
                  }`}
                  onClick={() => onSelectField(field)}
                >
                  <div className="flex items-center gap-2">
                    {field.type.toLowerCase() === 'int' || field.type.toLowerCase() === 'number' ? (
                      <Hash className="w-3 h-3 text-secondary" />
                    ) : field.type.toLowerCase() === 'date' ? (
                      <Calendar className="w-3 h-3 text-accent" />
                    ) : (
                      <Type className="w-3 h-3 text-info" />
                    )}
                    <span className="text-sm font-medium text-base-content/90">{field.name}</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-bold bg-base-300 text-base-content/60 px-1.5 py-0.5 rounded">
                    {field.type}
                  </span>
                </motion.div>
              ))
            ) : (
              <p className="text-xs text-base-content/40 italic py-2 text-center">No fields yet</p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
