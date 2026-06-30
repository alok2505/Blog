import blogModel from '../models/blogModel.js';

export const createBlog = async (req, res) => {
    try {
        const { title, body, category } = req.body;

        const newBlog = new blogModel({
            title,
            body,
            category
        });

        await newBlog.save();

        res.status(201).json({ message: 'Blog created successfully', blog: newBlog });
    } catch (error) {
        res.status(500).json({ message: 'Error creating blog', error: error.message });
    }
};

export const getAllBlogs = async (req, res) => {
    try {
        const { category } = req.query;
       
        let blogs;
        if (category) {
            blogs = await blogModel.find({ category });
        } else {
            blogs = await blogModel.find();
        }
        res.status(200).json({ blogs });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching blogs', error: error.message });
    }
};

