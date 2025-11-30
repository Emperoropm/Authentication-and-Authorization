import {IsEnum, IsNumber,IsString,IsEmail,IsNotEmpty,IsPositive,MinLength } from "class-validator";

export type Userrole="admin" | "teacher" | "student";
export class UserAuth{
@IsNumber()
    id?:number;

    @IsNotEmpty({ message: "Name must not be empty" })
    @IsString({message:"Must be string"})
    // @MinLength(3,{message:"Must be more then 3 character"})
    name?:string;

    @IsNotEmpty({ message: "Email must not be empty" })
    @IsEmail({},{message:"Email must be valid"})
    email?:string;

    @IsNotEmpty({ message: "Password must not be empty" })
    // @MinLength(6,{message:"Must be more then 6 character"})
    password?:string;

    @IsEnum(["admin","student","teacher"],{message:"role must be teacher, admin or student"})
    role?:string;


    constructor(id:number,name:string,email:string,password:string,role:string){
        this.email=email;
        this.password=password;
        this.id=id;
        this.name=name;
        this.role=role;
    }



}