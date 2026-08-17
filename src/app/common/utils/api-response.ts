import { Response } from "express";
import { HttpStatus } from "../constants/http-status";

export class ApiResponse {
  // ok response
  static ok<T>(
    res: Response,
    message: string,
    data: T | null = null,
  ): Response {
    return res.status(HttpStatus.OK).json({ success: true, message, data });
  }

  // created response
  static created<T>(
    res: Response,
    message: string,
    data: T | null = null,
  ): Response {
    return res
      .status(HttpStatus.CREATED)
      .json({ success: true, message, data });
  }

  // no-content response
  static noContent(res: Response): Response {
    return res.status(HttpStatus.NO_CONTENT).send();
  }

  // paginated response
  static paginated<T>(
    res: Response,
    message: string,
    data: T,
    meta: {
      limit: number;
      page: number;
      total: number;
    },
  ): Response {
    return res.status(HttpStatus.OK).json({
      success: true,
      message,
      data,
      meta: {
        ...meta,
        totalPages: Math.ceil(meta.total / meta.limit),
        hasNextPage: meta.page * meta.limit < meta.total,
      },
    });
  }
}
