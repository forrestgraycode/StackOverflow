import { useAuth } from "../../../../tool/AuthContext";
import { Comment } from "../../../../types/entityTypes";
import "../userProfileView.css";

/**
 * A props type for the comment card component
 */
interface CommentCardProps {
    comment: Comment;
    handleDelete: (id: string, userId: string) => Promise<void>;
    handleEditComment: (comment: Comment, returnToProfile: () => void) => void;
    returnToProfile: () => void;
}

/**
 * A component that renders a comment card on the user profile
 * @param param0 A props object that has a comment, rerouting functions for the edit comment form and profile, and a delete handler function
 * @returns 
 */
const CommentCard = ({ comment, handleDelete, handleEditComment, returnToProfile }: CommentCardProps) => {
    const { user } = useAuth();
    return (
        <div className="col-12 mb-3 qCard">
        <div className="card shadow-sm">
            <div className="card-body commentCard">
            <p className="card-text">{comment.text}</p>
            
            <div className="d-flex justify-content-end">
                <button className="btn btn-warning me-2 editBtn" onClick={() => handleEditComment(comment, returnToProfile)}>Edit</button>
                <button
                className="btn btn-danger deleteBtn"
                onClick={() =>
                    handleDelete(comment._id as string, user?._id as string)
                }
                >
                Delete
                </button>
            </div>
            </div>
        </div>
        </div>
    );
};

export default CommentCard;
