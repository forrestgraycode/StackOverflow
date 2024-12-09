import "./answerView.css";

/**
 * A props type for the answer component
 */
interface AnswerProps {
  text: string;
  ansBy: string;
  meta: string;
}

/**
 * A component that renders an answer on the answer page
 * @param param0 A props object containing text, ansBy, and metadata
 * @returns 
 */
const Answer = ({ text, ansBy, meta }: AnswerProps) => {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body d-flex justify-content-between">
        <div className="flex-grow-1 me-3">
          <p id="answerText" className="answerText mb-0">
            {text}
          </p>
        </div>
  
        <div className="text-end">
          <div className="answer_author text-success fw-bold">{ansBy}</div>
          <div className="answer_question_meta text-muted">{meta}</div>
        </div>
      </div>
    </div>
  );
};

export default Answer;
