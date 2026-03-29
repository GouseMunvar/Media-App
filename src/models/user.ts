import mongoose, { Document, Types, models, model } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  _id: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export const UserSchema = new mongoose.Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

UserSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

// ✅ FIX HERE (IMPORTANT)
const User = models.User || model<IUser>("User", UserSchema);

export default User;