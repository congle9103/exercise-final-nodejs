import { Schema, model } from 'mongoose';

const articleSchema = new Schema({
    title: {
        type: String,
        required: false,
        maxLength: 255 
    },keyword: {
        type: String,
        required: false,
        maxLength: 255 
    },description: {
        type: String,
        required: false,
        maxLength: 255 
    },content: {
        type: String,
        required: false,
        maxLength: 255 
    },date: {
        type: String,
        required: false,
        maxLength: 255 
    }
}, {
    timestamps: true, // Tự động thêm trường createdAt và updatedAt
    versionKey: false, // Tắt trường __v
});

const Article = model('Article', articleSchema);  

export default Article;