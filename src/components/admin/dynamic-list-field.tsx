"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";

interface DynamicListFieldProps {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}

export function DynamicListField({ label, items, onChange, placeholder = "Add item..." }: DynamicListFieldProps) {
  const [inputValue, setInputValue] = useState("");

  function handleAdd() {
    if (!inputValue.trim()) return;
    onChange([...items, inputValue.trim()]);
    setInputValue("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  }

  function handleRemove(index: number) {
    const newItems = [...items];
    newItems.splice(index, 1);
    onChange(newItems);
  }

  return (
    <div className="space-y-3">
      <label className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
        {label}
      </label>

      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full flex-1 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="flex flex-shrink-0 items-center justify-center rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(49,103,91,0.18)] transition-colors hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {items.length > 0 && (
        <ul className="grid gap-2 pt-1">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex items-start justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 shadow-sm"
            >
              <span className="break-words leading-relaxed">{item}</span>
              <button
                type="button"
                onClick={() => handleRemove(i)}
                className="mt-0.5 rounded-full p-1 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
