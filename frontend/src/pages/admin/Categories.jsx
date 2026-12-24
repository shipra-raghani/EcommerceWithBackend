import { useState, useEffect } from "react";
import instance from "../../axios";
import "../../App.css";

function Categories() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);

  // Get All Categories
  async function fetchCategories() {
    try {
      const response = await instance.get("/admin/categories");
      setCategories(response.data.categories);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  // Add and Update Category
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (editId) {
        await instance.put(`/admin/categories/${editId}`, {
          name,
          description,
        });
      } else {
        await instance.post("/admin/categories/add", {
          name,
          description,
        });
      }

      setName("");
      setDescription("");
      setEditId(null);
      fetchCategories();
    } catch (error) {
      console.log(error.message);
    }
  }

  // Edit Category
  function handleEdit(category) {
    setName(category.name);
    setDescription(category.description);
    setEditId(category._id);
  }

  // Delete Category
  async function handleDelete(id) {
    try {
      await instance.delete(`/admin/categories/${id}`);
      fetchCategories();
    } catch (error) {
      console.log(error.message);
    }
  }
  function handleEdit(category) {
    setName(category.name);
    setDescription(category.description);
    setEditId(category._id);
  }

  function handleCancel() {
    setName("");
    setDescription("");
    setEditId(null);
  }

  return (
    <div className="categories-container">
      <h2>Manage Categories</h2>

      <form className="category-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update Category" : "Add Category"}
        </button>

        {editId && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>

      <div className="category-table-container">
        <h3>All Categories</h3>

        <table className="category-table">
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Category Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.length > 0 ? (
              categories.map((category, index) => (
                <tr key={category._id}>
                  <td>{index + 1}</td>
                  <td>{category.name}</td>
                  <td>{category.description || "-"}</td>

                  <td>
                    <div className="category-actions">
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(category)}
                      >
                        <i className="fa-solid fa-pen-to-square"></i>
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(category._id)}
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="no-categories">
                  No Categories Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Categories;
