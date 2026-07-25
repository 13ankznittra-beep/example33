"use client";

import React, { useState, useMemo } from "react";

// Mock types matching the schema
interface Category {
  id: number;
  name: string;
  color: string; // Add color for UI highlights
  bgClass: string;
  textClass: string;
  borderClass: string;
}

interface Todo {
  id: number;
  name: string;
  completed: boolean;
  categoryId: number;
  createdAt: Date;
}

const INITIAL_CATEGORIES: Category[] = [
  { 
    id: 1, 
    name: "Work", 
    color: "#6366f1", 
    bgClass: "bg-indigo-500/10", 
    textClass: "text-indigo-400",
    borderClass: "border-indigo-500/20"
  },
  { 
    id: 2, 
    name: "Personal", 
    color: "#10b981", 
    bgClass: "bg-emerald-500/10", 
    textClass: "text-emerald-400",
    borderClass: "border-emerald-500/20"
  },
  { 
    id: 3, 
    name: "Shopping", 
    color: "#f59e0b", 
    bgClass: "bg-amber-500/10", 
    textClass: "text-amber-400",
    borderClass: "border-amber-500/20"
  },
  { 
    id: 4, 
    name: "Health", 
    color: "#f43f5e", 
    bgClass: "bg-rose-500/10", 
    textClass: "text-rose-400",
    borderClass: "border-rose-500/20"
  },
];

