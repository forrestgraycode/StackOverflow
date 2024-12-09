import "./commentView.css";

/**
 * A props type for the comment component
 */
interface CommentProps {
  text: string;
  commenter: string;
  meta: string;
}

/**
 * A component that displays a comment on the answer page
 * @param param0 A props object containing the text, commenter, and metadata
 * @returns 
 */
const Comment = ({ text, commenter, meta }: CommentProps) => {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body d-flex justify-content-between">
        <div className="flex-grow-1 me-3">
          <p id="commentText" className="commentText mb-0">
            {text}
          </p>
        </div>
  
        <div className="text-end">
          <div className="comment_author text-success fw-bold">{commenter}</div>
          <div className="comment_question_meta text-muted">{meta}</div>
        </div>
      </div>
    </div>
  );
};

export default Comment;
