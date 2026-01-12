export class EDU_USERS {
  USER_ID: number;
  USERNAME: string;
  PASSWORD_HASH: string;
  PASSWORD?: string;
  ROLE: string;
  FIRST_NAME?: string;
  LAST_NAME?: string;
  EMAIL?: string;
  PHONE?: string;
  MAKE_BY: string;
  MAKE_DATE?: Date;
  UPDATED_BY?: string;
  UPDATED_DATE?: Date;
  AUTH_STATUS?: string;   // char -> string
  IS_ACTIVE?: boolean;
  IS_LOCKED?: boolean;
  LAST_LOGIN_DATE?: Date;
  LAST_LOGIN_IP?: string;
  TERMINAL_NM?: string;
  SESSION_ID?: string;
  FAILED_LOGIN_ATTEMPTS?: number;
  LAST_FAILED_LOGIN_DATE?: Date;
  SCHOOL_EIIN?: string;
  TOKEN_STRING?: string;
}