import "./commentView.css";

interface CommentProps {
  text: string;
  commenter: string;
  meta: string;
}

// Comment for the Comment Page
const Comment = ({ text, commenter, meta }: CommentProps) => {
  return (
    <div className="comment right_padding">
      <div id="commentText" className="commentText">
        {text}
      </div>
      <div className="commentAuthor">
        <div className="comment_author">{commenter}</div>
        <div className="comment_question_meta">{meta}</div>
      </div>
    </div>
  );
};

export default Comment;
