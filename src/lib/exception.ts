export enum ErrorCode {
  USER_NOT_FOUND = 1001,
  USER_ALREADY_EXISTS = 1002,
  INCORRECT_PASSWORD = 1003,
  UNPROCESSABLE_ENTITY = 2001,
  INTERNAL_EXCEPTION = 3001,
  UNAUTHORIZED = 4003,
  FORBIDDEN=4007
}

// custom error 
export class HttpException extends Error {
  readonly statusCode: number;
  readonly errorCode: ErrorCode;
  readonly errors?: unknown;

  constructor(message: string, errorCode: ErrorCode, statusCode: number, errors?: unknown) {
    super(message);
    this.name = this.constructor.name;
    this.errorCode = errorCode;
    this.statusCode = statusCode;
    this.errors = errors;

    Error.captureStackTrace?.(this, this.constructor);
  }
}

// bad request
export class BadRequestException extends HttpException {
  constructor(message: string, errorCode: ErrorCode) {
    super(message, errorCode, 400,null);
  }
}


// Validation Exception UnprocessableEntity
export class UnprocessableEntity extends HttpException{
    constructor(error:any,message:string,errorCode:number){
        super(message,errorCode,422,error)
    }
}

// internal exception 
export class internalException extends HttpException{
    constructor(message:string,errors:any,errorCode:number){
        super(message,errorCode,500,errors)
    }
}

// Not found exception
export class notFoundException extends HttpException{
    constructor(message:string,errorCode:ErrorCode){
        super(message,errorCode,404,null)
    }
}
// UNAuthorised exception
export class unAuthorizedException extends HttpException{
    constructor(message:string,errorCode:number,errors?:any){
        super(message,errorCode,401,errors)
    }
}

// forbidden exception
export class forbiddenException extends Error {
  code: ErrorCode;
  statusCode: number;

  constructor(message: string = "Forbidden", code: ErrorCode = ErrorCode.FORBIDDEN) {
    super(message);
    this.name = "ForbiddenException";
    this.code = code;
    this.statusCode = 403; // HTTP 403 Forbidden
    Error.captureStackTrace(this, this.constructor);
  }
}