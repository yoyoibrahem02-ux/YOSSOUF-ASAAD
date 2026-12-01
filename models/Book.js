import mongoose from 'mongoose';
import { toJSONTransform } from './author.js';

const currentYear = new Date().getFullYear();

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Author',
      required: true,
    },
    year: {
      type: Number,
      required: true,
      validate: {
        validator: (v) => Number.isInteger(v) && v >= 1000 && v <= currentYear,
        message: `year must be an integer between 1000 and ${currentYear}`,
      },
    },
    genre: {
      type: String,
      enum: ['fiction', 'non-fiction', 'science', 'history', 'fantasy', 'other'],
      default: 'other',
    },
    read: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: null,
      validate: {
        validator: function (v) {
          if (v === null || v === undefined) return true;
          if (!this.read) return false;
          return Number.isInteger(v) && v >= 1 && v <= 5;
        },
        message: 'rating must be an integer from 1 to 5 and is only allowed when read is true',
      },
    },
    tags: {
      type: [
        {
          type: String,
          trim: true,
          lowercase: true,
          minlength: 1,
          maxlength: 20,
        },
      ],
      default: [],
      validate: {
        validator: (v) => Array.isArray(v) && v.length <= 5,
        message: 'tags cannot have more than 5 items',
      },
    },
  },
  {
    timestamps: true,
    strict: true,
    toJSON: { transform: toJSONTransform },
  }
);

bookSchema.index(
  { title: 1, author: 1 },
  { unique: true, collation: { locale: 'en', strength: 2 } }
);

export default mongoose.model('Book', bookSchema);