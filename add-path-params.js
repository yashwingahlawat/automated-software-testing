// Replace path parameters with fixed sample values before request is sent
function sendingRequest(msg, initiator, helper) {
    let uri = msg.getRequestHeader().getURI();
    let path = uri.getPath();

    // Define your fixed parameter values here
    let replacements = {
        "catg_item_code": "LOC_RURAL",
        "state_code_internal": "up",
        "district_id": 1,
        "staff_id": "parakh-admin"
    };

    // For each param, replace its value in the path if present as segment
    // This assumes params appear as /something/{param}/ or /something/paramValue/
    // We'll look for the param keys as placeholders and replace them
    for (let param in replacements) {
        // Replace placeholder style {param} if present
        let placeholder = "{" + param + "}";
        if (path.indexOf(placeholder) !== -1) {
            path = path.replace(placeholder, replacements[param]);
        } else {
            // If no placeholder, try regex to replace param values dynamically in path segments
            // For example: /category-items/oldValue --> /category-items/catg-001
            let regex = new RegExp("/" + param + "/[^/]+");
            if (regex.test(path)) {
                path = path.replace(regex, "/" + param + "/" + replacements[param]);
            }
        }
    }

    // Set the modified path back to the URI
    uri.setPath(path);
    msg.getRequestHeader().setURI(uri);
}

function responseReceived(msg, initiator, helper) {
    // Do nothing here
}
