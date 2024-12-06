import { Comment } from "../types/entityTypes";
import { useState } from "react";
import { useAuth } from "../tool/AuthContext";
import { editUserComment } from "../services/userService";

/**
 * A hook that handles the form state and operations for editing a comment
 * @param comment A comment object to use for editing
 * @returns An object containing all form state values, their setters, and handler functions
 */
export const useEditComment = (
    comment: Comment,
    returnToProfile: () => void
    ) => {
    const { user } = useAuth();
    const [text, setText] = useState<string>(comment.text);
    const [textErr, setTextErr] = useState<string>("");

    const handleEditComment = async () => {
        let isValid = true;

        if (!user) {
        throw new Error("Authenticated user required for operation");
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
        const commentResponse = await editUserComment(
            text,
            comment._id as string,
        );
        console.log("this is the comment response: ", commentResponse);
        if (commentResponse) {
            returnToProfile();
        } else {
            console.log("oop server error during update");
            // setTitleErr("Server error during update... Try again.");
        }
        } catch (err: any) {
        console.error("Error editing question: ", err.message);
        }
    };

    return {
        text,
        setText,
        textErr,
        setTextErr,
        handleEditComment,
    };
};
