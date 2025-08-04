import Product from '../models/productModel.js';

const addProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;

    let imageUrl = '';
    if (req.file) {
      imageUrl = req.file.path;
    }

    const product = await Product.create({
      name,
      price,
      description,
      category,
      image: imageUrl,
      date: Date.now()
    });

    console.log(product);
    return res.status(201).json({ success: true, message: "Product added", product });
  } catch (error) {
    console.error("Error adding product:", error);
    return res.status(500).json({ success: false, message: "Error adding product", error: error.message });
  }
};

const listProduct = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json({ success: true, products });
  } catch (error) {
    console.error("Error listing products:", error);
    res.status(500).json({ success: false, message: "Error listing products", error: error.message });
  }
};

const removeProduct = async (req, res) => {
  try {
    const { id } = req.body;
    
    const deleted = await Product.destroy({
      where: { id }
    });
    
    if (deleted) {
      res.json({ success: true, message: `Product ${id} removed` });
    } else {
      res.status(404).json({ success: false, message: `Product ${id} not found` });
    }
  } catch (error) {
    console.error("Error removing product:", error);
    res.status(500).json({ success: false, message: "Error removing product", error: error.message });
  }
};

const singleProduct = async (req, res) => {
  try {
    const { id } = req.query;

    const product = await Product.findByPk(id);
    
    if (product) {
      res.json({ success: true, product });
    } else {
      res.status(404).json({ success: false, message: `Product ${id} not found` });
    }
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ success: false, message: "Error fetching product", error: error.message });
  }
};

export { addProduct, listProduct, removeProduct, singleProduct };
