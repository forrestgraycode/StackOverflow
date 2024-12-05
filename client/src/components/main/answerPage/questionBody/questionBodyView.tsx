import "./questionBodyView.css";
import {useVote} from "../../../../hooks/useVote";

interface QuestionBodyProps {
  qid: string;
  views: number;
  text: string;
  askby: string;
  meta: string;
  votes: number
}

// Component for the Question's Body
const QuestionBody = ({ qid, views, text, askby, meta, votes: initialVotes}: QuestionBodyProps) => {
  const { votes, userVote, upvote, downvote } = useVote(qid, initialVotes);
  return (
    <div id="questionBody" className="questionBody right_padding">
      <div className="bold_title answer_question_view">{views} views</div>
      <div className="answer_question_text">{text}</div>
      <div>

          {/* Votes Section */}
          <div className="question_votes">Votes</div>
          <div className="votes_container">
            <button
              onClick={upvote}
              className={`vote_button upvote ${userVote === 'up' ? 'active' : ''}`}
              aria-label="Upvote"
            >
              ^
            </button>
            <div className="votes_number">{votes}</div>
            <button
              onClick={downvote}
              className={`vote_button downvote ${userVote === 'down' ? 'active' : ''}`}
              aria-label="Downvote"
            >
              v
            </button>
          </div>

      </div>
      <div className="answer_question_right">
        <div className="question_author">{askby}</div>
        <div className="answer_question_meta">asked {meta}</div>
      </div>
    </div>
  );
};

export default QuestionBody;
