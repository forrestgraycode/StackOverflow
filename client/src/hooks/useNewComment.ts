import { useState } from "react";
import { addComment } from "../services/commentService";
import { QuestionIdFunctionType } from "../types/functionTypes";
import { useAuth } from "../tool/AuthContext";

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

    const postComment = async () => {
        let isValid = true;

        if (!user) {
            setTextErr("You must be logged in to submit a new comment");
            isValid = false;
        }

        if (!text) {
        setTextErr("Answer text cannot be empty");
        isValid = false;
        }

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
