import { Checkbox } from "expo-checkbox";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface CreateTodoProps {
  isCreateTodoVisible: boolean;
  setCreateTodoVisible: (val: boolean) => void;
  addTodo: (
    title: string,
    description: string,
    isComplete: boolean,
  ) => Promise<unknown>;
  refresh: () => Promise<void>;
}

const CreateTodo = ({ data }: { data: CreateTodoProps }) => {
  const { isCreateTodoVisible, setCreateTodoVisible } = data;
  const { addTodo, refresh } = data;

  const [isChecked, setChecked] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [titleFocused, setTitleFocused] = useState(false);
  const [descFocused, setDescFocused] = useState(false);
  const [saving, setSaving] = useState(false);

  const reset = () => {
    setTitle("");
    setDescription("");
    setChecked(false);
    setTitleFocused(false);
    setDescFocused(false);
  };

  const handleClose = () => {
    reset();
    setCreateTodoVisible(false);
  };

  const handleCreate = async () => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      await addTodo(title.trim(), description.trim(), isChecked);
      await refresh();
      handleClose();
      setTimeout(() => {
        Alert.alert("Success", "Task created successfully!");
      }, 300);
    } catch (error) {
      Alert.alert("Error", "Failed to create task. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent
      visible={isCreateTodoVisible}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        className="flex-1 justify-end"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Backdrop */}
        <Pressable
          className="absolute inset-0 bg-stone-950/60"
          onPress={handleClose}
        />

        {/* Sheet */}
        <View className="bg-amber-50 rounded-t-3xl pb-10 shadow-2xl">
          {/* Handle */}
          <View className="w-10 h-1 bg-stone-300 rounded-full self-center mt-3 mb-1" />

          {/* Header */}
          <View className="flex-row justify-between items-start px-6 pt-5 pb-4">
            <View>
              <Text className="text-xs font-bold tracking-widest text-amber-600 mb-1 font-mono">
                NEW TASK
              </Text>
              <Text className="text-2xl font-bold text-stone-900 tracking-tight">
                Create Todo
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleClose}
              className="w-9 h-9 rounded-full bg-stone-200 items-center justify-center mt-1"
            >
              <Text className="text-stone-500 text-sm font-semibold">✕</Text>
            </TouchableOpacity>
          </View>

          {/* Hairline */}
          <View className="h-px bg-stone-200 mx-6 mb-5" />

          {/* Form */}
          <View className="px-6 gap-y-4">
            {/* Title */}
            <View className="gap-y-1.5">
              <Text className="text-xs font-bold tracking-widest text-stone-400 font-mono uppercase">
                Title
              </Text>
              <TextInput
                className={`bg-white border rounded-xl px-4 py-3 text-base text-stone-900 ${
                  titleFocused
                    ? "border-amber-500 bg-amber-50/60"
                    : "border-stone-200"
                }`}
                placeholder="What needs to be done?"
                placeholderTextColor="#a8a29e"
                value={title}
                onChangeText={setTitle}
                onFocus={() => setTitleFocused(true)}
                onBlur={() => setTitleFocused(false)}
              />
            </View>

            {/* Description */}
            <View className="gap-y-1.5">
              <Text className="text-xs font-bold tracking-widest text-stone-400 font-mono uppercase">
                Description
              </Text>
              <TextInput
                className={`bg-white border rounded-xl px-4 py-3 text-base text-stone-900 h-20 ${
                  descFocused
                    ? "border-amber-500 bg-amber-50/60"
                    : "border-stone-200"
                }`}
                placeholder="Add some context..."
                placeholderTextColor="#a8a29e"
                value={description}
                onChangeText={setDescription}
                onFocus={() => setDescFocused(true)}
                onBlur={() => setDescFocused(false)}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            {/* Completion toggle */}
            <View className="flex-row items-center justify-between bg-white border border-stone-200 rounded-xl px-4 py-3">
              <View className="flex-1">
                <Text className="text-sm font-semibold text-stone-800">
                  Mark as complete
                </Text>
                <Text className="text-xs text-stone-400 mt-0.5">
                  {isChecked ? "Done ✓" : "Still in progress"}
                </Text>
              </View>
              <Checkbox
                value={isChecked}
                onValueChange={setChecked}
                color={isChecked ? "#d97706" : undefined}
                style={{ width: 22, height: 22, borderRadius: 6 }}
              />
            </View>
          </View>

          {/* Actions */}
          <View className="flex-row gap-x-3 px-6 pt-6">
            <TouchableOpacity
              onPress={handleClose}
              className="flex-1 py-3.5 rounded-2xl bg-stone-200 items-center"
            >
              <Text className="text-stone-600 font-semibold text-base">
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleCreate}
              disabled={!title.trim() || saving}
              className={`flex-[2] py-3.5 rounded-2xl items-center shadow-md ${
                title.trim() && !saving
                  ? "bg-amber-600 shadow-amber-400/40"
                  : "bg-stone-300 shadow-none"
              }`}
            >
              <Text
                className={`font-bold text-base tracking-wide ${
                  title.trim() && !saving ? "text-white" : "text-stone-400"
                }`}
              >
                {saving ? "Saving…" : "Create Task"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default CreateTodo;
