import { useState, useEffect } from "react";
import instance from "../../axios";
import "../../App.css";

function Categories() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editingSlug, seteditingSlug] = useState(false);

  function createSlug(value) {
    return value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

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

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "name") {
      setName(value);

      if (!editingSlug) {
        setSlug(createSlug(value));
      }
    } else if (name === "slug") {
      setSlug(value);
      setSlugManuallyEdited(true);
    } else if (name === "description") {
      setDescription(value);
    }
  }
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
          slug,
          description,
        });
      }

      setName("");
      setDescription("");
      setSlug("");
      setEditId(null);
      fetchCategories();
    } catch (error) {
      console.log(error.message);
    }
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
    seteditingSlug(true);
    setSlug(category.slug);
    setDescription(category.description);
    setEditId(category._id);
    seteditingSlug(true);
  }

  function handleCancel() {
    setName("");
    setSlug("");
    setDescription("");
    setEditId(null);
    setSlugManuallyEdited(false);
  }

  return (
    <div className="categories-container">
      <h2>Manage Categories</h2>

      <form className="category-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Category Name"
          value={name}
          name="name"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="slug"
          placeholder="Enter Category Slug"
          value={slug}
          onChange={handleChange}
        />
        <textarea
          type="text"
          name="description"
          placeholder="Enter Description"
          value={description}
          onChange={handleChange}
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
