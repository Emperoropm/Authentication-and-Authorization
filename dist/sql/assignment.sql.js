"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assignmentSql = void 0;
exports.assignmentSql = {
    getAll: "SELECT * FROM assignments",
    insert: "INSERT INTO assignments (assessor, assignment, notes, notice, date) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    update: "UPDATE assignments SET assessor = $1, assignment = $2,notes = $3, notice = $4, date = $5 WHERE id = $6 RETURNING *",
    delete: "DELETE FROM assignments WHERE id = $1",
    getById: "SELECT * FROM assignments WHERE id = $1"
};
//# sourceMappingURL=assignment.sql.js.map