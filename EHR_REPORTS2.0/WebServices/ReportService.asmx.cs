using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using Newtonsoft.Json;
using System.Xml.Linq;
using System.IO;
using System.Diagnostics;
using System.Web.Script.Serialization;
using Acurus.Capella.Core.DomainObjects;
using Acurus.Capella.DataAccess.ManagerObjects;
using Acurus.Capella.Core.DTO;
using System.Configuration;


namespace Acurus.Capella.UI.WebServices
{
    /// <summary>
    /// Summary description for ReportService
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class ReportService : System.Web.Services.WebService
    {

        [WebMethod(EnableSession = true)]
        public string LoadReport(string ProjectType, string UserName, string FacilityName, string sUserRole, string ReportType)
        {

            ClientSession.UserName = UserName; //"PHY_1";//UserName.Trim().ToUpper();
            ClientSession.FacilityName = FacilityName;//"1904 N OG AVE";
            ClientSession.UserRole = sUserRole;//"Physician";

            //if (ClientSession.UserName == string.Empty)
            //{
            //    HttpContext.Current.Response.StatusCode = 999;
            //    HttpContext.Current.Response.Status = "999 Session Expired";
            //    HttpContext.Current.Response.StatusDescription = "frmSessionExpired.aspx";
            //    return "Session Expired";
            //}

            FacilityManager FacilityMngr = new FacilityManager();
            PhysicianManager PhysicianMngr = new PhysicianManager();
            EncounterManager EncounterMngr = new EncounterManager();
            StaticLookupManager StaticLookupMngr = new StaticLookupManager();

            IList<StaticLookup> ReportNameList = new List<StaticLookup>();
            IList<StaticLookup> ApptCurrentProcessList = new List<StaticLookup>();
            IList<StaticLookup> EncCurrentProcessList = new List<StaticLookup>();
            IList<FacilityLibrary> FacilityList = new List<FacilityLibrary>();
            IList<WorkFlow> CurrentProcessList = new List<WorkFlow>();
            //IList<string> CurrentOwnerList = new List<string>();

            IList<StaticLookup> StaticLookUpList = new List<StaticLookup>();
            IList<StaticLookup> UserLookUpList = new List<StaticLookup>();
            IList<StaticLookup> StaticLookUpTINList = new List<StaticLookup>();
            IList<StaticLookup> GenderList = new List<StaticLookup>();
            IList<StaticLookup> AGEList = new List<StaticLookup>();
            IList<StaticLookup> YEARList = new List<StaticLookup>();
            IList<StaticLookup> INSURANCESList = new List<StaticLookup>();
            IList<StaticLookup> offcList = new List<StaticLookup>();
            IList<StaticLookup> ICDList = new List<StaticLookup>();
            IList<StaticLookup> LCarrier = new List<StaticLookup>();
            IList<StaticLookup> LMEASURES = new List<StaticLookup>();
            IList<FacilityLibrary> LBatchID = new List<FacilityLibrary>();
            IList<StaticLookup> LUSERACCESS = new List<StaticLookup>();
            HttpContext.Current.Session["ReportClassification"] = null;


            //ReportNameList = StaticLookupMngr.getStaticLookupByFieldName("EHR_REPORTS", "Sort_Order");
            //ApptCurrentProcessList = StaticLookupMngr.getStaticLookupByFieldName("APPOINTMENTSREPORT");
            StaticLookUpList = StaticLookupMngr.getStaticLookupByFieldName(ProjectType);
            UserLookUpList = StaticLookupMngr.getUserLookupByFieldName(ProjectType, UserName);

            // LBatchID = FacilityMngr.GetBatchID(ProjectType);
            StaticLookUpTINList = StaticLookUpList.Where(a => a.Field_Name == "TIN").OrderBy(a => a.Sort_Order).ToList();
            ReportNameList = StaticLookUpList.Where(a => a.Field_Name == "EHR REPORTS-" + ProjectType).OrderBy(a => a.Sort_Order).ToList();
            if (UserLookUpList.Count() > 0 && UserLookUpList[0].Value != "ALL")
            {
                ReportNameList = new List<StaticLookup>();
                ReportNameList = UserLookUpList.ToList();
            }
            EncCurrentProcessList = StaticLookUpList.Where(a => a.Field_Name == "ENCOUNTERCURRENTPROCESS").ToList();
            HttpContext.Current.Session["ENCOUNTERCURRENTPROCESS"] = EncCurrentProcessList;
            ApptCurrentProcessList = StaticLookUpList.Where(a => a.Field_Name == "APPOINTMENTSREPORT").ToList();
            HttpContext.Current.Session["APPOINTMENTSREPORT"] = ApptCurrentProcessList;
            GenderList = StaticLookUpList.Where(a => a.Field_Name == "GENDER").OrderBy(a => a.Sort_Order).ToList();
            AGEList = StaticLookUpList.Where(a => a.Field_Name == "AGE").OrderBy(a => a.Sort_Order).ToList();
            YEARList = StaticLookUpList.Where(a => a.Field_Name == "YEAR").OrderBy(a => a.Sort_Order).ToList();
            INSURANCESList = StaticLookUpList.Where(a => a.Field_Name == "INSURANCES").OrderBy(a => a.Sort_Order).ToList();
            LCarrier = StaticLookUpList.Where(a => a.Field_Name == "ELIGIBILITY_VERIFICATION_PAYER").OrderBy(a => a.Sort_Order).ToList();
            LMEASURES = StaticLookUpList.Where(a => a.Field_Name == "MACRA_MEASURES").OrderBy(a => a.Sort_Order).ToList();
            HttpContext.Current.Session["ReportClassification"] = StaticLookUpList.Where(a => a.Field_Name == "REPORT CLASIFICATION").OrderBy(a => a.Sort_Order).ToList();
            offcList = StaticLookUpList.Where(a => a.Field_Name == "OFFICE MANGER SUMMARY REPORT").OrderBy(a => a.Sort_Order).ToList();
            HttpContext.Current.Session["OFFICEMANGERSUMMARYREPORT"] = offcList;
            ICDList = StaticLookUpList.Where(a => a.Field_Name == "ICD DIFFERENCE").OrderBy(a => a.Sort_Order).ToList();
            HttpContext.Current.Session["ICDDIFFERENCE"] = ICDList;
            //CAP-3006
            //LUSERACCESS = StaticLookUpList.Where(a => a.Field_Name == "USER-ACCESS-" + ProjectType).OrderBy(a => a.Sort_Order).ToList();
            LUSERACCESS = StaticLookUpList.Where(a => a.Field_Name == "USER-ACCESS-" + ProjectType && !a.Value.Contains(UserName)).OrderBy(a => a.Sort_Order).ToList();
            //HttpContext.Current.Session["ICDDIFFERENCE"] = ICDList;

            string sApptCPName = string.Empty;
            for (int iCurr = 0; iCurr < ApptCurrentProcessList.Count(); iCurr++)
            {
                sApptCPName += "'" + ApptCurrentProcessList[iCurr].Value + "',";
            }
            string sEncCPName = string.Empty;
            for (int iCurr = 0; iCurr < EncCurrentProcessList.Count(); iCurr++)
            {
                sEncCPName += "'" + EncCurrentProcessList[iCurr].Value + "',";
            }
            string sFacilityName = ClientSession.FacilityName;
            FacilityList = FacilityMngr.GetFacilityList(ProjectType);
            // FacilityList = FacilityMngr.GetFacilityList();
            //pending 
            FillPhysicianUser PhyUserList = PhysicianMngr.GetPhysicianandUser(true, sFacilityName, ProjectType, ReportType);
            FillPhysicianUser AllPhyUserList = PhysicianMngr.GetPhysicianandUser(false, string.Empty, ProjectType, ReportType);
            IList<PhysicianLibrary> TECHNICIANphylist = new List<PhysicianLibrary>();
            //comments by balaji
            TECHNICIANphylist = PhysicianMngr.GetPhysicianList(ProjectType);

            IList<MachineTechnicianLibrary> MachineTechnicianList = new List<MachineTechnicianLibrary>();
            MachineTechnicianLibraryManager mTmgr = new MachineTechnicianLibraryManager();
            MachineTechnicianList = mTmgr.getMachineTechnicianLibrary(ProjectType);
            //FillPhysicianUser PhyUserList = PhysicianMngr.GetPhysicianandUser(true, sFacilityName);
            //FillPhysicianUser AllPhyUserList = PhysicianMngr.GetPhysicianandUser(false, string.Empty);

            //XDocument xmlUser = XDocument.Load(Path.Combine(System.Web.Hosting.HostingEnvironment.ApplicationPhysicalPath, "ConfigXML\\User.xml"));
            //foreach (XElement elements in xmlUser.Descendants("UserList"))
            //{
            //    foreach (XElement UserElement in elements.Elements())
            //    {
            //        CurrentOwnerList.Add(UserElement.Attribute("User_Name").Value);
            //    }
            //}
            IList<User> userlist = new List<User>();
            UserManager usermgr = new UserManager();
            userlist = usermgr.getCurrentProcessList(ProjectType, FacilityName);
            var CurrentOwnerList = userlist.Select(h => new { h.user_name }).ToList();
            // CurrentOwnerList = 

            //CurrentProcessList = EncounterMngr.GetWorkFlowMapListForReports();

            //comments by balaji 2018-03-08
            //CurrentProcessList = EncounterMngr.GetWorkFlowMapListForReports(ProjectType);

            //IList<FacilityLibrary> PatientSeenFacilityName = FacilityMngr.GetFacilityNameByFacilityType();
            IList<FacilityLibrary> PatientSeenFacilityName = FacilityList.Where(e => e.Fac_Type == "HOME_VISIT").ToList();
            //IList<FacilityLibrary> PatientSeenFacilityName =FacilityList.whw

            string sPSFacilityList = string.Empty;

            for (int iFac = 0; iFac < PatientSeenFacilityName.Count(); iFac++)
            {
                sPSFacilityList += "'" + PatientSeenFacilityName[iFac].Fac_Name + "',";
            }
            //string connectionString = string.Empty;
            string[] conString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + ProjectType.ToUpper()].ToString().Split(';');                        
            //string sProjectType = System.Configuration.ConfigurationManager.AppSettings["ProjectType"].ToString();
            string sBIRTReportUrl = string.Empty;
            sBIRTReportUrl = System.Configuration.ConfigurationManager.AppSettings["BIRTReportUrl_" + ProjectType].ToString() + "CAPELLA_" + ProjectType;

            string sBIRTHTTPUrl = string.Empty;
            sBIRTHTTPUrl = System.Configuration.ConfigurationManager.AppSettings["BIRTReportUrl_HTTP"].ToString();

            NHibernate.Cfg.Configuration cfg = new NHibernate.Cfg.Configuration().Configure();
            //string[] conString = cfg.GetProperty(NHibernate.Cfg.Environment.ConnectionString).ToString().Split(';');

            string sDataBase = string.Empty;           
            string sDataSource = string.Empty;           
            string sUserId = string.Empty;
            string sPassword = string.Empty;
            string sPort = "3306";
            for (int i = 0; i < conString.Length; i++)
            {
                if (conString[i].ToString().ToUpper().Contains("DATABASE=") == true)
                {
                    sDataBase = conString[i].ToString().Split('=')[1];
                }
                if (conString[i].ToString().ToUpper().Contains("DATA SOURCE=") == true)
                {
                    sDataSource = conString[i].ToString().Split('=')[1];                    
                }
                if (conString[i].ToString().ToUpper().Contains("USER ID=") == true)
                {
                    sUserId = conString[i].ToString().Split('=')[1];
                }
                if (conString[i].ToString().ToUpper().Contains("PASSWORD=") == true)
                {
                    sPassword = conString[i].ToString().Split('=')[1];
                }
                if (conString[i].ToString().ToUpper().Contains("PORT=") == true)
                {
                    sPort = conString[i].ToString().Split('=')[1];
                }
            }
            //CAP-2648 - CAP-2658            
            //sDataSource_DOM = System.Configuration.ConfigurationManager.AppSettings["DOM_DATASOURCE"].ToString(); 
            string sDOMREPORTS = System.Configuration.ConfigurationManager.AppSettings["DOM_REPORTS"].ToString();
            string[] conString_DOM = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_DOM_" + ProjectType.ToUpper()].ToString().Split(';');
            string sDataBase_DOM = string.Empty;            
            string sDataSource_DOM = string.Empty;
            string sUserId_DOM = string.Empty;
            string sPassword_DOM = string.Empty;
            string sPort_DOM = "3306";
            for (int i = 0; i < conString_DOM.Length; i++)
            {
                if (conString_DOM[i].ToString().ToUpper().Contains("DATABASE=") == true)
                    sDataBase_DOM = conString_DOM[i].ToString().Split('=')[1];
                if (conString_DOM[i].ToString().ToUpper().Contains("DATA SOURCE=") == true)
                    sDataSource_DOM = conString_DOM[i].ToString().Split('=')[1];                              
                if (conString_DOM[i].ToString().ToUpper().Contains("USER ID=") == true)
                    sUserId_DOM = conString_DOM[i].ToString().Split('=')[1];
                if (conString_DOM[i].ToString().ToUpper().Contains("PASSWORD=") == true)
                    sPassword_DOM = conString_DOM[i].ToString().Split('=')[1];
                if (conString_DOM[i].ToString().ToUpper().Contains("PORT=") == true)
                    sPort_DOM = conString_DOM[i].ToString().Split('=')[1];
            }
            //============

            string sodaURL = string.Empty;
            string sodaURL_DOM = string.Empty;
            string sAzure = System.Configuration.ConfigurationManager.AppSettings["Azure"].ToString();
            if (sAzure == "Y")
            {
                sodaURL = "jdbc:mysql://" + sDataSource + ":" + sPort + "/" + sDataBase + "?useSSL=true&requireSSL=false";
                //CAP-2648 - CAP-2658
                sodaURL_DOM = "jdbc:mysql://" + sDataSource_DOM + ":" + sPort_DOM + "/" + sDataBase_DOM + "?useSSL=true&requireSSL=false";
            }
            else
            {
                sodaURL = "jdbc:mysql://" + sDataSource + ":" + sPort + "/" + sDataBase;
                //CAP-2648 - CAP-2658
                sodaURL_DOM = "jdbc:mysql://" + sDataSource_DOM + ":" + sPort_DOM + "/" + sDataBase_DOM;
            }
                

            string sodaUser = sUserId;
            string sodaPassword = sPassword;
            string sDBConnection = "&odaURL=" + sodaURL + "&odaUser=" + sodaUser + "&odaPassword=" + sodaPassword;
            //CAP-2648 - CAP-2658
            string sodaUser_DOM = sUserId_DOM;
            string sodaPassword_DOM = sPassword_DOM;
            string sDBConnection_DOM = "&odaURL=" + sodaURL_DOM + "&odaUser=" + sodaUser_DOM + "&odaPassword=" + sodaPassword_DOM;

            var result = new { ReportNameList = ReportNameList, FacilityList = FacilityList, PhysicianList = PhyUserList.PhyList, AllPhysicianList = AllPhyUserList.PhyList, FacilityName = sFacilityName, UserRole = ClientSession.UserRole, UserID = ClientSession.PhysicianId, UserName = ClientSession.UserName, CurrentOwnerList = CurrentOwnerList, CurrentProcessList = CurrentProcessList, BIRTUrl = sBIRTReportUrl, DBConnection = sDBConnection, sPSFacilityList = sPSFacilityList.TrimEnd(','), ApptCurrentProcessList = sApptCPName.TrimEnd(','), EncCurrentProcessList = sEncCPName.TrimEnd(','), Gender = GenderList, Age = AGEList, Year = YEARList, Insurance = INSURANCESList, MapTinGroupList = StaticLookUpTINList, MachineTECHNICIAN = MachineTechnicianList, TECHNICIAN = TECHNICIANphylist, Carrier = LCarrier, Measure = LMEASURES, BIRTHTTPUrl = sBIRTHTTPUrl, USERACCESS = LUSERACCESS, DBConnection_DOM = sDBConnection_DOM, REPORTS_DOM = sDOMREPORTS }; //, 
            return JsonConvert.SerializeObject(result);
        }
        [WebMethod(EnableSession = true)]
        public string GetTINByfacility(string ProjectType, string Facility, string PhyID, string sReportName, string Username)
        {
            ReportLog(ProjectType, sReportName, Username);
            IList<Map_Tin_Group> lst = new List<Map_Tin_Group>();
            MapTinGroupManager obj = new MapTinGroupManager();

            lst = obj.getMapTinGroupLookupByFacilityName(ProjectType, Facility, PhyID);




            var result = new { TinList = lst };
            return JsonConvert.SerializeObject(result);
        }
        [WebMethod(EnableSession = true)]
        public string GetBatchIDByDate(string ProjectType, string FromDate, string ToDate)
        {
            IList<FacilityLibrary> lst = new List<FacilityLibrary>();
            FacilityManager obj = new FacilityManager();
            string fdate = Convert.ToDateTime(FromDate).ToString("yyyy-MM-dd");
            string Tdate = Convert.ToDateTime(ToDate).ToString("yyyy-MM-dd");

            lst = obj.GetBatchID(ProjectType, fdate, Tdate);



            var result = new { BatchIDValList = lst };
            return JsonConvert.SerializeObject(result);
        }
        [WebMethod(EnableSession = true)]
        public string GetPhysicianByTIN(string ProjectType, string tin)
        {

            IList<Map_Tin_Group> lst = new List<Map_Tin_Group>();
            MapTinGroupManager obj = new MapTinGroupManager();

            lst = obj.getMapTinGroupLookupByTinName(ProjectType, tin);




            var result = new { TinList = lst };
            return JsonConvert.SerializeObject(result);
        }
        [WebMethod(EnableSession = true)]
        public string GetPatientDetailsByTokens(string text_searched, string account_status, string patient_status, string human_type, string ProjectType, string UserCarrier)
        {
            //if (ClientSession.UserName == string.Empty)
            //{
            //    HttpContext.Current.Response.StatusCode = 999;
            //    HttpContext.Current.Response.Status = "999 Session Expired";
            //    HttpContext.Current.Response.StatusDescription = "frmSessionExpired.aspx";
            //    return "Session Expired";
            //}
            Stopwatch watch = new Stopwatch();
            watch.Start();
            double WS_Time = 0;
            double DB_Time = 0;
            string CurrentKeywordCriteria = text_searched + "~" + account_status + "~" + patient_status + "~" + human_type;
            try
            {
                if (HttpContext.Current.Session["PreviousPatientKeywordCriteria"] != null
                    && HttpContext.Current.Session["PreviousPatientList"] != null
                    && HttpContext.Current.Session["PreviousPatientKeywordCriteria"].ToString().Trim().ToLower() == CurrentKeywordCriteria.ToLower())
                {
                    var lstResult = HttpContext.Current.Session["PreviousPatientList"];
                    watch.Stop();
                    WS_Time = watch.Elapsed.TotalSeconds;
                    string time_taken = "WS_Time : " + (WS_Time - DB_Time).ToString() + "s; DB_Time : " + (DB_Time).ToString() + "s;";
                    var lstFinalResult = new
                    {
                        Matching_Result = lstResult,
                        Time_Taken = time_taken
                    };
                    return JsonConvert.SerializeObject(lstFinalResult);
                }
                else
                {
                    IList<Human_Token> lstHumans = new List<Human_Token>();
                    HumanManager objHumanManager = new HumanManager();
                    lstHumans = objHumanManager.GetHumanFromTokens(text_searched, account_status, patient_status, human_type, out DB_Time, ProjectType, UserCarrier);

                    var lstResult = (from Hum in lstHumans
                                     select new
                                     {
                                         label = Hum.Result.ToUpper(),
                                         value = new
                                         {
                                             HumanId = Hum.Human_ID.ToString(),
                                             Status = Hum.Patient_Status,
                                             Account_Status = Hum.Account_Status
                                         }
                                     }
                                     );

                    watch.Stop();
                    WS_Time = watch.Elapsed.TotalSeconds;
                    string time_taken = "WS_Time : " + (WS_Time - DB_Time).ToString() + "s; DB_Time : " + (DB_Time).ToString() + "s;";
                    if (lstResult.Count() == 0)
                    {
                        var lstFinalResult = new
                        {
                            Result = "No matches found.",
                            Time_Taken = time_taken
                        };
                        return JsonConvert.SerializeObject(lstFinalResult);
                    }
                    else
                    {
                        HttpContext.Current.Session.Add("PreviousPatientKeywordCriteria", CurrentKeywordCriteria);
                        HttpContext.Current.Session.Add("PreviousPatientList", lstResult);
                        var lstFinalResult = new
                        {
                            Matching_Result = lstResult,
                            Time_Taken = time_taken
                        };
                        return JsonConvert.SerializeObject(lstFinalResult);
                    }
                }
            }
            catch (Exception exception)
            {
                var lstFinalResult = new
                {
                    Error = "The following error occurred :" + exception.Message + ". Please contact support."
                };
                return JsonConvert.SerializeObject(lstFinalResult);
            }
        }

