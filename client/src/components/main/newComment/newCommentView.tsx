import "./newCommentView.css";
import Form from "../baseComponents/form/formView";
import Textarea from "../baseComponents/textarea/textAreaView";
import { useNewComment } from "../../../hooks/useNewComment";
import { QuestionIdFunctionType } from "../../../types/functionTypes";

/**
 * A props type for the new comment page
 */
interface NewCommentProps {
  qid: string;
  handleComment: QuestionIdFunctionType;
}

/**
 * Component to render the form for a new comment
 * @param props - qid, handleComment 
 * @returns void
 */
const NewComment = ({ qid, handleComment }: NewCommentProps) => {
  const { text, setText, textErr, postComment } =
    useNewComment(qid, handleComment);

  return (
    <Form>
      <Textarea
        title={"Comment Text"}
        id={"commentTextInput"}
        val={text}
        setState={setText}
        err={textErr}
      />
      <div className="btn_indicator_container">
        <button className="form_postBtn" onClick={postComment}>
          Post Comment
        </button>
        <div className="mandatory_indicator">* indicates mandatory fields</div>
      </div>
    </Form>
  );
};

export default NewComment;
