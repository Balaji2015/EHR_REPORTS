var now = new Date()
var duedate = new Date(now);
var d = duedate.getDate();
var i = 0;
var dd = d;
if (dd < 10) {
    dd = '0' + dd;
}
var m = duedate.getMonth();
var y = duedate.getFullYear();
var arr = new Array("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
var date = d + "-" + arr[m] + "-" + y;
var ddate = dd + "-" + arr[m] + "-" + y;
//CAP-2889
var Auditdate;
if (m == 0) {
    var m = 11;
    var yearaudit = y - 1;
    Auditdate = d + "-" + arr[m] + "-" + yearaudit;
}
else
    Auditdate = d + "-" + arr[m - 1] + "-" + y;

var phy_id;

var ALLGenderList;
var AllAGEList;
var AllYEARList;
var AllINSURANCESList;
var ALLReportClassification;
var TIN_Id = "";

var ProjectType;
var publicsCurrPhyId;
var sCurrPhyId
var PhysicianList;
var PhysicianList1;
var AllPhysicianList;
var UserRole;
var UserID;
var UserName;
var ReportNameList;
var MachineTECHNICIAN;
var FacilityList;
var FacilityList1 = "";
var MeasureList;
var Carrier;
var CurrentOwnerList;
var CurrentProcessList;
var ApptCurrentProcessList;
var EncCurrentProcessList;
var sAllCurrentProcess;
var FacilityName;
var FacilityName2;
var sPSFacilityList;
var sBIRTReportUrl;
var sDBConnection;
var intPatientlen = -1;
var UI_Time_Start;
var UI_Time_Stop;
var intPatientlen = -1;
var arrPatient = [];
var bBool = false;
var bcheck = true;
var intArrLength = -1;
var Emparry = [];
var emparryUnique = [];
var sBIRTHTTPUrl;
var subProjectType = "WC"
var legal_org;
var UserCarrier;
var USERACCESS;
var RWTYear;
var RWTYearList = [];
//CAP-2648 - CAP-2658
var sDBConnection_DOM;
var REPORTS_DOM;
var UserNames;
//function RadWindowClose() {
//    var oWindow = null;
//    if (window.radWindow)
//        oWindow = window.radWindow;
//    else if (window.frameElement.radWindow)
//        oWindow = window.frameElement.radWindow;
//    if (oWindow != null)
//        oWindow.close();
//}
//function btnOpen_Clicked(sender, args) {
//    var cboItem = document.getElementById("cboSelectCategory").value;
//    if (cboItem == "EHR REPORTS") {
//        var list = $find("lstReportList");
//        var items = list.get_items();
//        var index = items.indexOf(list.get_selectedItem());
//        var firstItem = items.getItem(index);
//        var SelectItem = firstItem._textElement.innerText;
//        switch (SelectItem) {
//            case "PRODUCTIVITY REPORT":
//                {
//                    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmProductivityReport.aspx', 250, 470, null, "MenuWindow"); }, 0);
//                    break;
//                }
//            case "APPOINTMENTS SUMMARY REPORT":
//                {
//                    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmAppointmentSummaryReport.aspx', 295, 480, null, "MenuWindow"); }, 0);
//                    break;
//                }
//            case "AUDIT LOG REPORT":
//                {

//                    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmAuditLogs.aspx', 820, 1200, null, "MenuWindow"); }, 0);
//                    break;
//                }
//            case "CODERS REPORT":
//                {
//                    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmCodersReport.aspx', 480, 960, null, "MenuWindow"); }, 0);
//                    break;
//                }
//            case "eRx REFILL REPORT":
//                {
//                    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmeRxRefillReport.aspx', 260, 675, null, "MenuWindow"); }, 0);
//                    break;
//                }
//            case "OFFICE MANAGER SUMMARY REPORT":
//                {
//                    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmOfficeManagerStatusReport.aspx', 300, 420, null, "MenuWindow"); }, 0);
//                    break;
//                }
//            case "CMG ANCILLARY DOCUMENTATION REPORT":
//                {
//                    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmCMGAncillaryDocumentationReport.aspx', 545, 930, null, "MenuWindow"); }, 0);
//                    break;
//                }
//            case "PATIENT LIST":
//                {
//                    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmGeneratePatientLists.aspx', 920, 1190, null, "MenuWindow"); }, 0);
//                    break;
//                }
//            case "APPOINTMENTS REPORT":
//                {
//                    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmAppointmentsReport.aspx', 580, 820, null, "MenuWindow"); }, 0);
//                    break;
//                }
//            case "COPD REPORT":
//                {
//                    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmCATReport.aspx', 810, 1075, null, "MenuWindow"); }, 0);
//                    break;
//                }
//        }
//    }
//}
//function GetRadWindow() {
//    var oWindow = null;
//    if (window.radWindow) oWindow = window.radWindow;
//    else if (window.frameElement != null && window.frameElement.radWindow) oWindow = window.frameElement.radWindow;
//    return oWindow;
//}
//function OpenFindPhysician() {
//    var oBrowserWnd = GetRadWindow().BrowserWindow;
//    var oWin = oBrowserWnd.radopen("frmFindReferralPhysician.aspx", "AppointmentWindow");
//    setTimeout(
//    function () {
//        oWin.remove_close(OnClientCloseFindPhysician);
//        oWin.SetModal(true);
//        oWin.set_visibleStatusbar(false);
//        oWin.setSize(875, 150);
//        oWin.set_behaviors(Telerik.Web.UI.WindowBehaviors.Close | Telerik.Web.UI.WindowBehaviors.Move);
//        oWin.set_iconUrl("Resources/16_16.ico");
//        oWin.set_keepInScreenBounds(true);
//        oWin.set_centerIfModal(true);
//        oWin.center();
//        oWin.set_showContentDuringLoad(false);
//        oWin.set_reloadOnShow(true);
//        oWin.add_close(OnClientCloseFindPhysician);
//        oWin.remove_close(OnClientCloseFindPatient);
//    }, 0);
//    return false;
//}
//function FindPatient() {
//    var oBrowserWnd = GetRadWindow().BrowserWindow;
//    var childWindow = oBrowserWnd.radopen("frmFindPatient.aspx", "AppointmentWindow");
//    setTimeout(
//    function () {
//        childWindow.SetModal(true);
//        childWindow.remove_close(OnClientCloseFindPatient);
//        childWindow.set_visibleStatusbar(false);
//        childWindow.setSize(1200, 250);
//        childWindow.set_behaviors(Telerik.Web.UI.WindowBehaviors.Close | Telerik.Web.UI.WindowBehaviors.Move);
//        childWindow.set_iconUrl("Resources/16_16.ico");
//        childWindow.set_keepInScreenBounds(true);
//        childWindow.set_centerIfModal(true);
//        childWindow.set_showContentDuringLoad(false);
//        childWindow.set_reloadOnShow(true);
//        childWindow.center();
//        childWindow.add_close(OnClientCloseFindPatient);
//        childWindow.remove_close(OnClientCloseFindPhysician);

//    }, 0);
//    return false;
//}
//function OnClientCloseFindPhysician(oWindow, args) {
//    var arg = args.get_argument();
//    if (arg != undefined) {
//        document.getElementById("txtPCPname").value = arg.sPhyName;
//        document.getElementById("hdnTransferVaraible").value = arg.ulPhyId;
//    }
//}
//function OnClientCloseFindPatient(oWindow, args) {
//    var arg = args.get_argument();
//    if (arg != undefined) {
//        document.getElementById("txtPatientName").value = arg.PatientName;
//        document.getElementById("hdnPatientValues").value = arg.HumanId;
//    }
//}
//function btnClearAll_Clicked(sender, args) {
//    var ArguOne = "clear all";
//    if (sender.get_text() == "Clear All") {
//        ArguOne = "clear all";
//    }
//    else {
//        ArguOne = "cancel";
//    }

//    if (DisplayErrorMessage("759004", '', ArguOne)) {
//        sender.set_autoPostBack(true);
//    }
//    else {
//        sender.set_autoPostBack(false);
//    }
//}
//function GetUTCTime() {
//    var dt = new Date();
//    var now = new Date();
//    var utc = (now.getUTCMonth() + 1) + '/' + ("0" + now.getUTCDate()).slice(-2) + '/' + now.getUTCFullYear();
//    var minutes;
//    var seconds;
//    if (now.getUTCMinutes() < 10) {
//        minutes = '0' + now.getUTCMinutes();
//    }
//    else {
//        minutes = now.getUTCMinutes();
//    }
//    if (now.getUTCSeconds() < 10) {
//        seconds = '0' + now.getUTCSeconds();
//    }
//    else {
//        seconds = now.getUTCSeconds();
//    }
//    utc += ' ' + now.getUTCHours() + ':' + minutes + ':' + seconds;
//    document.getElementById("hdnLocalTime").value = utc;
//}
//function cboFacilityName_SelectedIndexChanged(sender, args) {
//    var SelectItem = $find("cboFacilityName")._text;
//    if (SelectItem != null && SelectItem != " ") {
//        document.getElementById("divLoading").style.display = "block";
//        return true;
//    }
//    else {
//        return false;
//    }
//}
//function OpenPDF() {
//    var obj = new Array();
//    obj.push("SI=" + document.getElementById('SelectedItem').value);
//    obj.push("Location=" + "DYNAMIC");
//    setTimeout(function () { GetRadWindow().BrowserWindow.openModal('frmPrintPDF.aspx', 835, 900, obj, "CMGAncillaryWindow"); }, 0);
//}
//function dateInput_OnKeyDown(sender, e) {
//    e = e || window.event;
//    if (e.keyCode == 8 || e.keyCode == 46)
//        e.preventDefault();
//}
//function pbFindPlan_Click() {
//    setTimeout(
//       function () {
//           var oWnd = GetRadWindow();
//           var childWindow = oWnd.BrowserWindow.radopen("frmSelectPayer.aspx", "AddInsuredModalWindow");
//           SetRadWindowProperties(childWindow, 480, 880);
//           childWindow.add_close(SelectPatientClick);
//       }, 0);
//    return false;
//}
//function SelectPatientClick(oWindow, args) {
//    var Result = args.get_argument();
//    if (Result) {
//        document.getElementById("hdnPlanName").value = Result.planName;
//        document.getElementById("btnSelectPlan").click();

//    }

//}
//function SetRadWindowProperties(childWindow, height, width) {
//    childWindow.SetModal(true);
//    childWindow.set_visibleStatusbar(false);
//    childWindow.setSize(width, height);
//    childWindow.set_behaviors(Telerik.Web.UI.WindowBehaviors.Close | Telerik.Web.UI.WindowBehaviors.Move);
//    childWindow.set_iconUrl("Resources/16_16.ico");
//    childWindow.set_keepInScreenBounds(true);
//    childWindow.set_centerIfModal(true);
//    childWindow.center();
//}
//function btnExportToExcel_Clicked(sender, args) {
//    { sessionStorage.setItem('StartLoading', 'true'); StartLoadFromPatChart(); }
//}
//function btnRunReport_Clicked(sender, args) {
//    { sessionStorage.setItem('StartLoading', 'true'); StartLoadFromPatChart(); }
//}
//function downloadURI(uri, name) {
//    DisplayErrorMessage('750002');
//    { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
//    var link = document.createElement('a');
//    link.download = name;
//    link.href = uri; link.click();
//}
//function showAllPhy(checkStatus) {
//    $("#cboSelectedPhysician")[0].selectedIndex = 0;
//    if (checkStatus.firstChild.checked) {
//        $("#cboSelectedPhysician > option").each(
//            function () {
//                $(this).css('display', 'block');
//            });
//    }
//    else {
//        $("#cboSelectedPhysician > option").each(function () {
//            var option = $(this);
//            if (option.attr('default') == 'true' || option.attr('default') == '') {
//                option.css('display', 'block');
//            }
//            else {
//                option.css('display', 'none');
//            }
//        });
//    }
//}
//function btnLog_Clicked(sender, args) {
//    { sessionStorage.setItem('StartLoading', 'true'); StartLoadFromPatChart(); }
//    var frmdt = document.getElementById('dtpFromDate_dateInput').value;
//    var Todt = document.getElementById('dtpTodate_dateInput').value;
//    if (frmdt == "" || frmdt == null) {
//        DisplayErrorMessage('765010');
//        { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
//        //document.getElementById('dtpFromDate').focus();          
//        sender.set_autoPostBack(false);
//        return;
//    }
//    if (Todt == "" || Todt == null) {
//        //$find('dtpTodate').get_dateInput()._focused = true;
//        DisplayErrorMessage('765008');
//        { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
//        //document.getElementById('dtpTodate').focus();
//        sender.set_autoPostBack(false);
//        return;
//    }
//    if (frmdt >= Todt) {
//        DisplayErrorMessage('765007');
//        { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
//        //document.getElementById('dtpTodate').focus();      
//        sender.set_autoPostBack(false);
//        return;
//    }
//    sender.set_autoPostBack(true);
//}
//function OpenReport(path) {

//    $(top.window.document).find('#ProcessFrame')[0].src = "about:blank";

//    $(top.window.document).find('#ProcessModal').modal({ backdrop: 'static', keyboard: false }, 'show');
//    $(top.window.document).find("#mdldlg")[0].style.width = "970px";
//    //$(top.window.document).find("#ProcessFrame")[0].style.height = "640px";
//    $(top.window.document).find("#ProcessModal")[0].style.width = "";
//    $(top.window.document).find("#ProcessModal")[0].style.zIndex = "6000";
//    $(top.window.document).find("#ProcessModal")[0].style.background = "transparent";
//    //$(top.window.document).find('#ProcessFrame')[0].contentDocument.location.href = path;
//    $(top.window.document).find('#ProcessFrame')[0].src = path;
//    $(top.window.document).find("#ModalTitle")[0].textContent = "Appointment Report";
//}
//function btnClearAll_Clicking(sender, args) {
//    var IsClearAll;
//    if (sender == undefined || sender._text == "Clear All")
//        IsClearAll = DisplayErrorMessage('200005');
//    if (IsClearAll == true) {
//        document.getElementById("btnClear").click();
//        GetUTCTime();
//    }
//    else {
//        if (args != undefined)
//            args._cancel = true;
//    }
//}
//function EnableGeneratebtn(sender, args) {
//    window.parent.parent.parent.parent.theForm.ctl00$IsSaveEnable.value = "true";
//    document.getElementById("btnExportToExcel").disabled = false;
//}
function Date_Change() {
    var report_type = $("#sltReportType option:selected").val();

    if (report_type == "ELIGIBILITY_VERIFICATION_REPORT") {

        if ($('#dtpFromDate')[0].value != "" && $('#dtpToDate')[0].value != "" && $('#dtpToDate')[0].value != undefined && $('#dtpFromDate')[0].value != undefined) {
            StartLoadingImage();
            $.ajax({
                type: "POST",
                url: "WebServices/ReportService.asmx/GetBatchIDByDate",
                contentType: "application/json;charset=utf-8",
                async: false,
                data: JSON.stringify({
                    "ProjectType": ProjectType,
                    "FromDate": $('#dtpFromDate')[0].value,
                    "ToDate": $('#dtpToDate')[0].value

                }),
                datatype: "json",
                success: function success(data) {
                    var ReportLoadList = JSON.parse(data.d);

                    BatchIDValList = ReportLoadList.BatchIDValList;
                    $("#slbatchid option").remove();
                    $("#slbatchid").append('<option value="">' + "--Select Batch ID--" + '</option>');
                    for (var i = 0; i < BatchIDValList.length; i++) {
                        BatchID_Val = BatchIDValList[i].Batch_ID;
                        $("#slbatchid").append('<option value="' + BatchID_Val + '">' + BatchID_Val + '</option>');
                    }
                    StopLoadingImage();
                    return false;

                },
                error: function onerror(xhr) {
                    if (xhr.status == 999)
                        window.location = xhr.statusText;
                    else {
                        var log = JSON.parse(xhr.responseText);
                        console.log(log);
                        alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                            ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                            log.ExceptionType + " \nMessage: " + log.Message);
                    }
                    // { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
                    StopLoadingImage()
                }
            });

        }
    }
}
function Report_Type() {
    ClearAlert();
    //CAP-2628
    $("#lbcurrent")[0].innerHTML = "";
    $("#lbcurrent")[0].innerHTML = "<input type='radio'  name='optradio' value='Current' checked onchange='funcurrent();'>Current Date";
    $("#dtpFromDate").datetimepicker({ closeOnDateSelect: true, timepicker: false, format: 'd-M-Y', onSelectDate: function (dateText, inst) { Date_Change(); } });
    debugger;
    //$("#optcur").attr('checked', true);
    $(".clyeartx").css({ "display": "none" });
    $(".clyear").css({ "display": "none" });
    $("#appyeartx").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
    $("#appyear").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");

    $(".currentprocess").css({ "display": "none" });
    $(".currentowner").css({ "display": "none" });
    $(".Insplan").css({ "display": "none" });

    $("#iReportFrame").attr("src", "about:blank");
    $('#dtpFromDate')[0].value = date;
    $('#dtpToDate')[0].value = date;
    //$('#sltFacility option[value="' + FacilityName2 + '"]').prop("selected", true);
    $('#sltCurrentProcess option[value="0"]').prop("selected", true);
    $('#sltCurrentOwner option[value="0"]').prop("selected", true);

    $('#sltReportFor option[value="0"]').prop("selected", true);
    $("#chkIncludeVisit")[0].checked = false;
    $("#chkShowActive")[0].checked = false;
    $("#chkInActive")[0].checked = false;

    $('#txtPatientSearch').val('');
    $("#txtPatientSearch").css("color", "black").attr({ "data-human-id": "0", "data-human-details": "" });

    $(".YearFor").css({ "display": "none" });
    $(".ReportClassificationFor").css({ "display": "none" });
    $(".DCPFor").css({ "display": "none" });
    $(".stageFor").css({ "display": "none" });
    $(".stagetinFor").css({ "display": "none" });
    $(".Measure").css({ "display": "none" });
    $(".Task").css({ "display": "none" });
    $(".Efax").css({ "display": "none", "padding-bottom": "0px" });
    $("#T1").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $("#T2").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $("#T3").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
    $("#T4").removeClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
    $("#T5").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
    $("#f16").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $("#f17").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $("#f18").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $("#f16").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $(".app").css({ "display": "none" });
    $(".comapp").css({ "display": "none" });
    $("#app").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $("#app2").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
    $("#app3").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $("#app4").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
    $("#app5").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");

    $("#app2").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $("#app4").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $("#f8").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    $(".superbill").css({ "display": "none" });
    $("#f4").removeClass("col-xs-6 col-sm-6 col-md-6 col-lg-6");
    $("#f4").addClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
    $(".app1").css({ "display": "none" });
    var report_type = $("#sltReportType option:selected").val();

    if (report_type != "efax_report" && i != 0) {
        var vsltFacility = $("#sltFacility option");
        if (vsltFacility.length > 0) {
            for (var k = 0; k < vsltFacility.length; k++) {
                if (k == 0) {
                    vsltFacility[k].innerText = "--Select Facility--"
                }
                vsltFacility[k].style.display = "block";

            }
        }
        $('#sltFacility option[value="' + FacilityName2 + '"]').prop("selected", true);

        //Facility();
        if (UserRole == "Physician") {
            $('#sltPhysician option[value="' + sCurrPhyId + '"]').prop("selected", true);
        }
    }

    if (report_type == "Appointment_Report" || report_type == "Appointment_Auth_Report" || report_type == "CALL_CENTER_SCHEDULING_QA_REPORT" || report_type == "ENCOUNTERREPORT" || report_type == "ENCOUNTER_BATCH_REPORT" || report_type == "PRE_SUPERBILL_REPORT" || report_type == "APPOINTMENT_REFERRAL_REPORT") {
        $(".app").css({ "display": "block" });
        $(".comapp").css({ "display": "block" });
        $("#app").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#app2").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#app3").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#app4").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#app5").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");

        $("input[name='optradio'][value='Current']").prop('checked', true);
        $("#dtpFromDate").prop("disabled", true);
        $("#dtpToDate").prop("disabled", true);

    }
    else {

        $(".app").css({ "display": "none" });
        $(".comapp").css({ "display": "block" });
        $("#app").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#app2").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#app3").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#app4").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#app5").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");

        $("#dtpFromDate").prop("disabled", false);
        $("#dtpToDate").prop("disabled", false);
        $("input[name='optradio'][value='Current']").prop('checked', true);
        if (report_type == "Audit_Log_Report") {
            $("input[name='optradio'][value='Current']").prop('checked', true);
            $("#dtpFromDate").prop("disabled", true);
            $("#dtpToDate").prop("disabled", true);
            $('#dtpFromDate')[0].value = Auditdate;
            $('#dtpToDate')[0].value = date;
            debugger;
            $("#lbcurrent")[0].innerHTML = "";
            $("#lbcurrent")[0].innerHTML = "<input type='radio'  name='optradio' value='Current' checked onchange='funcurrent();'>Past Month";

        }
    }
    if (report_type == "ELIGIBILITY_VERIFICATION_REPORT") {
        $(".evc").css({ "display": "block" });
        $("#Noevc1").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#Noevc2").removeClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#Noevc3").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#Noevc4").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#evc1").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#evc2").addClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#evc3").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#evc4").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");


        //$("#f1").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        //$("#f2").addClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        //$("#f3").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        //$("#f4").addClass("col-xs-4 col-sm-4 col-md-4 col-lg-4");
        $("#f5").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f6").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f7").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");

        //$('#f1').css("display", "block");
        //$('#f2').css("display", "block");
        $('#f3').css("display", "block");
        $('#f4').css("display", "block");
        $(".app1").css({ "display": "block" });
        $("#f4").removeClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
        $("#f4").removeClass("col-xs-4 col-sm-4 col-md-4 col-lg-4");
        $("#f4").addClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
        $('#f5').css("display", "block");
        $('#f7').css("display", "block");
        $('#f6').css("display", "block");
        $(".ev").css({ "display": "block" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "block" });
        $(".Ancillary").css({ "display": "none" });
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".physicianActive").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "block" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".DCPFor").css({ "display": "none" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });



        $.ajax({
            type: "POST",
            url: "WebServices/ReportService.asmx/GetBatchIDByDate",
            contentType: "application/json;charset=utf-8",
            async: false,
            data: JSON.stringify({
                "ProjectType": ProjectType,
                "FromDate": date,
                "ToDate": date

            }),
            datatype: "json",
            success: function success(data) {
                var ReportLoadList = JSON.parse(data.d);
                BatchIDValList = ReportLoadList.BatchIDValList;
                $("#slbatchid option").remove();
                $("#slbatchid").append('<option value="">' + "--Select Batch ID--" + '</option>');
                for (var i = 0; i < BatchIDValList.length; i++) {
                    BatchID_Val = BatchIDValList[i].Batch_ID;
                    $("#slbatchid").append('<option value="' + BatchID_Val + '">' + BatchID_Val + '</option>');
                }

            },
            error: function onerror(xhr) {
                if (xhr.status == 999)
                    window.location = xhr.statusText;
                else {
                    var log = JSON.parse(xhr.responseText);
                    console.log(log);
                    alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                        ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                        log.ExceptionType + " \nMessage: " + log.Message);
                }
                // { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
                StopLoadingImage()
            }
        });



    }
    else {
        $(".evc").css({ "display": "none" });
        $("#evc1").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#evc2").removeClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#evc3").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#evc4").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#Noevc1").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#Noevc2").addClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#Noevc3").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#Noevc4").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        //$("#f1").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        //$("#f2").removeClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#f3").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        //$("#f4").removeClass("col-xs-4 col-sm-4 col-md-4 col-lg-4");
        $("#f4").removeClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
        $("#f4").addClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
        $("#f5").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f6").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f7").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $('#f2').css("display", "none");
        $('#f1').css("display", "none");
        $('#f3').css("display", "block");
        $('#f4').css("display", "block");
        //$(".app1").css({ "display": "block" });
        $('#f5').css("display", "block");
        $('#f7').css("display", "block");
        $('#f6').css("display", "block");
        $(".ev").css({ "display": "none" });
    }
    if (report_type == "Supervising_Provider_Report") {
        $("#f12").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#f13").addClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $('#f12').css("display", "block");
        $('#f13').css("display", "block");
        $(".sup").css({ "display": "block" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "block" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".DCPFor").css({ "display": "none" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });

        FunPANP();
    }
    else {
        $("#f12").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#f13").removeClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $('#f12').css("display", "none");
        $('#f13').css("display", "none");
        $(".sup").css({ "display": "none" });
    }
    if (report_type == "Outpatient_Lab_Order_Report") {
        $("#f21").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f22").removeClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#f14").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f15").addClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#f3").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f4").removeClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
        $("#f4").addClass("col-xs-4 col-sm-4 col-md-4 col-lg-4");
        $('#f21').css("display", "none");
        $('#f22').css("display", "none");
        $('#f14').css("display", "block");
        $('#f15').css("display", "block");
        $('#f3').css("display", "block");
        $('#f4').css("display", "block");
        $(".app1").css({ "display": "block" });
        $(".out").css({ "display": "block" });
        $(".visit").css({ "display": "none" });
        $(".sup").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "block" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "block" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "block" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".DCPFor").css({ "display": "none" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });

        FunLab();
    }
    if (report_type == "CODERS_REPORT_FOR_PATIENTS_SEEN_REPORT") {
        $("#f21").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f22").addClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#f14").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f15").removeClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#f3").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f4").removeClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
        $("#f4").addClass("col-xs-4 col-sm-4 col-md-4 col-lg-4");
        $('#f21').css("display", "block");
        $('#f22').css("display", "block");
        $('#f14').css("display", "none");
        $('#f15').css("display", "none");
        $('#f3').css("display", "block");
        $('#f4').css("display", "block");
        //$(".app1").css({ "display": "block" });
        $(".out").css({ "display": "none" });
        $(".visit").css({ "display": "block" });
        $(".sup").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", true);
        $(".physician").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".DCPFor").css({ "display": "none" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });

        Funtypeofvisit();
    }
    else {
        $("#f21").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f22").removeClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#f14").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f15").removeClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
        $("#f3").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#f4").removeClass("col-xs-4 col-sm-4 col-md-4 col-lg-4");
        $("#f4").removeClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
        $("#f4").addClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
        $('#f21').css("display", "none");
        $('#f22').css("display", "none");
        $('#f14').css("display", "none");
        $('#f15').css("display", "none");
        $(".out").css({ "display": "none" });
        $(".visit").css({ "display": "none" });
        $('#f3').css("display", "block");
        $('#f4').css("display", "block");
        //$(".app1").css({ "display": "block" });
        if (report_type == "ELIGIBILITY_VERIFICATION_REPORT") {
            $("#f4").addClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
        }
    }
    if (report_type == "Audit_Log_Report" || report_type == "Coders_Report" || report_type == "Transportation_Report" || report_type == "outstanding_orders_report" || report_type == "test_performed_report" || report_type == "APPOINTMENTS_SCHEDULED_REPORT" || report_type == "efax_report" || report_type == "efax_received_report" || report_type == "OPEN_CHARTS_DUE_FOR_ARCHIVING_PHY_Q_REPORT" || report_type == "OPEN_CHARTS_DUE_FOR_ARCHIVING_MA_REPORT" || report_type == "Task_Status_Report" || report_type == "Copay_Report" || report_type == "Block_Calendar_Report" || report_type == "Patient_Financial_Statement_Report") {
        $(".Task").css({ "display": "none" });
        $('.report_batch').css("display", "none");
        $('#divReport').css("display", "block");
        $("#iReportFrame").attr("src", "about:blank");
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".ev").css({ "display": "none" });
        if (report_type == "Audit_Log_Report") {
            $(".patientname").css({ "display": "block" });
            $(".app1").css({ "display": "block" });
            $(".orderby").css({ "display": "block" });
            $(".SortOrder").css({ "display": "block" });
            $(".app").css({ "display": "block" });
            $(".comapp").css({ "display": "block" });
            $("#app").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#app2").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
            $("#app3").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#app4").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
            $("#app5").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        }
        else {
            $(".orderby").css({ "display": "none" });
            $(".SortOrder").css({ "display": "none" });
        }
        if (report_type == "Coders_Report" || report_type == "test_performed_report" || report_type == "APPOINTMENTS_SCHEDULED_REPORT" || report_type == "OPEN_CHARTS_DUE_FOR_ARCHIVING_PHY_Q_REPORT" || report_type == "Copay_Report" || report_type == "Block_Calendar_Report") {
            $(".facility").css({ "display": "block" });
            $(".facility").attr("disabled", false);
            $(".physician").css({ "display": "block" });
            $(".CPT").css({ "display": "none" });
            if (report_type == "Coders_Report") {
                $(".facility").css({ "display": "none" });
                $(".facility").attr("disabled", false);
                $(".physician").css({ "display": "none" });
                $(".CPT").css({ "display": "none" });
            }
        }
        if (report_type == "efax_report" || report_type == "OPEN_CHARTS_DUE_FOR_ARCHIVING_MA_REPORT" || report_type == "Patient_Financial_Statement_Report") {
            $(".facility").css({ "display": "block" });
            $(".facility").attr("disabled", false);
            $(".physician").css({ "display": "none" });
            $(".CPT").css({ "display": "none" });
            if (report_type == "Patient_Financial_Statement_Report") {
                $(".patientname").css({ "display": "block" });
                $(".app1").css({ "display": "block" });
            }

        }
        if (report_type == "efax_report") {
            debugger;
            $(".Efax").css({ "display": "none", "padding-bottom": "3px" });
            $("#f16").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#f17").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#f18").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#f19").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $('#lblefaxsentby').html('Sent By');
            $('#lblefaxstatus').html('Status');
            $('#sltFacility option[value="0"]').prop("selected", true);
            //$('#sltFacility option[value="' + FacilityName2 + '"]').prop("selected", true);
            funEfax('sent');
        }
        if (report_type == "efax_received_report") {
            $(".facility").css({ "display": "block" });
            $(".facility").attr("disabled", false);
            $(".physician").css({ "display": "none" });
            $(".CPT").css({ "display": "none" });

            $(".Efax").css({ "display": "block", "padding-bottom": "3px" });
            $("#f16").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#f17").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#f18").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#f19").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $('#lblefaxsentby').html('Received By');
            $('#lblefaxstatus').html('Status');
            //funEfax('sent');
            $("#sltefaxsentby option").remove();
            $("#sltefaxsentby").append('<option value="">' + "--Select Received by--" + '</option>');

            $("#sltefaxstatus option").remove();
            $("#sltefaxstatus").append('<option value="0">' + "--Select status--" + '</option>');
            $("#sltefaxstatus").append('<option value="SCAN">' + "Indexed" + '</option>');
            $("#sltefaxstatus").append('<option value="NON MEDICAL">' + "Non Medical Files" + '</option>');
            $("#sltefaxstatus").append('<option value="">' + "Yet to Index" + '</option>');
            funEfaxsentby();

        }
        else if (report_type == "outstanding_orders_report") {
            $(".facility").css({ "display": "block" });
            $(".facility").attr("disabled", false);
            $(".physician").css({ "display": "block" });
            //$(".CPT").css({ "display": "none" });
            $(".outsanding").css({ "display": "block" });
            $('#sltFacility option[value="' + "0" + '"]').prop("selected", true);
            $('#sltStatus option[value="' + "N" + '"]').prop("selected", true);
            $("#sltPhysician option").remove();
            $("#sltPhysician").append('<option value="' + '0' + '">' + "--Select Physician --" + '</option>');
        }
        else if (report_type == "Task_Status_Report") {
            $(".facility").css({ "display": "block" });
            $(".facility").attr("disabled", false);
            $(".physician").css({ "display": "none" });
            $(".CPT").css({ "display": "none" });
            $(".Task").css({ "display": "block" });
            $("#T1").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#T2").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#T3").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
            $("#T4").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#T5").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
            Assignedtomethod();


        }
        else {
            debugger
            //$("#sltFacility > option").each(function () {
            //    var option = $(this);

            //    option.css('display', 'block');
            //});
            if (report_type != "efax_report")
                $('#sltFacility option[value="' + FacilityName2 + '"]').prop("selected", true);
        }
    }
    else if (report_type == "Summarized_Appointment_Report" || report_type == "Appointment_Report" || report_type == "Appointment_Auth_Report" || report_type == "CALL_CENTER_SCHEDULING_QA_REPORT" || report_type == "ENCOUNTERREPORT" || report_type == "ENCOUNTER_BATCH_REPORT" || report_type == "APPOINTMENT_REFERRAL_REPORT" || report_type == "COPD_Report" || report_type == "PHONE_ENCOUNTER_REPORT" || report_type == "EHR_Measure_Calculation" || report_type == "Internal_Appointment_Report" || report_type == "CPT_Report" || report_type == "test_performed_report" || report_type.toUpperCase() == "CHF_STATUS_REPORT" || report_type == "Provider's_Appointment_Report" || report_type == "PRE_SUPERBILL_REPORT" || report_type == "SERVICE_CODE_TRACKING_REPORT") {
        $('#sltFacility option[value="' + FacilityName2 + '"]').prop("selected", true);
        //Facility();
        $(".app1").css({ "display": "block" });
        $('.report_batch').css("display", "none");
        $('#divReport').css("display", "block");
        $("#iReportFrame").attr("src", "about:blank");
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "block" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "block" });
        $(".physicianActive").css({ "display": "none" });
        if (report_type == "Appointment_Report" || report_type == "Appointment_Auth_Report" || report_type == "CALL_CENTER_SCHEDULING_QA_REPORT") {
            $(".physicianActive").css({ "display": "block" });
        }
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "block" });
        $(".app1").css({ "display": "block" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".orderby").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
        $("#labshowall")[0].innerHTML = "";
        $("#labshowall")[0].innerHTML = "<input type='checkbox' class='physician' name='checkbox' value='value' id='chkSelectAll' onchange='chkSelectAll_Click();' style='display: block;'> Show All Physicians";
        $("#labenshowall")[0].innerHTML = "";
        $("#labenshowall")[0].innerHTML = "<input type='checkbox' class='physician' name='checkbox' value='value' id='chkencSelectAll' onchange='chkencSelectAll_Click();' style='display: block;'> Show All Physicians";

        $(".ev").css({ "display": "none" });
        if (report_type == "EHR_Measure_Calculation") {
            $(".stageFor").css({ "display": "block" });
            $(".stageFor").attr("disabled", true);
            $(".patientname").css({ "display": "none" });
            $(".Ephysician").css({ "display": "none" });
            $(".app1").css({ "display": "none" });
            var e = new Date();
            $('#dtpFromDate')[0].value = "01-Jan-" + e.getFullYear();

            $(".stagetinFor").css({ "display": "block" });
            $(".physicianActive").css({ "display": "none" });
        }
        if (report_type == "CPT_Report") {
            $(".physicianActive").css({ "display": "none" });
            $(".physician").css({ "display": "block" });
            $(".CPT").css({ "display": "block" });
            $(".patientname").css({ "display": "none" });
            $(".Ephysician").css({ "display": "none" });
            $(".app1").css({ "display": "none" });
            $("#labshowall")[0].innerHTML = "";
            $("#labshowall")[0].innerHTML = "<input type='checkbox' class='physician' name='checkbox' value='value' id='chkSelectAll' onchange='chkSelectAll_Click();' style='display: block;'> Show All";//[0].innerText = "Show All";
        }
        if (report_type == "PRE_SUPERBILL_REPORT") {
            $(".physicianActive").css({ "display": "none" });
            $(".patientname").css({ "display": "none" });
            $(".Ephysician").css({ "display": "none" });
            $(".app1").css({ "display": "none" });
            $(".superbill").css({ "display": "block" });
            $("#f8").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#f8").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#f4").removeClass("col-xs-4 col-sm-4 col-md-4 col-lg-4");
            $("#f4").removeClass("col-xs-8 col-sm-8 col-md-8 col-lg-8");
            $("#f4").addClass("col-xs-6 col-sm-6 col-md-6 col-lg-6");
            $(".facility").attr("disabled", false);
            //$("#f5").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        }
        debugger;
        //var subProjectType = "wish"
        if ((report_type == "Appointment_Report" || report_type == "Appointment_Auth_Report" || report_type == "CALL_CENTER_SCHEDULING_QA_REPORT" || report_type == "ENCOUNTERREPORT" || report_type == "ENCOUNTER_BATCH_REPORT" || report_type == "APPOINTMENT_REFERRAL_REPORT") && ProjectType.toUpperCase().includes(subProjectType.toUpperCase())) {
            $(".currentprocess").css({ "display": "block" });
            if (report_type == "Appointment_Report" || report_type == "Appointment_Auth_Report" || report_type == "CALL_CENTER_SCHEDULING_QA_REPORT" || report_type == "ENCOUNTERREPORT" || report_type == "ENCOUNTER_BATCH_REPORT") {
                $(".physicianActive").css({ "display": "block" });
            }
            $(".Ephysician").css({ "display": "block" });
            $(".currentowner").css({ "display": "none" });
            $(".Insplan").css({ "display": "block" });
            functionPlanCarrier();
            var sReportName = $("#sltReportType option:selected").val();
            var facil = $("#sltFacility option:selected").val();
            FunReportCurrent(sReportName, facil);
            //("#f8").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");           
        }
        if (report_type == "ENCOUNTERREPORT" || report_type == "ENCOUNTER_BATCH_REPORT" || report_type == "APPOINTMENT_REFERRAL_REPORT") {
            if (report_type == "ENCOUNTERREPORT" || report_type == "ENCOUNTER_BATCH_REPORT") {
                $(".physicianActive").css({ "display": "block" });
            }
            $(".currentprocess").css({ "display": "block" });
            $(".currentowner").css({ "display": "none" });
            $(".Ephysician").css({ "display": "none" });
            var sReportName = $("#sltReportType option:selected").val();
            var facil = $("#sltFacility option:selected").val();
            FunReportCurrent(sReportName, facil);
        }
        debugger;
        if (report_type == "Provider's_Appointment_Report") {
            $(".app").css({ "display": "block" });
            $("#dtpFromDate").prop("disabled", true);
            $("#dtpToDate").prop("disabled", true);
            $("#app").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#app2").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
            $("#app3").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
            $("#app4").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
            $("#app5").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        }
    }
    else if (report_type == "eRx_Refill_Report" || report_type == "Icd_Difference_Report" || report_type == "ICD_DIFFERENCE_ASSESSMENT_VS_SERVICE_PROCEDURE_REPORT" || report_type == "ICD_DIFFERENCE_SERVICE_PROCEDURE_VS_ASSESSMENT_REPORT") {
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $('.report_batch').css("display", "none");
        $('#divReport').css("display", "block");
        $("#iReportFrame").attr("src", "about:blank");
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "block" });
        $(".facility").attr("disabled", true);
        $(".physician").css({ "display": "block" });
        $(".physicianActive").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
        $(".ev").css({ "display": "none" });
        if (report_type == "Icd_Difference_Report" || report_type == "ICD_DIFFERENCE_ASSESSMENT_VS_SERVICE_PROCEDURE_REPORT" || report_type == "ICD_DIFFERENCE_SERVICE_PROCEDURE_VS_ASSESSMENT_REPORT") {
            $(".currentprocess").css({ "display": "block" });
            $(".Ephysician").css({ "display": "block" });
            $(".facility").attr("disabled", false);
            var sReportName = $("#sltReportType option:selected").val();
            var facil = $("#sltFacility option:selected").val();
            FunReportCurrent(sReportName, facil);
        }

    }
    else if (report_type == "Patient_Seen_and_Not_Seen_Report") {
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $('.report_batch').css("display", "none");
        $('#divReport').css("display", "block");
        $("#iReportFrame").attr("src", "about:blank");
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".physicianActive").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "block" });
        $(".includevisit").css({ "display": "block" });
        $(".showactive").css({ "display": "block" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
        $(".ev").css({ "display": "none" });
    }
    else if (report_type == "Office_Manager_Summary_Report") {
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $('.report_batch').css("display", "none");
        $('#divReport').css("display", "block");
        $("#iReportFrame").attr("src", "about:blank");
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "block" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".physicianActive").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "block" });
        $(".currentowner").css({ "display": "block" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
        $(".ev").css({ "display": "none" });
        var sReportName = $("#sltReportType option:selected").val();
        var facil = $("#sltFacility option:selected").val();
        FunReportCurrent(sReportName, facil);
    }
    else if (report_type == "0") {
        $(".ev").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".fromdate").css({ "display": "none" });
        $(".todate").css({ "display": "none" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".physicianActive").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "none" });
        $(".clearall").css({ "display": "none" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
    }
    //else if (report_type == "OPEN_ENCOUNTER_DUE_FOR_ARC_REPORT") {
    //    $(".ev").css({ "display": "none" });
    //    $(".outsanding").css({ "display": "none" });
    //    $(".MachineTechnician").css({ "display": "none" });
    //    $(".MachineTechnician1").css({ "display": "none" });
    //    $(".Ancillary").css({ "display": "none" });
    //    $(".fromdate").css({ "display": "none" });
    //    $(".todate").css({ "display": "none" });
    //    $(".facility").css({ "display": "block" });
    //    $(".facility").attr("disabled", false);
    //    $(".physician").css({ "display": "none" });
    //    $(".currentprocess").css({ "display": "none" });
    //    $(".CPT").css({ "display": "none" });
    //    $(".currentowner").css({ "display": "none" });
    //    $(".reportfor").css({ "display": "none" });
    //    $(".includevisit").css({ "display": "none" });
    //    $(".showactive").css({ "display": "none" });
    //    $(".patientname").css({ "display": "none" });
    //    $(".runreport").css({ "display": "block" });
    //    $(".clearall").css({ "display": "block" });
    //    $(".orderby").css({ "display": "none" });
    //    $(".SortOrder").css({ "display": "none" });
    //}
    else if (report_type == "PHONE_ENCOUNTER_REPORT") {
        $(".ev").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $('.report_batch').css("display", "none");
        $('#divReport').css("display", "block");
        $("#iReportFrame").attr("src", "about:blank");
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".physicianActive").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "block" });
        $(".app1").css({ "display": "block" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
    }
    else if (report_type == "DCP_RAF_Report") {
        $(".ev").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".fromdate").css({ "display": "none" });
        $(".todate").css({ "display": "none" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".physicianActive").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });

        $(".YearFor").css({ "display": "block" });
        $(".DCPFor").css({ "display": "block" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
    }
    else if (report_type == "DCP_Patient_Classification_Report" || report_type == "DCP_Group_Classification_Report") {
        $(".ev").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".physicianActive").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });

        $(".ReportClassificationFor").css({ "display": "block" });
        $(".DCPFor").css({ "display": "block" });

        var sReportName = $("#sltReportType option:selected").val();
        FunReportClassification(sReportName);
        $('#sltReportClassificationFor option[value="0"]').prop("selected", true);
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
    }
    else if (report_type == "DCP_Visit_Report" || report_type == "Incomplete_Appointment_report" || report_type == "Ancillary_Appointments_Report" || report_type == "Nuclear_Summary_report" || report_type == "test_change_report" || report_type == "Nuclear_Medicine_Usage_Report" || report_type == "MACRA_SUMMARY_REPORT") {
        $(".ev").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".physicianActive").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".DCPFor").css({ "display": "block" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
        if (report_type == "Incomplete_Appointment_report") {
            $(".MachineTechnician").css({ "display": "block" });
            $(".MachineTechnician1").css({ "display": "block" });
            $(".DCPFor").css({ "display": "none" });
        }
        if (report_type == "Ancillary_Appointments_Report") {
            $(".MachineTechnician").css({ "display": "block" });
            $(".MachineTechnician1").css({ "display": "block" });
            $(".DCPFor").css({ "display": "none" });
            $(".Ancillary").css({ "display": "block" });
        }
        if (report_type == "DCP_Visit_Report") {
            $(".MachineTechnician").css({ "display": "none" });
            $(".MachineTechnician1").css({ "display": "none" });
        }
        if (report_type == "Nuclear_Summary_report" || report_type == "test_change_report" || report_type == "Nuclear_Medicine_Usage_Report" || report_type == "MACRA_SUMMARY_REPORT") {
            $(".MachineTechnician").css({ "display": "none" });
            $(".MachineTechnician1").css({ "display": "none" });
            $(".DCPFor").css({ "display": "none" });
            $(".DCPFor").css({ "display": "none" });
            if (report_type == "test_change_report") {
                $("#Noevc1").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
                $("#Noevc2").removeClass("col-xs-3 col-sm-3 col-md-3 col-lg-3");
                $(".MachineTechnician1").css({ "display": "block" });
                $(".Ancillary").css({ "display": "block" });
                $("#sltAncillary").val("4512");
            }
        }
    }
    else if (report_type == "MACRA_MEASURE_WISE_SUMMARY_REPORT") {
        $(".ev").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "block" });
        $(".physicianActive").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".DCPFor").css({ "display": "none" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
        $(".Measure").css({ "display": "block" });
    }
    else if (report_type == "MACRA_PROVIDER_SUMMARY_REPORT") {
        $(".ev").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".fromdate").css({ "display": "block" });
        $(".todate").css({ "display": "block" });
        $(".facility").css({ "display": "block" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "block" });
        $(".physicianActive").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".DCPFor").css({ "display": "none" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
        $(".Measure").css({ "display": "none" });
    }

    if (report_type == "Copay_Report" || report_type == "Block_Calendar_Report" || report_type == "Patient_Financial_Statement_Report") {
        $("#lblFromDate").html("Transaction From Date");
        $("#lblToDate").html("Transaction To Date");
    }
    else {
        $("#lblFromDate").html("From Date");
        $("#lblToDate").html("To Date");
    }
    if (report_type == "RWT_MEASURE_REPORT") {
        $(".clyeartx").css({ "display": "block" });
        $(".clyear").css({ "display": "block" });
        $("#appyeartx").addClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#appyear").addClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");

        $(".comapp ").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".ev").css({ "display": "none" });
        $(".outsanding").css({ "display": "none" });
        $(".MachineTechnician").css({ "display": "none" });
        $(".MachineTechnician1").css({ "display": "none" });
        $(".Ancillary").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });
        $(".reportfor").css({ "display": "none" });
        $(".includevisit").css({ "display": "none" });
        $(".showactive").css({ "display": "none" });
        $(".patientname").css({ "display": "none" });
        $(".Ephysician").css({ "display": "none" });
        $(".app1").css({ "display": "none" });
        $(".runreport").css({ "display": "block" });
        $(".clearall").css({ "display": "block" });
        $(".DCPFor").css({ "display": "none" });
        $(".orderby").css({ "display": "none" });
        $(".SortOrder").css({ "display": "none" });
        $(".Measure").css({ "display": "none" });
        $(".facility").css({ "display": "none" });
        $(".facility").attr("disabled", false);
        $(".physician").css({ "display": "none" });
        $(".physicianActive").css({ "display": "none" });
        $(".CPT").css({ "display": "none" });
        $(".currentprocess").css({ "display": "none" });
        $(".currentowner").css({ "display": "none" });




        $("#app").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#app2").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#app3").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
        $("#app4").removeClass("col-xs-1 col-sm-1 col-md-1 col-lg-1");
        $("#app5").removeClass("col-xs-2 col-sm-2 col-md-2 col-lg-2");
    }

}
function Report_Click(event) {
    //Parameter Declaration
    var sParameters = "";
    var pFromDate, pToDate, pFacility, pPhysician, pCurrentProcess, pCurrentOwner, pReportFor, pIncludeVisit, pShowActive, pPatientName;;

    if (parseInt($("#sltReportType option:selected").val()) == 0) {
        // DisplayErrorMessage('9004');
        //globalalert("danger", p.msg100, "remember");
        // return true;
    }

    var ReportTempalteName = $("#sltReportType option:selected").val();
    var sReportName = $("#sltReportType option:selected").text();


    var sFromDate = "";
    var sToDate = "";
    if ($('#dtpFromDate').val() != "") {
        sFromDate = new Date($('#dtpFromDate').val()).dateFormat("Y-m-d");
        pFromDate = "From Date: " + new Date($('#dtpFromDate').val()).dateFormat("d-M-Y");
    }
    else {
        sFromDate = "0001-01-01";
        pFromDate = "From Date: 01-Jan-0001";
        ShowAlert(getMessage("100"), "danger");
        return true;
    }
    if ($('#dtpToDate').val() != "") {
        sToDate = new Date($('#dtpToDate').val()).dateFormat("Y-m-d");
        pToDate = "To Date: " + new Date($('#dtpToDate').val()).dateFormat("d-M-Y");
    }
    else {
        sToDate = "9999-12-31";
        pToDate = "To Date: 31-Dec-9999";
        ShowAlert(getMessage("101"), "danger");
        return true;
    }

    if ($('#dtpFromDate')[0].validationMessage == "Please enter a valid value. The field is incomplete or has an invalid date.") {
        //DisplayErrorMessage('9001');
        ShowAlert(getMessage("102"), "danger");
        return true;
    }
    else if ($('#dtpToDate')[0].validationMessage == "Please enter a valid value. The field is incomplete or has an invalid date.") {
        ShowAlert(getMessage("103"), "danger");
        return true;
    }
    else if (new Date(sFromDate) > new Date(sToDate)) {
        ShowAlert(getMessage("104"), "danger");
        return true;
    }
    if ($("#sltReportType option:selected").val() == "OPEN_CHARTS_DUE_FOR_ARCHIVING_PHY_Q_REPORT" || $("#sltReportType option:selected").val() == "OPEN_CHARTS_DUE_FOR_ARCHIVING_MA_REPORT") {
        sFromDate = new Date($('#dtpFromDate').val()).dateFormat("Y-m-d");
        if (parseInt($("#sltFacility option:selected").val()) == 0) {
            ShowAlert(getMessage("117"), "danger");
            return false;
        }

        //if (new Date(sFromDate).dateFormat("Y-m-d") < now.dateFormat("Y-m-d")) {  
        //if (new Date(sFromDate).dateFormat("Y-m-d") < new Date(ddate).dateFormat("Y-m-d")) {
        if (new Date($('#dtpFromDate').val()) < new Date(ddate)) {
            ShowAlert(getMessage("116"), "danger");
            return false;
        }
    }
    if ($("#sltReportType option:selected").val() == "Patient_Seen_and_Not_Seen_Report") {
        if (parseInt($("#sltReportFor option:selected").val()) == 0) {
            ShowAlert(getMessage("114"), "danger");
            return false;
        }
    }
    if ($("#sltReportType option:selected").val() == "CPT_Report") {
        if ($('#txtCPT').val() == "") {
            ShowAlert(getMessage("115"), "danger");
            return false;
        }
    }
    var sFacilityName = "%25";
    if ($("#sltFacility option:selected").val() != "0") {
        sFacilityName = $("#sltFacility option:selected").val().replace("#", "%23");
    }
    if (sFacilityName == "%25") {
        pFacility = "Facility Name: ALL";
    }
    else {
        pFacility = "Facility Name: " + sFacilityName;
    }

    var sPhysicianID = "%25";
    if (parseInt($("#sltPhysician option:selected").val()) > 0) {
        sPhysicianID = $("#sltPhysician option:selected").val();
    }
    if (sPhysicianID == "%25") {
        pPhysician = "Physician Name: ALL";
    }
    else {
        pPhysician = "Physician Name: " + $("#sltPhysician option:selected").text();
    }

    var senPhysicianID = "%25";
    //CAP-2217
    //if (parseInt($("#sltencPhysician option:selected").val() != null) && parseInt($("#sltencPhysician option:selected").val()) > 0) {    
    if ($("#sltencPhysician option:selected").val() != undefined && $("#sltencPhysician option:selected").val() != 0) {
        senPhysicianID = $("#sltencPhysician option:selected").val();
    }

    var sMachineName = "%25";
    if ($("#sltTechMachine option:selected").val() != "0") {
        sMachineName = $("#sltTechMachine option:selected").val();
    }

    var sTechnicianName = "%25";
    //if (parseInt($("#sltAncillary option:selected").val()) > 0) {
    if ($("#sltAncillary option:selected").val() != "0") {
        sTechnicianName = $("#sltAncillary option:selected").val();
    }
    var sCurrentProcess = "%25";
    if ($("#sltCurrentProcess option:selected").val() != undefined && parseInt($("#sltCurrentProcess option:selected").val()) != 0) {
        sCurrentProcess = "'" + $("#sltCurrentProcess option:selected").val().replace("#", "%23") + "'";
    }
    if (sCurrentProcess == "%25") {
        debugger;
        pCurrentProcess = "Current Process: ALL";
        sCurrentProcess = sAllCurrentProcess;
    }
    else {
        pCurrentProcess = "Current Process: " + sCurrentProcess;
    }

    var sCurrentOwner = "%25";
    if ($("#sltCurrentOwner option:selected").val() != undefined && parseInt($("#sltCurrentOwner option:selected").val()) != 0) {
        sCurrentOwner = $("#sltCurrentOwner option:selected").val().replace("#", "%23");
    }
    if (sCurrentOwner == "%25") {
        pCurrentOwner = "Current Process: ALL";
    }
    else {
        pCurrentOwner = "Current Process: " + sCurrentOwner;
    }

    var sReportFor = "";
    if (parseInt($("#sltReportFor option:selected").val()) != 0) {
        sReportFor = $("#sltReportFor option:selected").val();
    }
    pReportFor = "Report For: " + sReportFor;

    var sIncludeVisit = "";
    sIncludeVisit = $("#chkIncludeVisit")[0].checked;
    if (sIncludeVisit == true) {
        pIncludeVisit = "Home Visit is Included";
    }
    else {
        pIncludeVisit = "Home Visit is Excluded";
    }

    var sShowActive = "%25";
    if ($("#chkShowActive")[0].checked == true) {
        pShowActive = "Only For Active Patients";
        sShowActive = "ACTIVE";
    }
    else {
        pShowActive = "For All Patients";
    }

    var sPatientID = "%25";
    if (parseInt(document.getElementById("txtPatientSearch").attributes["data-human-id"].value) > 0) {
        sPatientID = document.getElementById("txtPatientSearch").attributes["data-human-id"].value;
    }
    if (sPatientID == "%25") {
        pPatientName = "Patient Name: ALL";
    }
    else {
        pPatientName = "Patient Name: " + document.getElementById("txtPatientSearch").value.split('|')[0];
    }
    var vstage = "";
    if ($('#sltstageFor').val() != "0") {
        vstage = $('#sltstageFor').val();
    }
    if ($("#sltReportType option:selected").val() == "DCP_RAF_Report") {

        if ($("#sltYearFor option:selected").val() == 0) {
            ShowAlert(getMessage("107"), "danger");
            return true;
        }
        if ($("#sltInsurance option:selected").val() == 0) {
            ShowAlert(getMessage("110"), "danger");
            return true;
        }
        if ($("#sltGenderFor option:selected").val() == 0) {
            ShowAlert(getMessage("108"), "danger");
            return true;
        }
        if ($("#sltAgeFor option:selected").val() == 0) {
            ShowAlert(getMessage("109"), "danger");
            return true;
        }
    }
    var sYearFor = "";
    if (parseInt($("#sltYearFor option:selected").val()) != 0) {
        sYearFor = $("#sltYearFor option:selected").val();
    }

    var sAgeFor = "%25";
    if (parseInt($("#sltAgeFor option:selected").val()) != 0 && $("#sltGenderFor option:selected").val() != 'ALL') {
        sAgeFor = $("#sltAgeFor option:selected").val();
    }

    var sGenderFor = "%25";
    if (parseInt($("#sltGenderFor option:selected").val()) != 0) {
        sGenderFor = $("#sltGenderFor option:selected").val();
    }

    var sInsuranceFor = "%25";
    var sReportClassification = ""; //sltInsuranceFor
    if ($("#sltReportType option:selected").val() == 'DCP_Patient_Classification_Report' || $("#sltReportType option:selected").val() == 'DCP_RAF_Report' || $("#sltReportType option:selected").val() == 'DCP_Group_Classification_Report') {
        if ($("#sltInsuranceFor option:selected").val() == 0) {
            ShowAlert(getMessage("110"), "danger");
            return true;
        }
        if (parseInt($("#sltInsuranceFor option:selected").val()) != 0) {
            sInsuranceFor = $("#sltInsuranceFor option:selected").val();
        }
        if ($("#sltReportType option:selected").val() != 'DCP_RAF_Report') {
            if ($("#sltReportClassificationFor option:selected").val() == 0) {
                ShowAlert(getMessage("111"), "danger");
                return true;
            }
            else {
                sReportClassification = $("#sltReportClassificationFor option:selected").val();
            }
        }
    }


    if ($("#sltReportType option:selected").val() == 'DCP_Visit_Report') {
        if ($("#sltInsuranceFor option:selected").val() == 0) {
            ShowAlert(getMessage("110"), "danger");
            return true;
        }
        if (parseInt($("#sltInsuranceFor option:selected").val()) != 0) {
            sInsuranceFor = $("#sltInsuranceFor option:selected").val();
        }
    }



    if ($("#sltReportType option:selected").val() == "EHR_Measure_Calculation") {
        if ($("#sltPhysician option:selected").val() == "0" && $("#sltin option:selected").val() == "0") {
            ShowAlert(getMessage("113"), "danger");
            return false;
        }
        else {
            if ($("#sltPhysician option:selected").val() != "0" && $("#sltin option:selected").val() == "0" && $("#sltFacility option:selected").val() != "0") {
                $.ajax({
                    type: "POST",
                    url: "WebServices/ReportService.asmx/GetTINByfacility",
                    contentType: "application/json;charset=utf-8",
                    async: false,
                    data: JSON.stringify({
                        "ProjectType": ProjectType,
                        "Facility": $("#sltFacility option:selected").val(),
                        "PhyID": $("#sltPhysician option:selected").val(),
                        "sReportName": $("#sltReportType option:selected").text(),
                        "Username": UserNames

                    }),
                    datatype: "json",
                    success: function success(data) {
                        var ReportLoadList = JSON.parse(data.d);

                        ReportLoadList = ReportLoadList.TinList;
                        for (var i = 0; i < ReportLoadList.length; i++) {

                            TIN_Id = ReportLoadList[i].Tin_ID;


                        }

                    },
                    error: function onerror(xhr) {
                        if (xhr.status == 999)
                            window.location = xhr.statusText;
                        else {
                            var log = JSON.parse(xhr.responseText);
                            console.log(log);
                            alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                                ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                                log.ExceptionType + " \nMessage: " + log.Message);
                        }
                        // { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
                        StopLoadingImage()
                    }
                });
            }
        }
    }

    var vYear = "";
    if (parseInt($("#dlYear option:selected").val()) != 0) {
        vYear = $("#dlYear option:selected").val();
    }
    //CAP-2703
    if ($("#sltReportType option:selected").val() == "RWT_MEASURE_REPORT") {
        if ($("#dlYear option:selected").val() == "0") {
            ShowAlert(getMessage("107"), "danger");
            return false;
        }
    }
    //var subProjectType = "wish"
    var ReportUrl;
    debugger;
    if (window.location.ancestorOrigins.length > 0) {
        //window.location.ancestorOrigins[0].split(':')[0]
        if (window.location.ancestorOrigins[0].split(':')[0] != "https")
            sBIRTReportUrl = sBIRTHTTPUrl + sBIRTReportUrl.split('/birt')[1];
    }
    //CAP-2648
    debugger;
    var bdom = false;
    var vREPORTS_DOM = REPORTS_DOM.toUpperCase().split(',');
    if (vREPORTS_DOM != null) {
        for (var i = 0; i < vREPORTS_DOM.length; i++) {
            if (ReportTempalteName.toUpperCase() == vREPORTS_DOM[i]) {
                bdom = true;
                break;
            }
        }
    }
    var vdbconnection;
    if (bdom == false) {
        vdbconnection = sDBConnection;
    }
    else {
        vdbconnection = sDBConnection_DOM;
    }
    //========
     //---------CAP-3242-----------
    if ($("#sltReportType option:selected").val() != "EHR_Measure_Calculation") {

        $.ajax({
            type: "POST",
            url: "WebServices/ReportService.asmx/InsertReportLog",
            contentType: "application/json;charset=utf-8",
            async: false,
            data: JSON.stringify({
                "Application": ProjectType,
                "sReportName": $("#sltReportType option:selected").text(),
                "Username": UserNames

            }),
            datatype: "json",
            success: function success(data) {
                var ReportLoadList = JSON.parse(data.d);


                StopLoadingImage();
            },
            error: function onerror(xhr) {
                if (xhr.status == 999)
                    window.location = xhr.statusText;
                else {
                    var log = JSON.parse(xhr.responseText);
                    console.log(log);
                    alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                        ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                        log.ExceptionType + " \nMessage: " + log.Message);
                }
            }
        });
    }
     //------------------
    if (ReportTempalteName != "Patient_Seen_and_Not_Seen_Report") {
        //CAP-2648
        //ReportUrl = sBIRTReportUrl + "_" + ReportTempalteName.toUpperCase() + ".rptdesign" + sDBConnection;
        ReportUrl = sBIRTReportUrl + "_" + ReportTempalteName.toUpperCase() + ".rptdesign" + vdbconnection;
    }
    else {
        //CAP-2648
        //ReportUrl = sBIRTReportUrl + "_" + sReportFor.toUpperCase() + "_REPORT.rptdesign" + sDBConnection;
        ReportUrl = sBIRTReportUrl + "_" + sReportFor.toUpperCase() + "_REPORT.rptdesign" + vdbconnection;
    }

    if (ReportTempalteName == "Audit_Log_Report" || ReportTempalteName == "Coders_Report" || ReportTempalteName == "CODERS_REPORT_FOR_PATIENTS_SEEN_REPORT" || ReportTempalteName == "Transportation_Report" || ReportTempalteName == "APPOINTMENTS_SCHEDULED_REPORT" || ReportTempalteName == "Copay_Report" || ReportTempalteName == "Block_Calendar_Report") {
        sParameters = pFromDate + ", " + pToDate;
        if (ReportTempalteName == "Audit_Log_Report") {
            var rp_SortOrder = $('#sOrderBy').val();
            var SortOrder = $('#sltSortOrder').val();
            var sfuture = "";
            if ($("input[name='optradio']:checked").val() == "Current") {
                sfuture = 'Y';
            }
            else if (new Date($('#dtpFromDate').val()) >= new Date(ddate)) {
                sfuture = 'Y';
            }
            document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&UserName=" + UserName + "&Sort=" + rp_SortOrder + "&SortOrder=" + SortOrder + "&legal_org=" + legal_org + "&PatientID=" + sPatientID + "&future=" + sfuture + "&__title=" + sReportName;
        }
        else if (ReportTempalteName == "Coders_Report" || ReportTempalteName == "APPOINTMENTS_SCHEDULED_REPORT" || ReportTempalteName == "Copay_Report" || ReportTempalteName == "Block_Calendar_Report") {
            sParameters = "";
            sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician;
            document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&UserName=" + UserName + "&legal_org=" + legal_org + "&__title=" + sReportName;
        }
        else if (ReportTempalteName == "CODERS_REPORT_FOR_PATIENTS_SEEN_REPORT") {
            //var Typeofvisit;
            var Typeofvisit = "%25";
            var sltlab;
            //if (parseInt($("#slttypeofvisit option:selected").val()) > 0) {
            //    Typeofvisit = $("#slttypeofvisit option:selected").val();
            //}
            if ($("#slttypeofvisit option:selected").val() != "0") {
                Typeofvisit = $("#slttypeofvisit option:selected").val();
            }

            sParameters = "";
            sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician;
            var unknownFacilityName = "''";
            document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + unknownFacilityName + "&PhysicianID=" + sPhysicianID + "&UserName=" + UserName + "&Typeofvisit=" + Typeofvisit + "&legal_org=" + legal_org + "&__title=" + sReportName;
        }
        else {
            document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&UserName=" + UserName + "&legal_org=" + legal_org + "&__title=" + sReportName;
        }

    }
    else if (ReportTempalteName == "outstanding_orders_report") {
        sParameters = "";
        var vsltStatus = $("#sltStatus option:selected").val()
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&Status=" + vsltStatus + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }

    else if ((ReportTempalteName == "Appointment_Report" || ReportTempalteName == "Appointment_Auth_Report" || ReportTempalteName == "CALL_CENTER_SCHEDULING_QA_REPORT" || ReportTempalteName == "ENCOUNTERREPORT" || ReportTempalteName == "ENCOUNTER_BATCH_REPORT" || ReportTempalteName == "APPOINTMENT_REFERRAL_REPORT") && ProjectType.toUpperCase().includes(subProjectType.toUpperCase())) {
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician + ", " + pPatientName;
        var CreatedBy = "%25";
        var ObjList = "'" + "Encounter" + "','" + "Documentation" + "'";
        var PlanName = "%25";
        var Carrier = "%25";
        if ($("#sltCarrier option:selected").val() != null && $("#sltCarrier option:selected").val() != "0") {
            Carrier = $("#sltCarrier option:selected").val();
        }
        //CAP-2627
        //if ($("#sltInsurancePlan option:selected").val() != null && $("#sltInsurancePlan option:selected").val() != "0") {
        //    PlanName = $("#sltInsurancePlan option:selected").val();
        //}
        var wishcurrentlist = ApptCurrentProcessList;
        //if (ReportTempalteName == "ENCOUNTERREPORT" || ReportTempalteName == "APPOINTMENT_REFERRAL_REPORT") {
        //    if ($("#sltCurrentProcess option:selected").val() != null && $("#sltCurrentProcess option:selected").val() != "0") {

        //        wishcurrentlist = "'" + $("#sltCurrentProcess option:selected").val() + "'";
        //    }
        //    else {
        //        wishcurrentlist = '%25'
        //    }
        //}
        //else if (ReportTempalteName != "ENCOUNTERREPORT" || ReportTempalteName == "APPOINTMENT_REFERRAL_REPORT") {
        //    wishcurrentlist = EncCurrentProcessList;
        //    if ($("#sltCurrentProcess option:selected").val() != null && $("#sltCurrentProcess option:selected").val() != "0") {

        //        wishcurrentlist = "'" + $("#sltCurrentProcess option:selected").val() + "'";
        //    }
        //}

        if (ReportTempalteName != "ENCOUNTERREPORT" || ReportTempalteName != "ENCOUNTER_BATCH_REPORT" || ReportTempalteName != "APPOINTMENT_REFERRAL_REPORT") {
            //wishcurrentlist = ApptCurrentProcessList;
            wishcurrentlist = "%25";
            if ($("#sltCurrentProcess option:selected").val() != null && $("#sltCurrentProcess option:selected").val() != "0") {
                //CAP-2220
                wishcurrentlist = "" + $("#sltCurrentProcess option:selected").val() + "";
            }
        }


        var PCPID = "%25";
        var IsActive;
        if ($("#chkInActive")[0].checked == true) {
            IsActive = "N"
        } else {
            IsActive = "Y"
        }
        var sfuture = "";
        if ($("input[name='optradio']:checked").val() == "Current") {
            //CAP-2215
            //sfuture = 'N';
            sfuture = 'Y';
        }
        else if (new Date($('#dtpFromDate').val()) >= new Date(ddate)) {
            sfuture = 'Y';
        }
        //var Encountercurrentlist = '%25';
        //if ($("#sltCurrentProcess option:selected").val() != null && $("#sltCurrentProcess option:selected").val() != "0") {

        //    Encountercurrentlist = $("#sltCurrentProcess option:selected").val();
        //}
        var vEncountercurrentlist = '%25';
        if (ReportTempalteName == "ENCOUNTERREPORT" || ReportTempalteName == "ENCOUNTER_BATCH_REPORT" || ReportTempalteName == "APPOINTMENT_REFERRAL_REPORT") {
            if ($("#sltCurrentProcess option:selected").val() != null && $("#sltCurrentProcess option:selected").val() != "0") {
                vEncountercurrentlist = $("#sltCurrentProcess option:selected").val();
            }
            //else {
            //    vEncountercurrentlist = EncCurrentProcessList;
            //}
        }

        debugger;
        if (ReportTempalteName == "ENCOUNTERREPORT" || ReportTempalteName == "ENCOUNTER_BATCH_REPORT" || ReportTempalteName == "APPOINTMENT_REFERRAL_REPORT") {
            debugger
            //document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&UserName=" + UserName + "&CurrentList=" + Encountercurrentlist + "&PatientID=" + sPatientID + "&future=" + sfuture + "&legal_org=" + legal_org + "&IsActive=" + IsActive + "&__title=" + sReportName;
            document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&UserName=" + UserName + "&CurrentList=" + vEncountercurrentlist + "&PatientID=" + sPatientID + "&future=" + sfuture + "&legal_org=" + legal_org + "&IsActive=" + IsActive + "&__title=" + sReportName;
        }
        else
            document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameter=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&ApptProID=" + sPhysicianID + "&EncProID=" + senPhysicianID + "&CreatedBy=" + CreatedBy + "&ObjList=" + ObjList + "&CurrentList=" + wishcurrentlist + "&PatientID=" + sPatientID + "&PlanName=" + PlanName + "&Carrier=" + Carrier + "&PCPID=" + PCPID + "&future=" + sfuture + "&legal_org=" + legal_org + "&UserCarrier=" + UserCarrier + "&IsActive=" + IsActive + "&__title=" + sReportName;

    }
    else if (ReportTempalteName == "Appointment_Report" || ReportTempalteName == "Appointment_Auth_Report" || ReportTempalteName == "CALL_CENTER_SCHEDULING_QA_REPORT" || ReportTempalteName == "ENCOUNTERREPORT" || ReportTempalteName == "ENCOUNTER_BATCH_REPORT" || ReportTempalteName == "APPOINTMENT_REFERRAL_REPORT" || ReportTempalteName == "Summarized_Appointment_Report" || ReportTempalteName == "Provider's_Appointment_Report" || ReportTempalteName == "PRE_SUPERBILL_REPORT") {
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician + ", " + pPatientName;
        var sfuture = "";
        if ($("input[name='optradio']:checked").val() == "Current") {
            sfuture = 'N';
        }
        else if (new Date($('#dtpFromDate').val()) >= new Date(ddate)) {
            sfuture = 'Y';
        }
        if (ReportTempalteName == "Provider's_Appointment_Report") {
            if ($("input[name='optradio']:checked").val() == "Current") {
                sfuture = 'Y';
            }
        }
        var IsActive;
        if ($("#chkInActive")[0].checked == true) {
            IsActive = "N"
        } else {
            IsActive = "Y"
        }
        //var Encountercurrentlist = '%25';
        //if ($("#sltCurrentProcess option:selected").val() != null && $("#sltCurrentProcess option:selected").val() != "0") {

        //    Encountercurrentlist = $("#sltCurrentProcess option:selected").val();
        //}
        var vEncountercurrentlist = '%25';
        if (ReportTempalteName == "ENCOUNTERREPORT" || ReportTempalteName == "ENCOUNTER_BATCH_REPORT" || ReportTempalteName == "APPOINTMENT_REFERRAL_REPORT") {
            if ($("#sltCurrentProcess option:selected").val() != null && $("#sltCurrentProcess option:selected").val() != "0") {

                vEncountercurrentlist = $("#sltCurrentProcess option:selected").val();
            }
            //else {
            //    vEncountercurrentlist = EncCurrentProcessList;
            //}
        }

        if (ReportTempalteName == "ENCOUNTERREPORT" || ReportTempalteName == "ENCOUNTER_BATCH_REPORT" || ReportTempalteName == "APPOINTMENT_REFERRAL_REPORT") {
            debugger
            //document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&UserName=" + UserName + "&CurrentList=" + Encountercurrentlist + "&PatientID=" + sPatientID + "&future=" + sfuture + "&legal_org=" + legal_org + "&IsActive=" + IsActive + "&__title=" + sReportName;
            document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&UserName=" + UserName + "&CurrentList=" + vEncountercurrentlist + "&PatientID=" + sPatientID + "&future=" + sfuture + "&legal_org=" + legal_org + "&IsActive=" + IsActive + "&__title=" + sReportName;
        }
        else
            document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&UserName=" + UserName + "&CurrentList=" + ApptCurrentProcessList + "&PatientID=" + sPatientID + "&future=" + sfuture + "&legal_org=" + legal_org + "&IsActive=" + IsActive + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "CHF_Status_Report") {
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician + ", " + pPatientName;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&UserName=" + UserName + "&CurrentList=" + ApptCurrentProcessList + "&PatientID=" + sPatientID + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "Internal_Appointment_Report") {
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician + ", " + pPatientName;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameter=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&EncProID=" + sPhysicianID + "&UserName=" + UserName + "&CurrentList=" + ApptCurrentProcessList + "&PatientID=" + sPatientID + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "EHR_Measure_Calculation") {
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician;
        var vsltin = $('#sltin').val();
        if (TIN_Id != "")
            vsltin = TIN_Id;
        var vslGroup = 1;//$('#slGroup').val();
        if ($('#sltin').val() != "0" && $("#sltPhysician option:selected").val() == "0")
            sPhysicianID = "%7C";
        else if ($('#sltin').val() != "0" && $("#sltPhysician option:selected").val() != "0")
            sPhysicianID = $("#sltPhysician option:selected").val();
        //Comment by balaji.tj 2024-03-15
        //sPhysicianID = phy_id.replace("|", "%7C");

        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&PhysicianID=" + sPhysicianID + "&Stage=" + vstage + "&tin=" + vsltin + "&Group=" + vslGroup + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "COPD_Report" || ReportTempalteName == "PHONE_ENCOUNTER_REPORT" || ReportTempalteName == "SERVICE_CODE_TRACKING_REPORT") {
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician + ", " + pPatientName;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&UserName=" + UserName + "&PatientID=" + sPatientID + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "test_performed_report") {
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    if (ReportTempalteName == "Outpatient_Lab_Order_Report") {
        var sltlabId = "%25";
        var sltlab;
        if (parseInt($("#sltlab option:selected").val()) > 0) {
            sltlabId = $("#sltlab option:selected").val();
        }
        if (sltlabId == "%25") {
            sltlab = "Lab Name: ALL";
        }
        else {
            sltlab = "Lab Name: " + $("#sltlab option:selected").text().replace("#", "%23");
        }
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician + ", " + sltlab;

        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&PatientID=" + sPatientID + "&LabID=" + sltlabId + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "efax_report" || ReportTempalteName == "efax_received_report") {
        var ssentby = "%25";
        var sstatus = "%25";
        if ($("#sltefaxsentby option:selected").val() != "" && $("#sltefaxsentby option:selected").val() != "0") {
            ssentby = $("#sltefaxsentby option:selected").val();
        }
        if ($("#sltefaxstatus option:selected").val() != "" && $("#sltefaxstatus option:selected").val() != "0") {
            sstatus = $("#sltefaxstatus option:selected").val();
        }

        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&sentby=" + ssentby + "&status=" + sstatus + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "Patient_Financial_Statement_Report") {
        var arc = "";
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician;
        debugger;
        if (new Date($('#dtpFromDate').val()) < new Date(ddate)) {
            arc = 'Y';
        }
        //document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&Arc=" + arc + "&PatientID=" + sPatientID + "&__title=" + sReportName;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&PatientID=" + sPatientID + "&FacilityName=" + sFacilityName + "&Arc=" + arc + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "eRx_Refill_Report") {
        sParameters = pFromDate + ", " + pToDate + ", " + pPhysician;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&PhysicianID=" + sPhysicianID + "&UserName=" + UserName + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "Office_Manager_Summary_Report") {
        /*Temporary*/
        if (sCurrentProcess == '' || sCurrentProcess == null || sCurrentProcess == undefined) {
            sCurrentProcess = "'AKIDO_SCRIBE_PROCESS','AKIDO_REVIEW_CODING','BATCHING_COMPLETE','BATCHING_READY','CANCELLED','CODER_REVIEW_CORRECTION','CHECK_OUT_COMPLETE','DOCUMENT_COMPLETE','MA_PROCESS','NO_SHOW','PROVIDER_REVIEW_CORRECTION','PROVIDER_REVIEW','PROVIDER_REVIEW_2','PROVIDER_PROCESS','REVIEW_CODING','REVIEW_CODING_2','RESCHEDULED','SCHEDULED','SCRIBE_PROCESS','SCRIBE_CORRECTION','SCRIBE_REVIEW_CORRECTION','TECHNICIAN_PROCESS','WALKED_AWAY'";
            //sCurrentProcess = "'BILLING_WAIT','CANCELLED','BILLING_COMPLETE','MA_PROCESS','NO_SHOW','PHYSICIAN_CORRECTION','PROVIDER_PROCESS','PROVIDER_REVIEW','RESCHEDULED','REVIEW_CODING','REVIEW_CODING_2','SCHEDULED','TECHNICIAN_PROCESS','WALKED_AWAY','CHECK_OUT_COMPLETE','DOCUMENT_COMPLETE'";
        }
        sParameters = pFromDate + ", " + pToDate + ", " + pCurrentProcess + ", " + pCurrentOwner;
        //document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&CurrentProcess=" + sCurrentProcess + "&CurrentOwner=" + sCurrentOwner + "&UserName=" + UserName + "&__title=" + sReportName;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&CurrentProcess=" + sCurrentProcess + "&CurrentOwner=" + sCurrentOwner + "&UserName=" + UserName + "&legal_org=" + legal_org + "&__title=" + sReportName + "&FacilityName=" + sFacilityName;
    }
    else if (ReportTempalteName == "Icd_Difference_Report" || ReportTempalteName == "ICD_DIFFERENCE_ASSESSMENT_VS_SERVICE_PROCEDURE_REPORT" || ReportTempalteName == "ICD_DIFFERENCE_SERVICE_PROCEDURE_VS_ASSESSMENT_REPORT") {
        /*Temporary*/
        if (sCurrentProcess == '' || sCurrentProcess == null || sCurrentProcess == undefined) {
            sCurrentProcess = "'PROVIDER_PROCESS','REVIEW_CODING','PHYSICIAN_CORRECTION','REVIEW_CODING_2','BILLING_WAIT','BILLING_COMPLETE','DOCUMENT_COMPLETE','CHECK_OUT_COMPLETE'";
        }
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician + ", " + pCurrentProcess;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&CurrentList=" + sCurrentProcess + "&FacilityName=" + sFacilityName + "&EncProID=" + sPhysicianID + "&UserName=" + UserName + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "Patient_Seen_and_Not_Seen_Report") {
        sParameters = pFromDate + ", " + pToDate + ", " + pReportFor + ", " + pIncludeVisit + ", " + pShowActive;
        var fac = "";
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&ReportFor=" + sReportFor + "&IncludeVisit=" + sIncludeVisit + "&ShowActive=" + sShowActive + "&UserName=" + UserName + "&legal_org=" + legal_org + "&__title=" + sReportName + "&FacilityName=" + fac; // + "&FacilityName=" + FacilityList1
    }
    else if (ReportTempalteName == "Phone_Encounter_Report") {
        sParameters = pFromDate + ", " + pToDate + ", " + pPatientName;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&PatientID=" + sPatientID + "&UserName=" + UserName + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }

    else if (ReportTempalteName == "DCP_RAF_Report") {

        var vsGenderFor = '';
        if ($("#sltGenderFor option:selected").val() != '0') {
            vsGenderFor = $("#sltGenderFor option:selected").val();
        }
        else {
            vsGenderFor = 'All'
        }
        sParameters = "Year: " + sYearFor + "," + "Insurance: " + sInsuranceFor + "," + "Gender: " + $("#sltGenderFor option:selected").text() + "," + "Age: " + $("#sltAgeFor option:selected").text();
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&Year=" + sYearFor + "&Age=" + $("#sltAgeFor option:selected").text() + "&Gender=" + vsGenderFor + "&Insurance=" + sInsuranceFor + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "DCP_Patient_Classification_Report" || ReportTempalteName == "DCP_Group_Classification_Report") {
        sParameters = pFromDate + ", " + pToDate + ", " + "Report Classification: " + $("#sltReportClassificationFor option:selected").val() + "," + "Insurance: " + sInsuranceFor;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&ReportClassification=" + sReportClassification + "&Insurance=" + sInsuranceFor + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "DCP_Visit_Report") {
        sParameters = pFromDate + ", " + pToDate + ", " + "Insurance: " + sInsuranceFor;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&Insurance=" + sInsuranceFor + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "Incomplete_Appointment_report") {
        sParameters = pFromDate + ", " + pToDate + ", " + "Insurance: " + sInsuranceFor;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&MachineName=" + sMachineName + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "Ancillary_Appointments_Report") {
        sParameters = pFromDate + ", " + pToDate + ", " + "Insurance: " + sInsuranceFor;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&MachineName=" + sMachineName + "&PhysicianName=" + sTechnicianName + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "test_change_report") {
        sParameters = pFromDate + ", " + pToDate + ", " + "Insurance: " + sInsuranceFor;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&TechnicianName=" + sTechnicianName + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "Nuclear_Summary_report" || ReportTempalteName == "Nuclear_Medicine_Usage_Report" || ReportTempalteName == "MACRA_SUMMARY_REPORT") {
        sParameters = pFromDate + ", " + pToDate + ", " + "Insurance: " + sInsuranceFor;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "MACRA_MEASURE_WISE_SUMMARY_REPORT") {
        sParameters = pFromDate + ", " + pToDate + ", " + "Insurance: " + sInsuranceFor;
        var vsMeasureid;
        var vsMeasureName;
        if ($("#sltMeasure option:selected").val() != '0') {

            vsMeasureid = $("#sltMeasure option:selected").val();
            vsMeasureName = $("#sltMeasure option:selected").text();
        }

        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&Measureid=" + vsMeasureid + "&MeasureName=" + vsMeasureName + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "MACRA_PROVIDER_SUMMARY_REPORT") {
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician + ", " + pPatientName;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "CPT_Report") {
        $('#dvAlerts').hide(300).empty();
        var CPT = $("#txtCPT").val()
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&CPT=" + CPT + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "ELIGIBILITY_VERIFICATION_REPORT") {
        var sPayer_Name = $("#slcarrier option:selected").val();

        var Batch_ID = $("#slbatchid option:selected").val();
        //if (Batch_ID == "") {
        //    Batch_ID = "%25";
        //}
        sParameters = '';
        sParameters = pFromDate + ", " + pToDate + ", " + pPatientName;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&PatientID=" + sPatientID + "&Payer_Name=" + sPayer_Name + "&legal_org=" + legal_org + "&__title=" + sReportName + "&Batch_ID=" + Batch_ID;
    }
    else if (ReportTempalteName == "OPEN_CHARTS_DUE_FOR_ARCHIVING_PHY_Q_REPORT") {
        sPhysicianID = $("#sltPhysician option:selected").val();
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "OPEN_CHARTS_DUE_FOR_ARCHIVING_MA_REPORT") {
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility + ", " + pPhysician;
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "Supervising_Provider_Report") {
        sParameters = pFromDate + ", " + pToDate + ", " + pFacility;
        if ($("#sltpanpname option:selected").val() != '0') {
            sPhysicianID = $("#sltpanpname option:selected").val();
        }
        else {
            sPhysicianID = "%25";
        }

        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PhysicianID=" + sPhysicianID + "&legal_org=" + legal_org + "&__title=" + sReportName;

    }
    else if (ReportTempalteName == "Task_Status_Report") {
        //var vfacility = $("#sltFacility option:selected").val();
        //if (vfacility == "0") {
        //    vfacility = "%25";
        //}
        var vAssignedTo = $("#sltassignedto option:selected").val();
        var vcAssignedTo;
        if (vAssignedTo == "") {
            vcAssignedTo = "%25";
        }
        else {
            vcAssignedTo = $("#sltassignedto option:selected").val();
        }
        var vsstatus;
        var vstatus = $("#sltstatus option:selected").val();
        if (vstatus == "0") {
            vsstatus = "%25";
        }
        else {
            vsstatus = $("#sltstatus option:selected").val();
        }
        var pstatus;
        pstatus = vstatus != "0" ? $("#sltstatus option:selected").text() : "";
        var pAssignedTo;
        pAssignedTo = vAssignedTo != "" ? vAssignedTo : "";
        var vfacility = sFacilityName != "%25" ? sFacilityName : "";
        sParameters = pFromDate + ", " + pToDate + ", " + "Facility: " + vfacility + ", " + "Status: " + pstatus + ", " + "AssignedTo: " + pAssignedTo;
        document.getElementById("iReportFrame").src = ReportUrl + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&Status=" + vsstatus + "&AssignedTo=" + vcAssignedTo + "&Parameters=" + sParameters + "&ReportName=" + sReportName + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }
    else if (ReportTempalteName == "RWT_MEASURE_REPORT") {
        document.getElementById("iReportFrame").src = ReportUrl + "&ReportName=" + sReportName + "&Parameters=" + sParameters + "&sYear=" + vYear + "&legal_org=" + legal_org + "&__title=" + sReportName;
    }

    return false;
}
function GetPhysicianbyTIN() {

    // ProjectType = "CMG_HIT";
    $.ajax({
        type: "POST",
        url: "WebServices/ReportService.asmx/GetPhysicianByTIN",
        contentType: "application/json;charset=utf-8",
        data: JSON.stringify({
            "ProjectType": ProjectType,
            "tin": $("#sltin option:selected").val()

        }),
        datatype: "json",
        success: function success(data) {

            var ReportLoadList = JSON.parse(data.d);

            ReportLoadList = ReportLoadList.TinList;
            for (var i = 0; i < ReportLoadList.length; i++) {
                if (i == 0)
                    phy_id = ReportLoadList[i].Physician_ID;

                else
                    phy_id = phy_id + "|" + ReportLoadList[i].Physician_ID;
            }

        },
        error: function onerror(xhr) {
            if (xhr.status == 999)
                window.location = xhr.statusText;
            else {
                var log = JSON.parse(xhr.responseText);
                console.log(log);
                alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                    ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                    log.ExceptionType + " \nMessage: " + log.Message);
            }
            // { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
            StopLoadingImage()
        }
    });
}
//function btnClearAll_Clicked(sender, args) {
//    var ArguOne = "clear all";
//    if (sender.get_text() == "Clear All") {
//        ArguOne = "clear all";
//    }
//    else {
//        ArguOne = "cancel";
//    }

//    if (DisplayErrorMessage("759004", '', ArguOne)) {
//        sender.set_autoPostBack(true);
//    }
//    else {
//        sender.set_autoPostBack(false);
//    }
//}

$(document).ready(function () {
    debugger;

    ////var UserNames = "CO_WELL";
    ////ProjectType = "CMG";
    //ProjectType = "WC";
    ////var UserNames = "PHY_WELL";
    //var UserNames = "BFOYE";
    ////var UserNames = "CO_WELL";
    ////ProjectType = "CAREPOINTE";
    //////projecttype = "wish";
    //////projecttype = "cmg_hit";
    //FacilityName = "WC TEST FACILITY";
    //var sUserRole = "Physician";
    //scurrphyid = "515";
    //publicsCurrPhyId = "515";
    //UserCarrier = 0;
    ////UserCarrier = "3,41,5,12,10000,10001,4,7,1,10,11,8,9,14,13,6,2";

    UserNames = "PHY_5";
    ProjectType = "CMG";
    //ProjectType = "WC";
    //ProjectType = "WISH_TEST";
    //var UserNames = "phy_Well";
    //ProjectType = "CAREPOINTE";
    ////projecttype = "wish";
    ////projecttype = "cmg_hit";RJ 1866 N OG AVE # 102
    FacilityName = "TEST FACILITY";
    //FacilityName = "1904 N OG AVE";
    var sUserRole = "physician";
    scurrphyid = "4844";
    publicsCurrPhyId = "4844";
    UserCarrier = 0;




    //sCurrPhyId = "";
    //UserNames = "";
    //var FacilityName = "";
    //var sUserRole = "";
    //var re = /%20/gi;
    //var vlocation = window.location.href.split('&');
    //window.location.href.split('&')[1].indexOf("CUserRole=")
    //for (var l = 0; l < vlocation.length; l++) {
    //    if (vlocation[l].indexOf("CUserRole=") > -1)
    //        sUserRole = vlocation[l].split("=")[1];
    //    if (vlocation[l].indexOf("CUserName=") > -1)
    //        UserNames = vlocation[l].split("=")[1];
    //    if (vlocation[l].indexOf("CFacilityName=") > -1)
    //        FacilityName = vlocation[l].split("=")[1];
    //    if (vlocation[l].indexOf("ProjectType=") > -1)
    //        ProjectType = vlocation[l].split("=")[1];
    //    if (vlocation[l].indexOf("UserCarrier=") > -1)
    //        UserCarrier = vlocation[l].split("=")[1];
    //    if (vlocation[l].indexOf("CurrPhyId=") > -1) {
    //        sCurrPhyId = vlocation[l].split("=")[1];
    //        publicsCurrPhyId = vlocation[l].split("=")[1];
    //    }

    //}
    //FacilityName = FacilityName.replace(re, ' ');
    FacilityName2 = FacilityName
    legal_org = ProjectType;

    var sltReportType = ""; //$("#sltReportType option:selected").val();
    StartLoadingImage();
    $.ajax({
        type: "POST",
        url: "WebServices/ReportService.asmx/LoadReport",
        contentType: "application/json;charset=utf-8",
        data: JSON.stringify({
            "ProjectType": ProjectType,
            "UserName": UserNames,
            "FacilityName": FacilityName,
            "sUserRole": sUserRole,
            "PhyId": publicsCurrPhyId,
            "ReportType": sltReportType

        }),
        datatype: "json",
        success: function success(data) {
            debugger;
            var ReportLoadList = JSON.parse(data.d);

            ReportNameList = ReportLoadList.ReportNameList;
            FacilityList = ReportLoadList.FacilityList;
            PhysicianList = ReportLoadList.PhysicianList;
            AllPhysicianList = ReportLoadList.AllPhysicianList;
            ApptCurrentProcessList = ReportLoadList.ApptCurrentProcessList;
            EncCurrentProcessList = ReportLoadList.EncCurrentProcessList;
            TECHNICIANPhysicianList = ReportLoadList.TECHNICIAN;
            MachineTECHNICIAN = ReportLoadList.MachineTECHNICIAN;
            MeasureList = ReportLoadList.Measure;
            Carrier = ReportLoadList.Carrier;
            ALLGenderList = ReportLoadList.Gender;
            AllAGEList = ReportLoadList.Age;
            AllYEARList = ReportLoadList.Year;
            AllINSURANCESList = ReportLoadList.Insurance;

            USERACCESS = ReportLoadList.USERACCESS;
            UserRole = ReportLoadList.UserRole;
            UserID = ReportLoadList.UserID;
            UserName = ReportLoadList.UserName;

            FacilityName = ReportLoadList.FacilityName;
            sPSFacilityList = ReportLoadList.sPSFacilityList;

            CurrentOwnerList = ReportLoadList.CurrentOwnerList;
            //CurrentProcessList = ReportLoadList.CurrentProcessList;
            MapTinGroupList = ReportLoadList.MapTinGroupList;
            //BatchIDValList = ReportLoadList.BatchIDValList;

            sBIRTReportUrl = ReportLoadList.BIRTUrl;
            sDBConnection = ReportLoadList.DBConnection;
            //CAP-2648 - CAP-2658
            sDBConnection_DOM = ReportLoadList.DBConnection_DOM;
            REPORTS_DOM = ReportLoadList.REPORTS_DOM;
            sBIRTHTTPUrl = ReportLoadList.BIRTHTTPUrl;
            $("#sltin option").remove();
            $("#sltin").append('<option value="0">' + "--Select Tin--" + '</option>');
            if (MapTinGroupList != undefined) {
                for (i = 0; i < MapTinGroupList.length; i++) {
                    var arrReportTin_ID = MapTinGroupList[i].Value;
                    // var arrReportGroup_ID = MapTinGroupList[i].Group_ID;
                    $("#sltin").append('<option value="' + arrReportTin_ID + '">' + arrReportTin_ID + '</option>');
                    // $("#slGroup").append('<option value="' + arrReportGroup_ID + '">' + arrReportGroup_ID + '</option>');
                }
            }
            //$("#slbatchid option").remove();
            //$("#slbatchid").append('<option value="0">' + "--Select Batch ID--" + '</option>');

            //for (i = 0; i < BatchIDValList.length; i++) {
            //    var BatchID_Val = BatchIDValList[i].Batch_ID;
            //    // var arrReportGroup_ID = MapTinGroupList[i].Group_ID;
            //    $("#slbatchid").append('<option value="' + BatchID_Val + '">' + BatchID_Val + '</option>');
            //    // $("#slGroup").append('<option value="' + arrReportGroup_ID + '">' + arrReportGroup_ID + '</option>');
            //}

            //CAP-3006
            //$("#sltReportType option").remove();
            //$("#sltReportType").append('<option value="0">' + "--Select Report Name--" + '</option>');
            //if (ReportNameList != undefined) {

            //    for (i = 0; i < ReportNameList.length; i++) {
            //        if (ReportNameList[i].Value != "RWT MEASURE REPORT") {
            //            var arrReportName = ReportNameList[i].Value;
            //            var arrReportValue = ReportNameList[i].Description;
            //            $("#sltReportType").append('<option value="' + arrReportValue + '">' + arrReportName + '</option>');
            //        }
            //        else {
            //            if (USERACCESS != undefined) {
            //                for (var M = 0; M < USERACCESS.length; M++) {
            //                    if (UserNames == USERACCESS[M].Value) {
            //                        var arrReportName = ReportNameList[i].Value;
            //                        var arrReportValue = ReportNameList[i].Description;
            //                        $("#sltReportType").append('<option value="' + arrReportValue + '">' + arrReportName + '</option>');
            //                        break;
            //                    }
            //                }
            //            }
            //        }
            //    }
            //}

            $("#sltReportType option").remove();
            $("#sltReportType").append('<option value="0">' + "--Select Report Name--" + '</option>');
            if (ReportNameList != undefined) {
                for (i = 0; i < ReportNameList.length; i++) {
                    var arrReportName = ReportNameList[i].Value;
                    var arrReportValue = ReportNameList[i].Description;
                    $("#sltReportType").append('<option value="' + arrReportValue + '">' + arrReportName + '</option>');
                }
            }
            if (USERACCESS != undefined && USERACCESS.length > 0) {
                for (var M = 0; M < USERACCESS.length; M++) {
                    $("#sltReportType option[value=" + USERACCESS[M].Description + "]").hide();
                }
            }


            $("#sltFacility option").remove();
            $("#sltFacility").append('<option value="' + '0' + '">' + "--Select Facility --" + '</option>');
            if (FacilityList != undefined) {
                for (i = 0; i < FacilityList.length; i++) {
                    var arrFacName = FacilityList[i].Fac_Name;
                    FacilityList1 += "'" + FacilityList[i].Fac_Name + "',";
                    $("#sltFacility").append('<option style="display:block" value="' + arrFacName + '">' + arrFacName + '</option>');
                }
                $('#sltFacility option[value="' + FacilityName + '"]').prop("selected", true);
            }

            $("#sltPhysician option").remove();
            $("#sltPhysician").append('<option value="' + '0' + '">' + "--Select Physician --" + '</option>');
            if (PhysicianList != undefined) {
                for (i = 0; i < PhysicianList.length; i++) {
                    var arrPhyName;

                    if (PhysicianList[i].PhyLastName != '' && PhysicianList[i].PhyFirstName != '') {
                        arrPhyName = PhysicianList[i].PhyLastName + ',' + PhysicianList[i].PhyFirstName;
                    }
                    if (PhysicianList[i].PhyLastName != '' && PhysicianList[i].PhyFirstName == '') {
                        arrPhyName = PhysicianList[i].PhyLastName;
                    }
                    if (PhysicianList[i].PhyLastName == '' && PhysicianList[i].PhyFirstName != '') {
                        arrPhyName = PhysicianList[i].PhyFirstName;
                    }
                    if (PhysicianList[i].PhyMiddleName != '') {
                        if (arrPhyName != '')
                            arrPhyName += ' ' + PhysicianList[i].PhyMiddleName;
                        else
                            arrPhyName += PhysicianList[i].PhyMiddleName;
                    }
                    if (PhysicianList[i].PhySuffix != '') {
                        arrPhyName += ',' + PhysicianList[i].PhySuffix
                    }


                    //var arrPhyName = PhysicianList[i].PhyPrefix + " " + PhysicianList[i].PhyFirstName + " " + PhysicianList[i].PhyMiddleName + " " + PhysicianList[i].PhyLastName + " " + PhysicianList[i].PhySuffix;
                    var arrPhyID = PhysicianList[i].Id;
                    $("#sltPhysician").append('<option value="' + arrPhyID + '">' + arrPhyName + '</option>');
                }
            }

            $("#sltencPhysician option").remove();
            $("#sltencPhysician").append('<option value="' + '0' + '">' + "--Select Physician --" + '</option>');
            if (PhysicianList != undefined) {
                for (i = 0; i < PhysicianList.length; i++) {
                    var arrPhyName;

                    if (PhysicianList[i].PhyLastName != '' && PhysicianList[i].PhyFirstName != '') {
                        arrPhyName = PhysicianList[i].PhyLastName + ',' + PhysicianList[i].PhyFirstName;
                    }
                    if (PhysicianList[i].PhyLastName != '' && PhysicianList[i].PhyFirstName == '') {
                        arrPhyName = PhysicianList[i].PhyLastName;
                    }
                    if (PhysicianList[i].PhyLastName == '' && PhysicianList[i].PhyFirstName != '') {
                        arrPhyName = PhysicianList[i].PhyFirstName;
                    }
                    if (PhysicianList[i].PhyMiddleName != '') {
                        if (arrPhyName != '')
                            arrPhyName += ' ' + PhysicianList[i].PhyMiddleName;
                        else
                            arrPhyName += PhysicianList[i].PhyMiddleName;
                    }
                    if (PhysicianList[i].PhySuffix != '') {
                        arrPhyName += ',' + PhysicianList[i].PhySuffix
                    }



                    //var arrPhyName = PhysicianList[i].PhyPrefix + " " + PhysicianList[i].PhyFirstName + " " + PhysicianList[i].PhyMiddleName + " " + PhysicianList[i].PhyLastName + " " + PhysicianList[i].PhySuffix;
                    var arrPhyID = PhysicianList[i].Id;
                    $("#sltencPhysician").append('<option value="' + arrPhyID + '">' + arrPhyName + '</option>');
                }
            }


            $("#sltAncillary option").remove();
            $("#sltAncillary").append('<option value="' + '0' + '">' + "--Select Technician --" + '</option>');
            if (TECHNICIANPhysicianList != undefined) {
                for (i = 0; i < TECHNICIANPhysicianList.length; i++) {
                    var arrPhyName;

                    if (TECHNICIANPhysicianList[i].PhyLastName != '' && TECHNICIANPhysicianList[i].PhyFirstName != '') {
                        arrPhyName = TECHNICIANPhysicianList[i].PhyLastName + ',' + TECHNICIANPhysicianList[i].PhyFirstName;
                    }
                    if (TECHNICIANPhysicianList[i].PhyLastName != '' && TECHNICIANPhysicianList[i].PhyFirstName == '') {
                        arrPhyName = TECHNICIANPhysicianList[i].PhyLastName;
                    }
                    if (TECHNICIANPhysicianList[i].PhyLastName == '' && TECHNICIANPhysicianList[i].PhyFirstName != '') {
                        arrPhyName = TECHNICIANPhysicianList[i].PhyFirstName;
                    }
                    if (TECHNICIANPhysicianList[i].PhyMiddleName != '') {
                        if (arrPhyName != '')
                            arrPhyName += ' ' + TECHNICIANPhysicianList[i].PhyMiddleName;
                        else
                            arrPhyName += TECHNICIANPhysicianList[i].PhyMiddleName;
                    }
                    if (TECHNICIANPhysicianList[i].PhySuffix != '') {
                        arrPhyName += ',' + TECHNICIANPhysicianList[i].PhySuffix
                    }



                    //var arrPhyName = TECHNICIANPhysicianList[i].PhyPrefix + " " + TECHNICIANPhysicianList[i].PhyFirstName + " " + TECHNICIANPhysicianList[i].PhyMiddleName + " " + TECHNICIANPhysicianList[i].PhyLastName + " " + TECHNICIANPhysicianList[i].PhySuffix;
                    var arrPhyID = TECHNICIANPhysicianList[i].Id;
                    $("#sltAncillary").append('<option value="' + arrPhyID + '">' + arrPhyName + '</option>');
                }
            }

            $("#sltTechMachine option").remove();
            $("#sltTechMachine").append('<option value="' + '0' + '">' + "--Select Machine --" + '</option>');
            if (MachineTECHNICIAN != undefined) {
                for (i = 0; i < MachineTECHNICIAN.length; i++) {
                    var arrPhyName = MachineTECHNICIAN[i].Machine_Name;
                    var arrPhyID = MachineTECHNICIAN[i].Id;
                    $("#sltTechMachine").append('<option value="' + arrPhyName + '">' + arrPhyName + '</option>');
                }
            }
            if (UserRole == "Physician") {
                // $('#sltPhysician option[value="' + UserID + '"]').prop("selected", true);
                $('#sltPhysician option[value="' + sCurrPhyId + '"]').prop("selected", true);
            }

            //$("#sltCurrentProcess option").remove();
            //sAllCurrentProcess = "";
            //$("#sltCurrentProcess").append('<option value="' + '0' + '">' + "--Select Current Process --" + '</option>');
            //for (i = 0; i < CurrentProcessList.length; i++) {
            //    var arrCPName = CurrentProcessList[i].To_Process;
            //    $("#sltCurrentProcess").append('<option value="' + arrCPName + '">' + arrCPName + '</option>');
            //    sAllCurrentProcess += "'" + arrCPName + "',";
            //}
            //
            //sAllCurrentProcess = sAllCurrentProcess.slice(0, -1);
            $("#sltCurrentOwner option").remove();
            $("#sltCurrentOwner").append('<option value="' + '0' + '">' + "--Select Current Owner --" + '</option>');
            if (CurrentOwnerList != undefined) {
                for (i = 0; i < CurrentOwnerList.length; i++) {
                    var arrCOName = CurrentOwnerList[i].user_name;
                    $("#sltCurrentOwner").append('<option value="' + arrCOName + '">' + arrCOName + '</option>');
                }
            }
            debugger;
            //$("#dtpFromDate").datetimepicker({ minDate: Auditdate, maxDate: "+1m", closeOnDateSelect: true, timepicker: false, format: 'd-M-Y', onSelectDate: function (dateText, inst) { Date_Change(); } });
            $("#dtpFromDate").datetimepicker({ closeOnDateSelect: true, timepicker: false, format: 'd-M-Y', onSelectDate: function (dateText, inst) { Date_Change(); } });
            $("#dtpToDate").datetimepicker({ closeOnDateSelect: true, timepicker: false, format: 'd-M-Y', onSelectDate: function (dateText, inst) { Date_Change(); } })
            $('#dtpFromDate')[0].value = date;
            $('#dtpToDate')[0].value = date;
            //{ sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }

            $("#sltYearFor option").remove();
            $("#sltYearFor").append('<option value="' + '0' + '">' + "--Select Year For--" + '</option>');
            if (AllYEARList != undefined) {
                for (i = 0; i < AllYEARList.length; i++) {
                    var arrYear = AllYEARList[i].Value;
                    $("#sltYearFor").append('<option value="' + arrYear + '">' + arrYear + '</option>');
                }
                var d = new Date();
                var n = d.getFullYear();
                $('#sltYearFor').val(n);
            }

            $("#sltGenderFor option").remove();
            $("#sltGenderFor").append('<option value="' + '0' + '">' + "--Select Gender For--" + '</option>');
            if (ALLGenderList != undefined) {
                for (i = 0; i < ALLGenderList.length; i++) {
                    $("#sltGenderFor").append('<option value="' + ALLGenderList[i].Value + '">' + ALLGenderList[i].Description + '</option>');
                }
                $('#sltGenderFor').val("Both");
            }

            $("#sltAgeFor option").remove();
            $("#sltAgeFor").append('<option value="' + '0' + '">' + "--Select Age For--" + '</option>');
            if (AllAGEList != undefined) {
                for (i = 0; i < AllAGEList.length; i++) {
                    var Vage = AllAGEList[i].Value;
                    $("#sltAgeFor").append('<option value="' + Vage + '">' + AllAGEList[i].Description + '</option>');
                }
                $('#sltAgeFor').val("ALL");
            }


            $("#sltInsuranceFor option").remove();
            $("#sltInsuranceFor").append('<option value="' + '0' + '">' + "--Select Insurance For--" + '</option>');
            if (AllINSURANCESList != undefined) {
                for (i = 0; i < AllINSURANCESList.length; i++) {
                    var VIns = AllINSURANCESList[i].Value;
                    $("#sltInsuranceFor").append('<option value="' + VIns + '">' + VIns + '</option>');
                }
                $('#sltInsuranceFor').val("All Insurances(Including Promed and Upload)");
            }


            $("#sltMeasure option").remove();
            $("#sltMeasure").append('<option value="' + '0' + '">' + "--Select Measure --" + '</option>');
            if (MeasureList != undefined && MeasureList.length != 0) {
                for (i = 0; i < MeasureList.length; i++) {
                    var arrmeasure = MeasureList[i].Value;
                    var id = MeasureList[i].Description;
                    $("#sltMeasure").append('<option value="' + id + '">' + arrmeasure + '</option>');
                }
            }
            $("#slcarrier option").remove();
            $("#slcarrier").append('<option value="0">' + "ALL" + '</option>');
            if (Carrier != undefined) {
                for (i = 0; i < Carrier.length; i++) {
                    var arrCarrierName = Carrier[i].Description;
                    var arrCarrierValue = Carrier[i].Value;
                    $("#slcarrier").append('<option value="' + arrCarrierValue + '">' + arrCarrierName + '</option>');
                }
            }


            //$("#dlYear option").remove();
            //$("#dlYear").append('<option value="' + '0' + '">' + "--Select Year For--" + '</option>');
            //if (AllYEARList != undefined) {
            //    for (i = 0; i < AllYEARList.length; i++) {
            //        var arrYear = AllYEARList[i].Value;
            //        $("#dlYear").append('<option value="' + arrYear + '">' + arrYear + '</option>');
            //    }
            //    var d = new Date();
            //    var n = d.getFullYear();
            //    $('#dlYear').val(n);
            //}

            for (i = 0; i < 4; i++) {
                if (i == 0) {
                    RWTYear = y;
                } else {
                    RWTYear -= 1;
                }
                RWTYearList.push(RWTYear);
            }
            debugger;
            $("#dlYear option").remove();
            $("#dlYear").append('<option value="' + '0' + '">' + "--Select Year For--" + '</option>');
            if (RWTYearList != undefined) {
                for (i = 0; i < RWTYearList.length; i++) {
                    var arrYear = RWTYearList[i];
                    $("#dlYear").append('<option value="' + arrYear + '">' + arrYear + '</option>');
                }
                var d = new Date();
                var n = d.getFullYear();
                $('#dlYear').val(n);
            }



            StopLoadingImage()

        },
        error: function onerror(xhr) {
            if (xhr.status == 999)
                window.location = xhr.statusText;
            else {
                var log = JSON.parse(xhr.responseText);
                console.log(log);
                alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                    ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                    log.ExceptionType + " \nMessage: " + log.Message);
            }
            // { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
            StopLoadingImage()
        }
    });
    var curleft = curtop = 0;
    var current_element = document.getElementById('txtPatientSearch');
    if (current_element == null) {
        current_element = document.getElementById('txtProviderSearch');
        curtop = 5;
    }
    window.setTimeout(function () {
        $('#txtPatientSearch').focus();
    }, 50);

    if (current_element && current_element.offsetParent) {
        do {
            curleft += current_element.offsetLeft;
            curtop += current_element.offsetTop;
        } while (current_element = current_element.offsetParent);
    }
    $("#imgClearPatientText").css({
        "cursor": "pointer",
        "width": "20px",
        "height": "20px"
    }).on("click", function () {
        $('#txtPatientSearch').val('').focus();
        $("#txtPatientSearch").css("color", "black").attr({ "data-human-id": "0", "data-human-details": "" });
        intPatientlen = -1;
        arrPatient = [];
        $(".ui-autocomplete").hide();
    });

    if ($("#txtPatientSearch").length) {
        $("#txtPatientSearch").autocomplete({
            source: function (request, response) {
                if ($("#txtPatientSearch").val().trim().length > 2) {
                    if (intPatientlen == 0) {
                        UI_Time_Start = new Date();
                        //{ sessionStorage.setItem('StartLoading', 'true'); StartLoadFromPatChart(); }
                        StartLoadingImage();
                        this.element.on("keydown", PreventTyping);
                        arrPatient = [];
                        var strkeyWords = $("#txtPatientSearch").val().split(' ');
                        var bMoreThanOneKeyword = (strkeyWords.length >= 2 && strkeyWords[1].trim() != "") ? true : false;
                        var account_status = "ACTIVE";
                        var patient_status = "ALIVE";
                        var patient_type = "REGULAR";
                        var WSData = {
                            text_searched: strkeyWords[0],
                            account_status: account_status,
                            patient_status: patient_status,
                            human_type: patient_type,
                            ProjectType: ProjectType,
                            UserCarrier: UserCarrier
                        };

                        $.ajax({
                            type: "POST",
                            contentType: "application/json; charset=utf-8",
                            url: "WebServices/ReportService.asmx/GetPatientDetailsByTokens",
                            data: JSON.stringify(WSData),
                            dataType: "json",
                            success: function (data) {
                                // { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
                                StopLoadingImage();
                                $("#txtPatientSearch").off("keydown", PreventTyping);
                                var jsonData = $.parseJSON(data.d);
                                if (jsonData.Error != undefined) {
                                    alert(jsonData.Error);
                                    return;
                                }
                                if (jsonData.Time_Taken != undefined)
                                    LogTimeString(jsonData.Time_Taken);
                                if (jsonData.Result != undefined) {
                                    var no_matches = [];
                                    no_matches.push(jsonData.Result);
                                    response($.map(no_matches, function (item) {
                                        return {
                                            label: item,
                                            val: "0"
                                        }
                                    }));
                                }
                                else {
                                    var results;
                                    if (bMoreThanOneKeyword)
                                        results = Filter(jsonData.Matching_Result, request.term);
                                    else
                                        results = jsonData.Matching_Result;

                                    arrPatient = jsonData.Matching_Result;
                                    response($.map(results, function (item) {
                                        return {
                                            label: item.label,
                                            val: JSON.stringify(item.value),
                                            value: item.value.HumanId
                                        }
                                    }));
                                }
                            },
                            error: function OnError(xhr) {
                                //{ sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
                                StopLoadingImage();
                                if (xhr.status == 999)
                                    window.location = xhr.statusText;
                                else {
                                    var log = JSON.parse(xhr.responseText);
                                    console.log(log);
                                    alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                                        ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                                        log.ExceptionType + " \nMessage: " + log.Message);
                                }
                            }

                        });
                    }
                    else if (intPatientlen != -1) {

                        var results = Filter(arrPatient, request.term);
                        response($.map(results, function (item) {
                            return {
                                label: item.label,
                                val: JSON.stringify(item.value),
                                value: item.value.HumanId
                            }
                        }));
                    }
                }
            },
            minlength: 0,
            multiple: true,
            mustMatch: false,
            select: PatientSelected,
            open: function () {
                $('.ui-autocomplete.ui-menu.ui-widget').width($('#txtPatientSearch').width());
                $('.ui-autocomplete.ui-menu.ui-widget').find('li:last').css("border-bottom", "0px");
                $('#txtPatientSearch').focus();
            },
            focus: function () {
                return false;
            }
        }).on("paste", function (e) {
            intPatientlen = -1;
            arrPatient = [];
            $(".ui-autocomplete").hide();
        }).on("input", function (e) {
            $("#txtPatientSearch").css("color", "black").attr({ "data-human-id": "0", "data-human-details": "" });
            if ($("#txtPatientSearch").val().charAt(e.currentTarget.value.length - 1) == " ") {
                if (e.currentTarget.value.split(" ").length > 2)
                    intPatientlen = intPatientlen + 1;
                else
                    intPatientlen = 0;
            }
            else {
                if ($("#txtPatientSearch").val().length != 0 && intPatientlen != -1) {
                    intPatientlen = intPatientlen + 1;
                }

                if ($("#txtPatientSearch").val().length == 0 || $("#txtPatientSearch").val().indexOf(" ") == -1) {
                    intPatientlen = -1;
                    arrPatient = [];
                    $(".ui-autocomplete").hide();
                }
            }
        })

        $("#txtPatientSearch").data("ui-autocomplete")._renderItem = function (ul, item) {
            if (item.label != "No matches found.") {
                var HumanDetails = $.parseJSON(item.val);
                var list_item = $("<li>")
                    .attr({ "data-value": item.value, "data-val": item.val }).css({ "border-bottom": "1px solid #ccc", "font-size": "11px", "margin-bottom": "3px", "padding-bottom": "3px" })
                    .append(item.label)
                    .appendTo(ul);
                if (HumanDetails.Account_Status.toUpperCase() == "INACTIVE")
                    list_item.addClass("inactive");
                if (HumanDetails.Status.toUpperCase() == "DECEASED")
                    list_item.addClass("deceased");
                return list_item;
            }
            else
                return $("<li>")
                    .attr({ "data-value": item.value, "data-val": item.val }).css({ "border-bottom": "1px solid #ccc", "font-size": "11px", "margin-bottom": "3px", "padding-bottom": "3px" })
                    .addClass("disabled")
                    .append(item.label)
                    .appendTo(ul).on("click", function (e) {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                    });
        };
    }
    $("#txtCPT").autocomplete({
        source: function (request, response) {

            if (intArrLength == 0 && bcheck && bBool == false) {
                //ajaxindicatorstart("Loading...Please Wait...");
                //data: '{SCPT: "' + $("#txtCPT").val() + '",ProjectType: "' + $("#txtCPT").val() + '"}',
                bBool = true;
                Emparry = [];
                EMP_dts = [];
                empLst = [];
                $.ajax({
                    type: "POST",
                    url: "WebServices/ReportService.asmx/GetCPT",
                    data: JSON.stringify({
                        "SCPT": $("#txtCPT").val(),
                        "ProjectType": ProjectType,
                    }),

                    contentType: "application/json;charset=utf-8",
                    datatype: "json",
                    success: function success(data) {
                        //data = "";

                        var jsonData = JSON.parse(data.d);
                        if (jsonData.length == 0) {
                            jsonData.push('No matches found.')
                            response($.map(jsonData, function (item) {
                                return {
                                    label: item
                                }
                            }));
                        }
                        else {
                            for (var i = 0; i < jsonData.length; i++) {
                                EMP_dts[i] = jsonData[i]; //jsonData[i].split(':')[0] + " | ID:" + jsonData[i].split(':')[1];
                                Emparry.push(jsonData[i]);
                                //Emparry.push(jsonData[i].split('~')[0]);
                            }
                            for (i = 0; i < Emparry.length; i++) {
                                if (emparryUnique.indexOf(Emparry[i].toUpperCase()) === -1) {
                                    emparryUnique.push(Emparry[i].toUpperCase());
                                }
                            }
                            if (emparryUnique.length != 0) {
                                var results = PossibleCombination(emparryUnique, request.term);
                                if (results.length == 0) {
                                    results.push('No matches found.')
                                    response($.map(results, function (item) {
                                        return
                                        {
                                            label: item
                                        }
                                    }));
                                }
                                else {
                                    response($.map(results, function (item) {
                                        return
                                        {
                                            label: item
                                            //label: item.split(':')[0] + " |  ID: " + item.split(':')[1]
                                        }
                                    }));
                                }
                            }
                            if (emparryUnique.length != 0) {
                                var results = PossibleCombination(emparryUnique, request.term);
                                if (results.length == 0) {
                                    results.push('No matches found.')
                                    response($.map(results, function (item) {
                                        return
                                        {
                                            label: item
                                            //label: "Name: " + item.split(':')[0] + " ID: " + item.split(':')[1]
                                            //label: item.split(':')[0] //+ " | ID: " + item.split(':')[1]
                                        }
                                    }));
                                }
                                else {
                                    response($.map(results, function (item) {
                                        return
                                        {
                                            label: item
                                            //label: item.split(':')[0] + " | ID: " + item.split(':')[1]
                                        }
                                    }));
                                }
                            }
                            if ($("#txtCPT").val().length >= 1) {
                                if (emparryUnique.length != 0) {
                                    var results = PossibleCombination(emparryUnique, request.term);
                                    if (results.length == 0) {
                                        results.push('No matches found.')
                                        response($.map(results, function (item) {
                                            return {
                                                label: item
                                                //label: item.split(':')[0] + " |  ID: " + item.split(':')[1]
                                            }
                                        }));
                                    }
                                    else {
                                        response($.map(results, function (item) {
                                            return {
                                                //label: item.split(':')[0] + " |  ID: " + item.split(':')[1]
                                                label: item
                                            }
                                        }));
                                    }
                                }
                            }
                        }
                        $("#txtCPT").focus();
                        //ajaxindicatorstop();
                    },
                    error: function onerror(xhr) {
                        if (xhr.status == 999)
                            window.location = xhr.statusText;
                        else {
                            var log = JSON.parse(xhr.responseText);
                            console.log(log);
                            alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                                ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                                log.ExceptionType + " \nMessage: " + log.Message);
                        }
                    }
                });

            }

            //ajaxindicatorstop();
        },
        minlength: 1,
        multiple: true,
        mustMatch: false,
        open: function () {
            $('.ui-menu').width(180);
            $('.ui-menu').height(200);
            $(".ui-autocomplete").find('a:contains("No matches found.")').on("click", function (e) {
                e.preventDefault();
                e.stopImmediatePropagation();
            });

        },
        select: function (event, ui) {
            event.preventDefault();
            if (ui.item.label != "No matches found.") {
                bBool = false;
                $('#txtCPT').val(ui.item.label);
                $('#dvAlerts').hide(300).empty();
                //var WSData = "{'employee_id':'" + ui.item.label.split(':')[1] + "','primary_manager_id':'" + sessionStorage.getItem('ID') + "','flag':'" + "N" + "'}";

                //$("#id_showexpired_compoff").prop("checked") = false;
                if ($("#id_showexpired_compoff").prop("checked")) {
                    $('#id_showexpired_compoff').attr('checked', false);
                }
                //compoff_databind(WSData);


            }
            else {
                bBool = false;
                $('#txtCPT').val("");
            }

        }
    }).on("paste", function (e) {
        intArrLength = -1;
        Emparry = [];
        emparryUnique = [];
        $(".ui-autocomplete").hide();
    })
        .on("keydown", function (e) {

            if (e.which == 8) {
                if ($("#txtCPT").val().length <= 3) {
                    bBool = false;

                }
                else
                    bBool = true;
                $("#txtCPT").focus();
                bcheck = false;
            }
            else if (e.which == 46) {
                bBool = false;
                bcheck = false;
            }
            else {
                bcheck = true;
            }


        }).on("input", function (e) {
            if ($("#txtCPT").val().length >= 1) {
                if (!bBool) {
                    intArrLength = 0;
                }
            }
            else if ($("#txtCPT").val().length != 0 && intArrLength != -1) {
                intArrLength = intArrLength + 1;
            }
            if ($("#txtCPT").val().length < 1) {
                intArrLength = -1;
                Emparry = [];
                emparryUnique = [];
                $(".ui-autocomplete").hide();
                bBool = false;

            }

        });

    //CAP-2392
    //$.ajax({
    //    type: "POST",
    //    url: "WebServices/ReportService.asmx/GetBatchIDByDate",
    //    contentType: "application/json;charset=utf-8",
    //    async: false,
    //    data: JSON.stringify({
    //        "ProjectType": ProjectType,
    //        "FromDate": date,
    //        "ToDate": date

    //    }),
    //    datatype: "json",
    //    success: function success(data) {
    //        var ReportLoadList = JSON.parse(data.d);

    //        BatchIDValList = ReportLoadList.BatchIDValList;
    //        $("#slbatchid option").remove();
    //        $("#slbatchid").append('<option value="">' + "--Select Batch ID--" + '</option>');
    //        for (var i = 0; i < BatchIDValList.length; i++) {
    //            BatchID_Val = BatchIDValList[i].Batch_ID;
    //            $("#slbatchid").append('<option value="' + BatchID_Val + '">' + BatchID_Val + '</option>');
    //        }

    //        return false;
    //    },
    //    error: function onerror(xhr) {
    //        if (xhr.status == 999)
    //            window.location = xhr.statusText;
    //        else {
    //            var log = JSON.parse(xhr.responseText);
    //            console.log(log);
    //            alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
    //                ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
    //                log.ExceptionType + " \nMessage: " + log.Message);
    //        }
    //        // { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
    //        StopLoadingImage()
    //    }
    //});

    $("input[name='optradio']").change(function () {
        //alert('ole');
        if ($("input[name='optradio']:checked").val() == "Current") {
            if ($('#sltReportType').val() != "Audit_Log_Report") {
                $('#dtpFromDate')[0].value = date;
                $('#dtpToDate')[0].value = date;
                $("#dtpFromDate").prop("disabled", true);
                $("#dtpToDate").prop("disabled", true);
            }
            else {
                $('#dtpFromDate')[0].value = Auditdate;
                $('#dtpToDate')[0].value = date;
                $("#dtpFromDate").prop("disabled", true);
                $("#dtpToDate").prop("disabled", true);
                //$("#dtpFromDate").datetimepicker({ maxDate: '+1M', minDate: '+1M' , closeOnDateSelect: true, timepicker: false, format: 'd-M-Y' });
                //$("#dtpFromDate").datetimepicker({ maxDate: '+1M', minDate: Auditdate , closeOnDateSelect: true, timepicker: false, format: 'd-M-Y' }); 
            }

        }
        else {
            $('#dtpFromDate')[0].value = date;
            $('#dtpToDate')[0].value = date;
            $("#dtpFromDate").prop("disabled", false);
            $("#dtpToDate").prop("disabled", false);
            if ($('#sltReportType').val() == "Audit_Log_Report") {
                $('#dtpFromDate')[0].value = Auditdate;
                $('#dtpToDate')[0].value = date;
            }
        }
    });

});

