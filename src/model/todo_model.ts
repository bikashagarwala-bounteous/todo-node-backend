import mongoose, { Document, Schema } from "mongoose";

export interface ITodo extends Document {
  title: string;
  description? : string;
  completed: boolean;
  createdAt: Date;
}

const TodoSchema = new Schema<ITodo>({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String
  },
  completed: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const Todo = mongoose.model<ITodo>("Todo", TodoSchema);