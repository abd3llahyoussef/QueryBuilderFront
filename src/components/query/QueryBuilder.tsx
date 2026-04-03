'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Save, Send, Copy, Check, Terminal, Trash2, Edit3, PlusCircle, Search } from 'lucide-react';
import axiosInstance from '@/src/api/axiosInstance';
import { useAppDispatch, useAppSelector } from '@/src/hooks/redux';
import { setCurrentGeneratedQuery, setQueryLoading, setQueryError, addSavedQuery } from '@/src/store/querySlice';
import { Table, Field } from '@/src/store/tableSlice';

interface QueryBuilderProps {
  selectedTables: Table[];
  selectedFields: Field[];
}

const QUERY_TYPES = [
  { value: 'select', label: 'SELECT', icon: Search, color: 'text-info', bg: 'bg-info/10' },
  { value: 'insert', label: 'INSERT', icon: PlusCircle, color: 'text-success', bg: 'bg-success/10' },
  { value: 'update', label: 'UPDATE', icon: Edit3, color: 'text-warning', bg: 'bg-warning/10' },
  { value: 'delete', label: 'DELETE', icon: Trash2, color: 'text-error', bg: 'bg-error/10' },
];

export default function QueryBuilder({ selectedTables, selectedFields }: QueryBuilderProps) {
  const [queryType, setQueryType] = useState('select');
  const [prompt, setPrompt] = useState('');
  const [copied, setCopied] = useState(false);
  const [saveName, setSaveName] = useState('');
  
  const dispatch = useAppDispatch();
  const { currentGeneratedQuery, isLoading, error } = useAppSelector(state => state.query);
  const { user } = useAppSelector(state => state.auth);

  const generateQuery = async () => {
    if (selectedTables.length === 0) return;
    
    dispatch(setQueryLoading(true));
    dispatch(setQueryError(null));

    const tablesList = selectedTables.map(t => t.name).join(', ');
    const fieldsWithTables = selectedFields.length > 0 
      ? selectedFields.map(f => {
          const table = selectedTables.find(t => t.id === f.table_id);
          return `${table?.name}.${f.name}`;
        }).join(', ') 
      : 'all fields';
    
    let basePrompt = '';
    if (queryType === 'select' && selectedTables.length > 1) {
      basePrompt = `Make a SQL SELECT query joining tables [${tablesList}] to select these fields: [${fieldsWithTables}].`;
      basePrompt += ` Automatically determine the correct JOIN conditions based on table names and fields.`;
    } else {
      const mainTable = selectedTables[0].name;
      basePrompt = `Make a ${queryType} query for the table ${mainTable} to ${queryType} ${fieldsWithTables}.`;
    }

    const fullPrompt = prompt.trim() 
      ? `${basePrompt} Additional instructions: ${prompt}. Return ONLY the query code.`
      : `${basePrompt} Return ONLY the query code.`;

    try {
      const response = await axiosInstance.post('/groq/chat', { prompt: fullPrompt });
      dispatch(setCurrentGeneratedQuery(response.data));
    } catch (err: any) {
      dispatch(setQueryError(err.response?.data?.error || 'Failed to generate query.'));
    } finally {
      dispatch(setQueryLoading(false));
    }
  };

  const saveQuery = async () => {
    if (!currentGeneratedQuery || selectedTables.length === 0 || !user) return;

    try {
      const response = await axiosInstance.post('/', { 
        name: saveName || `${selectedTables[0].name} ${queryType.toUpperCase()}${selectedTables.length > 1 ? ' (Joined)' : ''}`,
        query: currentGeneratedQuery,
        user_id: user.id,
        table_id: selectedTables[0].id // Saving it under the first table for now
      });
      dispatch(addSavedQuery(response.data));
      setSaveName('');
      alert('Query saved successfully!');
    } catch (err: any) {
      dispatch(setQueryError(err.response?.data?.error || 'Failed to save query.'));
    }
  };

  const copyToClipboard = () => {
    if (currentGeneratedQuery) {
      navigator.clipboard.writeText(currentGeneratedQuery);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="card bg-base-100 shadow-xl border border-base-300 h-full overflow-hidden flex flex-col">
      <div className="card-body p-6 flex-1 overflow-y-auto custom-scrollbar">
        <h2 className="card-title text-2xl font-bold mb-4 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          AI Query Builder
        </h2>

        <div className="space-y-6">
          <section>
            <label className="label">
              <span className="label-text font-bold text-xs uppercase tracking-widest opacity-50">1. Select Operation</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {QUERY_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setQueryType(type.value)}
                  className={`btn btn-sm h-12 flex flex-col gap-1 transition-all ${
                    queryType === type.value 
                      ? `${type.bg} border-2 border-${type.value}` 
                      : 'btn-ghost bg-base-200/50 hover:bg-base-200'
                  }`}
                >
                  <type.icon className={`w-4 h-4 ${type.color}`} />
                  <span className="text-[10px] font-bold">{type.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <label className="label">
              <span className="label-text font-bold text-xs uppercase tracking-widest opacity-50">2. Custom Instructions (Optional)</span>
            </label>
            <textarea
              className="textarea textarea-bordered w-full h-24 focus:textarea-primary transition-all font-sans text-sm resize-none"
              placeholder="e.g. Filter by price > 100, sort by name descending..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </section>

          <button 
            onClick={generateQuery}
            disabled={selectedTables.length === 0 || isLoading}
            className={`btn btn-primary w-full shadow-lg group ${isLoading ? 'loading' : ''}`}
          >
            {!isLoading && (
              <>
                Generate Query
                <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </>
            )}
          </button>

          <AnimatePresence>
            {currentGeneratedQuery && (
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="divider text-xs uppercase tracking-widest opacity-30 font-bold">Result</div>
                
                <div className="relative group">
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button 
                      onClick={copyToClipboard}
                      className="btn btn-xs btn-ghost bg-base-100/50 backdrop-blur-md border border-base-300 hover:bg-base-100"
                    >
                      {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <pre className="bg-neutral text-neutral-content p-6 rounded-2xl overflow-x-auto text-sm font-mono shadow-inner border border-white/5 min-h-[100px]">
                    <Terminal className="absolute top-3 left-3 w-4 h-4 opacity-20" />
                    <code>{currentGeneratedQuery}</code>
                  </pre>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Query Name (e.g. Recent Orders)"
                    className="input input-bordered input-sm flex-1 focus:input-success"
                    value={saveName}
                    onChange={(e) => setSaveName(e.target.value)}
                  />
                  <button 
                    onClick={saveQuery}
                    className="btn btn-success btn-sm gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {error && (
            <div className="alert alert-error text-xs rounded-lg shadow-md">
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