function PossibleCombination(array, txtValue) {
    aICDDesc = txtValue.split(" ");
    var ResultArray = array;
    var SearchValues;
    for (var i = 0; i < aICDDesc.length; i++) {
        SearchValues = $.grep(ResultArray, function (ResulttxtDesc) {
            return ResulttxtDesc.toLowerCase().indexOf(aICDDesc[i].toLowerCase()) > -1;
        });
        ResultArray = SearchValues;
    }
    return ResultArray;
}

function PatientSelected(event, ui) {
    //{ sessionStorage.setItem('StartLoading', 'true'); StartLoadFromPatChart(); }
    StartLoadingImage();
    $(document).on("click", PreventTyping).on("keydown", PreventTyping).css('cursor', 'wait');
    var txtPatientSearch = document.getElementById("txtPatientSearch");

    var WSData = {
        HumanID: ui.item.value,
        "ProjectType": ProjectType,
    }

    $.ajax({
        type: "POST",
        contentType: "application/json; charset=utf-8",
        url: "WebServices/ReportService.asmx/GetHumanDetails",
        data: JSON.stringify(WSData),
        dataType: "json",
        success: function (data) {
            var SelectedPatient = JSON.parse(data.d);
            var HumanDetails = SelectedPatient.HumanDetails;
            var txtPatientSearch = document.getElementById('txtPatientSearch');
            txtPatientSearch.value = SelectedPatient.DisplayString;
            txtPatientSearch.attributes['data-human-details'].value = JSON.stringify(HumanDetails);
            // { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
            StopLoadingImage();
            $(document).off("click", PreventTyping).off("keydown", PreventTyping).css('cursor', 'default');
        }
    });
    txtPatientSearch.value = ui.item.label;
    txtPatientSearch.attributes['data-human-id'].value = ui.item.value;//HumanDetails.HumanId;
    return false;
}
function PreventTyping(e) {
    e.preventDefault();
    e.stopImmediatePropagation();
}
function chkSelectAll_Click() {
    //{ sessionStorage.setItem('StartLoading', 'true'); StartLoadFromPatChart(); }
    debugger;
    StartLoadingImage();
    if ($("#chkSelectAll")[0].checked == true && $("#chkInActive")[0].checked == false) {
        $("#sltPhysician option").remove();
        $("#sltPhysician").append('<option value="' + '0' + '">' + "--Select Physician--" + '</option>');
        for (i = 0; i < AllPhysicianList.length; i++) {
            var arrName;

            if (AllPhysicianList[i].PhyLastName != '' && AllPhysicianList[i].PhyFirstName != '') {
                arrName = AllPhysicianList[i].PhyLastName + ',' + AllPhysicianList[i].PhyFirstName;
            }
            if (AllPhysicianList[i].PhyLastName != '' && AllPhysicianList[i].PhyFirstName == '') {
                arrName = AllPhysicianList[i].PhyLastName;
            }
            if (AllPhysicianList[i].PhyLastName == '' && AllPhysicianList[i].PhyFirstName != '') {
                arrName = AllPhysicianList[i].PhyFirstName;
            }
            if (AllPhysicianList[i].PhyMiddleName != '') {
                if (arrName != '')
                    arrName += ' ' + AllPhysicianList[i].PhyMiddleName;
                else
                    arrName += AllPhysicianList[i].PhyMiddleName;
            }
            if (AllPhysicianList[i].PhySuffix != '') {
                arrName += ',' + AllPhysicianList[i].PhySuffix
            }




            //var arrName = AllPhysicianList[i].PhyPrefix + " " + AllPhysicianList[i].PhyFirstName + " " + AllPhysicianList[i].PhyMiddleName + " " + AllPhysicianList[i].PhyLastName + " " + AllPhysicianList[i].PhySuffix;
            var arrID = AllPhysicianList[i].Id;
            $("#sltPhysician").append('<option value="' + arrID + '">' + arrName + '</option>');
        }
        if (UserRole == "Physician") {
            //$('#sltPhysician option[value="' + UserID + '"]').prop("selected", true);
            $('#sltPhysician option[value="' + sCurrPhyId + '"]').prop("selected", true);
        }
    }
    else if ($("#chkSelectAll")[0].checked == true && $("#chkInActive")[0].checked == true) {
        chkInActive_Click();
    }
    else if ($("#chkSelectAll")[0].checked == false && $("#chkInActive")[0].checked == true) {
        chkInActive_Click();
    }
    else {

        $("#sltPhysician option").remove();
        $("#sltPhysician").append('<option value="' + '0' + '">' + "--Select Physician--" + '</option>');
        for (i = 0; i < PhysicianList.length; i++) {
            var arrName;
            if (PhysicianList[i].PhyLastName != '' && PhysicianList[i].PhyFirstName != '') {
                arrName = PhysicianList[i].PhyLastName + ',' + PhysicianList[i].PhyFirstName;
            }
            if (PhysicianList[i].PhyLastName != '' && PhysicianList[i].PhyFirstName == '') {
                arrName = PhysicianList[i].PhyLastName;
            }
            if (PhysicianList[i].PhyLastName == '' && PhysicianList[i].PhyFirstName != '') {
                arrName = PhysicianList[i].PhyFirstName;
            }
            if (PhysicianList[i].PhyMiddleName != '') {
                if (arrName != '')
                    arrName += ' ' + PhysicianList[i].PhyMiddleName;
                else
                    arrName += PhysicianList[i].PhyMiddleName;
            }
            if (PhysicianList[i].PhySuffix != '') {
                arrName += ',' + PhysicianList[i].PhySuffix
            }



            //var arrName = PhysicianList[i].PhyPrefix + " " + PhysicianList[i].PhyFirstName + " " + PhysicianList[i].PhyMiddleName + " " + PhysicianList[i].PhyLastName + " " + PhysicianList[i].PhySuffix;
            var arrID = PhysicianList[i].Id;
            $("#sltPhysician").append('<option value="' + arrID + '">' + arrName + '</option>');
        }
        if (UserRole == "Physician") {
            //$('#sltPhysician option[value="' + UserID + '"]').prop("selected", true);
            $('#sltPhysician option[value="' + sCurrPhyId + '"]').prop("selected", true);
        }
    }
    //{ sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
    StopLoadingImage()
}
function Facility() {
    ClearAlert();
    $("#chkInActive")[0].checked = false;
    //{ sessionStorage.setItem('StartLoading', 'true'); StartLoadFromPatChart(); }
    StartLoadingImage();
    var facil = $("#sltFacility option:selected").val();
    var sltReportType = $("#sltReportType option:selected").val();
    //if (facil != "0" && sltReportType == "efax_report" || sltReportType == "efax_report_received") {
    if (sltReportType == "efax_report" || sltReportType == "efax_report_received") {
        funEfaxsentby();
    }
    if (sltReportType == "Task_Status_Report") {
        Assignedtomethod();
    }
    if (facil != "0" && sltReportType != "Task_Status_Report" && sltReportType != "efax_report") {
        $("#chkSelectAll")[0].checked = false;
        $.ajax({
            type: "POST",
            url: "WebServices/ReportService.asmx/PhysicaianNameList",
            data: JSON.stringify({
                "sFacilityName": facil,
                "ProjectType": ProjectType,
                "ReportType": sltReportType,
            }),
            contentType: "application/json;charset=utf-8",
            datatype: "json",
            success: function success(data) {
                var ReportLoadList = JSON.parse(data.d);
                if (sltReportType == "Office_Manager_Summary_Report") {

                    var CurrentOwnerList = ReportLoadList.PhysicianList
                    $("#sltCurrentOwner option").remove();
                    $("#sltCurrentOwner").append('<option value="' + '0' + '">' + "--Select Current Owner --" + '</option>');
                    if (CurrentOwnerList != undefined) {
                        for (i = 0; i < CurrentOwnerList.length; i++) {
                            var arrCOName = CurrentOwnerList[i].user_name;
                            $("#sltCurrentOwner").append('<option value="' + arrCOName + '">' + arrCOName + '</option>');
                        }
                    }

                }
                else {
                    PhysicianList1 = ReportLoadList.PhysicianList;
                    PhysicianList = ReportLoadList.PhysicianList;

                    $("#sltPhysician option").remove();
                    $("#sltPhysician").append('<option value="' + '0' + '">' + "--Select Physician --" + '</option>');
                    for (i = 0; i < PhysicianList1.length; i++) {
                        var arrPhyName;

                        if (PhysicianList1[i].PhyLastName != '' && PhysicianList1[i].PhyFirstName != '') {
                            arrPhyName = PhysicianList1[i].PhyLastName + ',' + PhysicianList1[i].PhyFirstName;
                        }
                        if (PhysicianList1[i].PhyLastName != '' && PhysicianList1[i].PhyFirstName == '') {
                            arrPhyName = PhysicianList1[i].PhyLastName;
                        }
                        if (PhysicianList1[i].PhyLastName == '' && PhysicianList1[i].PhyFirstName != '') {
                            arrPhyName = PhysicianList1[i].PhyFirstName;
                        }
                        if (PhysicianList1[i].PhyMiddleName != '') {
                            if (arrPhyName != '')
                                arrPhyName += ' ' + PhysicianList1[i].PhyMiddleName;
                            else
                                arrPhyName += PhysicianList1[i].PhyMiddleName;
                        }
                        if (PhysicianList1[i].PhySuffix != '') {
                            arrPhyName += ',' + PhysicianList1[i].PhySuffix
                        }



                        //var arrPhyName = PhysicianList1[i].PhyPrefix + " " + PhysicianList1[i].PhyFirstName + " " + PhysicianList1[i].PhyMiddleName + " " + PhysicianList1[i].PhyLastName + " " + PhysicianList1[i].PhySuffix;
                        var arrPhyID = PhysicianList1[i].Id;
                        $("#sltPhysician").append('<option value="' + arrPhyID + '">' + arrPhyName + '</option>');
                    }
                    if (UserRole == "Physician") {
                        $('#sltPhysician option[value="' + sCurrPhyId + '"]').prop("selected", true);
                    }

                    $("#sltencPhysician option").remove();
                    $("#sltencPhysician").append('<option value="' + '0' + '">' + "--Select Encounter Physician --" + '</option>');
                    for (i = 0; i < PhysicianList1.length; i++) {
                        var arrPhyName;

                        if (PhysicianList1[i].PhyLastName != '' && PhysicianList1[i].PhyFirstName != '') {
                            arrPhyName = PhysicianList1[i].PhyLastName + ',' + PhysicianList1[i].PhyFirstName;
                        }
                        if (PhysicianList1[i].PhyLastName != '' && PhysicianList1[i].PhyFirstName == '') {
                            arrPhyName = PhysicianList1[i].PhyLastName;
                        }
                        if (PhysicianList1[i].PhyLastName == '' && PhysicianList1[i].PhyFirstName != '') {
                            arrPhyName = PhysicianList1[i].PhyFirstName;
                        }
                        if (PhysicianList1[i].PhyMiddleName != '') {
                            if (arrPhyName != '')
                                arrPhyName += ' ' + PhysicianList1[i].PhyMiddleName;
                            else
                                arrPhyName += PhysicianList1[i].PhyMiddleName;
                        }
                        if (PhysicianList1[i].PhySuffix != '') {
                            arrPhyName += ',' + PhysicianList1[i].PhySuffix
                        }




                        //var arrPhyName = PhysicianList1[i].PhyPrefix + " " + PhysicianList1[i].PhyFirstName + " " + PhysicianList1[i].PhyMiddleName + " " + PhysicianList1[i].PhyLastName + " " + PhysicianList1[i].PhySuffix;
                        var arrPhyID = PhysicianList1[i].Id;
                        $("#sltencPhysician").append('<option value="' + arrPhyID + '">' + arrPhyName + '</option>');
                    }
                }


                //{ sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
                StopLoadingImage();
            },
            error: function onerror(xhr) {
                if (xhr.status == 999)
                    window.location = xhr.statusText;
                else {
                    var log = JSON.parse(xhr.responseText);
                    console.log(log);
                    alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                        ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                        log.ExceptionType + " \nMessage: " + log.Message);
                }
                //{ sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
                StopLoadingImage();
            }
        });
    }
    else if (sltReportType == "Office_Manager_Summary_Report") {
        //currentowner();
        $.ajax({
            type: "POST",
            url: "WebServices/ReportService.asmx/userNameList",
            data: JSON.stringify({
                "sFacilityName": facil,
                "ProjectType": ProjectType
            }),
            contentType: "application/json;charset=utf-8",
            datatype: "json",
            success: function success(data) {
                var ReportLoadList = JSON.parse(data.d);

                var vCurrentOwnerList = ReportLoadList.userNameList;
                $("#sltCurrentOwner option").remove();
                $("#sltCurrentOwner").append('<option value="' + '0' + '">' + "--Select Current Owner --" + '</option>');
                if (vCurrentOwnerList != undefined) {
                    for (i = 0; i < vCurrentOwnerList.length; i++) {
                        var arrCOName = vCurrentOwnerList[i].user_name;
                        $("#sltCurrentOwner").append('<option value="' + arrCOName + '">' + arrCOName + '</option>');
                    }
                }

                StopLoadingImage();
            },
            error: function onerror(xhr) {
                if (xhr.status == 999)
                    window.location = xhr.statusText;
                else {
                    var log = JSON.parse(xhr.responseText);
                    console.log(log);
                    alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                        ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                        log.ExceptionType + " \nMessage: " + log.Message);
                }
                StopLoadingImage();
            }
        });
    }
    else {
        $("#sltPhysician option").remove();
        $("#sltPhysician").append('<option value="' + '0' + '">' + "--Select Physician--" + '</option>');
        //for (i = 0; i < PhysicianList.length; i++) {
        //    var arrName = PhysicianList[i].PhyPrefix + " " + PhysicianList[i].PhyFirstName + " " + PhysicianList[i].PhyMiddleName + " " + PhysicianList[i].PhyLastName + " " + PhysicianList[i].PhySuffix;
        //    var arrID = PhysicianList[i].Id;
        //    $("#sltPhysician").append('<option value="' + arrID + '">' + arrName + '</option>');
        //}
        //if (UserRole == "Physician") {
        //    $('#sltPhysician option[value="' + UserID + '"]').prop("selected", true);
        //}

        //{ sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
        StopLoadingImage();
    }
}
// Modified By balaji.TJ InActijvePhysician

