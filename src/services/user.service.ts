import { UserRepository } from "../repositories/user.repository";
import { HTTP_STATUS, RESPONSE_STATUS } from "../utils/constant";

import { RESPONSE_MESSAGES } from "../utils/responseMsg.js";
export class UserService {
  private userRepo = new UserRepository();

  async createUser(payload: any) {
    const existingUser = await this.userRepo.findByEmail(payload.email);
    if (existingUser) {
      return {
        status: RESPONSE_STATUS.ERROR,
        message: RESPONSE_MESSAGES.EMAIL_ALREADY_IN_USE,
        httpStatus: HTTP_STATUS.BAD_REQUEST,
      };
    }

    const newUser = await this.userRepo.createUser(payload);

    return {
      status: RESPONSE_STATUS.SUCCESS,
      message: RESPONSE_MESSAGES.CREATED("User"),
      httpStatus: HTTP_STATUS.CREATED,
      data: newUser,
    };
  }
}