const INITIAL_TODOS: Todo[] = [
  { id: 1, name: "Design the system architecture & database schema", completed: true, categoryId: 1, createdAt: new Date() },
  { id: 2, name: "Prepare slides for sprint review presentation", completed: false, categoryId: 1, createdAt: new Date() },
  { id: 3, name: "Buy fresh organic vegetables & fruits", completed: false, categoryId: 3, createdAt: new Date() },
  { id: 4, name: "Evening running session (5 km target)", completed: true, categoryId: 4, createdAt: new Date() },
  { id: 5, name: "Call dental clinic to confirm appointment", completed: false, categoryId: 2, createdAt: new Date() },
];

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(INITIAL_TODOS);
  const [categories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Form states
  const [newTodoName, setNewTodoName] = useState("");
  const [newTodoCategoryId, setNewTodoCategoryId] = useState<number>(1);

  // Compute statistics
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const pending = total - completed;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, percentage };
  }, [todos]);

  // Compute categories with item counts
  const categoriesWithCount = useMemo(() => {
    return categories.map((cat) => {
      const count = todos.filter((t) => t.categoryId === cat.id).length;
      const completedCount = todos.filter((t) => t.categoryId === cat.id && t.completed).length;
      return { ...cat, count, completedCount };
    });
  }, [categories, todos]);

  // Filtered todos
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesCategory = selectedCategoryId === null || todo.categoryId === selectedCategoryId;
      const matchesSearch = todo.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [todos, selectedCategoryId, searchQuery]);

  // Actions handlers
  const handleToggleComplete = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  };

  const handleDeleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoName.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      name: newTodoName.trim(),
      completed: false,
      categoryId: newTodoCategoryId,
      createdAt: new Date(),
    };

    setTodos((prev) => [newTodo, ...prev]);
    setNewTodoName("");
    setIsAddOpen(false);
  };

  return (
    <div className="bg-[#0b0f19] min-h-screen text-slate-100 flex items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden font-sans">
      {/* Dynamic Background Glowing Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-indigo-600/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-purple-600/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Glassmorphic Container */}
      <div className="w-full max-w-5xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px] relative z-10">
        
        {/* SIDEBAR: Stats & Categories */}
        <div className="w-full md:w-80 bg-slate-950/40 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-slate-855 border-slate-800/60 flex flex-col justify-between gap-8">
          
          <div className="flex flex-col gap-8">
            {/* Header / Brand Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  TaskFlow
                </h1>
                <p className="text-xs text-slate-400 font-medium">Simplify your day</p>
              </div>
            </div>

            {/* Statistics Section */}
            <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-200">Completion</span>
                <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                  {stats.percentage}%
                </span>
              </div>
              
              {/* Custom Progress Bar */}
              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800/50">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${stats.percentage}%` }}
                />
              </div>

              {/* Counts Grid */}
              <div className="grid grid-cols-3 gap-2 text-center mt-1">
                <div className="bg-slate-950/40 p-2 rounded-xl border border-slate-850">
                  <div className="text-lg font-bold text-slate-200">{stats.total}</div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Total</div>
                </div>
                <div className="bg-slate-950/40 p-2 rounded-xl border border-slate-850">
                  <div className="text-lg font-bold text-emerald-400">{stats.completed}</div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Done</div>
                </div>
                <div className="bg-slate-950/40 p-2 rounded-xl border border-slate-850">
                  <div className="text-lg font-bold text-amber-400">{stats.pending}</div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Pending</div>
                </div>
              </div>
            </div>

            {/* Categories filter list */}
            <div className="flex flex-col gap-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
                Categories
              </h2>
              <div className="flex flex-row md:flex-col gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
                <button
                  onClick={() => setSelectedCategoryId(null)}
                  className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 shrink-0 ${
                    selectedCategoryId === null
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                      : "bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${selectedCategoryId === null ? "bg-white" : "bg-slate-400"}`} />
                    All Tasks
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-md ${selectedCategoryId === null ? "bg-indigo-700 text-indigo-100" : "bg-slate-800 text-slate-400"}`}>
                    {todos.length}
                  </span>
                </button>

                {categoriesWithCount.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategoryId(cat.id)}
                    className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 shrink-0 ${
                      selectedCategoryId === cat.id
                        ? "bg-slate-800 text-white border border-slate-700/80 shadow-sm"
                        : "bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                      {cat.name}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-md ${
                      selectedCategoryId === cat.id 
                        ? `${cat.bgClass} ${cat.textClass}` 
                        : "bg-slate-800 text-slate-400"
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer info in sidebar */}
          <div className="hidden md:block border-t border-slate-800/60 pt-4 text-xs text-slate-500 font-medium">
            <p>TaskFlow Mock UI v1.0</p>
            <p className="mt-1">Using React 19 & Tailwind 4</p>
          </div>
        </div>

        {/* MAIN SECTION: Header, Filters, Todo List, Add New Modal/Panel */}
        <div className="flex-1 p-6 sm:p-8 flex flex-col gap-6">
          
          {/* Main Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                {selectedCategoryId === null 
                  ? "All Checklist Tasks" 
                  : `${categories.find(c => c.id === selectedCategoryId)?.name} Tasks`}
              </h2>
              <p className="text-sm text-slate-400">
                Manage and track your goals dynamically.
              </p>
            </div>

            {/* "Add New Task" Action Button */}
            <button
              onClick={() => setIsAddOpen(true)}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg hover:shadow-indigo-500/20 active:scale-98 transition-all duration-200 cursor-pointer shrink-0"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Add New Task</span>
            </button>
          </div>

          {/* Search bar and Filters */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search task title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950/50 border border-slate-800/80 hover:border-slate-700/80 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* ADD TASK PANEL: Slide down form */}
          {isAddOpen && (
            <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 shadow-inner transition-all duration-300 animate-fadeIn">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold tracking-wide uppercase text-indigo-400">
                  New Task details
                </h3>
                <button 
                  onClick={() => setIsAddOpen(false)}
                  className="text-slate-400 hover:text-slate-200 p-1"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleAddTodo} className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="What needs to be done?"
                      value={newTodoName}
                      onChange={(e) => setNewTodoName(e.target.value)}
                      className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all"
                      autoFocus
                    />
                  </div>

                  <div className="w-full sm:w-48">
                    <select
                      value={newTodoCategoryId}
                      onChange={(e) => setNewTodoCategoryId(Number(e.target.value))}
                      className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsAddOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white rounded-lg hover:bg-slate-850 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg shadow shadow-indigo-600/20 active:scale-98 transition-all cursor-pointer"
                  >
                    Save Task
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* LIST OF TODOS */}
          <div className="flex-1 flex flex-col gap-2.5 overflow-y-auto max-h-[380px] pr-1 scrollbar-thin">
            {filteredTodos.length > 0 ? (
              filteredTodos.map((todo) => {
                const category = categories.find((c) => c.id === todo.categoryId) || categories[0];
                return (
                  <div
                    key={todo.id}
                    className={`group flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${
                      todo.completed
                        ? "bg-slate-950/20 border-slate-900/50 opacity-60"
                        : "bg-slate-950/40 border-slate-800/60 hover:border-slate-700/80 hover:translate-x-1 hover:shadow-md hover:shadow-indigo-500/5"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 flex-1 min-w-0">
                      {/* Interactive checkbox */}
                      <button
                        onClick={() => handleToggleComplete(todo.id)}
                        className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all shrink-0 cursor-pointer ${
                          todo.completed
                            ? "bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/10"
                            : "border-slate-700 hover:border-indigo-500/80 bg-slate-900"
                        }`}
                      >
                        {todo.completed && (
                          <svg className="w-4 h-4 animate-scaleIn" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>

                      {/* Todo title */}
                      <span
                        onClick={() => handleToggleComplete(todo.id)}
                        className={`text-sm font-medium break-all select-none cursor-pointer flex-1 min-w-0 ${
                          todo.completed ? "text-slate-500 line-through" : "text-slate-200"
                        }`}
                      >
                        {todo.name}
                      </span>
                    </div>

                    {/* Meta info & Action Buttons */}
                    <div className="flex items-center gap-3 shrink-0 ml-4">
                      {/* Category Badge */}
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${category.bgClass} ${category.textClass} ${category.borderClass}`}>
                        {category.name}
                      </span>

                      {/* Delete task button */}
                      <button
                        onClick={() => handleDeleteTodo(todo.id)}
                        className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-500/10 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 cursor-pointer"
                        title="Delete Task"
                      >
                        <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              // Empty State
              <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed border-slate-800/80 rounded-2xl bg-slate-950/20 text-center">
                <div className="w-14 h-14 bg-slate-900 rounded-full flex items-center justify-center border border-slate-800 mb-4 text-slate-500">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-slate-300">No tasks found</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-[280px]">
                  {searchQuery 
                    ? "Try clearing your search query or selecting a different category filter." 
                    : "Add a task or goals using the button above to get started!"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
