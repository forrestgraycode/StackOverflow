import "./questionBodyView.css";
import {useVote} from "../../../../hooks/useVote";

/**
 * A props type for the question body props
 */
interface QuestionBodyProps {
  qid: string;
  views: number;
  text: string;
  askby: string;
  meta: string;
  votes: number
}

/**
 * A component that renders the question body on the answer page
 * @param param0 A props object containing the qid, views, text, askBy, meta, and votes count
 * @returns 
 */
const QuestionBody = ({ qid, views, text, askby, meta, votes: initialVotes}: QuestionBodyProps) => {
  const { votes, userVote, upvote, downvote } = useVote(qid, initialVotes);
  return (
    <div id="questionBody" className="p-3 border rounded shadow-sm mb-4">
      <div className="mb-3">
        <span className="fw-bold text-muted">{views} views</span>
      </div>
  
      <div className="mb-3">
        <p className="fs-5">{text}</p>
      </div>
  
      <div className="d-flex justify-content-between align-items-center mt-3">
        <div>
          <span className="fw-bold">{askby}</span>{" "}
          <span className="text-muted">asked {meta}</span>
        </div>
  
        <div className="d-flex align-items-center">
          <button
            onClick={upvote}
            className={`btn btn-outline-success me-2 plusBtn ${userVote === "up" ? "active" : ""}`}
            aria-label="Upvote"
          >
            +
          </button>
          <span className="fw-bold mx-2 votesCount">{votes}</span>
          <button
            onClick={downvote}
            style={{ marginLeft: '8px' }}
            className={`btn btn-outline-danger minusBtn ${userVote === "down" ? "active" : ""}`}
            aria-label="Downvote"
          >
            -
          </button>
        </div>
      </div>
    </div>
  );
  
};

export default QuestionBody;
