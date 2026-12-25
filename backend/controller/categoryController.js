import Category from "../model/categoryModel.js";
function createSlug(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
export async function addCategory(req, res) {
  try {
    const { name, slug, description } = req.body;
    const categorySlug = createSlug(slug || name);
    const existingCategory = await Category.findOne({
      name: name,
    });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Category  already exists",
      });
    }
    const category = new Category({
      name,
      slug: categorySlug,
      description,
    });

    await category.save();
    res.status(201).json({
      success: true,
      message: "Category added successfully",
      category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function updateCategory(req, res) {
  try {
    const { name, slug, description } = req.body;
    const actualId = req.params.id;
    const categorySlug = createSlug(slug || name);

    const category = await Category.findByIdAndUpdate(
      actualId,
      { name, slug: categorySlug, description },
      { new: true }
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function deleteCategory(req, res) {
  try {
    const actualId = req.params.id;
    const category = await Category.findByIdAndDelete(actualId);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
export async function getCategories(req, res) {
  try {
    const categories = await Category.find();

    res.json({
      success: true,
      categories: categories,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Something went wrong",
    });
  }
}
