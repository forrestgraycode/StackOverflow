import { useState } from "react";
import { addComment } from "../services/commentService";
import { QuestionIdFunctionType } from "../types/functionTypes";
import { useAuth } from "../tool/AuthContext";
import { validateInput } from "../utils/validateInput";

/**
 * A hook to validate the entries in the new comment form
 * @param qid
 * @param handleComment
 */
export const useNewComment = (
  qid: string,
  handleComment: QuestionIdFunctionType
) => {
  const { user } = useAuth();
  const [text, setText] = useState<string>("");
  const [textErr, setTextErr] = useState<string>("");

  /**
   * Handles executing the new comment request
   * @returns void
   */
  const postComment = async () => {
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
      validateInput(text, setTextErr, "Comment text cannot be empty") === false
        ? false
        : isValid;

    if (!isValid) {
      return;
    }

    const comment = {
      text: text,
      commenter: user?.username as string,
      comment_date_time: new Date(),
    };

    const res = await addComment(user?._id as string, qid, comment);
    if (res && res._id) {
      handleComment(qid);
    }
  };

  return {
    text,
    setText,
    textErr,
    postComment,
  };
};
