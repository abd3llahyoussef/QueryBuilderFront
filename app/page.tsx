'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Database, Sparkles, Code, Layout, ArrowRight, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] overflow-hidden bg-base-100">
      {/* Hero Section */}
      <section className="relative py-20 px-4 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-primary/10 to-transparent blur-3xl opacity-50 -z-10" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-30 -z-10 animate-pulse" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-30 -z-10 animate-pulse delay-1000" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20 mb-8 mt-4 animate-bounce">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Next Generation Data Querying</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-tight">
            Build Queries with <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">AI Precision.</span>
          </h1>

          <p className="text-xl md:text-2xl text-base-content/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            Generate SQL queries using natural language.
            Design your schema, select your fields, and let AI do the heavy lifting.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="btn btn-primary btn-lg px-12 rounded-2xl shadow-xl hover:shadow-primary/20 transition-all group">
              Get Started
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="https://github.com" className="btn btn-outline btn-lg px-12 rounded-2xl border-base-300 hover:bg-base-200 transition-all font-bold">
              <Globe className="w-5 h-5 mr-1" />
              Github Repo
            </Link>
          </div>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full max-w-6xl mx-auto px-4 pb-20">
          {[
            {
              icon: Database,
              title: "Schema Design",
              desc: "Create tables and define relationships with our intuitive visual builder.",
              color: "text-primary"
            },
            {
              icon: Code,
              title: "AI Generation",
              desc: "Convert simple English instructions into production-ready queries.",
              color: "text-secondary"
            },
            {
              icon: Layout,
              title: "Query Manager",
              desc: "Save, version, and organize your generated queries in an elegant dashboard.",
              color: "text-accent"
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * idx, duration: 0.5 }}
              className="card bg-base-200/50 backdrop-blur-sm border border-base-300 hover:border-primary/30 transition-all group hover:-translate-y-2"
            >
              <div className="card-body p-8 items-start text-left">
                <div className={`p-4 rounded-2xl bg-base-300 mb-4 group-hover:bg-primary transition-colors duration-300`}>
                  <feature.icon className={`w-6 h-6 ${feature.color} group-hover:text-primary-content`} />
                </div>
                <h3 className="card-title text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-base-content/60 leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded mt-auto">
        <aside>
          <div className="flex items-center gap-2 text-2xl font-black mb-4">
            <Database className="text-primary w-8 h-8" />
            <span>QueryBuilder</span>
          </div>
          <p className="font-bold opacity-70">
            Simplifying database interactions since 2026.
          </p>
          <p className="opacity-50 text-xs">Copyright © 2026 - All right reserved by QueryBuilder Industries Ltd</p>
        </aside>
      </footer>
    </div>
  );
}
