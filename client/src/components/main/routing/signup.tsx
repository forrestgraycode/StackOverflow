import React, { Dispatch, SetStateAction } from "react";
import PageClass, { PageClassProps } from ".";
import HomePageClass from "./home";
import SignupPageView from "../../signupPage/signupPageView";

/**
 * A type definition for the sign up page class' constructor parameters
 */
interface SignupPageProps extends PageClassProps {
  setPageInstance: Dispatch<SetStateAction<PageClass>>;
}

/**
 * A class that renders the sign up page component
 */
export default class SignupPageClass extends PageClass {
  setPageInstance: Dispatch<SetStateAction<PageClass>>;
  constructor(props: SignupPageProps) {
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
      clickTag: props.clickTag,
      handleNewQuestion: props.handleNewQuestion,
      handleNewAnswer: props.handleNewAnswer,
      handleNewComment: props.handleNewComment,
      handleComment: props.handleComment
    });
    this.setPageInstance = props.setPageInstance;
  }

  /**
   * A method that reroutes the user to the home page after signing up
   */
  handleSuccessfulSignup = () => {
    this.setPageInstance(
      new HomePageClass({
        search: this.search,
        title: this.title,
        setQuestionPage: this.setQuestionPage,
        questionOrder: this.questionOrder,
        setQuestionOrder: this.setQuestionOrder,
        qid: this.qid,
        handleQuestions: this.handleQuestions,
        handleTags: this.handleTags,
        handleAnswer: this.handleAnswer,
        handleComment: this.handleComment,
        clickTag: this.clickTag,
        handleNewQuestion: this.handleNewQuestion,
        handleNewAnswer: this.handleNewAnswer,
        handleNewComment: this.handleNewComment,
      })
    );
  };

  /**
   * A method that returns the sign up page view component
   * @returns React.ReactNode
   */
  getContent(): React.ReactNode {
    return < SignupPageView handleSuccessfulSignup={this.handleSuccessfulSignup} />
  }
}