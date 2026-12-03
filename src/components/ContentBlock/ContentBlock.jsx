import "./ContentBlock.css";
import "../../styles/reset.css";
import "../../styles/commons.css";

function ContentBlock({ title, breadcrumbs, onPageChange }) {
    return (
      <div className="page-banner">
          <div className="page-banner-info">
              <h1>{title}</h1>

              <div className="navigation">
                  {breadcrumbs.map((item) => (
                      <span key={item} className={title === item ? "nav-item active" : "nav-item"} onClick={() => onPageChange(item.toLowerCase())}>
                          {item}
                      </span>
                  ))}
              </div>
          </div>

          <div className="page-banner-image"></div>
      </div>
    );
}

export default ContentBlock;
