// // types.d.ts
// import 'express';


// declare module 'express-serve-static-core' {
//     interface Request {
//         session: {
//         user: {
//             _id: string;
//             username: string;
//         };
//         destroy?: (callback: (err: Error | null) => void) => void; // Optional property
//         };
//     }
// } 
// types.d.ts
import 'express-session';

declare module 'express-session' {
    interface SessionData {
        user: {
        _id: string;
        username: string;
        };
    }
}