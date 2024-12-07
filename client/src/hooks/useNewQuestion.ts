import { useState } from "react";
import { addQuestion } from "../services/questionService";
import { VoidFunctionType } from "../types/functionTypes";
import { useAuth } from "../tool/AuthContext";

/**
 * A hook to validate the entries in the new question form
 * @param handleQuestions a function to render the questions 
 * including the new one
 */
export const useNewQuestion = (handleQuestions: VoidFunctionType) => {
  const { user } = useAuth();
  const [title, setTitle] = useState<string>("");
  const [text, setText] = useState<string>("");
  const [tag, setTag] = useState<string>("");
  const [titleErr, setTitleErr] = useState<string>("");
  const [textErr, setTextErr] = useState<string>("");
  const [tagErr, setTagErr] = useState<string>("");
  const [isValid, setIsValid] = useState<boolean>(true);

  const postQuestion = async () => {

    if (!user) {
      setTagErr("You must be logged in to submit a new question.");
      setIsValid(false);
    }

    if (!title) {
      setTitleErr("Title cannot be empty");
      setIsValid(false);
    } else if (title.length > 100) {
      setTitleErr("Title cannot be more than 100 characters");
      setIsValid(false);
    }

    if (!text) {
      setTextErr("Question text cannot be empty");
      setIsValid(false);
    }

    const tags = tag.split(" ").filter((tag) => tag.trim() !== "");
    if (tags.length === 0) {
      setTagErr("Should have at least 1 tag");
      setIsValid(false);
    } else if (tags.length > 5) {
      setTagErr("Cannot have more than 5 tags");
      setIsValid(false);
    }

    for (const tag of tags) {
      if (tag.length > 20) {
        setTagErr("New tag length cannot be more than 20");
        setIsValid(false);
        break;
      }
    }

    const tagObjects = tags.map((tag) => ({ name: tag }));

    if (!isValid) {
      return;
    }

    const question = {
      title: title,
      text: text,
      tags: tagObjects,
      asked_by: user?.username as string,
      ask_date_time: new Date(),
    };

    const res = await addQuestion(question, user?._id as string);
    if (res && res._id) {
      handleQuestions();
    }
  };

  return {
    title,
    setTitle,
    text,
    setText,
    tag,
    setTag,
    titleErr,
    textErr,
    tagErr,
    postQuestion,
  };
};
