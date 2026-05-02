import { Link, useLocation,  } from "react-router-dom";
import './breadcrumbs.css';

const Breadcrumbs = () => {
  const { pathname } = useLocation();
  const crumbs = pathname.split("/").filter(Boolean);

  return (
    <div className="breadcrumbWrapper">
      <nav aria-label="breadcrumb">
      <ol className="breadcrumb">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li  className="breadcrumb-item">
              {isLast ? (
                <span aria-current="page">{crumb}</span>
              ) : (
                <>
                  <Link to={""} >{crumb}</Link>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
    </div>
  )
}

export default Breadcrumbs;
