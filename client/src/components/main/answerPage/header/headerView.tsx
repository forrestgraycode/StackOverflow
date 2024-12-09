import "./headerView.css";
import { VoidFunctionType } from "../../../../types/functionTypes";

/**
 * A props type for the answer page header
 */
interface AnswerHeaderProps {
  ansCount: number;
  title: string;
  handleNewQuestion: VoidFunctionType;
}

/**
 * A component that renders the head on the new answer page
 * @param param0 A props object containing an ansCount, title, and rerouting function for adding a question
 * @returns void 
 */
const AnswerHeader = ({
  ansCount,
  title,
  handleNewQuestion,
}: AnswerHeaderProps) => {
  return  (
    <div
      id="answersHeader"
      className="d-flex justify-content-between align-items-center p-3"
    >
      <div className="fw-bold text-muted">{ansCount} answers</div>

      <div className="fw-bold fs-5">{title}</div>

      <button className="btn btn-primary" onClick={handleNewQuestion}>
        Ask a Question
      </button>
    </div>
  );
};

export default AnswerHeader;
