import { Request, Response, NextFunction } from "express";
import { AssignmentService } from "../service/assignment.service";
export declare class AssignmentController {
    assignmentService: AssignmentService;
    constructor();
    insertAssignment(request: Request, response: Response, next: NextFunction): Promise<void>;
    getAllAssignment(request: Request, response: Response, next: NextFunction): Promise<void>;
    deleteAssignment(request: Request, response: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=assignment.controller.d.ts.map