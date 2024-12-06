import { Comment } from "../../types/entityTypes";
import { useEditComment } from "../../hooks/useEditComment";
import Form from "../main/baseComponents/form/formView";
import Textarea from "../main/baseComponents/textarea/textAreaView";
import "./editCommentView.css";

interface EditCommentViewProps {
    comment: Comment;
    returnToProfile: () => void;
    }
    const EditCommentView = ({ comment, returnToProfile }: EditCommentViewProps) => {
    const {
        text,
        setText,
        textErr,
        handleEditComment,
    } = useEditComment(comment, returnToProfile);
    console.log("Edit question: ", comment);
    return (
        <Form>
        <Textarea
            title={"Text"}
            id={"editCommentTextInput"}
            val={text}
            setState={setText}
            err={textErr}
        />
        <div>
            <button type="button" className="btn btn-primary submitBtn" onClick={handleEditComment}> Submit Changes </button>
            <button type="button" className="btn btn-danger cancelBtn" onClick={returnToProfile}> Cancel </button>
        </div>
        </Form>
    );
};

export default EditCommentView;
