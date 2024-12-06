import "./tagView.css";
import { ClickTagFunctionType } from "../../../../types/functionTypes";

/**
 * Props type for the Tag component
 * @property t a tag object with name and question count
 */
interface TagProps {
  t: {
    name: string;
    qcnt: number;
  };
  clickTag: ClickTagFunctionType;
}

/**
 * The component to render a tag and its questions count
 * @param props of the Tag component 
 * @returns 
 */
const Tag = ({ t, clickTag }: TagProps) => {
  return (
    <div
      className="card tag-card mb-3 shadow-sm"
      onClick={() => clickTag(t.name)}
      style={{ cursor: "pointer", maxWidth: "18rem" }}
    >
      <div className="card-body">
        <h5 className="card-title text-primary">{t.name}</h5>
        <p className="card-text text-muted">{t.qcnt} questions</p>
      </div>
    </div>
  );
};

export default Tag;
