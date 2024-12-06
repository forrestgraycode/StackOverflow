import "./answerView.css";

interface AnswerProps {
  text: string;
  ansBy: string;
  meta: string;
}

// Component for the Answer Page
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
