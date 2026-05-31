import bcrypt from "bcryptjs";
import mongoose, { Document, Schema, Types } from "mongoose";

export interface IUser extends Document {
  _id: Types.ObjectId;
  email: string;
  password?: string;
  comparePassword(candidate: string): Promise<boolean>;
  role: "user" | "admin";
  firstName: string;
  middleName?: string;
  lastName?: string;
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
      maxlength: [255, "Email is too long"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },
    role: {
      type: String,
      required: [true, "Role is required"],
      enum: {
        values: ["user", "admin"],
        message: "Role must be one of user / admin",
      },
      default: "user",
      index: true,
    },
    firstName: { type: String, required: true, trim: true },
    middleName: { type: String, trim: true },
    lastName: { type: String, trim: true },
  },
  {
    timestamps: true,
  },
);

// Hash password before saving
UserSchema.pre("save", async function () {
  const user = this as IUser;

  if (!user.isModified("password")) return;

  const salt = await bcrypt.genSalt(12);
  user.password = await bcrypt.hash(user.password as string, salt);
});

// Compare method for login
UserSchema.methods.comparePassword = async function (
  candidate: string,
): Promise<boolean> {
  return bcrypt.compare(candidate, this.password);
};

// Hide sensitive fields in JSON
UserSchema.set("toJSON", {
  transform: function (_doc, ret) {
    const { password, __v, ...cleanRet } = ret;
    return cleanRet;
  },
});

export default mongoose.model<IUser>("User", UserSchema);