        //[WebMethod(EnableSession = true)]
        //public void CreateAuditLogEntry(int HumanID, string startTime)
        //{
        //    if (ClientSession.UserName == string.Empty)
        //    {
        //        HttpContext.Current.Response.StatusCode = 999;
        //        HttpContext.Current.Response.Status = "999 Session Expired";
        //        HttpContext.Current.Response.StatusDescription = "frmSessionExpired.aspx";
        //        return;
        //    }
        //    IList<AuditLog> Savelist = new List<AuditLog>();
        //    AuditLog objauditlog = new AuditLog();

        //    objauditlog.Human_ID = HumanID;
        //    objauditlog.Entity_Name = "Acurus.Capella.Core.DomainObjects.Human";
        //    objauditlog.Transaction_Type = "SELECT";
        //    objauditlog.Transaction_By = ClientSession.UserName;

        //    DateTime utc = Convert.ToDateTime(startTime);
        //    objauditlog.Transaction_Date_And_Time = utc;

        //    objauditlog.Entity_Id = Convert.ToInt32(HumanID);
        //    objauditlog.MAC_Address = "";
        //    objauditlog.Attribute = "Patient";
        //    Savelist.Add(objauditlog);

        //    objauditlog = new AuditLog();

        //    objauditlog.Human_ID = HumanID;
        //    objauditlog.Entity_Name = "Acurus.Capella.Core.DomainObjects.Human_Token";
        //    objauditlog.Transaction_Type = "SELECT";
        //    objauditlog.Transaction_By = ClientSession.UserName;

