"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.username1 = exports.username = void 0;
exports.getUsername = getUsername;
exports.username = "Raj Kundra!"; //Named Export
exports.username1 = "Shilpa Setty!"; //Named Export
function getUsername() {
    console.log(exports.username);
}
// we can also do the below
//export { username, getUsername }
