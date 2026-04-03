"use client";

import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/src/hooks/redux";
import {
  setTables,
  setTableLoading,
  setTableError,
  Table,
  Field,
} from "@/src/store/tableSlice";
import axiosInstance from "@/src/api/axiosInstance";
import { useRouter } from "next/navigation";
import CreateTableModal from "@/src/components/tables/CreateTableModal";
import CreateFieldModal from "@/src/components/fields/CreateFieldModal";
import TableCard from "@/src/components/tables/TableCard";
import QueryBuilder from "@/src/components/query/QueryBuilder";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Layers,
  ChevronRight,
  Database,
  Terminal,
  Search,
} from "lucide-react";

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { tables, isLoading, error } = useAppSelector((state) => state.table);
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const [isCreateTableModalOpen, setCreateTableModalOpen] = useState(false);
  const [isCreateFieldModalOpen, setCreateFieldModalOpen] = useState(false);
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);
  const [activeTableId, setActiveTableId] = useState<number | null>(null);
  const [selectedFieldIds, setSelectedFieldIds] = useState<number[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    const fetchTables = async () => {
      dispatch(setTableLoading(true));
      try {
        const response = await axiosInstance.post("/tables/getAll", { user_id: user?.id });
        dispatch(setTables(response.data as Table[]));
      } catch (err: unknown) {
        dispatch(
          setTableError(
            err instanceof Error ? err.message : "Failed to fetch tables.",
          ),
        );
      } finally {
        dispatch(setTableLoading(false));
      }
    };

    fetchTables();
  }, [isAuthenticated, router, dispatch]);

  const toggleFieldSelection = (field: Field) => {
    setSelectedFieldIds((prev) =>
      prev.includes(field.id)
        ? prev.filter((id) => id !== field.id)
        : [...prev, field.id],
    );
  };

  const getSelectedTables = () => {
    const selectedTableIds = new Set(
      tables.flatMap(t => t.fields || [])
            .filter(f => selectedFieldIds.includes(f.id))
            .map(f => f.table_id)
    );
    return tables.filter(t => selectedTableIds.has(t.id));
  };

  const getSelectedFields = () => {
    return tables.flatMap(t => (t.fields || [])).filter(f => selectedFieldIds.includes(f.id));
  };

  if (!isAuthenticated) return null;

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-base-100">
      {/* Tables Sidebar */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-80 border-r border-base-300 flex flex-col bg-base-200/30 overflow-hidden"
      >
        <div className="p-6 border-b border-base-300">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary" />
              Your Tables
            </h2>
            <button
              onClick={() => setCreateTableModalOpen(true)}
              className="btn btn-primary btn-sm btn-circle shadow-lg hover:rotate-90 transition-transform"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 bg-base-100 rounded-xl border border-base-300 shadow-inner">
            <Search className="w-4 h-4 opacity-30" />
            <input
              type="text"
              placeholder="Filter tables..."
              className="bg-transparent text-xs w-full focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-4">
          <AnimatePresence>
            {isLoading ? (
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="skeleton h-32 w-full rounded-2xl"
                  ></div>
                ))}
              </div>
            ) : tables.length > 0 ? (
              tables.map((table) => (
                <TableCard
                  key={table.id}
                  table={table}
                  onAddField={(id) => {
                    setSelectedTableId(id);
                    setCreateFieldModalOpen(true);
                  }}
                  onSelectField={toggleFieldSelection}
                  selectedFields={selectedFieldIds}
                />
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-40 text-base-content/40 text-center px-4">
                <Database className="w-12 h-12 mb-2 opacity-20" />
                <p className="text-sm font-medium">No tables found</p>
                <p className="text-xs">
                  Create your first table to begin building queries
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Main Content Area */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 p-8 overflow-y-auto custom-scrollbar flex flex-col gap-8"
      >
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">
              Welcome back,{" "}
              <span className="text-primary">{user?.username}</span>
            </h1>
            <p className="text-base-content/70 max-w-lg">
              Design your data structure and let AI handle the query complexity.
              Select a table and fields to start.
            </p>
          </div>

          <div className="stats shadow-xl border border-base-300 bg-base-100 rounded-3xl">
            <div className="stat">
              <div className="stat-title text-xs font-bold uppercase text-base-content/50">
                Active Tables
              </div>
              <div className="stat-value text-primary">{tables.length}</div>
            </div>
            <div className="stat">
              <div className="stat-title text-xs font-bold uppercase text-base-content/50">
                Total Fields
              </div>
              <div className="stat-value text-secondary">
                {tables.reduce((acc, t) => acc + (t.fields?.length || 0), 0)}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 flex-1">
          {/* Query Preview Section */}
          <div className="xl:col-span-8 flex flex-col">
            <QueryBuilder
              selectedTables={getSelectedTables()}
              selectedFields={getSelectedFields()}
            />
          </div>

          {/* Quick Actions / Tips */}
          <div className="xl:col-span-4 flex flex-col gap-6">
            <div className="card bg-primary text-primary-content shadow-xl">
              <div className="card-body p-6">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Terminal className="w-5 h-5" />
                  Quick Tip
                </h3>
                <p className="text-sm opacity-90 mt-2 leading-relaxed">
                  You can specify complex logic in the instructions like Join
                  with orders and filter by status paid .
                </p>
              </div>
            </div>

            <div className="card bg-base-200 border border-base-300 shadow-lg">
              <div className="card-body p-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-base-content/50 mb-4">
                  Selection Context
                </h3>
                {getSelectedTables().length > 0 ? (
                  <div className="space-y-4">
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-bold">Selected Tables:</span>
                      <div className="flex flex-wrap gap-1">
                        {getSelectedTables().map(t => (
                          <span key={t.id} className="badge badge-primary font-mono">{t.name}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-bold">Target Fields:</span>
                      <div className="flex flex-wrap gap-1">
                        {getSelectedFields().length > 0 ? (
                          getSelectedFields().map((f) => (
                            <span
                              key={f.id}
                              className="badge badge-sm badge-secondary"
                            >
                              {f.name} ({tables.find(t => t.id === f.table_id)?.name})
                            </span>
                          ))
                        ) : (
                          <span className="text-xs opacity-50 italic">
                            No fields selected (all fields if one table)
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedFieldIds([]);
                      }}
                      className="btn btn-xs btn-ghost btn-outline mt-2"
                    >
                      Clear Selection
                    </button>
                  </div>
                ) : (
                  <div className="bg-base-300/50 rounded-xl p-6 text-center border border-dashed border-base-content/20">
                    <ChevronRight className="w-5 h-5 mx-auto mb-2 opacity-30" />
                    <p className="text-xs opacity-60">
                      Select fields from the sidebar to begin
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <CreateTableModal
        isOpen={isCreateTableModalOpen}
        onClose={() => setCreateTableModalOpen(false)}
      />

      <CreateFieldModal
        isOpen={isCreateFieldModalOpen}
        onClose={() => setCreateFieldModalOpen(false)}
        tableId={selectedTableId}
      />
    </div>
  );
}