        //    objauditlog.Transaction_Date_And_Time = utc;

        //    objauditlog.Entity_Id = Convert.ToInt32(HumanID);
        //    objauditlog.MAC_Address = "";
        //    objauditlog.Attribute = "Patient";
        //    Savelist.Add(objauditlog);

        //    AuditLogManager objAuditManager = new AuditLogManager();
        //    objAuditManager.AppendSelectEntryToAuditLog(Savelist, string.Empty);
        //    HttpContext.Current.Session.Remove("PreviousPatientList");
        //    HttpContext.Current.Session.Remove("PreviousPatientKeyword");
        //}
        [WebMethod(EnableSession = true)]
        public string GetCPT(string SCPT, string ProjectType)
        {
            ProcedureCodeLibraryManager objProcedureCodeLibraryMngr = new ProcedureCodeLibraryManager();
            string[] ResultDescpList = objProcedureCodeLibraryMngr.GetProcedureCode(SCPT, ProjectType).ToArray();
            var jsonString = JsonConvert.SerializeObject(ResultDescpList);
            return jsonString;
        }
        [WebMethod(EnableSession = true)]
        public string GetHumanDetails(ulong HumanID, string ProjectType)
        {
            //if (ClientSession.UserName == string.Empty)
            //{
            //    HttpContext.Current.Response.StatusCode = 999;
            //    HttpContext.Current.Response.Status = "999 Session Expired";
            //    HttpContext.Current.Response.StatusDescription = "frmSessionExpired.aspx";
            //    return "Session Expired";
            //}
            HumanManager humanMngr = new HumanManager();
            // Human selectedPatient = humanMngr.GetHumanFromHumanID(HumanID);
            Human selectedPatient = humanMngr.GetHumanFromHumanID(HumanID, ProjectType);
            //PatientInsuredPlanManager InsPlanMngr = new PatientInsuredPlanManager();
            string policy_holder_id = "";//InsPlanMngr.GetPolicyHolderIdFromHumanId(HumanID);
            string return_value = JsonConvert.SerializeObject(new
            {
                HumanDetails = new
                {
                    HumanId = selectedPatient.Id.ToString(),
                    PatientName = selectedPatient.Last_Name + ", " + selectedPatient.First_Name + " " + selectedPatient.MI,
                    PatientDOB = Convert.ToDateTime(selectedPatient.Birth_Date).ToString("dd-MMM-yyyy"),
                    Status = selectedPatient.Patient_Status,
                    PCP = selectedPatient.PCP_Name,
                    HumanType = selectedPatient.Human_Type,
                    PatientGender = selectedPatient.Sex,
                    Aco_Eligible = selectedPatient.ACO_Is_Eligible_Patient,
                    SSN = selectedPatient.SSN,
                    Account_Status = selectedPatient.Account_Status,
                    Home_Phone = selectedPatient.Home_Phone_No,
                    Cell_Phone = selectedPatient.Cell_Phone_Number,
                    Encounter_Provider_ID = selectedPatient.Encounter_Provider_ID,
                    PolicyHolderID = policy_holder_id
                },
                DisplayString = (selectedPatient.Last_Name + "," + selectedPatient.First_Name + " " + selectedPatient.MI
                              + " | DOB: " + selectedPatient.Birth_Date.ToString("dd-MMM-yyyy")
                              + " | " + selectedPatient.Sex
                              + " | ACC#: " + selectedPatient.Id.ToString()
                              + (selectedPatient.Patient_Account_External != string.Empty && selectedPatient.Patient_Account_External != " " ? " | EX.ACC#: " + selectedPatient.Patient_Account_External : "")
                              + (selectedPatient.Medical_Record_Number != string.Empty && selectedPatient.Medical_Record_Number != " " ? " | MR#: " + selectedPatient.Medical_Record_Number : "")
                              + (selectedPatient.Street_Address1 != string.Empty && selectedPatient.City != string.Empty ? " | ADDR: " + selectedPatient.Street_Address1 + " , " + selectedPatient.City + " " + selectedPatient.ZipCode : " | ZipCode: " + selectedPatient.ZipCode)
                              + (selectedPatient.Home_Phone_No != string.Empty ? " | Ph: " + selectedPatient.Home_Phone_No : "")
                              + " | PATIENT TYPE: " + selectedPatient.Human_Type).ToUpper()
            });
            return return_value;
        }
        [WebMethod(EnableSession = true)]
        public string GetCurrentOwner(string CurrentProcess, string ProjectType)
        {
            string jsons = "";
            //if (ClientSession.UserName == string.Empty)
            //{
            //    HttpContext.Current.Response.StatusCode = 999;
            //    HttpContext.Current.Response.Status = "999 Session Expired";
            //    HttpContext.Current.Response.StatusDescription = "frmSessionExpired.aspx";
            //    return "Session Expired";
            //}
            string sCurrentProcess = Convert.ToString(CurrentProcess);
            ProcUserManager Prmgr = new ProcUserManager();
            IList<ProcUser> lstProcess = new List<ProcUser>();
            //lstProcess = Prmgr.GetProcUserList(CurrentProcess);
            lstProcess = Prmgr.GetProcUserList(CurrentProcess, ProjectType);
            var vusername = lstProcess.Select(a => a.User_Name).ToList();
            string json = new JavaScriptSerializer().Serialize(vusername);
            jsons = "{\"CurrentOwner\" :" + json + " }";
            return jsons;
        }
        [WebMethod(EnableSession = true)]
        public string PhysicaianNameList(string sFacilityName, string ProjectType, string ReportType)
        {
            //if (ClientSession.UserName == string.Empty)
            //{
            //    HttpContext.Current.Response.StatusCode = 999;
            //    HttpContext.Current.Response.Status = "999 Session Expired";
            //    HttpContext.Current.Response.StatusDescription = "frmSessionExpired.aspx";
            //    return "Session Expired";
            //}
            PhysicianManager PhysicianMngr = new PhysicianManager();
            //FillPhysicianUser PhyUserList = PhysicianMngr.GetPhysicianandUser(true, sFacilityName);
            if (ReportType == "Office_Manager_Summary_Report")
            {
                IList<User> userlist = new List<User>();
                UserManager usermgr = new UserManager();
                userlist = usermgr.getCurrentProcessList(ProjectType, sFacilityName);
                var result = new { PhysicianList = userlist.Select(h => new { h.user_name }).ToList() };
                return JsonConvert.SerializeObject(result);
            }
            if (ReportType == "outstanding_orders_report")
            {
                FillPhysicianUser PhyUserList = PhysicianMngr.GetPhysicianandUser(true, sFacilityName, ProjectType, ReportType);
                var result = new { PhysicianList = PhyUserList.PhyList };
                return JsonConvert.SerializeObject(result);
            }
            else
            {
                FillPhysicianUser PhyUserList = PhysicianMngr.GetPhysicianandUser(true, sFacilityName, ProjectType, ReportType);
                var result = new { PhysicianList = PhyUserList.PhyList };
                return JsonConvert.SerializeObject(result);
            }

        }
        [WebMethod(EnableSession = true)]
        public string InActivePhysicaianNameList(string sFacilityName, string ProjectType, string ReportType, bool bFacilityBasis)
        {
            PhysicianManager PhysicianMngr = new PhysicianManager();

            FillPhysicianUser PhyUserList = PhysicianMngr.GetInActivePhysicianandUser(bFacilityBasis, sFacilityName, ProjectType, ReportType);
            var result = new { PhysicianList = PhyUserList.PhyList };
            return JsonConvert.SerializeObject(result);

        }

