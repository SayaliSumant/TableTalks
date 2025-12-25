import type { ComponentType } from "react";


export const activateRoute = (
    component: ComponentType<any>, 
    guards: (() => boolean)[], 
    fallback: ComponentType<any>) => {
        const result = guards.every(guard => guard());
        if(result) {
            return component;
        } else{
            return fallback;
        }
    }