using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Collections;
using System.Web;

//using Telerik.Web;
//using Telerik.Web.UI.Grid;
//using Telerik.Web.UI;
using System.Data;
using Acurus.Capella.Core.DTO;
using Acurus.Capella.Core.DomainObjects;


namespace Acurus.Capella.UI
{

    public class ClientSession
    {
        # region Private Constants

        private const string userPermissionDTO = "ClientUserPermissionDTO";
        private const string userName = "ClientUserName";
        private const string personName = "ClientPersonName";
        private const string userRole = "ClientUserRole";
        private const string facilityName = "ClientFacilityName";
        private const string userCurrentProcess = "ClientUserCurrentProcess";
        private const string userCurrentOwner = "ClientUserCurrentOwner";
        private const string userCurrentList = "ClientUserCurrentList";
        private const string listProcEncounter = "ClientListProcEncounter";
        private const string userPermission = "ClientUserPermission";
        private const string checkUser = "ClientCheckUser";
        private const string defaultNoofDays = "ClientDefaultNoofDays";
        private const string currentObjectType = "ClientCurrentObjectType";
        private const string encryptedPassword = "ClientEncryptedPassword";
        private const string encounterId = "ClientEncounterId";
        private const string physicianId = "ClientPhysicianId";
        private const string humanId = "ClientHumanId";
        private const string fillEncounterandWFObject = "ClientFillEncounterandWFObject";
        private const string patientPaneList = "ClientPatientPaneList";
        private const string rCopiaUserName = "ClientRCopiaUserName";
        private const string is_RCopia_Notification_Required = "ClientIs_RCopia_Notification_Required";
        private const string fillPatientChart = "ClientFillPatientChart";
        private const string selectedencounterid = "ClientSelectedencounterid";
        private const string physicianUserName = "ClientPhysicianUserName";
        private const string electronicCheck = "ClientbElectronicCheck";
        private const string pFSHVerified = "ClientbPFSHVerified";
        private const string bSaveEnabled = "ClientSave";
        private const string templateId = "ClientTemplateId";
        private const string isDirtySocialHistory = "ClientIsDirtySocialHistory";
        public static bool processCheck = false;
        private const string currentPhysicianId = "ClientCurrentPhysicianId";
        private const string sWindowlst = "ClientWindowList";
        private const string selectedfrom = "ClientSelectedFrom";
        private const string sSelectedTab = "ClientSelectedTab";
        private static string lstFacility = "ClientlstFacility";
        private const string _currentAddendumID = "ClientCurrentAddendumId";

//        //Manage problem list
//        private const string selectedAssessmentTreeViewList = "ClientSelectedAssessmentTreeViewList";
//        private const string selectedAssessmentQuestionDTO = "ClientSelectedAssessmentQuestionDTO";
//        private const string frequentlyUsedTreeViewList = "ClientFrequentlyUsedTreeViewList";
//        //End
//>>>>>>> 1.27.4.4

        //Scanning//
//<<<<<<< ClientSession.cs
//        private const string is_Enable = "Clientis_Enable";
//=======
//>>>>>>> 1.27.4.4

//<<<<<<< ClientSession.cs
        private const string _UniversalTime ="ClientUniversalTime";
        private const string _LocalOffSetTime = "ClientLocalOffSetTime";
        private const string _LocalDate = "ClientLocalDate";
        private const string _LocalTime = "ClientLocalTime";

        
     
        private const string _RequiredForms_ReturnList = "RequiredForms_ReturnList";

