import { Assignment } from "../models/assignment.model";
export declare class AssignmentService {
    insertQuery(assignment: Omit<Assignment, "id">): Promise<Assignment>;
    getAllQuery(assignment: Assignment): Promise<Assignment[]>;
    deleteQuery(id: Assignment): Promise<void>;
}
//# sourceMappingURL=assignment.service.d.ts.map