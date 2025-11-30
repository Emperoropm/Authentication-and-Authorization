import { pool1 } from "../config/database";
import { AppError } from "../error/app.error";
import { UserAuth } from "../models/auth.model";

import { authSql } from "../sql/auth.sql";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt";



export class AuthService {


    async findUserByEmail(email: string): Promise<UserAuth> {
        const result = await pool1.query(authSql.findUserByEmail, [email]);
        return result.rows[0];
    }

    async insertQuery(userAuth: Omit<UserAuth, "id">): Promise<UserAuth> {

        const user: UserAuth = await this.findUserByEmail(userAuth.email!);
        // console.log("finnd email is "+user.email);
        // console.log("send from json email is "+userAuth.email);

        if (user) throw new AppError("Email already registered", 409, { email: "The email is already used" });

        const hashPassword = await bcrypt.hash(userAuth.password!, 10);

        const result = await pool1.query(authSql.insert, [userAuth.name, userAuth.email, hashPassword, userAuth.role]);
        return result.rows[0];
    }

    async loginQuery(email: string, password: string): Promise<string> {

        const user: UserAuth = await this.findUserByEmail(email);

        if (!user) throw new AppError("Email not exist", 401, { email: "Email not exist" });

        const match = await bcrypt.compare(password, user.password!);

        if (!match) throw new AppError("Invalid credentials", 401, { message: "Invalid password" });

        let token: string = generateToken({ id: user.id, email: user.email, role: user.role });
        return token;
    }


}