        //FrmSummaryofCAre
        private const string _Save_Summary = "Save_Summary";
        private const string _Load_Summary_PDF = "Load_Summary_PDF";
        //Added by Srividhya on 11-Oct-2014
        private const string FillChargePosting = "ClientFillChargePosting";
        public static bool bAsyncError = false;
        public const string _PosDescription = "ClientPOSDescription";
        private const string summaryList = "ClientSummaryList";
        private const string _PatientPane = "ClientPatientPane";
        private const string _SavedSession = "ClientSavedSession";
        private const string vitalLimitLookup = "ClientVitalLimitLookup";
        private const string _CDSNotification = "ClientCDSNotification";
        # endregion

//<<<<<<< ClientSession.cs
//        #region Public Methods
//        public static void FlushSession()
//        {
//            for (int i = 0; i < HttpContext.Current.Session.Count; i++)
//            {
//                if (HttpContext.Current.Session.Keys[i].ToString().StartsWith("Client") == false)
//                {
//                    HttpContext.Current.Session[i] = null;
//                    HttpContext.Current.Session.Remove(HttpContext.Current.Session.Keys[i]);
//                }
//            }
//        }
//        #endregion
//=======
        #region Public Methods
        public static void FlushSession()
        {


            
            
            for (int i = 0; i < HttpContext.Current.Session.Count; i++)
            {
                if (HttpContext.Current.Session.Keys[i].ToString().StartsWith("Client") == false)
                {
                    HttpContext.Current.Session[i] = null;
                    HttpContext.Current.Session.Remove(HttpContext.Current.Session.Keys[i]);
                }
            }
        }
        #endregion

//>>>>>>> 1.27.4.4
        # region Public Properties

        public static UserPermissionDTO UserPermissionDTO
        {
            get
            {
                return (UserPermissionDTO)HttpContext.Current.Session[userPermissionDTO] ?? new UserPermissionDTO();
            }

            set
            {
                HttpContext.Current.Session[userPermissionDTO] = value;
            }
        }

        public static IList<StaticLookup> VitalLimitLookup
        {
            get
            {
                return (IList<StaticLookup>)HttpContext.Current.Session[vitalLimitLookup] ?? new List<StaticLookup>();
            }

            set
            {
                HttpContext.Current.Session[vitalLimitLookup] = value;
            }
        }

        public static IList<ClinicalDecisionSupport> CDSNotification
        {
            get
            {
                return (IList<ClinicalDecisionSupport>)HttpContext.Current.Session[_CDSNotification] ?? new List<ClinicalDecisionSupport>();
            }

            set
            {
                HttpContext.Current.Session[_CDSNotification] = value;
            }
        }


        public static FillLogin FacilityLst
        {
            get
            {
                return (FillLogin)HttpContext.Current.Session[lstFacility] ?? new FillLogin();
            }

            set
            {
                HttpContext.Current.Session[lstFacility] = value;
            }
        }

        public static string UserName
        {
            get
            {
                return (string)HttpContext.Current.Session[userName] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[userName] = value;
            }
        }

        public static string PhysicianUserName
        {
            get
            {
                return (string)HttpContext.Current.Session[physicianUserName] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[physicianUserName] = value;
            }
        }

        public static string PersonName
        {
            get
            {
                return (string)HttpContext.Current.Session[personName] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[personName] = value;
            }
        }

        public static string UserRole
        {
            get
            {
                return (string)HttpContext.Current.Session[userRole] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[userRole] = value;
            }
        }

        public static string FacilityName
        {
            get
            {
                return (string)HttpContext.Current.Session[facilityName] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[facilityName] = value;
            }
        }

        public static string UserCurrentProcess
        {
            get
            {
                return (string)HttpContext.Current.Session[userCurrentProcess] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[userCurrentProcess] = value;
            }
        }

        public static string UserCurrentOwner
        {
            get
            {
                return (string)HttpContext.Current.Session[userCurrentOwner] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[userCurrentOwner] = value;
            }
        }

        public static ArrayList UserCurrentList
        {
            get
            {
                return (ArrayList)HttpContext.Current.Session[  userCurrentList] ?? new ArrayList();
            }

            set
            {
                HttpContext.Current.Session[userCurrentList] = value;
            }
        }

      

        public static ArrayList ListProcEncounter
        {
            get
            {
                return (ArrayList)HttpContext.Current.Session[listProcEncounter] ?? new ArrayList();
            }

            set
            {
                HttpContext.Current.Session[listProcEncounter] = value;
            }
        }

        public static string UserPermission
        {
            get
            {
                return (string)HttpContext.Current.Session[userPermission] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[userPermission] = value;
            }
        }

