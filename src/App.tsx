import { useState, useEffect } from 'react';
import axios from 'axios';

interface Todo {
  _id: string; 
  title: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [token, setToken] = useState<string | null>(null);

  const BASE_URL = 'https://todo-backend-sc1c.onrender.com/api'; 

  // 1️⃣ تسجيل دخول تلقائي عند فتح التطبيق لجلب توكين جديد وعمل صلاحية مباشرة
  useEffect(() => {
    const authenticate = async () => {
      try {
        const res = await axios.post(`${BASE_URL}/auth/register`, {
          name: "Ali Arafa",
          email: `ali_${Date.now()}@example.com`,
          password: "Password123"
        });
        
        const authToken = res.data.data.token;
        setToken(authToken);
        fetchTodos(authToken);
      } catch (error) {
        console.error("خطأ في تسجيل الدخول التلقائي:", error);
      }
    };

    authenticate();
  }, []);

  // 2️⃣ جلب المهام باستخدام التوكين الجديد
  const fetchTodos = async (authToken: string) => {
    try {
      const response = await axios.get(`${BASE_URL}/todos`, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      setTodos(response.data.data || []); 
    } catch (error) {
      console.error("مشكلة في جلب المهام:", error);
    }
  };

  // 3️⃣ إضافة مهمة جديدة
  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim() || !token) return;

    try {
      const response = await axios.post(
        `${BASE_URL}/todos`, 
        { title: newTodo },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data && response.data.data) {
        setTodos([...todos, response.data.data]);
      }
      setNewTodo('');
    } catch (error) {
      console.error("مش عارف أضيف المهمة:", error);
    }
  };

  // 4️⃣ حذف مهمة
  const deleteTodo = async (id: string) => {
    if (!token) return;

    try {
      await axios.delete(`${BASE_URL}/todos/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (error) {
      console.error("مش عارف أمسح المهمة:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-md bg-slate-800 rounded-lg shadow-xl p-6 mt-10">
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-400">📋 Todo App</h1>
        
        <form onSubmit={addTodo} className="flex gap-2 mb-6">
          <input
            type="text"
            className="flex-1 bg-slate-700 text-white rounded px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 text-right"
            placeholder="أضف مهمة جديدة..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <button type="submit" className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded font-bold transition">
            إضافة
          </button>
        </form>

        <ul className="space-y-3">
          {todos && todos.map((todo) => (
            <li key={todo._id} className="flex justify-between items-center bg-slate-700 p-3 rounded hover:bg-slate-600 transition">
              <button 
                onClick={() => deleteTodo(todo._id)} 
                className="text-red-400 hover:text-red-500 font-semibold bg-red-500/10 hover:bg-red-500/20 px-3 py-1 rounded text-sm transition"
              >
                حذف
              </button>
              <span className="text-lg text-right flex-1 pr-3">{todo.title}</span>
            </li>
          ))}
          {(!todos || todos.length === 0) && (
            <p className="text-center text-gray-400 mt-4">لا توجد مهام حالياً. أضف مهمتك الأولى! 🚀</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;