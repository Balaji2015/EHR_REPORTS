using System;
using System.Collections;
using System.Collections.Generic;
using System.Text;
using NHibernate;
using Acurus.Capella.Core;

//Added by Selvaraman - for AuditTrail
namespace Acurus.Capella.DataAccess
{
    public class NHibernateSessionUtility
    {
        // Singleton instance
        private static NHibernateSessionUtility _instance;
        public ISession MySession = null;
        public string MACAddress = string.Empty;
        public Hashtable AuditTrailTableList = null;
        //public IList<AuditLog> MyAuditLogList = new List<AuditLog>();

        private NHibernateSessionUtility()
        {
        }
        
        public void FillInstance()
        {
            ////Handeled through trigger -jisha
            ////Fill AuditTrailList
            //AuditTrailTableList = new Hashtable();
            //MasterTableListManager masterMngr = new MasterTableListManager();
            //IList<MasterTableList> MasterList = new List<MasterTableList>();
            //MasterList = masterMngr.GetAuditTrailTableList();

            //for (int i = 0; i < MasterList.Count; i++)
            //{
            //    AuditTrailTableList.Add(MasterList[i].Domain_Object_Name, "AuditTrail");
            //}
        }

        public static NHibernateSessionUtility Instance
        {
            get
            {
                if (_instance == null)
                {
                    _instance = new NHibernateSessionUtility();

                    _instance.FillInstance();
                }

                return _instance;
            }
        }
    }
}








//################Old Code######################### Till 22-Feb-2011
//using System;
//using System.Collections;
//using System.Collections.Generic;
//using System.Linq;
//using System.Text;
//using NHibernate;
//using Acurus.Capella.Core.DomainObjects;
//using Acurus.Capella.DataAccess.ManagerObjects;

////Added by Selvaraman - for AuditTrail
//namespace Acurus.Capella.DataAccess
//{
//    public static class NHibernateSessionUtility
//    {
//      public static ISession MySession = null;
//      public static string MACAddress = string.Empty;
//      //public static Boolean bAuditTrailOn = false;
//      public static Hashtable AuditTrailTableList = null;

//      public static void CheckAuditTrailTableOrNot(string DomainObjName)
//      {
//          if (AuditTrailTableList == null)
//          {
//              AuditTrailTableList = new Hashtable();
//              MasterTableListManager masterMngr = new MasterTableListManager();
//              masterMngr.GetByDomainName();
//          }

//          //if (AuditTrailTableList.Contains(DomainObjName)==true)
//          //{
//          //    bAuditTrailOn=true;
//          //}
//          //else
//          //{
//          //    bAuditTrailOn=false;
//          //}
//      }
//    }
//}