        [WebMethod(EnableSession = true)]
        public string ReportClassification(string sReportName)
        {

            StaticLookupManager StaticLookupMngr = new StaticLookupManager();
            IList<StaticLookup> ClassificationList = new List<StaticLookup>();
            IList<StaticLookup> sessionclassificationList = new List<StaticLookup>();
            if (HttpContext.Current.Session["ReportClassification"] != null)
            {
                sessionclassificationList = ((IList<StaticLookup>)HttpContext.Current.Session["ReportClassification"]);
            }
            if (sReportName == "DCP_Group_Classification_Report")
            {
                ClassificationList = sessionclassificationList.Where(c => c.Value == "GROUP CLASIFICATION").ToList();
            }
            else if (sReportName == "DCP_Patient_Classification_Report")
            {
                ClassificationList = sessionclassificationList.Where(c => c.Value == "SUMMARY REPORT" || c.Value == "SUM_DET REPORT").ToList();
            }

            var result = new { ClassificationList = ClassificationList };
            return JsonConvert.SerializeObject(result);
        }
        //[WebMethod(EnableSession = true)]
        //public string ReportCurrentProcess(string sReportName, string facility, string ProjectType)
        //{
        //    IList<StaticLookup> sessionProcess = new List<StaticLookup>();
        //    if (sReportName == "Icd_Difference_Report" || sReportName == "ICD_DIFFERENCE_ASSESSMENT_VS_SERVICE_PROCEDURE_REPORT" || sReportName == "ICD_DIFFERENCE_SERVICE_PROCEDURE_VS_ASSESSMENT_REPORT" && HttpContext.Current.Session["ICDDIFFERENCE"] != null)
        //    {
        //        sessionProcess = ((IList<StaticLookup>)HttpContext.Current.Session["ICDDIFFERENCE"]);
        //    }
        //    if (sReportName == "Office_Manager_Summary_Report" && HttpContext.Current.Session["OFFICEMANGERSUMMARYREPORT"] != null)
        //    {
        //        sessionProcess = ((IList<StaticLookup>)HttpContext.Current.Session["OFFICEMANGERSUMMARYREPORT"]);
        //    }
        //    if (sReportName == "Appointment_Report" && HttpContext.Current.Session["APPOINTMENTSREPORT"] != null)
        //    {
        //        sessionProcess = ((IList<StaticLookup>)HttpContext.Current.Session["APPOINTMENTSREPORT"]);
        //    }
        //    if (sReportName == "ENCOUNTERREPORT" && HttpContext.Current.Session["ENCOUNTERCURRENTPROCESS"] != null)
        //    {
        //        sessionProcess = ((IList<StaticLookup>)HttpContext.Current.Session["ENCOUNTERCURRENTPROCESS"]);
        //    }
        //    //if (sReportName == "Office_Manager_Summary_Report")
        //    //{
        //    //    IList<User> userlist = new List<User>();
        //    //    UserManager usermgr = new UserManager();
        //    //    userlist = usermgr.getCurrentProcessList(ProjectType, facility);
        //    //    var CurrentOwnerList = userlist.Select(h => new { h.user_name }).ToList();
        //    //}
        //    var result = new { CurrentProcessList = sessionProcess };
        //    return JsonConvert.SerializeObject(result);
        //}
        [WebMethod(EnableSession = true)]
        public string ReportCurrentProcess(string sReportName, string facility, string ProjectType)
        {            
            IList<StaticLookup> sessionProcess = new List<StaticLookup>();
            //if (sReportName == "Icd_Difference_Report" || sReportName == "ICD_DIFFERENCE_ASSESSMENT_VS_SERVICE_PROCEDURE_REPORT" || sReportName == "ICD_DIFFERENCE_SERVICE_PROCEDURE_VS_ASSESSMENT_REPORT" && HttpContext.Current.Session["ICDDIFFERENCE"] != null)
            if (sReportName == "Icd_Difference_Report" || sReportName == "ICD_DIFFERENCE_ASSESSMENT_VS_SERVICE_PROCEDURE_REPORT" || sReportName == "ICD_DIFFERENCE_SERVICE_PROCEDURE_VS_ASSESSMENT_REPORT")
            {
                StaticLookupManager StaticLookupMngr = new StaticLookupManager();
                //sessionProcess = ((IList<StaticLookup>)HttpContext.Current.Session["ICDDIFFERENCE"]);
                sessionProcess = StaticLookupMngr.GetlistStaticLookupByFieldName(ProjectType, "ICD DIFFERENCE");
            }
            //if (sReportName == "Office_Manager_Summary_Report" && HttpContext.Current.Session["OFFICEMANGERSUMMARYREPORT"] != null)
            if (sReportName == "Office_Manager_Summary_Report")
            {
                StaticLookupManager StaticLookupMngr = new StaticLookupManager();
                sessionProcess = StaticLookupMngr.GetlistStaticLookupByFieldName(ProjectType, "OFFICE MANGER SUMMARY REPORT");
                //sessionProcess = ((IList<StaticLookup>)HttpContext.Current.Session["OFFICEMANGERSUMMARYREPORT"]);
            }

            if (sReportName == "Appointment_Report")
            {
                StaticLookupManager StaticLookupMngr = new StaticLookupManager();
                sessionProcess = StaticLookupMngr.GetlistStaticLookupByFieldName(ProjectType, "APPOINTMENTSREPORT");
                //sessionProcess = ((IList<StaticLookup>)HttpContext.Current.Session["APPOINTMENTSREPORT"]);
            }
            if (sReportName == "ENCOUNTERREPORT" || sReportName == "ENCOUNTER_BATCH_REPORT")
            {
                //sessionProcess = ((IList<StaticLookup>)HttpContext.Current.Session["ENCOUNTERCURRENTPROCESS"]);
                StaticLookupManager StaticLookupMngr = new StaticLookupManager();
                sessionProcess = StaticLookupMngr.GetlistStaticLookupByFieldName(ProjectType, "ENCOUNTERCURRENTPROCESS");
            }
           
            var result = new { CurrentProcessList = sessionProcess };
            return JsonConvert.SerializeObject(result);
        }

