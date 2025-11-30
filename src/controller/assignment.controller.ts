import { Request, Response, NextFunction } from "express";
import { AssignmentService } from "../service/assignment.service";
import { Assignment } from "../models/assignment.model";
import { validate } from "class-validator";
import { AppError } from "../error/app.error";

export class AssignmentController {

    assignmentService: AssignmentService;
    constructor() {
        this.assignmentService = new AssignmentService();
    }

    async insertAssignment(request: Request, response: Response, next: NextFunction): Promise<void> {

        try {
            let assignment = new Assignment(request.body.id, request.body.assesor, request.body.assignment, request.body.notes, request.body.notice, request.body.date);
            const errors = await validate(assignment);
            if (errors.length > 0) {
                const validationError: Record<string, string> = {};
                for (const err of errors) {
                    if (err.constraints) {
                        const message = Object.values(err.constraints);
                        if (message.length > 0 && typeof message[0] === "string") {
                            validationError[err.property] = message[0];
                        }
                    }
                }
                throw new AppError("validation failed", 400, validationError);
            }
            const result = await this.assignmentService.insertQuery(request.body);

            response.status(201).json({
                message: "Successfully inserted",
                data: result
            });


        }
        catch (error) {
            next(error);
        }
    }

    async getAllAssignment(request: Request, response: Response, next: NextFunction): Promise<void> {
        const result = await this.assignmentService.getAllQuery(request.body);
        response.status(200).json({
            message: "Successfully fetched",
            data: result
        });
    }

    async deleteAssignment(request: Request, response: Response, next: NextFunction): Promise<void> {
        const result = await this.assignmentService.deleteQuery(request.body);
        response.status(200).json({

            message: "deleted successfully",
            data: result
        });
    }



}