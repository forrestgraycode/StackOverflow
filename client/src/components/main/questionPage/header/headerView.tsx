import "./headerView.css";
import OrderButton from "./orderButton/orderButtonView";
import {
  VoidFunctionType,
  MessageFunctionType,
} from "../../../../types/functionTypes";

/**
 * Props type for the QuestionHeader component
 */
interface QuestionHeaderProps {
  title_text: string;
  qcnt: number;
  setQuestionOrder: MessageFunctionType;
  handleNewQuestion: VoidFunctionType;
}

/**
 * Returns the header portion of the page that displays all questions
 * @param props - title_text, qcnt, setQuestionOrder, handleNewQuestion 
 * @returns 
 */
const QuestionHeader = ({
  title_text,
  qcnt,
  setQuestionOrder,
  handleNewQuestion,
}: QuestionHeaderProps) => {
  return (
    <div className="p-3 border rounded shadow-sm mb-4">
      {/* Header Row */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold mb-0">{title_text}</h2>
        <button
          className="btn btn-primary"
          onClick={() => handleNewQuestion()}
        >
          Ask a Question
        </button>
      </div>

      {/* Subheader Row */}
      <div className="d-flex justify-content-between align-items-center">
        <span id="question_count" className="text-muted">
          {qcnt} questions
        </span>
        <div className="btn-group">
          {["Newest", "Active", "Unanswered"].map((m, idx) => (
            <OrderButton
              key={idx}
              message={m}
              setQuestionOrder={setQuestionOrder}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuestionHeader;
