import { Question } from "../types/entityTypes";
import { useState } from "react";
import { useAuth } from "../tool/AuthContext";
import { editUserQuestion } from "../services/userService";

/**
 * A hook that handles the form state and operations for editing a question
 * @param question A question object to use for editing
 * @returns An object containing all form state values, their setters, and handler functions
 */
export const useEditQuestion = (
  question: Question,
  returnToProfile: () => void
) => {
  const { user } = useAuth();
  const [title, setTitle] = useState<string>(question.title);
  const [text, setText] = useState<string>(question.text);
  const [titleErr, setTitleErr] = useState<string>("");
  const [textErr, setTextErr] = useState<string>("");

  /**
   * Handles the edit request for a question
   * @returns void
   */
  const handleEditQuestion = async () => {
    let isValid = true;

    if (!user) {
      throw new Error("Authenticated user required for operation");
    }

    if (!title) {
        setTitleErr("Title text is required");
        isValid = false;
    } else {
        setTitleErr("");
    }

    if (!text) {
        setTextErr("Body text is required");
        isValid = false;
    } else {
        setTextErr("");
    }

    if (!isValid) {
        return
    }

    try {
      const questionResponse = await editUserQuestion(
        title,
        text,
        question._id as string,
        user._id as string
      );
      
      if (questionResponse.success) {
        returnToProfile();
      } else {
        setTitleErr("Server error during update... Try again.");
      }
    } catch {
      console.error("Error editing question");
    }
  };

  return {
    title,
    setTitle,
    text,
    setText,
    titleErr,
    setTitleErr,
    textErr,
    setTextErr,
    handleEditQuestion,
  };
};