function chkInActive_Click() {
    ClearAlert();
    StartLoadingImage();
    var facil = $("#sltFacility option:selected").val();
    var sltReportType = $("#sltReportType option:selected").val();

    //-----Doubt---------------
    $("#chkSelectAll")[0].checked = false;
    var bFacilityBasis = false;

    //var bFacilityBasis = true;
    //if ($("#chkSelectAll")[0].checked == true) {
    //    bFacilityBasis = false;
    //}
    //------------------------

    //var bInActive = false;
    if ($("#chkInActive")[0].checked == true) {
        $("#chkSelectAll").attr("disabled", true);

        //bInActive = true;
        debugger
        $.ajax({
            type: "POST",
            url: "WebServices/ReportService.asmx/InActivePhysicaianNameList",
            data: JSON.stringify({
                "sFacilityName": facil,
                "ProjectType": ProjectType,
                "ReportType": sltReportType,
                "bFacilityBasis": bFacilityBasis
            }),
            contentType: "application/json;charset=utf-8",
            datatype: "json",
            success: function success(data) {
                var ReportLoadList = JSON.parse(data.d);
                PhysicianList1 = ReportLoadList.PhysicianList;

                $("#sltPhysician option").remove();
                $("#sltPhysician").append('<option value="' + '0' + '">' + "--Select Physician --" + '</option>');
                for (i = 0; i < PhysicianList1.length; i++) {
                    var arrPhyName;

                    if (PhysicianList1[i].PhyLastName != '' && PhysicianList1[i].PhyFirstName != '') {
                        arrPhyName = PhysicianList1[i].PhyLastName + ',' + PhysicianList1[i].PhyFirstName;
                    }
                    if (PhysicianList1[i].PhyLastName != '' && PhysicianList1[i].PhyFirstName == '') {
                        arrPhyName = PhysicianList1[i].PhyLastName;
                    }
                    if (PhysicianList1[i].PhyLastName == '' && PhysicianList1[i].PhyFirstName != '') {
                        arrPhyName = PhysicianList1[i].PhyFirstName;
                    }
                    if (PhysicianList1[i].PhyMiddleName != '') {
                        if (arrPhyName != '')
                            arrPhyName += ' ' + PhysicianList1[i].PhyMiddleName;
                        else
                            arrPhyName += PhysicianList1[i].PhyMiddleName;
                    }
                    if (PhysicianList1[i].PhySuffix != '') {
                        arrPhyName += ',' + PhysicianList1[i].PhySuffix
                    }

                    var arrPhyID = PhysicianList1[i].Id;
                    $("#sltPhysician").append('<option value="' + arrPhyID + '">' + arrPhyName + '</option>');
                }


                StopLoadingImage();
            },
            error: function onerror(xhr) {
                if (xhr.status == 999)
                    window.location = xhr.statusText;
                else {
                    var log = JSON.parse(xhr.responseText);
                    console.log(log);
                    alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                        ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                        log.ExceptionType + " \nMessage: " + log.Message);
                }
                StopLoadingImage();
            }
        });
    }
    else {
        $("#chkSelectAll").attr("disabled", false);
        chkSelectAll_Click();
    }

}

