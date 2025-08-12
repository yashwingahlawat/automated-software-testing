// ECMA script to inject Authorization and Accept headers into every request
function sendingRequest(msg, initiator, helper) {
    msg.getRequestHeader().setHeader("Authorization", "Bearer " + java.lang.System.getenv("AUTH_TOKEN"));
    msg.getRequestHeader().setHeader("accept", "application/json");
}
function responseReceived(msg, initiator, helper) {}
