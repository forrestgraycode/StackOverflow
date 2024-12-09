import React from "react";
import PageClass, { PageClassProps } from ".";
import NewComment from "../newComment/newCommentView";
import { IdFunctionType } from "../../../types/functionTypes";

/**
 * A special type for the NewCommentPageClass class
 * It is a child of the PageClassProps type
 * It includes the qid and handleComment properties
 */
interface NewCommentPageClassProps
    extends Omit<PageClassProps, "qid" | "handleComment"> {
    qid: string;
    handleComment: IdFunctionType;
}

/**
 * A class to render the NewComment component
 */
export default class NewCommentPageClass extends PageClass {
    qid: string;
    handleComment: IdFunctionType;

    constructor(props: NewCommentPageClassProps) {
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
            handleNewComment: props.handleNewComment
        });

        this.qid = props.qid;
        this.handleComment = props.handleComment;
    }

    /**
     * A method that returns the new comment page view
     * @returns React.ReactNode
     */
    getContent(): React.ReactNode {
        return <NewComment qid={this.qid} handleComment={this.handleComment} />;
    }

    /**
     * A method that returns the selected item on the page
     * @returns string
     */
    getSelected(): string {
        return "";
    }
}
