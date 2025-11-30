import { pool1 } from "../config/database";
import { Assignment } from "../models/assignment.model";
import { assignmentSql } from "../sql/assignment.sql";

export class AssignmentService{

    async insertQuery(assignment:Omit<Assignment,"id">):Promise<Assignment>{
        const result = await pool1.query(assignmentSql.insert,[assignment.assessor,assignment.assignment,assignment.notes,assignment.notice,assignment.date]);
        return result.rows[0];
    }

    async getAllQuery(assignment:Assignment):Promise<Assignment[]>{
        const result = await pool1.query(assignmentSql.getAll);
        return result.rows;
    }
    async deleteQuery(id:Assignment):Promise<void>{
        const result = await pool1.query(assignmentSql.delete,[id]);
    }
}