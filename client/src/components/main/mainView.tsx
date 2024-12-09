import "./mainView.css";
import SideBarNav from "./sideBarNav/sideBarNavView";
import { PageSetterFunctionType } from "../../types/functionTypes";
import PageClass from "./routing";

/**
 * A props type for the main page's props
 */
interface MainProps {
  search: string;
  title: string;
  setQuestionPage: PageSetterFunctionType;
  pageInstance: PageClass;
  handleQuestions: () => void;
  handleTags: () => void;
  handleAnswer: (qid: string) => void;
  handleComment: (qid:string) => void;
  clickTag: (tname: string) => void;
  handleNewQuestion: () => void;
  handleNewAnswer: () => void;
  handleNewComment: () => void;
  questionOrder: string;
  setQuestionOrder: (order: string) => void;
}

/**
 * The component that renders a page of the Fake StackOverflow app
 * It uses several handler functions to set the page instance
 * The page instance is used to render the content of the page
 * @param search 
 * @param title
 * @param setQuestionPage function to set the search string and page title 
 * @returns 
 */
const Main = ({ pageInstance, handleQuestions, handleTags }: MainProps) => {
  
  /**
   * Update the search string, question order, and question id
   * of pageInstance as they may be stale 
   * when the component re-renders. 
   * These updates will not re-render the component.
   */
  return (
    <div id="main" className="main">
      <SideBarNav
        selected={pageInstance.getSelected()}
        handleQuestions={handleQuestions}
        handleTags={handleTags}
      />
      <div id="right_main" className="right_main">
        {pageInstance.getContent()}
      </div>
    </div>
  );
};

export default Main;
