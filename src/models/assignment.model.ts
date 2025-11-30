import { IsString,IsNumber,IsPositive,IsDate,IsEnum,MinLength } from "class-validator";


export class Assignment{
    @IsNumber()
    id?:number;

    // @IsString()
    // @MinLength(4, {message:"Assesor name must be more then 4 character"})
    assessor?:string;

    @IsString({message:"Title must be in string"})
    assignment?:string;

    @IsString()
    notes?:string;

    @IsString()
    notice?:string;

  
    date?:Date;

    constructor(id:number,assessor:string,assignment:string,notes:string,notice:string,date:Date){
        this.id=id;
        this.assignment=assignment;
        this.assessor=assessor;
        this.notes=notes;
        this.notice=notice;
        this.date=date;
    }
}