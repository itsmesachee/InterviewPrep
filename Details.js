"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Names_1 = require("./Names");
function getName() {
    return Names_1.username;
}
console.log(getName() + " ra bachaaaaaaaaa!!!!!");
(0, Names_1.getUsername)();
//Default export
var Info_1 = require("./Info");
console.log(Info_1.default.info);
console.log(Info_1.default.username1 + "This is referenced access with '.'");
