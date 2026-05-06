import { Todo } from "@/hocks/useTodos";
import { Ionicons } from "@expo/vector-icons";
import { Checkbox } from "expo-checkbox";
import { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface TodoDetailsProps {
  refresh: () => Promise<void>;
  selectedTodo: Todo | null;
  deleteTodo: (id: string) => Promise<{ success: boolean }>;
  updateTodo: (id: string, updates: Partial<Todo>) => Promise<void>;
  setSelectedTodo: (todo: Todo | null) => void;
}

const TodoDetails = ({ data }: { data: Partial<TodoDetailsProps> }) => {
  const { selectedTodo, setSelectedTodo, deleteTodo, updateTodo, refresh } =
    data;

  const [title, setTitle] = useState(selectedTodo?.title ?? "");
  const [description, setDescription] = useState(
    selectedTodo?.description ?? "",
  );
  const [isComplete, setIsComplete] = useState(
    selectedTodo?.isComplete ?? false,
  );
  const [titleFocused, setTitleFocused] = useState(false);
  const [descFocused, setDescFocused] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Update form values when selectedTodo changes
  useEffect(() => {
    if (selectedTodo) {
      setTitle(selectedTodo.title);
      setDescription(selectedTodo.description);
      setIsComplete(selectedTodo.isComplete);
    }
  }, [selectedTodo?.id]);

  const isDirty =
    title !== selectedTodo?.title ||
    description !== selectedTodo?.description ||
    isComplete !== selectedTodo?.isComplete;

  const handleDelete = async () => {
    console.log("Deleting todo with id:", selectedTodo?.id);

    try {
      await deleteTodo?.(selectedTodo?.id ?? "");
      await refresh?.();
      setSelectedTodo?.(null);
      Alert.alert("Success", "Task deleted successfully!");
    } catch (error) {
      Alert.alert("Error", "Failed to delete task. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const handleSave = async () => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      await updateTodo?.(selectedTodo?.id ?? "", {
        title: title.trim(),
        description: description.trim(),
        isComplete,
      });
      await refresh?.();
      Alert.alert("Success", "Task updated successfully!");
    } catch (error) {
      Alert.alert("Error", "Failed to update task. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleComplete = async () => {
    const next = !isComplete;
    setIsComplete(next);
    try {
      await updateTodo?.(selectedTodo?.id ?? "", { isComplete: next });
      await refresh?.();
      Alert.alert(
        "Success",
        next ? "Task marked as complete!" : "Task marked as incomplete!",
      );
    } catch (error) {
      Alert.alert("Error", "Failed to update task. Please try again.");
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-amber-50"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 48 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View className="px-6 pt-6 pb-4 flex-row justify-between items-start bg-gradient-to-b from-amber-50 to-transparent">
          <View className="flex-1 pr-4">
            <Text className="text-xs font-bold tracking-widest text-amber-600 font-mono mb-2 uppercase">
              📋 Task Details
            </Text>
            <Text
              className="text-3xl font-bold text-stone-900 tracking-tight"
              numberOfLines={2}
            >
              {selectedTodo?.title}
            </Text>
          </View>

          {/* Delete button */}
          <TouchableOpacity
            onPress={handleDelete}
            disabled={deleting}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-red-100 to-red-50 items-center justify-center mt-1 active:from-red-200 active:to-red-100"
          >
            <Ionicons
              name={deleting ? "hourglass-outline" : "trash-bin-outline"}
              size={20}
              color="#dc2626"
            />
          </TouchableOpacity>
        </View>

        {/* Status pill */}
        <View className="px-6 mb-5">
          <View
            className={`self-start flex-row items-center gap-x-1.5 px-3 py-1.5 rounded-full ${
              isComplete ? "bg-emerald-100" : "bg-amber-100"
            }`}
          >
            <View
              className={`w-2 h-2 rounded-full ${
                isComplete ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            <Text
              className={`text-xs font-bold tracking-wide font-mono ${
                isComplete ? "text-emerald-700" : "text-amber-700"
              }`}
            >
              {isComplete ? "COMPLETE" : "IN PROGRESS"}
            </Text>
          </View>
        </View>

        {/* Hairline */}
        <View className="h-px bg-stone-200 mx-6 mb-6" />

        {/* Form */}
        <View className="px-6 gap-y-5">
          {/* Title field */}
          <View className="gap-y-1.5">
            <Text className="text-xs font-bold tracking-widest text-stone-400 font-mono uppercase">
              Title
            </Text>
            <TextInput
              className={`bg-white border rounded-xl px-4 py-3 text-base text-stone-900 ${
                titleFocused ? "border-amber-500" : "border-stone-200"
              }`}
              value={title}
              onChangeText={setTitle}
              onFocus={() => setTitleFocused(true)}
              onBlur={() => setTitleFocused(false)}
              placeholder="Task title"
              placeholderTextColor="#a8a29e"
            />
          </View>

          {/* Description field */}
          <View className="gap-y-1.5">
            <Text className="text-xs font-bold tracking-widest text-stone-400 font-mono uppercase">
              Description
            </Text>
            <TextInput
              className={`bg-white border rounded-xl px-4 py-3 text-base text-stone-900 h-28 ${
                descFocused ? "border-amber-500" : "border-stone-200"
              }`}
              value={description}
              onChangeText={setDescription}
              onFocus={() => setDescFocused(true)}
              onBlur={() => setDescFocused(false)}
              placeholder="Add a description..."
              placeholderTextColor="#a8a29e"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Completion toggle */}
          <TouchableOpacity
            onPress={handleToggleComplete}
            activeOpacity={0.8}
            className="flex-row items-center justify-between bg-white border border-stone-200 rounded-xl px-4 py-3"
          >
            <View className="flex-1">
              <Text className="text-sm font-semibold text-stone-800">
                Mark as complete
              </Text>
              <Text className="text-xs text-stone-400 mt-0.5">
                {isComplete ? "This task is done ✓" : "Still in progress"}
              </Text>
            </View>
            <Checkbox
              value={isComplete}
              onValueChange={handleToggleComplete}
              color={isComplete ? "#d97706" : undefined}
              style={{ width: 22, height: 22, borderRadius: 6 }}
            />
          </TouchableOpacity>

          {/* Metadata */}
          {selectedTodo?.createdAt && (
            <View className="flex-row items-center gap-x-1.5">
              <Ionicons name="time-outline" size={13} color="#a8a29e" />
              <Text className="text-xs text-stone-400 font-mono">
                Created{" "}
                {new Date(selectedTodo.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </Text>
            </View>
          )}
        </View>

        {/* Save button — only visible when there are unsaved changes */}
        {isDirty && (
          <View className="px-6 pt-6">
            <TouchableOpacity
              onPress={handleSave}
              disabled={!title.trim() || saving}
              className={`py-4 rounded-2xl items-center shadow-md ${
                title.trim() && !saving
                  ? "bg-amber-600 shadow-amber-400/40"
                  : "bg-stone-300"
              }`}
            >
              <Text
                className={`font-bold text-base tracking-wide ${
                  title.trim() && !saving ? "text-white" : "text-stone-400"
                }`}
              >
                {saving ? "Saving…" : "Save Changes"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default TodoDetails;
