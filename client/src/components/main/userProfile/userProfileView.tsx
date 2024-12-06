import { useUserProfileQuestions } from "../../../hooks/useUserProfileQuestions";
import QuestionCard from "./components/questionCard";
import "./userProfileView.css";
import { Question } from "../../../types/entityTypes";

interface UserProfileProps {
  handleEditQuestion: (question: Question, returnToProfile: () => void) => void;
  returnToProfile: () => void;
}

const UserProfileView = ({ handleEditQuestion, returnToProfile }: UserProfileProps) => {
  const { questions, user, loading, handleDeleteQuestion } =
    useUserProfileQuestions();

  return (
    <div className="container mt-4 profile">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">
          User Profile: {user?.username || "Loading..."}
        </h2>
        <span className="badge bg-primary fs-5">
          Total Questions: {questions.length || 0}
        </span>
      </div>

      <div className="row">
        {loading || questions.length === 0 ? (
          <div className="col-12">
            <p className="text-muted text-center">No questions available.</p>
          </div>
        ) : (
          questions.map((question, index) => (
            <QuestionCard
              key={index}
              question={question}
              handleDelete={handleDeleteQuestion}
              handleEditQuestion={handleEditQuestion}
              returnToProfile={returnToProfile}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default UserProfileView;
