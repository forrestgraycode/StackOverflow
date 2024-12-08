import "./questionView.css";
import { getMetaData } from "../../../../tool";
import {
  ClickTagFunctionType,
  IdFunctionType,
} from "../../../../types/functionTypes";
import { Tag, AnswerType } from "../../../../types/entityTypes";

/**
 * Props type for the Question component
 */
interface QuestionProps {
  q: {
    _id: string;
    answers: AnswerType[];
    views: number;
    votes: number;
    title: string;
    tags: Tag[];
    asked_by: string;
    ask_date_time: string;
  };
  clickTag: ClickTagFunctionType;
  handleAnswer: IdFunctionType;
}

/**
 * Component to render a question and its metadata
 * such as its views and tags and date time posted
 * @param props - q, clickTag, handleAnswer
 * @returns
 */
const Question = ({ q, clickTag, handleAnswer }: QuestionProps) => {
  return (
    <div
      className="card mb-3 shadow-sm"
      style={{ minHeight: "200px", padding: "16px" }}
    >
      <div className="card-body d-flex align-items-center">
        <div className="d-flex flex-column me-4 text-muted text-center">
          <div>{q.answers.length || 0} answers</div>
          <div>{q.views} views</div>
          <div>{q.votes} votes</div>
        </div>

        <div className="flex-grow-1">
          <h5
            className="fw-bold mb-2 postTitle"
            onClick={() => {
              handleAnswer(q._id);
            }}
            style={{ cursor: "pointer" }}
          >
            {q.title}
          </h5>
          <div>
            {q.tags.map((tag, idx) => (
              <span
                key={idx}
                className="badge bg-primary me-2 postTag"
                onClick={() => clickTag(tag.name)}
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>

        <div className="d-flex flex-column text-end">
          <div className="text-success fw-bold">{q.asked_by}</div>
          <div className="text-muted">
            asked {getMetaData(new Date(q.ask_date_time))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Question;
