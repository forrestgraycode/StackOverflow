import React, { Dispatch, SetStateAction } from "react";
import { Comment } from "../../../types/entityTypes";
import PageClass, { PageClassProps } from ".";
import EditCommentView from "../../editComment/editCommentView";

interface EditCommentPageProps extends PageClassProps {
    setPageInstance: Dispatch<SetStateAction<PageClass>>;
    comment: Comment;
    returnToProfile: () => void
    }

    export default class EditCommentPageClass extends PageClass {
    setPageInstance: Dispatch<SetStateAction<PageClass>>;
    comment: Comment;
    returnToProfile: () => void;
    constructor(props: EditCommentPageProps) {
        super({
        search: props.search,
        title: props.title,
        setQuestionPage: props.setQuestionPage,
        questionOrder: props.questionOrder,
        setQuestionOrder: props.setQuestionOrder,
        qid: props.qid,
        handleQuestions: props.handleQuestions,
        handleTags: props.handleTags,
        handleAnswer: props.handleAnswer,
        handleComment: props.handleComment,
        clickTag: props.clickTag,
        handleNewQuestion: props.handleNewQuestion,
        handleNewAnswer: props.handleNewAnswer,
        handleNewComment: props.handleNewComment,
        });
        this.setPageInstance = props.setPageInstance;
        this.comment = props.comment
        this.returnToProfile = props.returnToProfile
    }

    getContent(): React.ReactNode {
        return <EditCommentView comment={this.comment} returnToProfile={this.returnToProfile} />
    }
}
