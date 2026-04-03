'use client';

import React, { use, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Table as TableIcon } from 'lucide-react';
import axiosInstance from '@/src/api/axiosInstance';
import { useAppDispatch, useAppSelector } from '@/src/hooks/redux';
import { addTable, setTableError } from '@/src/store/tableSlice';

interface CreateTableModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateTableModal({ isOpen, onClose }: CreateTableModalProps) {
  const [tableName, setTableName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tableName.trim()) return;

    setIsLoading(true);
    try {
      const response = await axiosInstance.post('/tables/create', { name: tableName,user_id: user?.id });
      dispatch(addTable(response.data));
      setTableName('');
      onClose();
    } catch (err: unknown) {
      dispatch(setTableError((err as { response?: { data?: { error?: string } } }).response?.data?.error || 'Failed to create table.'));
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
            <div className="card-body p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-xl flex items-center gap-2">
                  <TableIcon className="w-5 h-5 text-primary" />
                  New Table
                </h3>
                <button onClick={onClose} className="btn btn-ghost btn-sm btn-circle">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text-alt font-medium opacity-60 uppercase">Table Name</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. products, users"
                    className="input input-bordered w-full focus:input-primary transition-all font-mono"
                    value={tableName}
                    onChange={(e) => setTableName(e.target.value)}
                    autoFocus
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  className={`btn btn-primary w-full shadow-lg hover:shadow-primary/20 ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading || !tableName.trim()}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Table
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
