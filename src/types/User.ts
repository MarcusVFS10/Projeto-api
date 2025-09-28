export interface User{
    id:number,
    name:string,
    email:string,
    password:string,
    nasc:string,
    age:number,
    role?: "user" | "admin";
}