        [WebMethod(EnableSession = true)]
        public string Reportphysicianpanp(string ProjectType)
        {
            PhysicianManager PhysicianMngr = new PhysicianManager();
            IList<PhysicianLibrary> lstPhysician = new List<PhysicianLibrary>();
            lstPhysician = PhysicianMngr.GetPhysicianpanpList(ProjectType);
            var result = new { PhysicianList = lstPhysician };
            return JsonConvert.SerializeObject(result);
        }
        [WebMethod(EnableSession = true)]
        public string GetLabList(string ProjectType)
        {
            LabManager LabMngr = new LabManager();
            IList<Lab> lstLab = new List<Lab>();
            lstLab = LabMngr.GetLabList("LAB", ProjectType);
            var result = new { LabList = lstLab };
            return JsonConvert.SerializeObject(result);


        }
        [WebMethod(EnableSession = true)]
        public string Gettypeofvisit(string ProjectType)
        {
            PhysicianPOVManager pvMngr = new PhysicianPOVManager();
            IList<PhysicianPOV> lstPOV = new List<PhysicianPOV>();
            lstPOV = pvMngr.GetPhysicianPOV(ProjectType);
            var result = new { LPOV = lstPOV };
            return JsonConvert.SerializeObject(result);


        }
        [WebMethod(EnableSession = true)]
        public string GetcarrierPlan(string ProjectType)
        {
            PhysicianPOVManager pvMngr = new PhysicianPOVManager();
            IList<PhysicianPOV> lstPlanname = new List<PhysicianPOV>();
            IList<PhysicianPOV> lstcarriername = new List<PhysicianPOV>();
            //CAP-2627
            //lstPlanname = pvMngr.GetInsurancePlan(ProjectType);
            lstcarriername = pvMngr.GetCarriername(ProjectType);
            //var result = new { LPlan = lstPlanname, Lcarriername = lstcarriername };
            var result = new { Lcarriername = lstcarriername };
            return JsonConvert.SerializeObject(result);

        }

