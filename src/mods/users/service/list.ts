import { Paginated, Pagination } from "../../../shared/pagination.js";
import { PublicUser } from "../db/_users.types.js";
import { usersRepository } from "../db/repository/index.js";

export const list = async (pagination: Pagination): Promise<Paginated<PublicUser>> => {
    return usersRepository.findAll(pagination);
};



