import mongoose from 'mongoose';

export function toJSONTransform(doc, ret) {
  ret.id = ret._id.toString();
  delete ret._id;
  delete ret.__v;
  return ret;
}

const currentYear = new Date().getFullYear();

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100,
      unique: true,
    },
    born: {
      type: Number,
      validate: {
        validator: (v) =>
          v === undefined ||
          v === null ||
          (Number.isInteger(v) && v >= 1000 && v <= currentYear),
        message: `born must be an integer between 1000 and ${currentYear}`,
      },
    },
  },
  {
    timestamps: true,
    strict: true,
    toJSON: { transform: toJSONTransform },
  }
);

export default mongoose.model('Author', authorSchema);