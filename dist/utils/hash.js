import bcrypt from "bcrypt";
export const hashPassword = async (pwd) => {
    return await bcrypt.hash(pwd, 10);
};
export const comparePassword = async (pwd, hashed) => {
    return await bcrypt.compare(pwd, hashed);
};
