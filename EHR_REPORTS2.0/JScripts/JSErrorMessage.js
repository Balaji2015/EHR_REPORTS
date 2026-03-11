var FromScreen;
var tab_for_blockdays;
var x = 0;
var count = 0;
window.onerror = function (msg, url, lineNo, columnNo, error) {
    debugger;
    if (msg.indexOf("Transaction XML") > -1) {
        { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
        if (top.window.document.getElementById('ctl00_Loading')!=null)
            top.window.document.getElementById('ctl00_Loading').style.display = "none";
        alert(msg.split('$')[1]);
       // DisplayErrorMessage('000037');
    }
}

function DisplayErrorMessage(ErrorNo, NotificationName, Messagelist) {

    var bCheckTrue = localStorage.getItem("ErrorCheck");

    if (bCheckTrue == "true") {
        localStorage.__proto__.localStorageSave = null;
        localStorage.setItem("ErrorCheck", "");
        $(window.top.document).find('#btnErrorOk').off('click');
        $(window.top.document).find('#btnErrorCancel').off('click');
        return true;
    }
    else if (bCheckTrue == "false") {

        localStorage.__proto__.localStorageSave = null;
        localStorage.setItem("ErrorCheck", "");
        $(window.top.document).find('#btnErrorOk').off('click');
        $(window.top.document).find('#btnErrorCancel').off('click');
        return false;
    }
    var msgList = loadXMLDoc('ErrorMessage.xml' + "?version=" + sessionStorage.getItem("ScriptVersion"));//BugID:40306 .to load new xml on version change.
    if (msgList != null) {
        var Msg = msgList[ErrorNo].split('-');
        var Message = Msg[1];
        var ErrType = Msg[0];
        if (Messagelist != undefined) {
            if (Messagelist.length != 0) {
                var Msg = Messagelist.split('-');;
                for (var i = 0; i < Msg.length; i++) {
                    var replaceMsg = '{' + i + '}';
                    var Message = Message.replace(replaceMsg, Msg[i]);

                }
            }
        }
        switch (ErrType) {
            case "OK":
                if ($(window.top.document).find('#divErrorMessage').modal == undefined || $(window.top.document).find('#divErrorMessage').length == 0)
                    alert(Message, "350", "150", "alert");
                else {
                    $(window.top.document).find('#pErrorMsg').html(Message);
                    $(window.top.document).find('#divErrorMessage').modal({ backdrop: 'static', keyboard: false }, 'show');
                    $(window.top.document).find('#btnErrorOk').css("display", "none");
                    $(window.top.document).find('#btnErrorCancel').css("display", "none");
                    $(window.top.document).find('#btnErrorOkCancel').css("display", "");
                }
                break;
            case "OKCANCEL":


                if ($(window.top.document).find('#divErrorMessage').modal == undefined || $(window.top.document).find('#divErrorMessage').length == 0) {
                    if (window.confirm(Message) == true) {
                        var z = 1;
                        return true;
                    }
                    else {
                        var z = 2;
                        return false;
                    }
                }
                else {
                    $(window.top.document).find('#pErrorMsg').html(Message);


                    $(window.top.document).find('#divErrorMessage').modal({ backdrop: 'static', keyboard: false }, 'show');
                    $(window.top.document).find('#btnErrorCancel').css("display", "");
                    $(window.top.document).find('#btnErrorOk').css("display", "");
                    $(window.top.document).find('#btnErrorOkCancel').css("display", "none");
                    localStorage.__proto__.localStorageSave = arguments.callee.caller;

                    $(window.top.document).find('#btnErrorOk').click(function () { localStorage.setItem("ErrorCheck", "true"); if (localStorage.__proto__.localStorageSave != null) { localStorage.localStorageSave() }; $(window.top.document).find('#divErrorMessage').modal('hide'); return false; });


                    $(window.top.document).find('#btnErrorCancel').click(function () { localStorage.setItem("ErrorCheck", "false"); if (localStorage.__proto__.localStorageSave != null) { localStorage.localStorageSave() }; $(window.top.document).find('#divErrorMessage').modal('hide'); return false; });

                }

                break;
            case "ToolStrip":
                // var WindowManager= $find('WindowMngr').GetWindowByName('MessageWindow'); 
                // 
                //var win = radalert(Message,null,null,WindowManager.get_title());
                //win.setSize(250, 100);
                //win.center();
                // 
                //  win.set_iconUrl("Resources/16_16.ico"); 
                //  $telerik.$('.RadWindow .radalert A.rwPopupButton').css('display', 'none'); 
                //  $telerik.$('.RadWindow div.rwDialogPopup.radalert').css('background-image', 'none');  
                //   window.setTimeout(function()
                //    {
                //        win.close();
                //    }, 2000);   
                var div_element = window.top.document.getElementById('tbGeneral');
                var warning_message_label = window.top.document.getElementById('ctl00_Warning_Message');
                warning_message_label.textContent = Message;
                warning_message_label.style.display = "inline-block";
                warning_message_label.style.color = "red";
                warning_message_label.style.position = "absolute";
                var curleft = curtop = 0;
                if (div_element.offsetParent) {
                    do {
                        curleft += div_element.offsetLeft;
                        curtop += div_element.offsetTop;
                    } while (div_element = div_element.offsetParent);
                }
                curtop += 7;
                //warning_message_label.style.top = curtop + "px";
                warning_message_label.style.top = "35px";
                warning_message_label.style.right = "10px";
                window.top.setTimeout(function () {
                    warning_message_label.style.display = "none";
                }, 5000);
                break;
            case "YesNoCancel":
                var obj = new Array();
                FromScreen = NotificationName;
                obj.push("Title=" + "Navigation");
                obj.push("ErrorMessages=" + Message);
                var result = radopen("frmValidationArea.aspx?Title=Message&ErrorMessages=" + Message, "MessageWindow");
                var WindowName = $find('MessageWindow');
                WindowName.setSize(280, 100);
                WindowName.SetModal(true);
                WindowName.set_visibleStatusbar(false);
                WindowName.set_behaviors(Telerik.Web.UI.WindowBehaviors.Close);
                WindowName.set_keepInScreenBounds(true);
                WindowName.set_centerIfModal(true);
                WindowName.center();
                WindowName.set_iconUrl("Resources/16_16.ico");
                $telerik.$('.RadWindow .rwControlButtons')[0].style.display = "none";

                var width = "270px";
                var Height = "85px";

                var iFrames = $telerik.$('.RadWindow .rwWindowContent iframe');

                for (i = 0; i < iFrames.length; i++) {
                    var n = iFrames[i].src.indexOf("frmValidationArea.aspx");
                    if (n >= 0) {
                        iFrames[i].style.height = "85px";
                        iFrames[i].style.width = "270px";
                    } else {
                        iFrames[i].style.height = "100%";
                        iFrames[i].style.width = "100%";
                    }
                }

                WindowName.add_close(OnClientCloseNavigation);
                break;
        }
    }
}

function DisplayErrorMessageList(ErrorNo, Messagelist) {
    var msgList = loadXMLDoc('ErrorMessage.xml' + "?version=" + sessionStorage.getItem("ScriptVersion"));//BugID:40306 .to load new xml on version change.
    if (msgList != null) {
        var Err = msgList[ErrorNo].split('-');
        Errmessage = Err[1];
        var Msg = Messagelist.split('-');;
        for (var i = 0; i < Msg.length; i++) {
            var replaceMsg = '{' + i + '}';
            var Errmessage = Errmessage.replace(replaceMsg, Msg[i]);

        }
        if ($(window.top.document).find('#divErrorMessage').modal == undefined || $(window.top.document).find('#divErrorMessage').length == 0)
            alert(Errmessage, "350", "150", "alert");
        else {
            $(window.top.document).find('#pErrorMsg').html(Errmessage);
            $(window.top.document).find('#divErrorMessage').modal({ backdrop: 'static', keyboard: false }, 'show');
            $(window.top.document).find('#btnErrorOk').css("display", "none");
            $(window.top.document).find('#btnErrorCancel').css("display", "none");
            $(window.top.document).find('#btnErrorOkCancel').css("display", "");
        }
    }
}
function GetClientId(strid) {
    var count = document.forms[0].length; var i = 0; var eleName; for (i = 0; i < count; i++)
    { eleName = document.forms[0].elements[i].id; pos = eleName.indexOf(strid); if (pos >= 0) break; }
    return eleName;
}

function GetLocalTime() {
    var dt = new Date();
    var now = new Date();
    var then = now.getDay() + '-' + (now.getMonth() + 1) + '-' + now.getFullYear(); then += ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
    var utc = (now.getUTCMonth() + 1) + '/' + now.getUTCDate() + '/' + now.getUTCFullYear(); utc += ' ' + now.getUTCHours() + ':' + now.getUTCMinutes() + ':' + now.getUTCSeconds();
    return utc;
}


function loadXMLDoc(dname) {
    
    if (window.XMLHttpRequest) {
        var ErrorMessageTable = new Array();
        xhttp = new XMLHttpRequest();
        xhttp.open("GET", dname, false);
        xhttp.overrideMimeType("text/xml");
        xhttp.send();
        xmlDoc = xhttp.responseXML;
        if (xmlDoc == null) {
            console.log(xhttp.status + xhttp.statusText);
            if (count < 1) {
                count++;
                var ErrMsgTableRetry = loadXMLDoc(dname);
                return ErrMsgTableRetry;
            }
            else {
                count = 0;
                return null;
            }
        }
        else
            count = 0;
        var AllMessages = xmlDoc.getElementsByTagName('Message');
        for (var i = 0; i < AllMessages.length; i++) {
            ErrorMessageTable[AllMessages[i].attributes[0].nodeValue] = AllMessages[i].attributes[1].nodeValue + '-' + AllMessages[i].attributes[2].nodeValue;
        }
        return ErrorMessageTable;
    }
    else {
        var ErrorMessageTable = new Array();
        var xmlDoc = new ActiveXObject("Microsoft.XMLDOM");
        xmlDoc = new ActiveXObject("Microsoft.XMLHTTP");
        xmlDoc.async = "false";
        xmlDoc.load(xmlFile);
        if (xmlDoc != null && xmlDoc != undefined)
            count = 0;
        var xmlObj = xmlDoc.documentElement;
        var XMLList = xmlObj.getElementsByTagName("Message");
        for (var i = 0; i < XMLList.length; i++) {
            ErrorMessageTable[XMLList[i].getAttribute("number")] = XMLList[i].getAttribute("Type") + '-' + XMLList[i].getAttribute("Text");
        }
        return ErrorMessageTable;
    }

}
//Added by manimaran for showing - symbol
function ShowErrorMessageList(ErrorNo, Messagelist) {
    var Err = loadAllXMLDocMessage('ErrorMessage.xml' + "?version=" + sessionStorage.getItem("ScriptVersion"))[ErrorNo].split('|');//BugID:40306 .to load new xml on version change.
    var Errmessage = Err[1];
    var ErrType = Err[0];
    if (Messagelist != undefined) {
        var Msg = Messagelist.split('-');;
        for (var i = 0; i < Msg.length; i++) {
            var replaceMsg = '{' + i + '}';
            var Errmessage = Errmessage.replace(replaceMsg, Msg[i]);

        }
    }
    switch (ErrType) {
        case "OK":
            alert(Errmessage, "350", "150", "alert");
            break;
        case "OKCANCEL":
            if (window.confirm(Errmessage) == true) {
                var x = 1;
                return true;
            }
            else {
                var x = 2;
                return false;
            }
        case "ToolStrip":
            var warning_message_label = window.top.document.getElementById('lblMessage');
            if (warning_message_label == null || warning_message_label == undefined) {
                var WindowManager = $find('WindowMngr').GetWindowByName('MessageWindow');
                var win = radalert(Errmessage, null, null, WindowManager.get_title());
                win.setSize(300, 100);
                win.center();
                win.set_iconUrl("Resources/16_16.ico");
                $telerik.$('.RadWindow .radalert A.rwPopupButton').css('display', 'none');
                $telerik.$('.RadWindow div.rwDialogPopup.radalert').css('background-image', 'none');
                window.setTimeout(function () {
                    win.close();
                }, 2000);
                //break;
            }
            else {
                var warning_message_label = window.top.document.getElementById('lblMessage');
                warning_message_label.textContent = Errmessage;
                warning_message_label.style.display = "inline-block";
                warning_message_label.style.color = "red";
                warning_message_label.style.position = "absolute";
                warning_message_label.style.top = "30px";
                warning_message_label.style.right = "10px";
                window.top.setTimeout(function () {
                    warning_message_label.style.display = "none";
                }, 5000);

            }
            break;
    }
}
function GetClientId(strid) {
    var count = document.forms[0].length; var i = 0; var eleName; for (i = 0; i < count; i++)
    { eleName = document.forms[0].elements[i].id; pos = eleName.indexOf(strid); if (pos >= 0) break; }
    return eleName;
}

function loadAllXMLDocMessage(dname) {
    if (window.XMLHttpRequest) {
        var ErrorMessageTable = new Array();
        xhttp = new XMLHttpRequest();
        xhttp.open("GET", dname, false);
        xhttp.send();
        xmlDoc = xhttp.responseXML;
        var AllMessages = xmlDoc.getElementsByTagName('Message');
        for (var i = 0; i < AllMessages.length; i++) {
            ErrorMessageTable[AllMessages[i].attributes[0].nodeValue] = AllMessages[i].attributes[1].nodeValue + '|' + AllMessages[i].attributes[2].nodeValue;
        }
        return ErrorMessageTable;
    }
    else {
        var ErrorMessageTable = new Array();
        var xmlDoc = new ActiveXObject("Microsoft.XMLDOM");
        xmlDoc = new ActiveXObject("Microsoft.XMLHTTP");
        xmlDoc.async = "false";
        xmlDoc.load(xmlFile);
        var xmlObj = xmlDoc.documentElement;
        var XMLList = xmlObj.getElementsByTagName("Message");
        for (var i = 0; i < XMLList.length; i++) {
            ErrorMessageTable[XMLList[i].getAttribute("number")] = XMLList[i].getAttribute("Type") + '-' + XMLList[i].getAttribute("Text");
        }
        return ErrorMessageTable;
    }

}
function OnClientCloseNavigation(oWindow, args) {
    var arg = args.get_argument();
    if (FromScreen == "Patient Chart Close" || FromScreen == "LogOut") {
        if (arg == "Yes") {
            var currentTab = window.parent.parent.parent.parent.theForm.ctl00_hdnCurrentTab.value;
            if (FromScreen == "Patient Chart Close")
                window.parent.parent.parent.parent.theForm.ctl00_hdnCurrentTab.value += "CloseChart";
            else
                window.parent.parent.parent.parent.theForm.ctl00_hdnCurrentTab.value += "LogOut";
            var IDs = window.top.frames[0].frameElement.contentDocument.getElementById('hdnSaveButtonID').value.split(',');
            if (IDs.length == 1) {
                var save_button;
                save_button = window.top.frames[0].frameElement.contentDocument.getElementById('pageContainer').control.get_selectedPageView().get_element().getElementsByTagName("iframe")[0].contentDocument.getElementById(IDs[0]);
                if (save_button != undefined || save_button != null) {
                    save_button.click();
                    return;
                }
            } else if (IDs.length == 2) {
                var childControlsofParentContainer = window.top.frames[0].frameElement.contentDocument.getElementById('pageContainer').control.get_selectedPageView().get_element().getElementsByTagName("iframe")[0].contentWindow.$telerik.radControls;
                for (var count = (childControlsofParentContainer.length - 1) ; count >= 0; count--) {
                    if (childControlsofParentContainer[count]._element.id == IDs[1]) {
                        var MultiPage = childControlsofParentContainer[count];
                        break;
                    }
                }
                var childControlsofChildContainer = MultiPage.get_selectedPageView().get_element().getElementsByTagName("iframe")[0].contentWindow.$telerik.radControls;
                for (var count = (childControlsofChildContainer.length - 1) ; count >= 0; count--) {
                    if (childControlsofChildContainer[count]._element.id == IDs[0]) {
                        var save_button = childControlsofChildContainer[count];
                        if (MultiPage.get_selectedPageView()._contentUrl.indexOf('frmOtherHistory.aspx') > -1)
                            var add_button = MultiPage.get_selectedPageView().get_element().getElementsByTagName("iframe")[0].contentDocument.getElementById('btnSave');
                        if (save_button != undefined && save_button != null) {
                            save_button.click();
                            if (add_button != undefined && add_button != null) {
                                if (add_button.control._enabled)
                                    add_button.click();
                            }
                            return;
                        }
                        break;
                    }
                }
            }
        }
        else
            if (arg == "No") {
                window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "false";
                if (FromScreen == "Patient Chart Close")
                    window.parent.parent.parent.parent.theForm.ctl00_hdnCurrentTab.value += "CloseChart";
                else
                    window.parent.parent.parent.parent.theForm.ctl00_hdnCurrentTab.value += "LogOut";
                document.getElementById('ctl00_Button1').click();
            }
    }
    else if (FromScreen == undefined) {

        var MsgType = document.getElementById(GetClientId("hdnMessageType"));
        if (MsgType != null || MsgType != undefined) {
            MsgType.value = arg;
            oWindow.remove_close(OnClientCloseNavigation);
            oWindow.close();
            document.getElementById(GetClientId("btnMessageType")).click();
        }
        else {
            var MsgType = document.getElementById("hdnMessageType");
            if (MsgType != null || MsgType != undefined) {
                MsgType.value = arg;
                oWindow.remove_close(OnClientCloseNavigation);
                oWindow.close();
                document.getElementById("btnMessageType").click();
            }
        }

    }
    else if (FromScreen == "EncounterTabClick") {
        var tabstrip = window.top.frames[0].frameElement.contentDocument.getElementById('tabStripEncounter').control;
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[0] != "first" && text[1] == "") {
            if (arg == "Yes")
                TabClick.value += "second,true";
            else if (arg == "No")
                TabClick.value += "second,false";
            else if (arg == "Cancel")
                TabClick.value += "second,cancel";

            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
    }
    else if (FromScreen == "QuestionnaireTabClick") {
        var tabstrip = $find('RadTabStrip2');
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[0] != "first" && text[1] == "") {
            if (arg == "Yes")
                TabClick.value += "second,true";
            else if (arg == "No")
                TabClick.value += "second,false";
            else if (arg == "Cancel")
                TabClick.value += "second,cancel";

            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
        window.top.document.getElementById('ctl00_Loading').style.display = "block";
    }
    else if (FromScreen == "PFSHTabClick") {
        var tabstrip = $find('RadTabStrip1');
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[0] != "first" && text[1] == "") {
            if (arg == "Yes")
                TabClick.value += "second,true";
            else if (arg == "No")
                TabClick.value += "second,false";
            else if (arg == "Cancel")
                TabClick.value += "second,cancel";

            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
        window.top.document.getElementById('ctl00_Loading').style.display = "block";
    }
    else if (FromScreen == "AssessmentTabClick") {
        var tabstrip = $find('tbAssessment');
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[0] != "first" && text[1] == "") {
            if (arg == "Yes")
                TabClick.value += "second,true";
            else if (arg == "No")
                TabClick.value += "second,false";
            else if (arg == "Cancel")
                TabClick.value += "second,cancel";

            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
        window.top.document.getElementById('ctl00_Loading').style.display = "block";
    }
    else if (FromScreen == "ExamTabClick") {
        var tabstrip = $find('RadTabStrip1');
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[0] != "first" && text[1] == "") {
            if (arg == "Yes")
                TabClick.value += "second,true";
            else if (arg == "No")
                TabClick.value += "second,false";
            else if (arg == "Cancel")
                TabClick.value += "second,cancel";

            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
    }
    else if (FromScreen == "OrdersTabClick") {
        var tabstrip = $find('tabOrders');
        if (window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick') != null)
            var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        else
            var TabClick = window.top.document.getElementById('ctl00_C5POBody_hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[0] != "first" && text[1] == "") {
            if (arg == "Yes")
                TabClick.value += "second,true";
            else if (arg == "No")
                TabClick.value += "second,false";
            else if (arg == "Cancel")
                TabClick.value += "second,cancel";

            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null) {
                window.top.document.getElementById('ctl00_Loading').style.display = "block";
                tab.click();

            }
        }
        //window.top.document.getElementById('ctl00_Loading').style.display = "block";
    }
    else if (FromScreen == "PlanTabClick") {
        var tabstrip = $find('tbPlanTab');
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[0] != "first" && text[1] == "") {
            if (arg == "Yes")
                TabClick.value += "second,true";
            else if (arg == "No")
                TabClick.value += "second,false";
            else if (arg == "Cancel")
                TabClick.value += "second,cancel";

            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null) {
                window.top.document.getElementById('ctl00_Loading').style.display = "block";
                tab.click();
            }
        }
        //window.top.document.getElementById('ctl00_Loading').style.display = "block";
    }

    else if (FromScreen == "BlockDaysTabClick") {
        var tabstrip = $find('tabBlockDays');
        if (window.parent.document.getElementById('ctl00_hdnTabClick') != null)
            var TabClick = window.parent.document.getElementById('ctl00_hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[0] != "first" && text[1] == "") {
            if (arg == "Yes")
                TabClick.value += "second,true";
            else if (arg == "No")
                TabClick.value += "second,false";
            else if (arg == "Cancel")
                TabClick.value += "second,cancel";
            tab_for_blockdays = tabstrip;
            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
    }

    else if (FromScreen == "MoveToButtonsClick") {
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[0] != "first" && text[1] == "") {
            if (arg == "Yes")
                TabClick.value += "second,true";
            else if (arg == "No") {
                if (window.top.frames[0].frameElement.contentDocument.getElementById('pageContainer').control.get_selectedPageView()._contentUrl.indexOf('PlanTab') > 0) {
                    if (window.top.frames[0].frameElement.contentDocument.getElementById('pageContainer').control.get_selectedPageView().get_element().getElementsByTagName("iframe")[0].contentDocument.getElementById('rdmpPlanTab').control.get_selectedPageView()._contentUrl.indexOf('frmGeneralPlanNew') > 0)
                        TabClick.value += "second,cancel";
                    else
                        TabClick.value += "second,false";
                }
                else
                    TabClick.value += "second,false";
            }
            else if (arg == "Cancel")
                TabClick.value += "second,cancel";

            var button = $find(text[0]);
            if (button != null)
                button.click(true);
        }
    }
    else if (FromScreen == "PatientChartTreeViewNodeClick") {
        var treeview = document.getElementById('ctl00_C5POBody_trvPatinetChart').control;
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[0] != "first" && text[1] == "") {
            if (arg == "Yes")
                TabClick.value += "second,true";
            else if (arg == "No")
                TabClick.value += "second,false";
            else if (arg == "Cancel")
                TabClick.value += "second,cancel";

            var node = treeview.findNodeByText(text[0]);
            if (node != null) {
                $(node._element).click();
                if (arg == "No")
                    node.select();
            }
        }
    }
    // The following block of code must always be executed only at the end of this method.
    // If statements need to be added, kindly include them before this code block.-Pujhitha
    if (arg == "Cancel") {
        window.top.document.getElementById('ctl00_Loading').style.display = "none";
    }

}
function SavedSuccessfully_NowProceed(screen) {
    if ((window.parent.parent.parent.parent.theForm.ctl00_hdnCurrentTab.value.indexOf("CloseChart") > -1) || (window.parent.parent.parent.parent.theForm.ctl00_hdnCurrentTab.value.indexOf("LogOut") > -1)) {
        window.parent.parent.parent.parent.theForm.ctl00_Button1.click();
        return;
    }
    if (screen == "EncounterTabClick") {
        if (window.top.frames[0].frameElement.contentDocument.getElementById('tabStripEncounter') != null || window.top.frames[0].frameElement.contentDocument.getElementById('tabStripEncounter') != undefined) {
            var tabstrip = window.top.frames[0].frameElement.contentDocument.getElementById('tabStripEncounter').control;
            var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
            var text = TabClick.value.split('$#$');
            if (text[1] == "third") {
                var tab = tabstrip.findTabByText(text[0]);
                if (tab != null)
                    tab.click();
            }
        }
    }
    else if (screen == "QuestionnaireTabClick") {
        var tabstrip = window.parent.theForm.ownerDocument.getElementById('RadTabStrip2').control;
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[1] == "third") {
            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
    }
    else if (screen == "AssessmentTabClick") {
        var tabstrip = window.parent.theForm.ownerDocument.getElementById('tbAssessment').control;
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[1] == "third") {
            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
    }
    else if (screen == "PFSHTabClick") {
        var tabstrip = window.parent.theForm.ownerDocument.getElementById('RadTabStrip1').control;
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[1] == "third") {
            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
    }
    else if (screen == "ExamTabClick") {
        var tabstrip = window.parent.theForm.ownerDocument.getElementById('RadTabStrip1').control;
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[1] == "third") {
            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
    }
    else if (screen == "OrdersTabClick") {
        var tabstrip = window.parent.theForm.ownerDocument.getElementById('tabOrders').control;
        if (window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick') != null)
            var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        else
            var TabClick = window.top.document.getElementById('ctl00_C5POBody_hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[1] == "third") {
            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
    }
    else if (screen == "PlanTabClick") {
        var tabstrip = window.parent.theForm.ownerDocument.getElementById('tbPlanTab').control;
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[1] == "third") {
            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
        }
    }

    else if (screen == "BlockDaysTabClick") {
        var tabstrip = tab_for_blockdays;
        if (window.parent.document.getElementById('ctl00_hdnTabClick') != null)
            var TabClick = window.parent.document.getElementById('ctl00_hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[1] == "third") {
            var tab = tabstrip.findTabByText(text[0]);
            if (tab != null)
                tab.click();
            TabClick.value = "first";
        }
    }
    else if (screen == "MoveToButtonsClick") {
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[1] == "third") {
            if (window.parent.document.getElementById(text[0]) != undefined && window.parent.document.getElementById(text[0]) != null)
                var button = window.parent.document.getElementById(text[0]).control;
            else
                var button = window.parent.parent.document.getElementById(text[0]).control;
            if (button != null)
                button.click(true);
        }
    }
    else if (screen == "PatientChartTreeViewNodeClick") {
        var treeview = top.document.getElementById('ctl00_C5POBody_trvPatinetChart').control;
        var TabClick = window.top.frames[0].frameElement.contentDocument.getElementById('hdnTabClick');
        var text = TabClick.value.split('$#$');
        if (text[1] == "third") {
            if (treeview != undefined && treeview != null)
                var node = treeview.findNodeByText(text[0]);
            if (node != null) {
                $(node._element).click();
                node.select();
            }
        }
    }
    if (window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable != null && window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable != undefined)
        window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "false";
    else if (window.parent.theForm.hdnIsSaveEnable != null && window.parent.theForm.hdnIsSaveEnable != undefined) {
        window.parent.theForm.hdnIsSaveEnable.value = "false";
    }
    else if (window.parent.parent.theForm.hdnIsSaveEnable != null && window.parent.parent.theForm.hdnIsSaveEnable != undefined) {
        window.parent.parent.theForm.hdnIsSaveEnable.value = "false";
    }
}
function SaveUnsuccessful() {
    window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "true";
    localStorage.setItem("bSave", "false");
}