function chkencSelectAll_Click() {
    StartLoadingImage();
    if ($("#chkencSelectAll")[0].checked == true) {
        $("#sltencPhysician option").remove();
        $("#sltencPhysician").append('<option value="' + '0' + '">' + "--Select EncounterPhysician--" + '</option>');
        for (i = 0; i < AllPhysicianList.length; i++) {
            var arrName;

            if (AllPhysicianList[i].PhyLastName != '' && AllPhysicianList[i].PhyFirstName != '') {
                arrName = AllPhysicianList[i].PhyLastName + ',' + AllPhysicianList[i].PhyFirstName;
            }
            if (AllPhysicianList[i].PhyLastName != '' && AllPhysicianList[i].PhyFirstName == '') {
                arrName = AllPhysicianList[i].PhyLastName;
            }
            if (AllPhysicianList[i].PhyLastName == '' && AllPhysicianList[i].PhyFirstName != '') {
                arrName = AllPhysicianList[i].PhyFirstName;
            }
            if (AllPhysicianList[i].PhyMiddleName != '') {
                if (arrName != '')
                    arrName += ' ' + AllPhysicianList[i].PhyMiddleName;
                else
                    arrName += AllPhysicianList[i].PhyMiddleName;
            }
            if (AllPhysicianList[i].PhySuffix != '') {
                arrName += ',' + AllPhysicianList[i].PhySuffix
            }



            //var arrName = AllPhysicianList[i].PhyPrefix + " " + AllPhysicianList[i].PhyFirstName + " " + AllPhysicianList[i].PhyMiddleName + " " + AllPhysicianList[i].PhyLastName + " " + AllPhysicianList[i].PhySuffix;
            var arrID = AllPhysicianList[i].Id;
            $("#sltencPhysician").append('<option value="' + arrID + '">' + arrName + '</option>');
        }
        if (UserRole == "Physician") {
            $('#sltencPhysician option[value="' + UserID + '"]').prop("selected", true);
        }
    }
    else {

        $("#sltencPhysician option").remove();
        $("#sltencPhysician").append('<option value="' + '0' + '">' + "--Select EncounterPhysician--" + '</option>');
        for (i = 0; i < PhysicianList.length; i++) {

            var arrName;

            if (PhysicianList[i].PhyLastName != '' && PhysicianList[i].PhyFirstName != '') {
                arrName = PhysicianList[i].PhyLastName + ',' + PhysicianList[i].PhyFirstName;
            }
            if (PhysicianList[i].PhyLastName != '' && PhysicianList[i].PhyFirstName == '') {
                arrName = PhysicianList[i].PhyLastName;
            }
            if (PhysicianList[i].PhyLastName == '' && PhysicianList[i].PhyFirstName != '') {
                arrName = PhysicianList[i].PhyFirstName;
            }
            if (PhysicianList[i].PhyMiddleName != '') {
                if (arrName != '')
                    arrName += ' ' + PhysicianList[i].PhyMiddleName;
                else
                    arrName += PhysicianList[i].PhyMiddleName;
            }
            if (PhysicianList[i].PhySuffix != '') {
                arrName += ',' + PhysicianList[i].PhySuffix
            }


            var arrName = PhysicianList[i].PhyPrefix + " " + PhysicianList[i].PhyFirstName + " " + PhysicianList[i].PhyMiddleName + " " + PhysicianList[i].PhyLastName + " " + PhysicianList[i].PhySuffix;
            var arrID = PhysicianList[i].Id;
            $("#sltencPhysician").append('<option value="' + arrID + '">' + arrName + '</option>');
        }
        if (UserRole == "Physician") {
            $('#sltencPhysician option[value="' + UserID + '"]').prop("selected", true);
        }
    }
    StopLoadingImage()
}