        [WebMethod]
        public string GetAssignedTo(string chkshowall, string facility, string ProjectType)
        {
            IList<User> userlist = new List<User>();
            UserManager usermgr = new UserManager();
            if (chkshowall == "False" && facility == "0")
                userlist = usermgr.MapPhysicianUserListForFacility("SHOW ALL", ProjectType);
            else if (chkshowall == "False" && facility != "")
                userlist = usermgr.MapPhysicianUserListForFacility(facility, ProjectType);
            else
                userlist = usermgr.MapPhysicianUserListForFacility("SHOW ALL", ProjectType);

            var result = new { AssignedTo = userlist };
            return JsonConvert.SerializeObject(result);
        }
        [WebMethod]
        public string GetEfax(string ProjectType, string efax, string facility)
        {
            //string[] FacilityList;
            string DefaultFacility = string.Empty;
            IList<User> userlist = new List<User>();
            IList<ActivityLog> activitylist = new List<ActivityLog>();
            UserManager usermgr = new UserManager();
            ActivityLogManager mgr = new ActivityLogManager();
            if (efax == "sent")
            {
                DefaultFacility = ConfigurationManager.AppSettings["DefaultFacility"];
                //userlist = usermgr.EfaxUser(DefaultFacility, ProjectType);
                activitylist = mgr.getActivityLog(ProjectType);
                //FacilityList = DefaultFacility.Split('$'); user = userlist, 

                userlist = usermgr.EfaxUser(facility, ProjectType);
            }
            else if (efax == "Received")
            {

            }

            var result = new { Activity = activitylist, blockfaclist = DefaultFacility, user = userlist };
            return JsonConvert.SerializeObject(result);
        }

