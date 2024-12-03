import "./newCommentView.css";
import Form from "../baseComponents/form/formView";
import Input from "../baseComponents/input/inputView";
import Textarea from "../baseComponents/textarea/textAreaView";
import { useNewComment } from "../../../hooks/useNewComment";
import { QuestionIdFunctionType } from "../../../types/functionTypes";

interface NewCommentProps {
  qid: string;
  handleComment: QuestionIdFunctionType;
}

/**
 * Component to render the form for a new comment
 * @param props - qid, handleComment 
 * @returns 
 */
const NewComment = ({ qid, handleComment }: NewCommentProps) => {
  const { usrn, setUsrn, text, setText, usrnErr, textErr, postComment } =
    useNewComment(qid, handleComment);

  return (
    <Form>
      <Input
        title={"Username"}
        id={"commentUsernameInput"}
        val={usrn}
        setState={setUsrn}
        err={usrnErr}
      />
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
