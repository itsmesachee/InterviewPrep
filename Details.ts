import { username, getUsername } from "./Names";

function getName(){
    return username;
}

console.log(getName()+" ra bachaaaaaaaaa!!!!!")
getUsername()


//Default export
import A from "./Info"
console.log(A.info)
console.log(A.username1 + "This is referenced access with '.'")
