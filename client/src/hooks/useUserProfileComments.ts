import { useState, useEffect } from "react";
import { useAuth } from "../tool/AuthContext";
import { deleteUserComment, getUserProfileComments } from "../services/userService";
import { Comment } from "../types/entityTypes";

/**
 * A hook that handles fetching questions for the user profile page
 * @returns An object containing the user, questions, and the setter functions.
 */
export const useUserProfileComments = () => {
    const { user } = useAuth();
    const [comments, setComments] = useState<Comment[] | []>([]);
    const [loadingComments, setLoading] = useState<true | false>(true);

    /**
     * A hook to grab comments
     * @param username
     * @param userId 
     * @returns an array comment object
     */
    useEffect(() => {
        const fetchComments = async () => {
            try {
            if (!user) {
                return;
            }
            const response = await getUserProfileComments();
            if (response && response.data) {
                const commentsData = response.data;
                console.log(commentsData);
                setComments(commentsData.comments);
                setLoading(false);
                console.log(comments);
            }
            } catch (error: any) {
                console.error("Error feetching comments: ", error.message);
            }
        };
        fetchComments();
    }, []);

    
    /**
     * Handles the deletion of a comment that's executed from the user profile
     * @param qid the id of the comment to delete
     * @param userId the id of the user for route validation on the backend
     */
    const handleDeleteComment = async (commentId: string) => {
        try {
            const response = await deleteUserComment(commentId);
            console.log("this is handleDeleteComment: ", response);
            if (response.success) {
                setComments(comments.filter((comment) => comment._id !== commentId));
            }
        } catch (err: any) {
            console.error("Error deleting question: " , err.message);
        }
    }


    return { comments, setComments, loadingComments, handleDeleteComment };
};
