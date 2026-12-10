import { getLocalDateString } from "./date";

export function diffInDays (lastReleased:string):number{

    const today = new Date(getLocalDateString() + "T00:00:00");
    const lastDate = new Date(lastReleased + "T00:00:00");
    const oneDay = 86400000;

    return Math.floor((today.getTime() - lastDate.getTime()) / oneDay);   


}