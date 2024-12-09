import { useState } from "react";
import { addAnswer } from "../services/answerService";
import { QuestionIdFunctionType } from "../types/functionTypes";
import { useAuth } from "../tool/AuthContext";
import { validateInput } from "../utils/validateInput";

/**
 * A hook to validate the entries in the new answer form
 * @param qid
 * @param handleAnswer
 */
export const useNewAnswer = (
  qid: string,
  handleAnswer: QuestionIdFunctionType
) => {
  const { user } = useAuth();
  const [text, setText] = useState<string>("");
  const [textErr, setTextErr] = useState<string>("");

  /**
   * Handles the post request for adding a new answer
   * @returns void
   */
  const postAnswer = async () => {
    let isValid = true;
    isValid =
      validateInput(
        user,
        setTextErr,
        "You must be logged in to submit a new comment"
      ) === false
        ? false
        : isValid;
    isValid =
      validateInput(text, setTextErr, "Answer text cannot be empty") === false
        ? false
        : isValid;

    if (!isValid) {
      return;
    }

    const answer = {
      text: text,
      ans_by: user?.username as string,
      ans_date_time: new Date(),
    };

    const res = await addAnswer(user?._id as string, qid, answer);
    if (res && res._id) {
      handleAnswer(qid);
    }
  };

  return {
    text,
    setText,
    textErr,
    postAnswer,
  };
};
