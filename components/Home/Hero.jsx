import { Ionicons } from "@expo/vector-icons";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const Hero = ({ data }) => {
  const { setCreateTodoVisible, todos, setSelectedTodo, selectedTodo } = data;

  const DEFAULT_COLOR = "#87CEEB";

  const getFirstLetter = (title) => {
    if (!title) return "?";
    return title.charAt(0).toUpperCase();
  };

  const getTodoColor = (todo) => {
    if (!todo) return DEFAULT_COLOR;
    return todo.color || DEFAULT_COLOR;
  };

  return (
    <View className="pt-4">
      {/* Hero Section */}
      <View className="px-6 mb-2">
        <Text className="text-2xl font-bold text-stone-900">Welcome Back!</Text>
        <Text className="text-stone-500">
          Here&apos;s a quick overview of your tasks.
        </Text>
      </View>

      <View className="flex-row items-center px-4">
        {/* Add Button */}
        <TouchableOpacity
          activeOpacity={0.7}
          className="bg-amber-600 h-12 w-12 rounded-full items-center justify-center mr-3 shadow-sm"
          onPress={() => setCreateTodoVisible(true)}
        >
          <Ionicons name="add" size={28} color="white" />
        </TouchableOpacity>

        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          // Use contentContainerStyle for internal padding
          contentContainerStyle={{ paddingRight: 20 }}
        >
          {todos && Array.isArray(todos) && todos.length > 0 ? (
            todos
              .filter((todo) => todo && todo.id)
              .map((todo) => {
                const isSelected = selectedTodo?.id === todo.id;

                return (
                  <TouchableOpacity
                    key={todo.id}
                    onPress={() => setSelectedTodo(todo)}
                    activeOpacity={0.8}
                    className="mx-1.5 py-3" // Padding vertical allows the badge to not be clipped
                  >
                    <View
                      className="h-14 w-14 items-center justify-center relative"
                      style={{
                        borderRadius: 999,
                        backgroundColor: getTodoColor(todo),
                        // FIXED: Android friendly selection border
                        borderWidth: isSelected ? 3 : 0,
                        borderColor: isSelected ? "#d97706" : "transparent",
                      }}
                    >
                      <Text className="text-white font-bold text-lg">
                        {getFirstLetter(todo.title)}
                      </Text>

                      {/* Status Badge */}
                      <View
                        className={`w-5 h-5 rounded-full absolute -top-1 -right-1 items-center justify-center border-2 border-amber-50 ${
                          todo.isComplete ? "bg-emerald-500" : "bg-rose-500"
                        }`}
                      >
                        <Ionicons
                          name={todo.isComplete ? "checkmark" : "close"}
                          size={10}
                          color="white"
                        />
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })
          ) : (
            <View className="py-4">
              <Text className="text-stone-400 italic">No tasks yet.</Text>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
};

export default Hero;