function DisplayErrorMessageCopyPrevious(ErrorNo, NotificationName, Messagelist) {

    var bCheckTrue = localStorage.getItem("ErrorCheck");

    if (bCheckTrue == "true") {
        localStorage.__proto__.localStorageSave = null;
        localStorage.setItem("ErrorCheck", "");
        $(window.top.document).find('#btnErrorOk').off('click');
        $(window.top.document).find('#btnErrorCancel').off('click');
        return true;
    }
    else if (bCheckTrue == "false") {

        localStorage.__proto__.localStorageSave = null;
        localStorage.setItem("ErrorCheck", "");
        $(window.top.document).find('#btnErrorOk').off('click');
        $(window.top.document).find('#btnErrorCancel').off('click');
        return false;
    }


    var Msg = loadXMLDoc1('ErrorMessage.xml' + "?version=" + sessionStorage.getItem("ScriptVersion"))[ErrorNo].split('^');//BugID:40306 .to load new xml on version change.
    var Message = Msg[1];
    var ErrType = Msg[0];
    if (Messagelist != undefined) {
        if (Messagelist.length != 0) {
            var Msg = Messagelist.split('^');;
            for (var i = 0; i < Msg.length; i++) {
                var replaceMsg = '{' + i + '}';
                var Message = Message.replace(replaceMsg, Msg[i]);

            }
        }
    }

    switch (ErrType) {
        case "OK":
            if ($(window.top.document).find('#divErrorMessage').modal == undefined || $(window.top.document).find('#divErrorMessage').length == 0)
                alert(Message, "350", "150", "alert");
            else {
                $(window.top.document).find('#pErrorMsg').html(Message);
                $(window.top.document).find('#divErrorMessage').modal({ backdrop: 'static', keyboard: false }, 'show');
                $(window.top.document).find('#btnErrorOk').css("display", "none");
                $(window.top.document).find('#btnErrorCancel').css("display", "none");
                $(window.top.document).find('#btnErrorOkCancel').css("display", "");
            }
            break;
        case "OKCANCEL":


            if ($(window.top.document).find('#divErrorMessage').modal == undefined || $(window.top.document).find('#divErrorMessage').length == 0) {
                if (window.confirm(Message) == true) {
                    var z = 1;
                    return true;
                }
                else {
                    var z = 2;
                    return false;
                }
            }
            else {
                $(window.top.document).find('#pErrorMsg').html(Message);


                $(window.top.document).find('#divErrorMessage').modal({ backdrop: 'static', keyboard: false }, 'show');
                $(window.top.document).find('#btnErrorCancel').css("display", "");
                $(window.top.document).find('#btnErrorOk').css("display", "");
                $(window.top.document).find('#btnErrorOkCancel').css("display", "none");
                localStorage.__proto__.localStorageSave = arguments.callee.caller;

                $(window.top.document).find('#btnErrorOk').click(function () { localStorage.setItem("ErrorCheck", "true"); if (localStorage.__proto__.localStorageSave != null) { localStorage.localStorageSave() }; $(window.top.document).find('#divErrorMessage').modal('hide'); return false; });


                $(window.top.document).find('#btnErrorCancel').click(function () { localStorage.setItem("ErrorCheck", "false"); if (localStorage.__proto__.localStorageSave != null) { localStorage.localStorageSave() }; $(window.top.document).find('#divErrorMessage').modal('hide'); return false; });

            }

            break;
        case "ToolStrip":
            // var WindowManager= $find('WindowMngr').GetWindowByName('MessageWindow'); 
            // 
            //var win = radalert(Message,null,null,WindowManager.get_title());
            //win.setSize(250, 100);
            //win.center();
            // 
            //  win.set_iconUrl("Resources/16_16.ico"); 
            //  $telerik.$('.RadWindow .radalert A.rwPopupButton').css('display', 'none'); 
            //  $telerik.$('.RadWindow div.rwDialogPopup.radalert').css('background-image', 'none');  
            //   window.setTimeout(function()
            //    {
            //        win.close();
            //    }, 2000);   
            var div_element = window.top.document.getElementById('tbGeneral');
            var warning_message_label = window.top.document.getElementById('ctl00_Warning_Message');
            warning_message_label.textContent = Message;
            warning_message_label.style.display = "inline-block";
            warning_message_label.style.color = "red";
            warning_message_label.style.position = "absolute";
            var curleft = curtop = 0;
            if (div_element.offsetParent) {
                do {
                    curleft += div_element.offsetLeft;
                    curtop += div_element.offsetTop;
                } while (div_element = div_element.offsetParent);
            }
            curtop += 7;
            //warning_message_label.style.top = curtop + "px";
            warning_message_label.style.top = "35px";
            warning_message_label.style.right = "10px";
            window.top.setTimeout(function () {
                warning_message_label.style.display = "none";
            }, 5000);
            break;
        case "YesNoCancel":
            var obj = new Array();
            FromScreen = NotificationName;
            obj.push("Title=" + "Navigation");
            obj.push("ErrorMessages=" + Message);
            var result = radopen("frmValidationArea.aspx?Title=Message&ErrorMessages=" + Message, "MessageWindow");
            var WindowName = $find('MessageWindow');
            WindowName.setSize(280, 100);
            WindowName.SetModal(true);
            WindowName.set_visibleStatusbar(false);
            WindowName.set_behaviors(Telerik.Web.UI.WindowBehaviors.Close);
            WindowName.set_keepInScreenBounds(true);
            WindowName.set_centerIfModal(true);
            WindowName.center();
            WindowName.set_iconUrl("Resources/16_16.ico");
            $telerik.$('.RadWindow .rwControlButtons')[0].style.display = "none";

            var width = "270px";
            var Height = "85px";

            var iFrames = $telerik.$('.RadWindow .rwWindowContent iframe');

            for (i = 0; i < iFrames.length; i++) {
                var n = iFrames[i].src.indexOf("frmValidationArea.aspx");
                if (n >= 0) {
                    iFrames[i].style.height = "85px";
                    iFrames[i].style.width = "270px";
                } else {
                    iFrames[i].style.height = "100%";
                    iFrames[i].style.width = "100%";
                }
            }

            WindowName.add_close(OnClientCloseNavigation);
            break;
    }
}

