import { useAuth } from "../../contexts/AuthProvider";
import { Link, Outlet } from "react-router-dom";

function AdminPanel() {
  return (
    <div>
      <div className="panelOptions">
        <Link to="categories">Categories</Link>
        <Link to="coupans">Coupons</Link>
        <Link to="products/add">Products</Link>
      </div>
      <div className="panelContent">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminPanel;
