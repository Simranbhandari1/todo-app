'use client';

import { useState } from 'react';

interface Todo {
  id: number;
  text: string;
}

export default function Todo() {
  const [add, setAdd] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);

  function addFun() {
    if (!add.trim()) return; // (empty string)is considered: falsey value

    const newTodo = {
      id: Date.now(),
      text: add,
    };

    setTodos([...todos, newTodo]);
    setAdd('');
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Todo App
        </h1>

        {/* Input Section */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Add a task..."
            value={add}
            onChange={(e) => setAdd(e.target.value)}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
          />

          <button
            onClick={addFun}
            className="bg-black text-white px-5 py-3 rounded-xl hover:bg-gray-800 transition"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        {Array.isArray(todos) && todos.length > 0 && (
          <ul className="space-y-3">
            {todos.map((todo) => {
              return (
                <li
                  key={todo.id}
                  className="bg-gray-100 px-4 py-3 rounded-xl flex items-center justify-between shadow-sm"
                >
                  <span className="text-gray-800">{todo.text}</span>

                  <span className="text-xs text-gray-400">#{todo.id}</span>
                </li>
              );
            })}
          </ul>
        )}
        {/* Conditional Rendering */}
        {todos.length === 0 && (
          <p className="text-center text-gray-500 mt-6">No tasks added yet.</p>
        )}
      </div>
    </div>
  );
}