function loadXMLDoc1(dname) {
    if (window.XMLHttpRequest) {
        var ErrorMessageTable = new Array();
        xhttp = new XMLHttpRequest();
        xhttp.open("GET", dname, false);
        xhttp.send();
        xmlDoc = xhttp.responseXML;
        var AllMessages = xmlDoc.getElementsByTagName('Message');
        for (var i = 0; i < AllMessages.length; i++) {
            ErrorMessageTable[AllMessages[i].attributes[0].nodeValue] = AllMessages[i].attributes[1].nodeValue + '^' + AllMessages[i].attributes[2].nodeValue;
        }
        return ErrorMessageTable;
    }
    else {
        var ErrorMessageTable = new Array();
        var xmlDoc = new ActiveXObject("Microsoft.XMLDOM");
        xmlDoc = new ActiveXObject("Microsoft.XMLHTTP");
        xmlDoc.async = "false";
        xmlDoc.load(xmlFile);
        var xmlObj = xmlDoc.documentElement;
        var XMLList = xmlObj.getElementsByTagName("Message");
        for (var i = 0; i < XMLList.length; i++) {
            ErrorMessageTable[XMLList[i].getAttribute("number")] = XMLList[i].getAttribute("Type") + '^' + XMLList[i].getAttribute("Text");
        }
        return ErrorMessageTable;
    }

}