function btnClearAll_Click() {
    ClearAlert();
    $('#dtpFromDate')[0].value = date;
    $('#dtpToDate')[0].value = date;
    if ($("#sltReportType option:selected").val() == "EHR_Measure_Calculation") {
        var e = new Date();
        $('#dtpFromDate')[0].value = "01-Jan-" + e.getFullYear();
    }

    $('#sltFacility option[value="0"]').prop("selected", true);
    $('#sltTechMachine option[value="0"]').prop("selected", true);
    $('#sOrderBy option[value="0"]').prop("selected", true);

    $("#txtCPT").val('');



    $("#sltPhysician option").remove();
    $("#sltPhysician").append('<option value="' + '0' + '">' + "--Select Physician--" + '</option>');
    //for (i = 0; i < PhysicianList.length; i++) {
    //    var arrName = PhysicianList[i].PhyPrefix + " " + PhysicianList[i].PhyFirstName + " " + PhysicianList[i].PhyMiddleName + " " + PhysicianList[i].PhyLastName + " " + PhysicianList[i].PhySuffix;
    //    var arrID = PhysicianList[i].Id;
    //    $("#sltPhysician").append('<option value="' + arrID + '">' + arrName + '</option>');
    //}
    $("#chkSelectAll")[0].checked = false;

    $('#sltCurrentProcess option[value="0"]').prop("selected", true);

    $('#sltCurrentOwner option[value="0"]').prop("selected", true);

    $('#sltReportFor option[value="0"]').prop("selected", true);
    $("#chkIncludeVisit")[0].checked = false;
    $("#chkShowActive")[0].checked = false;
    $('#txtPatientSearch').val('');
    $("#txtPatientSearch").css("color", "black").attr({ "data-human-id": "0", "data-human-details": "" });
    $("#iReportFrame").attr("src", "about:blank");
    $('#sltstageFor option[value="0"]').prop("selected", true);
    $('#slcarrier option[value="0"]').prop("selected", true)
    Date_Change();
    $("#chkTaskSelectAll")[0].checked = false;
    var facil = $("#sltFacility option:selected").val();
    if (sltReportType == "Task_Status_Report") {
        Assignedtomethod();
        $("#chkTaskSelectAll")[0].checked = false;
    }
}
function LogTimeString(time_string) {
    UI_Time_Stop = new Date();

    var WS_Time = parseFloat(time_string.split(';')[0].split(':')[1].replace('s', ''));
    var DB_Time = parseFloat(time_string.split(';')[1].split(':')[1].replace('s', ''));
    var UI_Time = ((UI_Time_Stop.getTime() - UI_Time_Start.getTime()) / 1000) - WS_Time - DB_Time;
    console.log(time_string + " UI_Time :" + UI_Time + "s; Total_Time :" + (WS_Time + DB_Time + UI_Time).toString() + "s;");

}

