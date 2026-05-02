import "./customDatatable.css";
import { useState } from "react";

const CustemDatatable = ({ header, tableItems, onActionClick, rowsPerPage = 10 }) => {
  const [actionTyle, setActionType] = useState();
  const [currentPage, setCurrentPage] = useState(1);

  const [filters, setFilters] = useState({});

  const handleActionClick = (type, row) => {
    onActionClick(type, row);
  };

   // ─── Filter tableItems based on all active filters ─────────────────
  const filteredItems = useMemo(() => {
    return tableItems.filter((item) =>
      header.every((col) => {
        if (!col.isfilter) return true;               // skip non-filterable cols
        const filterVal = filters[col.key] ?? "";
        if (!filterVal.trim()) return true;           // empty filter = show all
        const cellVal = String(item[col.key] ?? "").toLowerCase();
        return cellVal.includes(filterVal.toLowerCase());
      })
    );
  }, [tableItems, filters, header]);

// ─── Pagination calculations ───────────────────────────────────────
  const totalPages   = Math.ceil(filteredItems.length / rowsPerPage);
  const startIndex   = (currentPage - 1) * rowsPerPage;
  const endIndex     = startIndex + rowsPerPage;
  const currentItems = filteredItems.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // ─── Page number buttons (shows max 5 page numbers) ───────────────
  const getPageNumbers = () => {
    const pages = [];
    let start = Math.max(1, currentPage - 2);
    let end   = Math.min(totalPages, start + 4);

    // shift start back if near the end
    if (end - start < 4) start = Math.max(1, end - 4);

    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };


  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  }

 

  return (
    <>
    <div className="table-responsive">
      <table className="table">
        <thead>
          <tr>
            {header.map((col) => (
              <th key={col.key}>
                <div>{col.label}</div>
                <div className="customTableHeader">
                  {col.isfilter && (
                    <input type="text" className="filterInput" onChange={(e) => handleFilterChange(col.key, e.target.value)} placeholder="" />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentItems.map((item, index) => (
            <tr key={index}>
              {header.map((col) => (
                <td key={col.key}>
                    {col.key === "action" ? (
                      <div className="tableAction">
                        {item[col.key].map((action, i) => (
                          <span key={i}>
                            {action.type === "view"   && (
                              <a onClick={() => handleActionClick(action.type, item)}>
                                <span className="icon-view" title="View"></span>
                              </a>
                            )}
                            {action.type === "edit"   && (
                              <a onClick={() => handleActionClick(action.type, item)}>
                                <span className="icon-edit" title="Edit"></span>
                              </a>
                            )}
                            {action.type === "delete" && (
                              <a onClick={() => handleActionClick(action.type, item)}>
                                <span className="icon-delete" title="Delete"></span>
                              </a>
                            )}
                            {action.type === "toggleBTN" && (
                              <label className="toggle-switch">
                                <input
                                  type="checkbox"
                                  checked={item.isActive}                        
                                  onChange={() => handleActionClick("toggleBTN", item)}  
                                />
                                <span className="toggle-slider"></span>
                              </label>
                            )}
                          </span>
                        ))}
                      </div>
                    ) : (
                      item[col.key]
                    )}
                  </td>
              ))}
            </tr>
          ))}
          {currentItems.length === 0 && (
            <tr>
              <td colSpan={header.length} className="no-records">
                Data Not Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>


      {/* ─── Pagination ─────────────────────────────────────────────── */}
      {totalPages > 1 && (
        <div className="pagination-wrapper">

          {/* Showing X–Y of Z */}
          <span className="pagination-info">
            Showing {startIndex + 1}–{Math.min(endIndex, filteredItems.length)} of {filteredItems.length}
          </span>

          <div className="pagination-controls">
            {/* First */}
            <a
              className="page-btn"
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
            >«</a>

            {/* Prev */}
            <a
              className="page-btn"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >‹</a>

            {/* Page numbers */}
            {getPageNumbers().map((page) => (
              <a
                key={page}
                className={`page-btn ${currentPage === page ? "active" : ""}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </a>
            ))}

            {/* Next */}
            <a
              className="page-btn"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >›</a>

            {/* Last */}
            <a
              className="page-btn"
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
            >»</a>
          </div>

        </div>
      )}

    </>
  );
};
export default CustemDatatable;