function StartLoadingImage() {
    if (jQuery('body').find('#resultLoading').attr('id') != 'resultLoading') {
        jQuery('body').append('<div id="resultLoading" class="masterLoad" style="display:none"><div><img src="./Resources/loadimage.gif" style="opacity:1;height:30px;width:30px;"><div style="font-size:16px;padding-top:5px;padding-left:15px;">Loading...</div></div><div class="bg"></div></div>');
    }
    else {
        jQuery('body').find('#resultLoading').remove();
        jQuery('body').append('<div id="resultLoading" class="masterLoad" style="display:none"><div><img src="./Resources/loadimage.gif" style="opacity:1;height:30px;width:30px;"><div style="font-size:16px;padding-top:5px;padding-left:15px;">Loading...</div></div><div class="bg"></div></div>');
    }
    jQuery('#resultLoading').css({
        'width': '100%',
        'height': '100%',
        'position': 'fixed',
        'z-index': '10000000',
        'top': '0',
        'left': '0',
        'right': '0',
        'bottom': '0',
        'margin': 'auto'
    });
    jQuery('#resultLoading .bg').css({
        'background': '#ffffff',
        'opacity': '0.7',
        'width': '100%',
        'height': '100%',
        'position': 'absolute',
        'top': '0'
    });
    jQuery('#resultLoading>div:first').css({
        'width': '250px',
        'height': '75px',
        'text-align': 'center',
        'position': 'fixed',
        'top': '0',
        'left': '0',
        'right': '0',
        'bottom': '0',
        'margin': 'auto',
        'font-size': '16px',
        'z-index': '10',
        'color': '#000000'
    });
    jQuery('#resultLoading .bg').height('100%');
    jQuery('#resultLoading').fadeIn(300);
    jQuery('body').css('cursor', 'wait');
}
function StopLoadingImage() {
    jQuery('#resultLoading .bg').height('100%');
    jQuery('#resultLoading').fadeOut(300);
    jQuery('body').css('cursor', 'default');
    if (jQuery('#resultLoading').css('display') == 'block')
        jQuery('#resultLoading').remove();
    //    jQuery('.masterLoad .bg').height('100%');
    //    jQuery('.masterLoad').fadeOut(300);
    //    jQuery('body').css('cursor', 'default');
}
function StartLoadFromPatChart() {
    if (sessionStorage.getItem('StartLoading') == 'true') {
        if (jQuery(window.top.parent.parent.parent.parent.document.body).find('#resultLoading').attr('id') != 'resultLoading') {
            jQuery(window.top.parent.parent.parent.parent.document.body).append('<div id="resultLoading" class="masterLoad" style="display:none"><div><img src="./Resources/loadimage.gif" style="opacity:0.7;height:30px;width:30px;"><div style="font-size:16px;padding-top:5px;padding-left:15px;">Loading...</div></div><div class="bg"></div></div>');
        }
        else {
            jQuery(window.top.parent.parent.parent.parent.document.body).find('#resultLoading').remove();
            jQuery(window.top.parent.parent.parent.parent.document.body).append('<div id="resultLoading" class="masterLoad" style="display:none"><div><img src="./Resources/loadimage.gif" style="opacity:0.7;height:30px;width:30px;"><div style="font-size:16px;padding-top:5px;padding-left:15px;">Loading...</div></div><div class="bg"></div></div>');
        }
        jQuery(window.top.parent.parent.parent.parent.parent.parent.document.body).find('#resultLoading').css({
            'display': 'block',
            'width': '100%',
            'height': '100%',
            'position': 'fixed',
            'z-index': '10000000',
            'top': '0',
            'left': '0',
            'right': '0',
            'bottom': '0',
            'margin': 'auto'
        });
        jQuery(window.top.parent.parent.parent.parent.parent.parent.document.body).find('#resultLoading .bg').css({
            'background': '#ffffff',
            'opacity': '0.7',
            'width': '100%',
            'height': '100%',
            'position': 'absolute',
            'top': '0'
        });
        jQuery(window.top.parent.parent.parent.parent.parent.parent.document.body).find('#resultLoading>div:first').css({
            'width': '250px',
            'height': '75px',
            'text-align': 'center',
            'position': 'fixed',
            'top': '0',
            'left': '0',
            'right': '0',
            'bottom': '0',
            'margin': 'auto',
            'font-size': '16px',
            'z-index': '10',
            'color': '#000000'
        });
        jQuery(window.top.parent.parent.parent.parent.parent.parent.document.body).find('#resultLoading .bg').height('100%');
        jQuery(window.top.parent.parent.parent.parent.parent.parent.document.body).find('#resultLoading').fadeIn(300);
        jQuery(window.top.parent.parent.parent.parent.document.body).css('cursor', 'wait');
    }
}
function StopLoadFromPatChart() {
    jQuery(window.top.parent.parent.parent.parent.parent.parent.document.body).find('#resultLoading .bg').height('100%');
    jQuery(window.top.parent.parent.parent.parent.parent.parent.document.body).find('#resultLoading').fadeOut(300);
    jQuery(window.top.parent.parent.parent.parent.document.body).css('cursor', 'default');
    if (jQuery(window.top.parent.parent.parent.parent.parent.parent.document.body).find('#resultLoading').css('display') == 'block')
        jQuery(window.top.parent.parent.parent.parent.parent.parent.document.body).find('#resultLoading').remove();
    //jQuery('.masterLoad .bg').height('100%');
    //jQuery('.masterLoad').fadeOut(300);
    //jQuery(window.top.parent.parent.parent.parent.document.body).css('cursor', 'default');
}


