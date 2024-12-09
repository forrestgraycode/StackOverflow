import { getMetaData } from "../../../tool";
import { useState } from "react";
import Answer from "./answer/answerView";
import Comment from "./comment/commentView"
import AnswerHeader from "./header/headerView";
import "./answerPageView.css";
import QuestionBody from "./questionBody/questionBodyView";
import { VoidFunctionType } from "../../../types/functionTypes";
import { useAnswerPage } from "../../../hooks/useAnswerPage";

/**
 * A props type for the new answer page
 */
interface AnswerPageProps {
  qid: string;
  handleNewQuestion: VoidFunctionType;
  handleNewAnswer: VoidFunctionType;
  handleNewComment: VoidFunctionType;
}

/**
 * A component that handles the answer page that displays a question and its answers/comments/likes
 * @param param0 A props object containing the questions qid, and rerouting functions for adding a new question, answer, and comment
 * @returns void 
 */
const AnswerPage = ({
  qid,
  handleNewQuestion,
  handleNewAnswer,
  handleNewComment
}: AnswerPageProps) => {
  const { question } = useAnswerPage(qid);
  const [activeTab, setActiveTab] = useState<"answers" | "comments">("answers");

  if (!question) {
    return null;
  }

  return (
    <div className="p-3 border rounded shadow-sm">
      <AnswerHeader
        ansCount={question.answers.length}
        title={question.title}
        handleNewQuestion={handleNewQuestion}
      />
      <QuestionBody
        qid={question._id}
        views={question.views}
        votes={question.votes}
        text={question.text}
        askby={question.asked_by}
        meta={getMetaData(new Date(question.ask_date_time))}
      />

      {/* Tab Navigation */}
      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "answers" ? "active" : ""}`}
            onClick={() => setActiveTab("answers")}
          >
            Answers ({question.answers.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "comments" ? "active" : ""}`}
            onClick={() => setActiveTab("comments")}
          >
            Comments ({question.comments.length})
          </button>
        </li>
      </ul>

      {/* Tab Content */}
      <div className="tab-content">
        {/* Answers Tab */}
        {activeTab === "answers" && (
          <div className="tab-pane active">
            {question.answers.map((a, idx) => (
              <Answer
                key={idx}
                text={a.text}
                ansBy={a.ans_by}
                meta={getMetaData(new Date(a.ans_date_time))}
              />
            ))}
            <button
              className="btn btn-primary mt-3"
              onClick={handleNewAnswer}
            >
              Add Answer
            </button>
          </div>
        )}

        {/* Comments Tab */}
        {activeTab === "comments" && (
          <div className="tab-pane active">
            {question.comments.map((c, idx) => (
              <Comment
                key={idx}
                text={c.text}
                commenter={c.commenter}
                meta={getMetaData(new Date(c.comment_date_time))}
              />
            ))}
            <button
              className="btn btn-primary mt-3"
              onClick={handleNewComment}
            >
              Add Comment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnswerPage;