//Common Functions
function StartLoadingImage() {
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
    }).find('.bg').css({
        'background': '#ffffff',
        'opacity': '0.7',
        'width': '100%',
        'height': '100%',
        'position': 'absolute',
        'top': '0'
    }).parent().find('div:first').css({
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
}
function ShowAlert(sAlertText, sAlertType) {
    $('#dvAlerts').empty().append("<div class='alert alert-" + sAlertType + "' style='width:70%;text-align:center;padding: 8px;margin-bottom: 4px;border: 1px solid transparent;border-radius: 4px;'><span>" + sAlertText + "</span>" +
        "<a href='#' class='close' data-dismiss='alert' aria-label='close' style='float:right;'>&times;</a></div>").show(150).find('a').click(function () {
            $('#dvAlerts').hide(150);
            $('#mainHolder').css('margin-top', '5%');
        });
    $('#mainHolder').animate({ marginTop: '2%' }, 300);
}
function ClearAlert() {
    $('#dvAlerts').hide(300).empty();
    $('#mainHolder').css('margin-top', '5%');
    $("#sltAncillary").val("0");
}

function getMessage(number) {
    if (o["msg" + number] != undefined)
        return o["msg" + number];
    else
        return "";
}

var o = {
    msg100: "Please Enter From Date.",
    msg101: "Please Enter To Date.",
    msg102: "Please Enter a Valid From DOS",
    msg103: "Please Enter a Valid To DOS",
    msg104: "To DOS should be Greater than From DOS",
    msg105: "Please select an Application to perform the task.",
    msg106: "Session Expired. Redirecting to Login Page...",
    msg107: "Please Select Year",
    msg108: "Please Select Gender",
    msg109: "Please Select Age",
    msg110: "Please Select Insurance",
    msg111: "Please Select Report Classification",
    msg112: "Please Select Physician",
    msg113: "Please Select Physician or TIN",
    msg114: "Please Select Report For Option",
    msg115: "Please Enter  CPT",
    msg116: "From DOS should be only Current date or Future date.",
    msg117: "Please select facility."
};
function FunReportClassification(sReportName) {
    $.ajax({
        type: "POST",
        url: "WebServices/ReportService.asmx/ReportClassification",
        contentType: "application/json;charset=utf-8",
        data: JSON.stringify({
            "sReportName": sReportName,
        }),
        datatype: "json",
        success: function success(data) {
            //
            var ReportLoadList = JSON.parse(data.d);

            ALLReportClassification = ReportLoadList.ClassificationList;

            $("#sltReportClassificationFor option").remove();
            $("#sltReportClassificationFor").append('<option value="' + '0' + '">' + "--Select Classification For--" + '</option>');
            for (i = 0; i < ALLReportClassification.length; i++) {
                var VIns = ALLReportClassification[i].Description;
                $("#sltReportClassificationFor").append('<option value="' + VIns + '">' + VIns + '</option>');
            }

            //{ sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }

        },
        error: function onerror(xhr) {
            if (xhr.status == 999)
                window.location = xhr.statusText;
            else {
                var log = JSON.parse(xhr.responseText);
                console.log(log);
                alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                    ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                    log.ExceptionType + " \nMessage: " + log.Message);
            }
            //{ sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
        }
    });
}

