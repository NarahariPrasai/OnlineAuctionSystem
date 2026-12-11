import ApiError from "../utils/ApiError";

export function requireRole(role){
    return (req, res, next) => {
        if(!req.user || req.user.role !== role ){
            throw new ApiError(403, 'FORBIDDEN', 'You do not have permission to do this');
        }
        next();
    }
}