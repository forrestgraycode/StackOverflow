import { Question } from "../../types/entityTypes";
import { useEditQuestion } from "../../hooks/useEditQuestion";
import Form from "../main/baseComponents/form/formView";
import Input from "../main/baseComponents/input/inputView";
import Textarea from "../main/baseComponents/textarea/textAreaView";
import "./editQuestionView.css";

/**
 * A props type for the edit question component
 */
interface EditQuestionViewProps {
  question: Question;
  returnToProfile: () => void;
}

/**
 * A component form that allows the user to edit a question
 * @param param0 A props object containing a question and rerouting function
 * @returns void
 */
const EditQuestionView = ({ question, returnToProfile }: EditQuestionViewProps) => {
  const {
    title,
    setTitle,
    text,
    setText,
    titleErr,
    textErr,
    handleEditQuestion,
  } = useEditQuestion(question, returnToProfile);
  return (
    <Form>
      <Input
        title={"Title"}
        id={"editQuestionTitleInput"}
        val={title}
        setState={setTitle}
        err={titleErr}
      />
      <Textarea
        title={"Text"}
        id={"editQuestionTextInput"}
        val={text}
        setState={setText}
        err={textErr}
      />
      <div>
        <button type="button" className="btn btn-primary submitBtn" onClick={handleEditQuestion}> Submit Changes </button>
        <button type="button" className="btn btn-danger cancelBtn" onClick={returnToProfile}> Cancel </button>
      </div>
    </Form>
  );
};

export default EditQuestionView;