function slGroupChange() {
    var vslGroup = $('#slGroup').val();
    if (vslGroup != "0") {
        $("#sltPhysician").attr("disabled", true);
        $("#sltin").attr("disabled", true);
        $("#sltPhysician").val("0");
        $("#sltin").val("0");
    }
    else {
        $("#sltPhysician").attr("disabled", false);
        $("#sltin").attr("disabled", false);
        if (UserRole == "Physician") {
            $('#sltPhysician option[value="' + publicsCurrPhyId + '"]').prop("selected", true);
        }
    }

}
function FunReportCurrent(sReportName, facil) {
    //var facil = $("#sltFacility option:selected").val();
    //url: "WebServices/ReportService.asmx /GetReportCurrentProcess",
    StartLoadingImage();
    $.ajax({
        type: "POST",
        url: "WebServices/ReportService.asmx/ReportCurrentProcess",
        contentType: "application/json;charset=utf-8",
        data: JSON.stringify({
            "sReportName": sReportName,
            "facility": facil,
            "ProjectType": ProjectType,
        }),
        datatype: "json",
        success: function success(data) {
            var ReportLoadList = JSON.parse(data.d);
            CurrentProcessList = ReportLoadList.CurrentProcessList;
            $("#sltCurrentProcess option").remove();
            sAllCurrentProcess = "";
            $("#sltCurrentProcess").append('<option value="' + '0' + '">' + "--Select Current Process --" + '</option>');
            debugger;
            for (i = 0; i < CurrentProcessList.length; i++) {
                var arrCPName = CurrentProcessList[i].Description;
                $("#sltCurrentProcess").append('<option value="' + arrCPName + '">' + arrCPName + '</option>');
                sAllCurrentProcess += "'" + arrCPName + "',";
            }

            //var report_type = $("#sltReportType option:selected").val();
            //if (report_type == "Office_Manager_Summary_Report") {
            //    $("#sltCurrentOwner option").remove();
            //    $("#sltCurrentOwner").append('<option value="' + '0' + '">' + "--Select Current Owner --" + '</option>');
            //    if (CurrentOwnerList != undefined) {
            //        for (i = 0; i < CurrentOwnerList.length; i++) {
            //            var arrCOName = CurrentOwnerList[i].user_name;
            //            $("#sltCurrentOwner").append('<option value="' + arrCOName + '">' + arrCOName + '</option>');
            //        }
            //    }
            //}

            sAllCurrentProcess = sAllCurrentProcess.slice(0, -1);
            StopLoadingImage();

        },
        error: function onerror(xhr) {
            if (xhr.status == 999)
                window.location = xhr.statusText;
            else {
                var log = JSON.parse(xhr.responseText);
                console.log(log);
                alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                    ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                    log.ExceptionType + " \nMessage: " + log.Message);
            }
        }
    });
}