        public static bool CheckUser
        {
            get
            {
                return (bool?)HttpContext.Current.Session[checkUser] ?? false;
            }

            set
            {
                HttpContext.Current.Session[checkUser] = value;
            }
        }

        public static int DefaultNoofDays
        {
            get
            {
                return (int?)HttpContext.Current.Session[defaultNoofDays] ?? 0;
            }

            set
            {
                HttpContext.Current.Session[defaultNoofDays] = value;
            }
        }

        public static string CurrentObjectType
        {
            get
            {
                return (string)HttpContext.Current.Session[currentObjectType] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[currentObjectType] = value;
            }
        }

        public static string EncryptedPassword
        {
            get
            {
                return (string)HttpContext.Current.Session[encryptedPassword] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[encryptedPassword] = value;
            }
        }

        public static ulong EncounterId
        {
            get
            {
                return (ulong?)HttpContext.Current.Session[encounterId] ?? 0;
            }

            set
            {
                HttpContext.Current.Session[encounterId] = value;
            }
        }

        public static ulong Selectedencounterid
        {
            get
            {
                return (ulong?)HttpContext.Current.Session[selectedencounterid] ?? 0;
            }

            set
            {
                HttpContext.Current.Session[selectedencounterid] = value;
            }
        }

        public static string SelectedFrom
        {
            get
            {
                return (string)HttpContext.Current.Session[selectedfrom] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[selectedfrom] = value;
            }
        }



        public static ulong PhysicianId
        {
            get
            {
                return (ulong?)HttpContext.Current.Session[physicianId] ?? 0;
            }

            set
            {
                HttpContext.Current.Session[physicianId] = value;
            }
        }

        public static ulong HumanId
        {
            get
            {
                return (ulong?)HttpContext.Current.Session[humanId] ?? 0;
            }

            set
            {
                HttpContext.Current.Session[humanId] = value;
            }
        }

        //public static FillEncounterandWFObject FillEncounterandWFObject
        //{
        //    get
        //    {
        //        return (FillEncounterandWFObject)HttpContext.Current.Session[fillEncounterandWFObject] ?? new FillEncounterandWFObject();
        //    }

        //    set
        //    {
        //        HttpContext.Current.Session[fillEncounterandWFObject] = value;
        //    }
        //}

        //public static IList<PatientPane> PatientPaneList
        //{
        //    get
        //    {
        //        return (IList<PatientPane>)HttpContext.Current.Session[patientPaneList] ?? new List<PatientPane>();
        //    }

        //    set
        //    {
        //        HttpContext.Current.Session[patientPaneList] = value;
        //    }
        //}

        //public static FillPatientChart FillPatientChart
        //{
        //    get
        //    {
        //        return (FillPatientChart)HttpContext.Current.Session[fillPatientChart] ?? new FillPatientChart();
        //    }

        //    set
        //    {
        //        HttpContext.Current.Session[fillPatientChart] = value;
        //    }
        //}

        public static string RCopiaUserName
        {
            get
            {
                return (string)HttpContext.Current.Session[rCopiaUserName] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[rCopiaUserName] = value;
            }
        }

        public static string Is_RCopia_Notification_Required
        {
            get
            {
                return (string)HttpContext.Current.Session[is_RCopia_Notification_Required] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[is_RCopia_Notification_Required] = value;
            }
        }

        public static bool bElectronicCheck
        {
            get
            {
                return (bool?)HttpContext.Current.Session[electronicCheck] ?? false;
            }

            set
            {
                HttpContext.Current.Session[electronicCheck] = value;
            }
        }

        public static bool bPFSHVerified
        {
            get
            {
                return (bool?)HttpContext.Current.Session[pFSHVerified] ?? false;
            }

            set
            {
                HttpContext.Current.Session[pFSHVerified] = value;
            }
        }


        public static bool bSave
        {
            get
            {
                return (bool?)HttpContext.Current.Session[bSaveEnabled] ?? false;
            }

            set
            {
                HttpContext.Current.Session[bSaveEnabled] = value;
            }
        }

        public static ulong TemplateId
        {
            get
            {
                return (ulong?)HttpContext.Current.Session[templateId] ?? 0;
            }

            set
            {
                HttpContext.Current.Session[templateId] = value;
            }
        }     

