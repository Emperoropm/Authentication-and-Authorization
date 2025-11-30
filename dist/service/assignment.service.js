"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentService = void 0;
const database_1 = require("../config/database");
const assignment_sql_1 = require("../sql/assignment.sql");
class AssignmentService {
    async insertQuery(assignment) {
        const result = await database_1.pool1.query(assignment_sql_1.assignmentSql.insert, [assignment.assessor, assignment.assignment, assignment.notes, assignment.notice, assignment.date]);
        return result.rows[0];
    }
    async getAllQuery(assignment) {
        const result = await database_1.pool1.query(assignment_sql_1.assignmentSql.getAll);
        return result.rows;
    }
    async deleteQuery(id) {
        const result = await database_1.pool1.query(assignment_sql_1.assignmentSql.delete, [id]);
    }
}
exports.AssignmentService = AssignmentService;
//# sourceMappingURL=assignment.service.js.map