function Filter(array, terms) {
    arrayOfTerms = terms.split(" ");
    if (arrayOfTerms.length > 1 && arrayOfTerms[1].trim() != "") {
        var first_resultant = array;
        var resultant;
        for (var i = 1; i < arrayOfTerms.length; i++) {
            resultant = $.grep(first_resultant, function (item) {
                if (item.label != undefined)
                    return item.label.toUpperCase().indexOf(arrayOfTerms[i].toString().toUpperCase()) > -1;
                else if (item != undefined)
                    return item.toUpperCase().indexOf(arrayOfTerms[i].toString().toUpperCase()) > -1;
            });
            first_resultant = resultant;
        }
        return first_resultant;
    }
    else {
        return array;
    }
}
function FunPANP() {
    var vphylist = $("#sltpanpname option").length;

    if (vphylist <= 0 || vphylist == 1) {
        $.ajax({
            type: "POST",
            url: "WebServices/ReportService.asmx/Reportphysicianpanp",
            contentType: "application/json;charset=utf-8",
            data: JSON.stringify({
                "ProjectType": ProjectType,
            }),
            datatype: "json",
            success: function success(data) {

                var ReportLoadList = JSON.parse(data.d);
                PhysicianList = ReportLoadList.PhysicianList;

                $("#sltpanpname option").remove();
                $("#sltpanpname").append('<option value="' + '0' + '">' + "--Select Physician Assistant --" + '</option>');
                for (i = 0; i < PhysicianList.length; i++) {
                    var arrPhyName;

                    if (PhysicianList[i].PhyLastName != '' && PhysicianList[i].PhyFirstName != '') {
                        arrPhyName = PhysicianList[i].PhyLastName + ',' + PhysicianList[i].PhyFirstName;
                    }
                    if (PhysicianList[i].PhyLastName != '' && PhysicianList[i].PhyFirstName == '') {
                        arrPhyName = PhysicianList[i].PhyLastName;
                    }
                    if (PhysicianList[i].PhyLastName == '' && PhysicianList[i].PhyFirstName != '') {
                        arrPhyName = PhysicianList[i].PhyFirstName;
                    }
                    if (PhysicianList[i].PhyMiddleName != '') {
                        if (arrPhyName != '')
                            arrPhyName += ' ' + PhysicianList[i].PhyMiddleName;
                        else
                            arrPhyName += PhysicianList[i].PhyMiddleName;
                    }
                    if (PhysicianList[i].PhySuffix != '') {
                        arrPhyName += ',' + PhysicianList[i].PhySuffix
                    }




                    //var arrPhyName = PhysicianList[i].PhyPrefix + " " + PhysicianList[i].PhyFirstName + " " + PhysicianList[i].PhyMiddleName + " " + PhysicianList[i].PhyLastName + " " + PhysicianList[i].PhySuffix;
                    var arrPhyID = PhysicianList[i].Id;
                    $("#sltpanpname").append('<option value="' + arrPhyID + '">' + arrPhyName + '</option>');
                }

            },
            error: function onerror(xhr) {
                if (xhr.status == 999)
                    window.location = xhr.statusText;
                else {
                    var log = JSON.parse(xhr.responseText);
                    console.log(log);
                    alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                        ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                        log.ExceptionType + " \nMessage: " + log.Message);
                }
            }
        });
    }

}
function FunLab() {
    var vphylist = $("#sltlab option").length;

    if (vphylist <= 0 || vphylist == 1) {
        $.ajax({
            type: "POST",
            url: "WebServices/ReportService.asmx/GetLabList",
            contentType: "application/json;charset=utf-8",
            data: JSON.stringify({
                "ProjectType": ProjectType,
            }),
            datatype: "json",
            success: function success(data) {

                var ReportLoadList = JSON.parse(data.d);
                LabList = ReportLoadList.LabList;

                $("#sltlab option").remove();
                $("#sltlab").append('<option value="' + '0' + '">' + "--Select Lab --" + '</option>');
                for (i = 0; i < LabList.length; i++) {
                    var arrLabName = LabList[i].Lab_Name;
                    var arrLabID = LabList[i].Id;
                    $("#sltlab").append('<option value="' + arrLabID + '">' + arrLabName + '</option>');
                }

            },
            error: function onerror(xhr) {
                if (xhr.status == 999)
                    window.location = xhr.statusText;
                else {
                    var log = JSON.parse(xhr.responseText);
                    console.log(log);
                    alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                        ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                        log.ExceptionType + " \nMessage: " + log.Message);
                }
            }
        });
    }
}
function Funtypeofvisit() {
    var vphylist = $("#slttypeofvisit option").length;

    if (vphylist <= 0 || vphylist == 1) {
        $.ajax({
            type: "POST",
            url: "WebServices/ReportService.asmx/Gettypeofvisit",
            contentType: "application/json;charset=utf-8",
            data: JSON.stringify({
                "ProjectType": ProjectType,
            }),
            datatype: "json",
            success: function success(data) {

                var ReportLoadList = JSON.parse(data.d);
                typeList = ReportLoadList.LPOV;

                $("#slttypeofvisit option").remove();
                $("#slttypeofvisit").append('<option value="' + '0' + '">' + "--Select TypeofVisit --" + '</option>');
                for (i = 0; i < typeList.length; i++) {
                    var arrtypeName = typeList[i].Purpose_of_Visit;
                    var arrtypeID = typeList[i].Purpose_of_Visit;
                    $("#slttypeofvisit").append('<option value="' + arrtypeName + '">' + arrtypeName + '</option>');
                }

            },
            error: function onerror(xhr) {
                if (xhr.status == 999)
                    window.location = xhr.statusText;
                else {
                    var log = JSON.parse(xhr.responseText);
                    console.log(log);
                    alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                        ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                        log.ExceptionType + " \nMessage: " + log.Message);
                }
            }
        });
    }
}
function functionPlanCarrier() {
    var vinslist = $("#sltInsurancePlan option").length;

    if (vinslist <= 0 || vinslist == 1) {
        $.ajax({
            type: "POST",
            url: "WebServices/ReportService.asmx/GetcarrierPlan",
            contentType: "application/json;charset=utf-8",
            data: JSON.stringify({
                "ProjectType": ProjectType,
            }),
            datatype: "json",
            success: function success(data) {

                var ReportLoadList = JSON.parse(data.d);
                var planList = ReportLoadList.LPlan;
                var carrierList = ReportLoadList.Lcarriername;

                //$("#sltInsurancePlan option").remove();
                //$("#sltInsurancePlan").append('<option value="' + '0' + '">' + "--Select Plan --" + '</option>');
                //for (i = 0; i < planList.length; i++) {
                //    var arrtypeName = planList[i].Insurance_plan_name;
                //    $("#sltInsurancePlan").append('<option value="' + arrtypeName + '">' + arrtypeName + '</option>');
                //}

                $("#sltCarrier option").remove();
                $("#sltCarrier").append('<option value="' + '0' + '">' + "--Select carrier name --" + '</option>');
                for (i = 0; i < carrierList.length; i++) {
                    var arrcarrierName = carrierList[i].Carrier_name;
                    $("#sltCarrier").append('<option value="' + arrcarrierName + '">' + arrcarrierName + '</option>');
                }

            },
            error: function onerror(xhr) {
                if (xhr.status == 999)
                    window.location = xhr.statusText;
                else {
                    var log = JSON.parse(xhr.responseText);
                    console.log(log);
                    alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                        ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                        log.ExceptionType + " \nMessage: " + log.Message);
                }
            }
        });
    }
}
function showbatchid() {
}
function Assignedtomethod() {

    $("#iReportFrame").attr("src", "about:blank");
    StartLoadingImage();
    $.ajax({
        type: "POST",
        url: "WebServices/ReportService.asmx/GetAssignedTo",
        contentType: "application/json;charset=utf-8",
        async: false,
        data: JSON.stringify({
            "ProjectType": ProjectType,
            "chkshowall": $("#chkTaskSelectAll").prop("checked"),
            "facility": $("#sltFacility option:selected").val(),

        }),
        datatype: "json",
        success: function success(data) {
            var ReportLoadList = JSON.parse(data.d);
            var vAssignedTo = ReportLoadList.AssignedTo;
            $("#sltassignedto option").remove();
            $("#sltassignedto").append('<option value="">' + "--Select AssignedTo--" + '</option>');
            for (var i = 0; i < vAssignedTo.length; i++) {
                $("#sltassignedto").append('<option value="' + vAssignedTo[i].user_name + '">' + vAssignedTo[i].person_name + '</option>');
            }
            StopLoadingImage();
        },
        error: function onerror(xhr) {
            if (xhr.status == 999)
                window.location = xhr.statusText;
            else {
                var log = JSON.parse(xhr.responseText);
                console.log(log);
                alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                    ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                    log.ExceptionType + " \nMessage: " + log.Message);
            }
            // { sessionStorage.setItem('StartLoading', 'false'); StopLoadFromPatChart(); }
            StopLoadingImage()
        }
    });
    //return false;
}

function funEfax(pefax) {

    $("#iReportFrame").attr("src", "about:blank");
    StartLoadingImage();
    $.ajax({
        type: "POST",
        url: "WebServices/ReportService.asmx/GetEfax",
        contentType: "application/json;charset=utf-8",
        async: false,
        data: JSON.stringify({
            "ProjectType": ProjectType,
            "efax": pefax,
            "facility": $("#sltFacility option:selected").val(),
        }),
        datatype: "json",
        success: function success(data) {
            var ReportLoadList = JSON.parse(data.d);
            i = 1;
            //var vAssignedTo = ReportLoadList.user;
            $("#sltefaxsentby option").remove();
            $("#sltefaxsentby").append('<option value="">' + "--Select sent by--" + '</option>');
            var vuser = ReportLoadList.user;
            for (var i = 0; i < vuser.length; i++) {
                $("#sltefaxsentby").append('<option value="' + vuser[i].user_name + '">' + vuser[i].user_name + " - " + vuser[i].person_name + '</option>');
            }

            var vactivitylist = ReportLoadList.Activity;
            $("#sltefaxstatus option").remove();
            $("#sltefaxstatus").append('<option value="">' + "--Select status--" + '</option>');
            for (var i = 0; i < vactivitylist.length; i++) {
                $("#sltefaxstatus").append('<option value="' + vactivitylist[i].Fax_Status + '">' + vactivitylist[i].Fax_Status + '</option>');
            }
            var vblockfaclist = ReportLoadList.blockfaclist;
            if (vblockfaclist.length > 0) {
                var res = vblockfaclist.split('$');
                for (var i = 0; i < res.length; i++) {

                    var vsltFacility = $("#sltFacility option");
                    if (vsltFacility.length > 0) {
                        //$('#sltFacility option[value="' + FacilityName2 + '"]').prop("selected", true);
                        //$('#sltFacility option[value="0"]').prop("selected", true);
                        for (var k = 0; k < vsltFacility.length; k++) {
                            if (i == 0) {
                                vsltFacility[k].style.display = "none";
                            }
                            if (k == 0) {
                                vsltFacility[k].innerText = "--All--"
                                vsltFacility[k].style.display = "block";
                            }
                            if (k != 0) {

                                if (vsltFacility[k].value == res[i]) {

                                    vsltFacility[k].style.display = "block";
                                    //break;
                                }

                            }

                        }
                    }

                }
            }
            debugger;
            $('#sltFacility option[value="0"]').prop("selected", true);
            if ($('#sltFacility option[value="' + FacilityName2 + '"]').css("display") == "block")
                $('#sltFacility option[value="' + FacilityName2 + '"]').prop("selected", true);


            StopLoadingImage();
        },
        error: function onerror(xhr) {
            if (xhr.status == 999)
                window.location = xhr.statusText;
            else {
                var log = JSON.parse(xhr.responseText);
                console.log(log);
                alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                    ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                    log.ExceptionType + " \nMessage: " + log.Message);
            }

            StopLoadingImage()
        }
    });
}

function funEfaxsentby() {

    $("#iReportFrame").attr("src", "about:blank");
    StartLoadingImage();
    $.ajax({
        type: "POST",
        url: "WebServices/ReportService.asmx/funEfaxsentby",
        contentType: "application/json;charset=utf-8",
        async: false,
        data: JSON.stringify({
            "ProjectType": ProjectType,
            "facility": $("#sltFacility option:selected").val(),

        }),
        datatype: "json",
        success: function success(data) {
            var ReportLoadList = JSON.parse(data.d);

            var vAssignedTo = ReportLoadList.user;
            $("#sltefaxsentby option").remove();
            $("#sltefaxsentby").append('<option value="">' + "--Select sent by--" + '</option>');
            for (var i = 0; i < vAssignedTo.length; i++) {
                $("#sltefaxsentby").append('<option value="' + vAssignedTo[i].user_name + '">' + vAssignedTo[i].user_name + " - " + vAssignedTo[i].person_name + '</option>');
            }

            StopLoadingImage();
        },
        error: function onerror(xhr) {
            if (xhr.status == 999)
                window.location = xhr.statusText;
            else {
                var log = JSON.parse(xhr.responseText);
                console.log(log);
                alert("USER MESSAGE:\n" + xhr.status + "-" + xhr.statusText +
                    ". \nCannot process request. Please Login again and retry. If issue persists, Please contact Support.\n\nEXCEPTION DETAILS: \nException Type" +
                    log.ExceptionType + " \nMessage: " + log.Message);
            }

            StopLoadingImage()
        }
    });
}

$("#btnsuperbill").click(function () {
    //download();
    //StartLoadingImage();
    var sFromDate = "";
    var sToDate = "";
    var sFacilityName = "%25";
    var sPhysicianID = "%25";
    sPhysicianID = $("#sltPhysician option:selected").val();
    sFromDate = new Date($('#dtpFromDate').val()).dateFormat("Y-m-d");

    sToDate = new Date($('#dtpToDate').val()).dateFormat("Y-m-d");

    var sFacilityName = "%25";
    if ($("#sltFacility option:selected").val() != "0") {
        sFacilityName = $("#sltFacility option:selected").val().replace("#", "%23");
    }

    var sPhysicianID = "%25";
    if (parseInt($("#sltPhysician option:selected").val()) > 0) {
        sPhysicianID = $("#sltPhysician option:selected").val();
    }

    var sPatientID = "%25";
    if (parseInt(document.getElementById("txtPatientSearch").attributes["data-human-id"].value) > 0) {
        sPatientID = document.getElementById("txtPatientSearch").attributes["data-human-id"].value;
    }

    var sfuture = "";
    if ($("input[name='optradio']:checked").val() == "Current") {
        sfuture = 'N';
    }
    else if (new Date($('#dtpFromDate').val()) >= new Date(ddate)) {
        sfuture = 'Y';
    }
    // window.open("download.aspx?ProjectType=" + ProjectType + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PatientID=" + sPatientID + "&PhysicianID=" + sPhysicianID + "&future=" + sfuture);
    $(window.document).find('#ReportFrame')[0].src = "download.aspx?ProjectType=" + ProjectType + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PatientID=" + sPatientID + "&PhysicianID=" + sPhysicianID + "&future=" + sfuture;

});

function currentowner() {
    var facil = $("#sltFacility option:selected").val();

}
$('.pnradio').click(function () {
    alert()
});
//function download() {
//    $(top.window.document).find('#ReportFrame')[0].src = "download.aspx?ProjectType=" + ProjectType + "&FromDate=" + sFromDate + "&ToDate=" + sToDate + "&FacilityName=" + sFacilityName + "&PatientID=" + sPatientID + "&PhysicianID=" + sPhysicianID + "&future=" + sfuture;
//    //var vroot = "download.aspx?Environment=" + CEnvironment + "&Product=" + CProduct + "&Type=" + CType + "&Role=" + CRole + "&Refere=" + CRefere;"ProjectType": ProjectType,

//}

function funcurrent() {
    if ($("input[name='optradio']:checked").val() == "Current") {
        if ($('#sltReportType').val() != "Audit_Log_Report") {
            $('#dtpFromDate')[0].value = date;
            $('#dtpToDate')[0].value = date;
            $("#dtpFromDate").prop("disabled", true);
            $("#dtpToDate").prop("disabled", true);
        }
        else {
            $('#dtpFromDate')[0].value = Auditdate;
            $('#dtpToDate')[0].value = date;
            $("#dtpFromDate").prop("disabled", true);
            $("#dtpToDate").prop("disabled", true);
        }

    }
    else {
        $('#dtpFromDate')[0].value = date;
        $('#dtpToDate')[0].value = date;
        $("#dtpFromDate").prop("disabled", false);
        $("#dtpToDate").prop("disabled", false);
        if ($('#sltReportType').val() == "Audit_Log_Report") {
            $('#dtpFromDate')[0].value = Auditdate;
            $('#dtpToDate')[0].value = date;
        }
    }
}


