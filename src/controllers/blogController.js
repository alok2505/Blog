import { Category, Post } from '../models/blogModel.js';

const getOrCreateCategory = async (categoryName) => {
    const normalizedName = categoryName?.trim();

    if (!normalizedName) {
        throw new Error('Category is required');
    }

    let category = await Category.findOne({ name: normalizedName });

    if (!category) {
        category = await Category.create({ name: normalizedName });
    }

    return category;
};

export const createBlog = async (req, res) => {
    try {
        const { title, body, category } = req.body;

        if (!title || !body || !category) {
            return res.status(400).json({ message: 'Title, body, and category are required' });
        }

        const categoryDoc = await getOrCreateCategory(category);
        const newPost = await Post.create({
            title,
            body,
            category: categoryDoc._id,
        });

        const populatedPost = await Post.findById(newPost._id).populate('category');

        res.status(201).json({ message: 'Post created successfully', post: populatedPost });
    } catch (error) {
        res.status(500).json({ message: 'Error creating post', error: error.message });
    }
};

export const getAllBlogs = async (req, res) => {
    try {
        const { category, page = 1, limit = 10 } = req.query;
        const pageNumber = Math.max(1, Number(page));
        const limitNumber = Math.min(50, Math.max(1, Number(limit)));
        const skip = (pageNumber - 1) * limitNumber;

        let filter = {};

        if (category) {
            const categoryDoc = await Category.findOne({ name: category });

            if (!categoryDoc) {
                return res.status(200).json({
                    posts: [],
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalPosts: 0,
                        totalPages: 0,
                    },
                });
            }

            filter.category = categoryDoc._id;
        }

        const [posts, totalPosts] = await Promise.all([
            Post.find(filter)
                .populate('category')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limitNumber),
            Post.countDocuments(filter),
        ]);

        res.status(200).json({
            posts,
            pagination: {
                page: pageNumber,
                limit: limitNumber,
                totalPosts,
                totalPages: Math.ceil(totalPosts / limitNumber),
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching posts', error: error.message });
    }
};

export const getBlogById = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id).populate('category');

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json({ post });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching post', error: error.message });
    }
};

export const updateBlog = async (req, res) => {
    try {
        const { title, body, category } = req.body;
        const updateData = {};

        if (title !== undefined) updateData.title = title;
        if (body !== undefined) updateData.body = body;

        if (category !== undefined) {
            const categoryDoc = await getOrCreateCategory(category);
            updateData.category = categoryDoc._id;
        }

        const updatedPost = await Post.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
            runValidators: true,
        }).populate('category');

        if (!updatedPost) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json({ message: 'Post updated successfully', post: updatedPost });
    } catch (error) {
        res.status(500).json({ message: 'Error updating post', error: error.message });
    }
};

export const deleteBlog = async (req, res) => {
    try {
        const deletedPost = await Post.findByIdAndDelete(req.params.id);

        if (!deletedPost) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json({ message: 'Post deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting post', error: error.message });
    }
};

