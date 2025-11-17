const Blog = require("../Model/BlogSchema"); // Use the `require` synta
const User = require("../Model/UserSchema");

exports.blogCreate = async (req, res) => {
    try {
        const { title, description, user, status } = req.body;
        const blog = await Blog.create({ title, description, user, status });

        await User.findByIdAndUpdate(user, { $push: { blog: blog._id } });

        if (blog) {
            return res.status(200).json(
                {
                    success: true,
                    message: "Blog created successfully",
                    blog: blog
                }
            );
        } else {
            return res.status(400).json({
                success: false,
                message: "Blog not created",
                blog: blog
            });
        }
    } catch (error) {
        console.log(error, "Error creating Blog");
        return res.status(500).json({
            success: false,
            message: "Internal server error",  // Generic message for the frontend
            error: error.message || error  // Send actual error message to frontend
        });

    }
};

// Like / Unlike a blog
exports.toggleLike = async (req, res) => {
    try {
        const { id } = req.params; // blog id
        const { userId } = req.body;
        if (!userId) return res.status(400).json({ success: false, message: "userId required" });
        const blog = await Blog.findById(id);
        if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
        const hasLiked = blog.likes.some(u => u.toString() === userId);
        if (hasLiked) {
            blog.likes = blog.likes.filter(u => u.toString() !== userId);
        } else {
            blog.likes.push(userId);
        }
        await blog.save();
        return res.status(200).json({ success: true, liked: !hasLiked, likesCount: blog.likes.length });
    } catch (error) {
        console.log(error, "Error toggling like");
        return res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
}

// Register a share
exports.registerShare = async (req, res) => {
    try {
        const { id } = req.params; // blog id
        const { userId } = req.body;
        const blog = await Blog.findById(id);
        if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
        blog.shares.push({ userId });
        await blog.save();
        return res.status(200).json({ success: true, sharesCount: blog.shares.length });
    } catch (error) {
        console.log(error, "Error registering share");
        return res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
}

// User dashboard stats
exports.getUserStats = async (req, res) => {
    try {
        const { userId } = req.params;
        // Fetch user blogs
        const blogs = await Blog.find({ user: userId }).populate('comments').lean();
        const total = blogs.length;
        const published = blogs.filter(b => b.status === 'published').length;
        const pending = blogs.filter(b => b.status === 'pending').length;
        const draft = blogs.filter(b => b.status === 'draft').length;
        const totalComments = blogs.reduce((acc, b) => acc + (b.comments?.length || 0), 0);
        const totalLikes = blogs.reduce((acc, b) => acc + (b.likes?.length || 0), 0);
        const totalShares = blogs.reduce((acc, b) => acc + (b.shares?.length || 0), 0);
        const topByComments = [...blogs].sort((a,b) => (b.comments?.length||0) - (a.comments?.length||0))[0] || null;
        const topByLikes = [...blogs].sort((a,b) => (b.likes?.length||0) - (a.likes?.length||0))[0] || null;
        const topByShares = [...blogs].sort((a,b) => (b.shares?.length||0) - (a.shares?.length||0))[0] || null;
        return res.status(200).json({
            success: true,
            summary: { total, published, pending, draft, totalComments, totalLikes, totalShares },
            top: { comments: topByComments, likes: topByLikes, shares: topByShares }
        });
    } catch (error) {
        console.log(error, "Error getting user stats");
        return res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
}

// Admin stats
exports.getAdminStats = async (_req, res) => {
    try {
        const [blogs, users] = await Promise.all([
            Blog.find({}).populate('user').populate('comments').lean(),
            User.find({}).lean()
        ]);
        const totalBlogs = blogs.length;
        const totalUsers = users.length;
        const totalLikes = blogs.reduce((acc, b) => acc + (b.likes?.length || 0), 0);
        const totalComments = blogs.reduce((acc, b) => acc + (b.comments?.length || 0), 0);
        const totalShares = blogs.reduce((acc, b) => acc + (b.shares?.length || 0), 0);
        const topBlogsByLikes = [...blogs].sort((a,b) => (b.likes?.length||0) - (a.likes?.length||0)).slice(0,5);
        const topBlogsByComments = [...blogs].sort((a,b) => (b.comments?.length||0) - (a.comments?.length||0)).slice(0,5);
        const topBlogsByShares = [...blogs].sort((a,b) => (b.shares?.length||0) - (a.shares?.length||0)).slice(0,5);
        const authorLikesMap = new Map();
        blogs.forEach(b => {
            const authorId = b.user?._id?.toString();
            if (!authorId) return;
            authorLikesMap.set(authorId, (authorLikesMap.get(authorId) || 0) + (b.likes?.length || 0));
        });
        const topAuthors = users
            .map(u => ({ user: u, likes: authorLikesMap.get(u._id.toString()) || 0 }))
            .sort((a,b) => b.likes - a.likes)
            .slice(0,5);
        return res.status(200).json({
            success: true,
            totals: { totalUsers, totalBlogs, totalLikes, totalComments, totalShares },
            top: {
                blogsByLikes: topBlogsByLikes,
                blogsByComments: topBlogsByComments,
                blogsByShares: topBlogsByShares,
                authorsByLikes: topAuthors
            }
        });
    } catch (error) {
        console.log(error, "Error getting admin stats");
        return res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
}
exports.getBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({})
            .populate({
                path: 'user',  // Populate the user of the blog
                // populate: {
                //     path: 'blog',  // Populate the 'blog' array inside the user document
                //     model: 'Blog'

                // }
            })
            .populate({
                path: 'comments', // Populate the comments on the blog
                populate: {
                    path: 'userId',   // Populate the user who made the comment
                    model: 'User',
                }
            });

        return res.status(200).json(blogs);
    } catch (error) {
        console.log(error, "Error getting Blog");
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};


exports.getSingleBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const blog = await Blog.findById(id).populate({
            path: "user",
            model: 'User',
            // populate: {
            //     path: 'blog',
            //     model: 'Blog'
            // }
        }).populate({
            path: 'comments',
            populate: {
                path: 'userId',
                model: 'User'
            }
        })
        if (blog) {
            return res.status(200).json({
                success: true,
                message: "Blog found successfully",
                blog
            });
        } else {
            return res.status(400).json({
                success: false,
                message: "Blog not found",
                blog
            });
        }

    } catch (error) {
        console.log(error, "Error getting Single Blog");
    }
}

exports.updateBlog = async (req, res) => {
    try {
        const blogId = req.params.id;
        const { title, description } = req.body;
        const updateBlog = await Blog.findByIdAndUpdate(blogId, { title, description });
        return res.status(200).json({
            success: true,
            message: "Blog updated successfully",
            blog: updateBlog
        });
    } catch (error) {
        console.log(error, "Error updating Blog");
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.deleteBlog = async (req, res) => {
    try {
        const blogId = req.params.id;
        const deleteBlog = await Blog.findByIdAndDelete(blogId);
        return res.status(200).json({
            success: true,
            message: "Blog deleted successfully",
            blog: deleteBlog
        });
    } catch (error) {
        console.log(error, "Error deleting Blog");
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}