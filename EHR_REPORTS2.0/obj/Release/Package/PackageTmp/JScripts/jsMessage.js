var o = {
    msg100: "Please enter username",
    msg101: "Please enter Password",
    msg102: " Incorrect User Name or Password",
    msg103: "Please select an Application to perform the task.",
    msg104: "Session Expired. Redirecting to Login Page...",
    msg105: "The Patient accounts have been merged successfully.",
    msg106: "Accounts could not be merged, please retry. If issue persists, please contact Support.",
    msg107: "Status could not be updated, please retry. If issue persists, please contact Support.",
    msg108: "The User Account has been CUSTOMTEXT successfully.",
    msg109: "This account with ID: CUSTOMTEXT has already been selected for merging.",
    msg110: "Username already exists. Please enter a different Username.",
    msg111: "Please select the CONTROLNAME for the user.",
    msg112: "Please enter the CONTROLNAME.",
    msg113: "Password must contain at least 6 characters.",
    msg114: "Your confirmation password does not match with the entered password.",
    msg115: "Created Successfully",
    msg116: "Please enter the Human ID to be activated after merging Accounts.",
    msg117: "Please enter the Human ID to be deactivated after merging Accounts.",
    msg118: "The accounts to be activated and deactivated cannot be the same.",
    msg119: "The Human_IDs does not match with any existing Patient records.",
    msg120: "The Human_ID CUSTOMTEXT does not match with any Patient records.",
    msg121: "Please select at least one active account",
    msg122: "Please select at least one Inactive account",
    msg123: "The Patient accounts have been merged successfully.",
    msg124: "Username does not exist. Status not updated.",
    msg125: "The account is  already CUSTOMTEXT for this User.",
    msg126: "Please enter the Username.",
    msg127: "Password changed successfully.",
    msg128: "Username does not exist.Please enter a valid username.",
    msg129: "Please enter a valid CUSTOMTEXT to generate the XML.",
    msg130: "XML Generated successfully for XMLTYPE: XMLID."
};

var ctrl_id;
function globalalert(type, message, ctrl, dynamicData) {
    $(document).ready(function () {
        ctrl = '#' + ctrl;
        ctrl_id = ctrl;
        if(dynamicData == null || dynamicData == undefined)
            $(ctrl).css({ "height": "0px" }).append("<div class='col-md-6 alert alert-" + type + "'><a href='#' class='close' data-dismiss='alert' onclick='OnClosingAlert()'>&times;</a> " + message + "</div>").animate({ "height": "4.25em" });
        else {
            var modified_message = message;
            for (var i = 0; i < dynamicData.length; i++) {
                modified_message = modified_message.replace("{" + i + "}", dynamicData[i]);
            }
            $(ctrl).css({ "height": "0px" }).append("<div class='col-md-6 alert alert-" + type + "'><a href='#' class='close' data-dismiss='alert'>&times;</a> " + modified_message + "</div>").animate({ "height": "4.25em" });
        }
    });
}
function OnClosingAlert() {
    $(ctrl_id).animate({ "height": "0px" });
}

function getMessage(number) {
    if (o["msg"+number] != undefined)
        return o["msg"+number];
    else
        return "";
}