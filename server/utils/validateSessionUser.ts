import express, { NextFunction } from 'express'

export const validateSessionUser = (
    req: express.Request,
    res: express.Response,
    next: NextFunction
    ) => {
        if (!req.session || !req.session.user) {
            return res.status(401).json({ message: "Unauthorized: No user session found"});
        }
    
        const sessionUserId = req.session.user._id;
        const requestId = req.params.id;

        if (!requestId || requestId === undefined) {
            return res.status(403).json({message: "Forbidden: No input ID parameter to authenticate session."});
        }
        console.log("request Id: ", requestId, " Session Id: ", sessionUserId);
    
        if (requestId && requestId !== sessionUserId) {
            return res.status(403).json({message: "Forbidden: User does not match session user"});
        }
        console.log("User validated");
        next();
  }