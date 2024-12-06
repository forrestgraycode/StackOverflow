import { Question } from "../../types/entityTypes";
import { useEditQuestion } from "../../hooks/useEditQuestion";
import Form from "../main/baseComponents/form/formView";
import Input from "../main/baseComponents/input/inputView";
import Textarea from "../main/baseComponents/textarea/textAreaView";
import "./editQuestionView.css";

interface EditQuestionViewProps {
  question: Question;
  returnToProfile: () => void;
}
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
  console.log("Edit question: ", question);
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
