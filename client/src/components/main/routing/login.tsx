import React, { Dispatch, SetStateAction } from "react";
import PageClass, { PageClassProps } from ".";
import LoginPageView from "../loginPage/loginPageView";
import HomePageClass from "./home";
import SignupPageClass from "./signup";

interface LoginPageProps extends PageClassProps {
  setPageInstance: Dispatch<SetStateAction<PageClass>>;
}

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

  getContent(): React.ReactNode {
    return <LoginPageView handleSuccessfulLogin={this.handleSuccessfulLogin} handleSignupView={this.handleSignupView} />;
  }
}
