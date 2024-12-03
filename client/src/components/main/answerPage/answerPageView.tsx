import { getMetaData } from "../../../tool";
import Answer from "./answer/answerView";
import Comment from "./comment/commentView"
import AnswerHeader from "./header/headerView";
import "./answerPageView.css";
import QuestionBody from "./questionBody/questionBodyView";
import { VoidFunctionType } from "../../../types/functionTypes";
import { useAnswerPage } from "../../../hooks/useAnswerPage";

interface AnswerPageProps {
  qid: string;
  handleNewQuestion: VoidFunctionType;
  handleNewAnswer: VoidFunctionType;
  handleNewComment: VoidFunctionType;
}

// Component for the Answers page
const AnswerPage = ({
  qid,
  handleNewQuestion,
  handleNewAnswer,
  handleNewComment
}: AnswerPageProps) => {
  const { question } = useAnswerPage(qid);

  if (!question) {
    return null;
  }

  return (
    <>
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
      {question.answers.map((a, idx) => (
        <Answer
          key={idx}
          text={a.text}
          ansBy={a.ans_by}
          meta={getMetaData(new Date(a.ans_date_time))}
        />
      ))}
      {question.comments.map((c, idx) => (
        <Comment
          key={idx}
          text={c.text}
          commenter={c.commenter}
          meta={getMetaData(new Date(c.comment_date_time))}
        />
      ))}
      <button
        className="bluebtn ansButton"
        onClick={() => {
          handleNewAnswer();
        }}
      >
        Add Answer
      </button>

      <button
        className="bluebtn ansButton"
        onClick={() => {
          handleNewComment();
        }}
      >
        Add Comment
      </button>
    </>
  );
};

export default AnswerPage;
