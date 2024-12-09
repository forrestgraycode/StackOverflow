import { useState, useEffect, useRef } from "react";
import { Comment, Question } from "../types/entityTypes";
import Header from "./header";
import Main from "./main/mainView";
import HomePageClass from "./main/routing/home";
import TagPageClass from "./main/routing/tag";
import AnswerPageClass from "./main/routing/answer";
import NewQuestionPageClass from "./main/routing/newQuestion";
import NewAnswerPageClass from "./main/routing/newAnswer";
import NewCommentPageClass from "./main/routing/newComment";
import LoginPageClass from "./main/routing/login";
import UserProfilePageClass from "./main/routing/userProfile";
import EditQuestionPageClass from "./main/routing/editQuestion";
import EditCommentPageClass from "./main/routing/editComment";

/**
 * The main component for the Fake StackOverflow app
 * defines the search state and the main title state
 * @returns FakeStackOverflow component
 */
const FakeStackOverflow = () => {
  const [search, setSearch] = useState<string>(""); //the search in the search bar
  const [mainTitle, setMainTitle] = useState<string>("All Questions"); //title on top
  const [title] = useState("Home"); //title on top
  const [questionOrder, setQuestionOrder] = useState("newest"); //the questions' order
  const [qid, setQid] = useState(""); //the qid of the question

  // To track if search was changed by user interaction
  const isUserTriggeredSearch = useRef(false);

  /**
   * Handler Function to set the search string and the main title of the page
   * @param search
   * @param title
   */
  const setQuestionPage = (
    newSearch: string = search,
    newTitle: string = mainTitle
  ): void => {
    setSearch(newSearch);
    setMainTitle(newTitle);
    isUserTriggeredSearch.current = true; // Mark search as user-triggered
    setPageInstance(
      new HomePageClass({
        search: newSearch,
        title: newTitle,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment
      })
    );
  };

  /**
   * Handler function to set the page instance to the HomePageClass
   * that renders all questions
   */
  const handleQuestions = () => {
    setQuestionPage();
    setPageInstance(
      new HomePageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment
      })
    );
  };

  /**
   * Handler function to set the page instance to the TagPageClass
   * that renders all tags and their questions count
   */
  const handleTags = () => {
    setPageInstance(
      new TagPageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
      })
    );
  };

  /**
   * Handler function to set the page instance to the AnswerPageClass
   * that renders the answers of a question
   * @param qid A question's qid
   */
  const handleAnswer = (qid: string) => {
    setQid(qid);
    setPageInstance(
      new AnswerPageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment
      })
    );
  };

  /**
   * Handler function to set the page instance to the CommentPageClass
   * that renders the comments of a question
   * @param qid A question's qid
   */
  const handleComment = (qid: string) => {
    setQid(qid);
    setPageInstance(
      new AnswerPageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
      })
    );
  };

  /**
   * Handler function to set the page instance to the HomePageClass
   * that renders all questions with a specific tag
   * @param tname a tag name
   */
  const clickTag = (tname: string) => {
    setQuestionPage("[" + tname + "]", tname);
    setPageInstance(
      new HomePageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
      })
    );
  };

  /**
   * Handler function to set the page instance to the NewQuestionPageClass
   * that renders the form to add a new question
   */
  const handleNewQuestion = () => {
    setPageInstance(
      new NewQuestionPageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
      })
    );
  };

  /**
   * Handler function to set the page instance to the NewAnswerPageClass
   * that renders the form to add a new answer
   */
  const handleNewAnswer = () => {
    setPageInstance(
      new NewAnswerPageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
      })
    );
  };

  /**
   * Handler function to set the page instance to the NewCommentPageClass
   * that renders the form to add a new comment
   */
  const handleNewComment = () => {
    setPageInstance(
      new NewCommentPageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
      })
    );
  };

  /**
   * A function that redirects the user to the login page input
   */
  const handleLoginUser = () => {
    setPageInstance(
      new LoginPageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
        setPageInstance,
      })
    );
  };

  /**
   * A function that redirects the user to the edit question form
   * @param question The question to edit
   * @param returnToProfile A rerouting function
   */
  const handleEditQuestion = (question: Question, returnToProfile: () => void) => {
    setPageInstance(
      new EditQuestionPageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
        setPageInstance,
        question,
        returnToProfile
      })
    )
  }

  /**
   * A function that redirects the user to the edit comment form
   * @param comment The comment to edit
   * @param returnToProfile A rerouting function
   */
  const handleEditComment = (comment: Comment, returnToProfile: () => void) => {
    setPageInstance(
      new EditCommentPageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
        setPageInstance,
        comment,
        returnToProfile
      })
    )
  }

  /**
   * A function that redirects the user to their user profile
   */
  const handleUserProfile = () => {
    setPageInstance(
      new UserProfilePageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
        setPageInstance,
        handleEditQuestion,
        handleEditComment
      })
    );
  };

  // Initialize the page instance with the HomePageClass
  const [pageInstance, setPageInstance] = useState(
    () =>
      new HomePageClass({
        search,
        title,
        setQuestionPage,
        questionOrder,
        setQuestionOrder,
        qid,
        handleQuestions,
        handleTags,
        handleAnswer,
        handleComment,
        clickTag,
        handleNewQuestion,
        handleNewAnswer,
        handleNewComment,
      })
  );

  // When the search is updated, we update useEffect
  useEffect(() => {
    if (isUserTriggeredSearch.current) {
      isUserTriggeredSearch.current = false; // Reset the flag
      setPageInstance(
        new HomePageClass({
          search,
          title,
          setQuestionPage,
          questionOrder,
          setQuestionOrder,
          qid,
          handleQuestions,
          handleTags,
          handleAnswer,
          handleComment,
          clickTag,
          handleNewQuestion,
          handleNewAnswer,
          handleNewComment,
        })
      );
    }
  }, []);

  // Renders Main and Header and sets up pageInstance's default values
  pageInstance.search = search;
  pageInstance.questionOrder = questionOrder;
  pageInstance.qid = qid;
  return (
    <>
      <Header
        search={search}
        setQuestionPage={setQuestionPage}
        handleLoginUser={handleLoginUser}
        handleUserProfile={handleUserProfile}
      />
      <Main
        search={search}
        title={title}
        setQuestionPage={setQuestionPage}
        pageInstance={pageInstance}
        handleQuestions={handleQuestions}
        handleTags={handleTags}
        handleAnswer={handleAnswer}
        handleComment={handleComment}
        clickTag={clickTag}
        handleNewQuestion={handleNewQuestion}
        handleNewAnswer={handleNewAnswer}
        handleNewComment={handleNewComment}
        questionOrder={questionOrder}
        setQuestionOrder={setQuestionOrder}
      />
    </>
  );
};

export default FakeStackOverflow;
