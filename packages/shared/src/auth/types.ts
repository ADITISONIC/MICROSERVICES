
export type UserRole = "USER" | "ADMIN"

export type JwtPayLoad = {
    userId: string,
    role: UserRole
}