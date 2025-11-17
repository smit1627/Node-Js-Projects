const mongoose = require('mongoose');
const { Schema } = mongoose;

const commonSchema = {
    type: String,
    trim: true,
};

// If you want to set a default value for description
const BlogSchema = new Schema({
    title: { ...commonSchema },
    description: {
        ...commonSchema,
    },
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }],
    status: {
        type: String,
        enum: ['draft', 'pending', 'published'],
        default: 'published'
    },
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    shares: [{
        userId: { type: Schema.Types.ObjectId, ref: 'User' },
        createdAt: { type: Date, default: Date.now }
    }]
}, { timestamps: true });



const Blog = mongoose.model("Blog", BlogSchema);
module.exports = Blog;
