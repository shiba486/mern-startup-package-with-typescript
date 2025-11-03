export interface IUser{
    firstName?:string,
    lastName?:string,
    username:string;
    email:string;
    password:string;
    role:'admin' | 'user',
    avatar?:string;
    address?:string;

}


export type UserData =
    Pick<IUser,'email' | 'password' | 'role'>