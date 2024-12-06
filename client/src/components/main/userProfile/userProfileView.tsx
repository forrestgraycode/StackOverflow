import { useUserProfileQuestions } from "../../../hooks/useUserProfileQuestions";
import { useUserProfileComments } from "../../../hooks/useUserProfileComments";
import QuestionCard from "./components/questionCard";
import CommentCard from "./components/commentCard";
import "./userProfileView.css";
import { Question, Comment } from "../../../types/entityTypes";

interface UserProfileProps {
  handleEditQuestion: (question: Question, returnToProfile: () => void) => void;
  handleEditComment: (comment: Comment, returnToProfile: () => void) => void;
  returnToProfile: () => void;
}

const UserProfileView = ({ handleEditQuestion, handleEditComment, returnToProfile }: UserProfileProps) => {
  const { questions, user, loading, handleDeleteQuestion } =
    useUserProfileQuestions();

  const { comments, loadingComments, handleDeleteComment } =
  useUserProfileComments();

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

      <div className="row">
        {loadingComments || comments.length === 0 ? (
          <div className="col-12">
            <p className="text-muted text-center">No comments available.</p>
          </div>
        ) : (
          comments.map((comment, index) => (
            <CommentCard
              key={index}
              comment={comment}
              handleDelete={handleDeleteComment}
              handleEditComment={handleEditComment}
              returnToProfile={returnToProfile}
            />
          ))
        )}
      </div>


    </div>
  );
};

export default UserProfileView;