        [WebMethod]
        public string funEfaxsentby(string ProjectType, string facility)
        {
            IList<User> userlist = new List<User>();
            UserManager usermgr = new UserManager();
            userlist = usermgr.EfaxUser(facility, ProjectType);

            var result = new { user = userlist };
            return JsonConvert.SerializeObject(result);
        }

        [WebMethod(EnableSession = true)]
        public string userNameList(string sFacilityName, string ProjectType)
        {
            IList<User> userlist = new List<User>();
            UserManager usermgr = new UserManager();
            userlist = usermgr.getCurrentProcessList(ProjectType, sFacilityName);
            var CurrentOwnerList = userlist.Select(h => new { h.user_name }).ToList();
            var result = new { CurrentOwnerList = CurrentOwnerList };
            return JsonConvert.SerializeObject(result);
        }
        [WebMethod(EnableSession = true)]
        public string InsertReportLog(string Application, string sReportName, string Username)
        {
            ReportLog(Application, sReportName, Username);
            var result = new { Log = "" };
            return JsonConvert.SerializeObject(result);
        }

        public void ReportLog(string Application, string ReportName, string Username)
        {
            StaticLookupManager objsm = new StaticLookupManager();
            objsm.InsertReportLog(Application, ReportName, Username);
        }
    }
}
