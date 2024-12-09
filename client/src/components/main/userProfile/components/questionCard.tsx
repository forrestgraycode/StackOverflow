import { useAuth } from "../../../../tool/AuthContext";
import { Question } from "../../../../types/entityTypes";
import "../userProfileView.css";

/**
 * A props type for the question card component
 */
interface QuestionCardProps {
  question: Question;
  handleDelete: (qid: string, userId: string) => Promise<void>;
  handleEditQuestion: (question: Question, returnToProfile: () => void) => void;
  returnToProfile: () => void;
}

/**
 * A component that displays a question on the user profile
 * @param param0 A props obejct containing the question, and rerouting functions for the edit question page, profile page, and a delete handler function.
 * @returns 
 */
const QuestionCard = ({ question, handleDelete, handleEditQuestion, returnToProfile }: QuestionCardProps) => {
  const { user } = useAuth();
  return (
    <div className="col-12 mb-3 qCard">
      <div className="card shadow-sm">
        <div className="card-body" id="profileQuestionCard">
          <h4 className="card-title fw-bold">{question.title}</h4>
          <p className="card-text">{question.text}</p>
          <div className="mb-3">
            {question.tags.map((tag) => (
              <span key={tag._id} className="badge bg-secondary me-2">
                {tag.name}
              </span>
            ))}
          </div>
          <div className="d-flex justify-content-end">
            <button className="btn btn-warning me-2 editBtn" onClick={() => handleEditQuestion(question, returnToProfile)}>Edit</button>
            <button
              className="btn btn-danger deleteBtn"
              onClick={() =>
                handleDelete(question._id as string, user?._id as string)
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

export default QuestionCard;