function RefreshNotification(Value) {
    var sOldText = null;
    if (window.top.document.getElementById("dvnotify") != null)
        sOldText = window.top.document.getElementById("dvnotify").innerHTML.replace(/"/g, "Quotes");
    else {
        if (window.top.document.getElementById("ctl00_C5POBody_dvnotify") != null)
            sOldText = window.top.document.getElementById("ctl00_C5POBody_dvnotify").innerHTML.replace(/"/g, "Quotes");
    }
    jQuery(window.top.parent.document).find('#divLoadingnotify').css('display', "block");
    $.ajax({
        type: "POST",
        url: "frmRCopiaToolbar.aspx/LoadNotification",
        data: '{ScreenName: "' + Value + '",NotifyOldText: "' + sOldText + '"}',
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var regex = /<BR\s*[\/]?>/gi;
            debugger;
            if (window.top.document.getElementById("dvnotify") != null)
                window.top.document.getElementById("dvnotify").innerHTML = data.d;
            else {
                if (window.top.document.getElementById("ctl00_C5POBody_dvnotify") != null)
                    window.top.document.getElementById("ctl00_C5POBody_dvnotify").innerHTML = data.d;
            }
            if (jQuery(window.top.parent.document).find('#divLoadingnotify') != null)
                jQuery(window.top.parent.document).find('#divLoadingnotify').css('display', "none");
        },
        failure: function (response) {
            if (jQuery(window.top.parent.document).find('#divLoadingnotify') != null)
                jQuery(window.top.parent.document).find('#divLoadingnotify').css('display', "none");
            alert(response.d);
        }
    });

}
function PFSH_AfterAutoSave() {
    if (JSON.parse(sessionStorage.getItem("AutoSave_PFSHClose")) == true && localStorage.getItem("bSave") == "true") {
        window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "false";
        $($(window.top.document).find('iframe')[0].contentDocument).find('#btnClose')[0].click();
    }
    sessionStorage.setItem("AutoSave_PFSHClose", "false");
    if (JSON.parse(sessionStorage.getItem("AutoSave_PFSH")) == true) {
        if (localStorage.getItem("bSave") == "true") {
            paneID = sessionStorage.getItem('PFSH_paneID');
            src = sessionStorage.getItem('PFSH_src');
            $(window.parent.document).find(paneID + " iframe").attr("src", src);
        }
        else {
            //bPFSHCancel = true;
            sessionStorage.setItem('bPFSHCancel', 'true');
            window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "false";
            //var PrevTabtxt = sessionStorage.getItem('PFSH_PrevTabText');
            //$(window.parent.document).find("a:contains('" + PrevTabtxt + "')").tab('show');
            $(window.parent.document).find('#btnHiddenPFSH')[0].click();
        }
        sessionStorage.setItem("AutoSave_PFSH", "false");
    }
    if (JSON.parse(sessionStorage.getItem("EncAutoSave")) == true)
        Encounter_AfterAutoSave();
}
function PFSH_SaveUnsuccessful() {
    window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "true";
    localStorage.setItem("bSave", "false");
    PFSH_AfterAutoSave();
}

function Order_AfterAutoSave() {
    //if (sessionStorage.getItem("autoMovetonxtProc") != undefined) {
    //    //$($($(window.top.document).context.aspnetForm.children[0])[0].children[0].children[0].children[1].children[1].children[0].contentDocument).find('#btnOrderSubmit')[0].enabled == false
    //    if (JSON.parse(sessionStorage.getItem("autoMovetonxtProc")) == true)
    //    {
    //        sessionStorage.removeItem("autoMovetonxtProc");
    //        $(window.top.document).find('iframe')[0].contentDocument.all.namedItem('btnMoveToNextProcess').click();
    //    }
    //}
    //else 
    if (JSON.parse(sessionStorage.getItem("AutoSave_OrderMenu")) == true && localStorage.getItem("bSave") == "true") {
        window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "false";
        $($(window.top.document).find('iframe')[0].contentDocument).find('#btnClose')[0].click();
        sessionStorage.setItem("AutoSave_OrderMenu", "false");
    }
    if (JSON.parse(sessionStorage.getItem("AutoSave_Order")) == true) {
        if (localStorage.getItem("bSave") == "true") {
            { sessionStorage.setItem('StartLoading', 'true'); StartLoadFromPatChart();}
            paneID = sessionStorage.getItem('Order_paneID');
            src = sessionStorage.getItem('Order_src');
            if ($(window.parent.document).find(paneID + " iframe").attr("src") == "") {
                $(window.parent.document).find(paneID + " iframe").attr("src", src);
            }
        }
        else {
            //bOrderCancel = true;
            sessionStorage.setItem('bOrderCancel', 'true');
            window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "false";
            //PrevTab.tab('show');
            $(window.parent.document).find('#btnHiddenOrder')[0].click();
        }
        sessionStorage.setItem("AutoSave_Order", "false");
    }
    if (JSON.parse(sessionStorage.getItem("EncAutoSave")) == true)
        Encounter_AfterAutoSave();
}
function Order_SaveUnsuccessful() {
     {sessionStorage.setItem('StartLoading', 'false');StopLoadFromPatChart();}
    if (window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable != null || window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable != undefined)
        window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "true";
    localStorage.setItem("bSave", "false");
    Order_AfterAutoSave();
}

function AutoSaveUnsuccessful() {
     {sessionStorage.setItem('StartLoading', 'false');StopLoadFromPatChart();}
    if (window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable != null || window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable != undefined)
        window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "true";
    localStorage.setItem("bSave", "false");
    Encounter_AfterAutoSave();
}
function AutoSaveSuccessful() {
     {sessionStorage.setItem('StartLoading', 'false');StopLoadFromPatChart();}
    localStorage.setItem("bSave", "true");
    window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "false";
    Encounter_AfterAutoSave();
}
function Encounter_AfterAutoSave() {
    if (JSON.parse(sessionStorage.getItem("EncAutoSave")) == true) {
        sessionStorage.removeItem("EncAutoSave");
        if (localStorage.getItem("bSave") == "true" && window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value == "false") {
            paneID = sessionStorage.getItem("Enc_PaneId");
            src = sessionStorage.getItem("Enc_Src");
            $($(top.window.document).find('.jqx-widget-content.jqx-splitter-panel.jqx-reset>iframe')[0].contentDocument).find(paneID + " iframe").attr("src", src);
        }
        else {
            window.parent.parent.parent.parent.theForm.ctl00_C5POBody_hdnIsSaveEnable.value = "true";
            sessionStorage.setItem("EncCancel", "true");
            sessionStorage.setItem("Encounter_PrevTabRevert", "true");
            $($(top.window.document).find('.jqx-widget-content.jqx-splitter-panel.jqx-reset>iframe')[0].contentDocument).find('#btnHiddenTab')[0].click();
            return;
        }
    }
}
//BugID:45541
function insertTab(textbox, event) {
    if (textbox.value.indexOf('??') != -1) {
        var keyChar = event.keyCode ? event.keyCode : event.charCode ? event.charCode : event.which;
        if (keyChar == 9 && !event.shiftKey && !event.ctrlKey && !event.altKey) {
            var oS = textbox.scrollTop;
            if (textbox.setSelectionRange) {

                var sStart = textbox.selectionStart;
                var sEnd = textbox.selectionEnd;
                var sString = textbox.value;
                sStart = sString.indexOf('??');
                if (sStart != -1) {
                    sEnd = sStart + 2;
                    textbox.setSelectionRange(sStart, sEnd);
                    textbox.focus();
                }
            }
            textbox.scrollTop = oS;
            if (event.preventDefault) {
                event.preventDefault();
            }
            return false;
        }
    }
    return true;
}