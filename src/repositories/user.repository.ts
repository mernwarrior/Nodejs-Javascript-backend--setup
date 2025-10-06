import { UserModel } from "../models/user.model";
import { IUser } from "../types/user.type";

export class UserRepository {
  // Create a new user
  async createUser(user: IUser) {
    return await UserModel.create(user);
  }

  // Find a user by email
  async findByEmail(email: string) {
    return await UserModel.findOne({ email });
  }

  // Find a user by ID
  async findById(id: string) {
    return await UserModel.findById(id);
  }

  // Update user by ID
  async updateUser(id: string, data: Partial<IUser>) {
    return await UserModel.findByIdAndUpdate(id, data, { new: true });
  }

  // Delete user by ID
  async deleteUser(id: string) {
    return await UserModel.findByIdAndDelete(id);
  }
}
