const { blogCreate, getSingleBlog, updateBlog, deleteBlog, getBlogs, toggleLike, registerShare, getUserStats, getAdminStats } = require('../Controller/BlogController');
const { commentCreate, getAllComments, deleteComment } = require('../Controller/CommentController');
const { userCreate, getUser, updateUser, getParticularUser, login } = require('../Controller/UserController');
const router = require('express').Router();


// Creating a User
router.post('/userRegister', userCreate);
router.post('/login', login);
router.get('/getUser', getUser);
router.get('/getParticularUser/:id', getParticularUser);
router.put('/updateUser/:id', updateUser);

// Creating a Blog
router.post('/blogCreate', blogCreate);
router.get('/getBlogs', getBlogs);
router.get('/getSingleBlog/:id', getSingleBlog);
router.put('/updateBlog/:id', updateBlog);
router.delete('/deleteBlog/:id', deleteBlog);

// Social interactions
router.post('/blog/:id/like', toggleLike);
router.post('/blog/:id/share', registerShare);

// Analytics
router.get('/stats/user/:userId', getUserStats);
router.get('/stats/admin/overview', getAdminStats);

// Creating a Comment 
router.post("/commentCreate", commentCreate)
router.get("/getAllComments", getAllComments)
router.delete("/deleteComment/:id", deleteComment)



module.exports = router