        public static bool IsDirtySocialHistory
        {
            get
            {
                return (bool?)HttpContext.Current.Session[isDirtySocialHistory] ?? false;
            }

            set
            {
                HttpContext.Current.Session[isDirtySocialHistory] = value;
            }
        }

        public static string UniversalTime
        {

            get
            {
                return (string)HttpContext.Current.Session[_UniversalTime] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[_UniversalTime] = value;
            }
        }

        public static string LocalOffSetTime
        {
            get
            {
                return (string)HttpContext.Current.Session[_LocalOffSetTime] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[_LocalOffSetTime] = value;
            }
        }

        public static string LocalDate
        {
            get
            {
                return (string)HttpContext.Current.Session[_LocalDate] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[_LocalDate] = value;
            }

        }

       
        public static string LocalTime
        {
            get
            {
                return (string)HttpContext.Current.Session[_LocalTime] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[_LocalTime] = value;
            }
        }        

        //public static IList<OrdersRequiredForms> RequiredForms_ReturnList
        //{
        //    get
        //    {
        //        return (IList<OrdersRequiredForms>)HttpContext.Current.Session[_RequiredForms_ReturnList] ?? new List<OrdersRequiredForms>();
        //    }

        //    set
        //    {
        //        HttpContext.Current.Session[_RequiredForms_ReturnList] = value;
        //    }
        //}

        public static bool Save_Summary
        {
            get
            {
                return (bool?)HttpContext.Current.Session[_Save_Summary] ?? false;
            }

            set
            {
                HttpContext.Current.Session[_Save_Summary] = value;
            }
        }
        public static bool Load_Summary_PDF
        {
            get
            {
                return (bool?)HttpContext.Current.Session[_Load_Summary_PDF] ?? false;
            }

            set
            {
                HttpContext.Current.Session[_Load_Summary_PDF] = value;
            }
        }
        public static ArrayList WindowList
        {
            get
            {
                return (ArrayList)HttpContext.Current.Session[sWindowlst] ?? new ArrayList();
            }

            set
            {
                HttpContext.Current.Session[sWindowlst] = value;
            }
        }

        public static DataTable FillChargePostingDetails
        {
            get
            {
                return (DataTable)HttpContext.Current.Session[FillChargePosting] ?? new DataTable();
            }

            set
            {
                HttpContext.Current.Session[FillChargePosting] = value;
            }
        }

        public static ulong CurrentPhysicianId
        {
            get
            {
                return (ulong?)HttpContext.Current.Session[currentPhysicianId] ?? 0;
            }

            set
            {
                HttpContext.Current.Session[currentPhysicianId] = value;
            }
        }

        public static string SetSelectedTab
        {
            get
            {
                return (string)HttpContext.Current.Session[sSelectedTab] ?? string.Empty;
            }

            set
            {
                HttpContext.Current.Session[sSelectedTab] = value;
            }
        }
            public static string POSDescription
            {
                get
                {
                    return (string)HttpContext.Current.Session[_PosDescription] ?? string.Empty;
                }

                set
                {
                    HttpContext.Current.Session[_PosDescription] = value;
                }
            }
            public static string SummaryList
            {
                get
                {
                    return (string)HttpContext.Current.Session[summaryList] ?? string.Empty;
                }

                set
                {
                    HttpContext.Current.Session[summaryList] = value;
                }
            }
            public static string SavedSession
            {
                get
                {
                    return (string)HttpContext.Current.Session[_SavedSession] ?? string.Empty;
                }

                set
                {
                    HttpContext.Current.Session[_SavedSession] = value;
                }
            }
            public static string PatientPane
            {
                get
                {
                    return (string)HttpContext.Current.Session[_PatientPane] ?? string.Empty;
                }

                set
                {
                    HttpContext.Current.Session[_PatientPane] = value;
                }
            }

            public static ulong currAddendumID
            {
                get
                {
                    return (ulong?)HttpContext.Current.Session[_currentAddendumID] ?? 0;
                }

                set
                {
                    HttpContext.Current.Session[_currentAddendumID] = value;
                }
            }
        # endregion
    }
}
