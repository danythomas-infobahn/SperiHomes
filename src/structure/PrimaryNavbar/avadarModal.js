import "../../design/custom/pages/color-palette.scss";
import searchIcon from "../../assets/images/search-normal.svg";

export const AvadarModal = (ProjectIcon) => {
  const listStyles = ProjectIcon?.ProjectIcon?.data?.colors;
  const icons = ProjectIcon?.ProjectIcon?.data?.icons;
  console.log("icons", icons);
  return (
    <div className="drop-right-wrp">
      <div className="palettes-wrp">
        <div className="title">SPACE COLOR</div>
        <ul className="palettes custom-scroll">
          <li className="none">
            <span className="icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
              >
                <path
                  id="Icon_material-block"
                  data-name="Icon material-block"
                  d="M13,3A10,10,0,1,1,3,13,10,10,0,0,1,13,3Zm8,10a8,8,0,0,0-8-8A7.9,7.9,0,0,0,8.1,6.69L19.31,17.9A7.9,7.9,0,0,0,21,13Zm-8,8a7.9,7.9,0,0,0,4.9-1.69L6.69,8.1A7.9,7.9,0,0,0,5,13,8,8,0,0,0,13,21Z"
                  transform="translate(-3 -3)"
                  fill="currentColor"
                />
              </svg>
            </span>
          </li>
          {listStyles?.map((i, index) => (
            <li key={index} style={{ backgroundColor: i?.colorCode }} />
          ))}
        </ul>
        <div className="cta-wrp">
          <div className="search-area d-flex align-items-center">
            <div className="search-icon">
              <img src={searchIcon} alt="Icon" />
            </div>
            <input
              type="text"
              className="form-control"
              placeholder="Search tasks"
            />
          </div>
        </div>
        <ul className="palettes no-bg custom-scroll">
          {icons &&
            icons.map((icon) => (
              <li key={icon.id}>
                <span className="icon">
                  <img src={icon?.path} alt="" />
                </span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};
