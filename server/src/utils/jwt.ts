import jwt from 'jsonwebtoken';import {env} from '../config/env.js';import type {Role} from '@prisma/client';
export const signAccessToken=(payload:{sub:string;role:Role})=>jwt.sign(payload,env.JWT_SECRET,{expiresIn:'15m'});
export const signRefreshToken=(payload:{sub:string})=>jwt.sign(payload,env.JWT_REFRESH_SECRET,{expiresIn:'7d'});
export const verifyAccessToken=(token:string)=>jwt.verify(token,env.JWT_SECRET) as {sub:string;role:Role};
