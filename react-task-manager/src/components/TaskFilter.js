import { useSelector, useDispatch } from "react-redux";
import { setFilter, selectFilter } from "../redux/tasksSlice";

const FILTERS = ["All", "High", "Medium", "Low"];

export default function TaskFilter() {
  const dispatch = useDispatch();
  const active = useSelector(selectFilter);

  return (
    <div className="filter-bar">
      {FILTERS.map((f) => (
        <button
          key={f}
          className={`filter-btn ${active === f ? "active" : ""}`}
          onClick={() => dispatch(setFilter(f))}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
