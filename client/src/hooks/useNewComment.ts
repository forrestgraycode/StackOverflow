import { useState } from "react";
import { addComment } from "../services/commentService";
import { QuestionIdFunctionType } from "../types/functionTypes";

/**
 * A hook to validate the entries in the new comment form
 * @param qid 
 * @param handleComment 
 */
export const useNewComment = (
    qid: string,
    handleComment: QuestionIdFunctionType
    ) => {
    const [usrn, setUsrn] = useState<string>("");
    const [text, setText] = useState<string>("");
    const [usrnErr, setUsrnErr] = useState<string>("");
    const [textErr, setTextErr] = useState<string>("");

    const postComment = async () => {
        let isValid = true;

        if (!usrn) {
        setUsrnErr("Username cannot be empty");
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
        commenter: usrn,
        comment_date_time: new Date(),
        };

        const res = await addComment(qid, comment);
        if (res && res._id) {
        handleComment(qid);
        }
    };

    return {
        usrn,
        setUsrn,
        text,
        setText,
        usrnErr,
        textErr,
        postComment,
    };
};
