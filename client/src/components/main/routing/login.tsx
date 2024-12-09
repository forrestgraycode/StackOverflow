import React, { Dispatch, SetStateAction } from "react";
import PageClass, { PageClassProps } from ".";
import LoginPageView from "../loginPage/loginPageView";
import HomePageClass from "./home";
import SignupPageClass from "./signup";

/**
 * A type definition for the login page class constructor parameters
 */
interface LoginPageProps extends PageClassProps {
  setPageInstance: Dispatch<SetStateAction<PageClass>>;
}

/**
 * A class that returns the login page component
 */
export default class LoginPageClass extends PageClass {
  setPageInstance: Dispatch<SetStateAction<PageClass>>;
  constructor(props: LoginPageProps) {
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
  }

  /**
   * A class method that reroutes the user after a login happens
   */
  handleSuccessfulLogin = () => {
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
   * A class method that reroutes the user to the sign up page
   */
  handleSignupView = () => {
    this.setPageInstance(
        new SignupPageClass({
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
            setPageInstance: this.setPageInstance
          })
    )
  }

  /**
   * A method that returns the login page view component
   * @returns React.ReactNode
   */
  getContent(): React.ReactNode {
    return <LoginPageView handleSuccessfulLogin={this.handleSuccessfulLogin} handleSignupView={this.handleSignupView} />;
  }
}
