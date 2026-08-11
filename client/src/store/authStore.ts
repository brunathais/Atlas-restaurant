import {create} from 'zustand';import type {User} from '../types';
type AuthState={user?:User;token?:string;setSession:(user:User,token:string)=>void;logout:()=>void};
export const useAuthStore=create<AuthState>((set)=>({token:localStorage.getItem('atlas.token')??undefined,setSession:(user,token)=>{localStorage.setItem('atlas.token',token);set({user,token});},logout:()=>{localStorage.removeItem('atlas.token');set({user:undefined,token:undefined});}}));
