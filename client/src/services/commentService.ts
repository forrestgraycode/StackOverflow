import { REACT_APP_API_URL, api } from "./config";
import { CommentType, CommentResponseType } from "../types/entityTypes";
import { checkForUserSession } from "./userService";
const COMMENT_API_URL = `${REACT_APP_API_URL}/comment`;

// Function to send a post request to the service to add a new comment
const addComment = async (
    qid: string,
    comment: CommentType
): Promise<CommentResponseType> => {
    const data = { qid: qid, comment: comment };
    try {
        // Checks user session 
        const user = await checkForUserSession();
        if(!user){
            alert("Please log in.");
            throw new Error("No active user session. User must be logged in.");
        }

        
        const res = await api.post(`${COMMENT_API_URL}/addComment`, data);
        if (res.status !== 200) {
        throw new Error("Error while creating a new comment");
        }
        return res.data;
    } catch (error) {
        console.error("Error adding comment:", error);
        throw error;
    }
};

export { addComment };
