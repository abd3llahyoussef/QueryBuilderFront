'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Hash, Type, Calendar } from 'lucide-react';
import axiosInstance from '@/src/api/axiosInstance';
import { useAppDispatch } from '@/src/hooks/redux';
import { addFieldToTable, setTableError } from '@/src/store/tableSlice';

interface CreateFieldModalProps {
  isOpen: boolean;
  onClose: () => void;
  tableId: number | null;
}

const FIELD_TYPES = [
  { value: 'string', label: 'String', icon: Type },
  { value: 'number', label: 'Number', icon: Hash },
  { value: 'boolean', label: 'Boolean', icon: CheckCircle },
  { value: 'date', label: 'Date', icon: Calendar },
];

import { CheckCircle } from 'lucide-react';

export default function CreateFieldModal({ isOpen, onClose, tableId }: CreateFieldModalProps) {
  const [fieldName, setFieldName] = useState('');
  const [fieldType, setFieldType] = useState('string');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fieldName.trim() || !tableId) return;

    setIsLoading(true);
    try {
      const response = await axiosInstance.post('/fields/create', { 
        name: fieldName, 
        type: fieldType, 
        table_id: tableId 
      });
      dispatch(addFieldToTable(response.data));
      setFieldName('');
      setFieldType('string');
      onClose();
    } catch (err: any) {
      dispatch(setTableError(err.response?.data?.error || 'Failed to create field.'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-base-300/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="card w-full max-w-sm bg-base-100 shadow-2xl relative z-10 border border-base-300"
          >
            <div className="card-body p-6 text-base-content">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-xl flex items-center gap-2">
                  <Plus className="w-5 h-5 text-secondary" />
                  New Field
                </h3>
                <button onClick={onClose} className="btn btn-ghost btn-sm btn-circle">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text-alt font-medium opacity-60 uppercase">Field Name</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. price, description"
                    className="input input-bordered w-full focus:input-secondary transition-all font-mono"
                    value={fieldName}
                    onChange={(e) => setFieldName(e.target.value)}
                    autoFocus
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text-alt font-medium opacity-60 uppercase">Field Type</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {FIELD_TYPES.map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => setFieldType(type.value)}
                        className={`btn btn-sm text-xs justify-start gap-2 border border-base-300 ${
                          fieldType === type.value 
                            ? 'btn-secondary shadow-md' 
                            : 'btn-ghost hover:bg-base-200'
                        }`}
                      >
                        <type.icon className="w-4 h-4" />
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-secondary w-full shadow-lg hover:shadow-secondary/20 mt-2 ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading || !fieldName.trim()}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Field
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
