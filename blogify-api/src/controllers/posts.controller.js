const getAllPosts = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      message: "All blog posts"
    }
  });
};

const getPostById = (req, res) => {
  const { id } = req.params;

  res.status(200).json({
    success: true,
    data: {
      message: `Details of post ${id}`
    }
  });
};

const createPost = (req, res) => {
  res.status(201).json({
    success: true,
    data: {
      message: "Post created successfully"
    }
  });
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost
};