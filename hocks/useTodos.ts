import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

export interface Todo {
  id: string;
  title: string;
  description: string;
  isComplete: boolean;
  createdAt: string;
  color: string;
}

const STORAGE_KEY = "app:todos";

const COLORS = [
  "#FFB6C1",
  "#87CEEB",
  "#98FB98",
  "#FFD700",
  "#FFA07A",
  "#20B2AA",
  "#DDA0DD",
  "#FF1493",
  "#00CED1",
  "#FF6347",
  "#3CB371",
  "#FFB347",
];

const getRandomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  // Persist whenever todos change
  const persist = useCallback(async (next: Todo[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.error("Failed to save todos:", e);
    }
  }, []);

  // Load todos from device storage on mount
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          let loadedTodos = JSON.parse(raw);
          // Migrate old todos without color
          loadedTodos = loadedTodos.map((todo: any) => ({
            ...todo,
            color: todo.color || getRandomColor(),
          }));
          setTodos(loadedTodos);
          // Save migrated todos
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(loadedTodos));
        }
      } catch (e) {
        console.error("Failed to load todos:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const addTodo = useCallback(
    async (title: string, description: string, isComplete: boolean) => {
      const newTodo: Todo = {
        id: Date.now().toString(),
        title,
        description,
        isComplete,
        createdAt: new Date().toISOString(),
        color: getRandomColor(),
      };
      const next = [newTodo, ...todos];
      setTodos(next);
      await persist(next);
      return newTodo;
    },
    [todos, persist],
  );

  const updateTodo = useCallback(
    async (id: string, updates: Partial<Todo>) => {
      const next = todos.map((t) => (t.id === id ? { ...t, ...updates } : t));
      setTodos(next);
      await persist(next);
    },
    [todos, persist],
  );

  const toggleTodo = useCallback(
    async (id: string) => {
      const next = todos.map((t) =>
        t.id === id ? { ...t, isComplete: !t.isComplete } : t,
      );
      setTodos(next);
      await persist(next);
    },
    [todos, persist],
  );

  const deleteTodo = useCallback(
    async (id: string) => {
      const next = todos.filter((t) => t.id !== id);
      setTodos(next);
      await persist(next);
      return { success: true };
    },
    [todos, persist],
  );

  const clearAll = useCallback(async () => {
    setTodos([]);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) setTodos(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to refresh todos:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const getTodoById = useCallback(
    (id: string) => {
      return todos.find((t) => t.id === id);
    },
    [todos],
  );

  return {
    todos,
    loading,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearAll,
    refresh,
    updateTodo,
    getTodoById,
  };
}
