import CreateTodo from "@/components/common/CreateTodo";
import Hero from "@/components/Home/Hero";
import TodoDetails from "@/components/Home/TodoDetails";
import { useTodos } from "@/hocks/useTodos";
import { useRootNavigationState } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const rootNavigationState = useRootNavigationState();

  const [isCreateTodoVisible, setCreateTodoVisible] = useState(false);
  const { todos, addTodo, refresh, deleteTodo, updateTodo, getTodoById } =
    useTodos();
  const [selectedTodo, setSelectedTodo] = useState<(typeof todos)[0] | null>(
    null,
  );

  // Set first todo as selected by default when todos load
  useEffect(() => {
    if (todos && todos.length > 0 && !selectedTodo) {
      setSelectedTodo(todos[0]);
    } else if (todos && todos.length === 0) {
      setSelectedTodo(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todos.length]);

  if (!rootNavigationState?.key) return null;

  return (
    <SafeAreaView className="flex-1 bg-amber-50" edges={["top"]}>
      <View style={{ flex: 1 }}>
        <Hero
          data={{
            isCreateTodoVisible,
            setCreateTodoVisible,
            todos: todos || [],
            deleteTodo,
            setSelectedTodo,
            selectedTodo,
            getTodoById,
          }}
        />
        {/* show create todo on a modal */}
        {isCreateTodoVisible && (
          <CreateTodo
            data={{
              isCreateTodoVisible,
              setCreateTodoVisible,
              addTodo,
              refresh,
            }}
          />
        )}

        {selectedTodo ? (
          <TodoDetails
            data={{
              selectedTodo,
              setSelectedTodo,
              deleteTodo,
              updateTodo,
              refresh,
            }}
          />
        ) : (
          <View className="flex-1 items-center justify-center bg-amber-50">
            <Text className="text-stone-400 text-base font-semibold">
              Select a task to view details
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
