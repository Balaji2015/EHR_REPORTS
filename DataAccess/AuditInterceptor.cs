using System;
using System.Collections;
using System.Text;
using NHibernate;
using NHibernate.Type;
using Acurus.Capella.Core;
//using Acurus.Capella.Core.DomainObjects;
//using Acurus.Capella.DataAccess.ManagerObjects;
using System.Collections.Generic;


//Added by Selvaraman - for AuditTrail
namespace Acurus.Capella.DataAccess
{
    public partial class AuditInterceptor : EmptyInterceptor
    {
        //private string tranType_Insert = "INSERT";
        //private string tranType_Update = "UPDATE";
        //private string tranType_Delete = "DELETE";

        //AuditLogManager auditLogManager = new AuditLogManager();

        // Invoked on Deleting an Entity
        public override void OnDelete(object entity, object id, object[] state, string[] propertyNames, IType[] types)
        {
            ////IList<AuditLog> AuditLogList = new List<AuditLog>();
            //Page page = new Page();
            //if (NHibernateSessionUtility.Instance.AuditTrailTableList == null)
            //{
            //    return;
            //}

            //if (NHibernateSessionUtility.Instance.AuditTrailTableList.Contains(entity.ToString()) == true
            //    && entity.ToString() != "Acurus.Capella.Core.DomainObjects.WFObject" && entity.ToString() != "Acurus.Capella.Core.DomainObjects.Documents")
            ////if (NHibernateSessionUtility.Instance.bAuditTrailOn == true)
            //{
            //    DateTime dtAuditDelete = System.TimeZoneInfo.ConvertTimeToUtc(DateTime.Now);
            //    if (page.Session["UTCAuditDelete"] != null)
            //    {
            //        dtAuditDelete = (DateTime)page.Session["UTCAuditDelete"];
            //        page.Session.Remove("UTCAuditDelete");
            //    }
            //    MasterTableListManager mastertableMngr = new MasterTableListManager();
            //    string Deleted_Attribute = mastertableMngr.GetDeletedAttribute(entity.ToString());
            //    AuditLog audit = new AuditLog();
            //    audit.Entity_Name = entity.ToString();
            //    audit.Entity_Id = Convert.ToInt32(id);
            //    int iIndexName;
            //    string Transaction_by = string.Empty;
            //    try
            //    {
            //        iIndexName = Array.IndexOf(propertyNames, "Modified_By");
            //        Transaction_by = state[iIndexName].ToString();

            //        if (Transaction_by == "")
            //        {
            //            iIndexName = Array.IndexOf(propertyNames, "Created_By");
            //            Transaction_by = state[iIndexName].ToString();
            //        }
            //        audit.Transaction_By = Transaction_by;
            //    }
            //    catch
            //    {
            //        //throw new Exception("Cannot identify Modified_By for Audit Trail");
            //    }

            //    audit.Transaction_Date_And_Time = dtAuditDelete;
            //    audit.Transaction_Type = tranType_Delete;
            //    audit.MAC_Address = NHibernateSessionUtility.Instance.MACAddress;
            //    if (Deleted_Attribute != string.Empty)
            //    {
            //        int index = Array.IndexOf(propertyNames, Deleted_Attribute);
            //        audit.Attribute = propertyNames[index];
            //        audit.Old_Value = state[index].ToString();
            //    }
            //    else
            //    {
            //        audit.Attribute = "";
            //        audit.Old_Value = "";
            //    }
            //    audit.New_Value = "";
            //    try
            //    {
            //        int iIndexID = Array.IndexOf(propertyNames, "Human_ID");
            //        audit.Human_ID = Convert.ToInt32(state[iIndexID]);
            //    }
            //    catch
            //    {
            //        //throw new Exception("Cannot identify Human_ID for Audit Trail");
            //    }

            //    NHibernateSessionUtility.Instance.MyAuditLogList.Add(audit);
            //AuditLogList.Add(audit);


            //auditLogManager.AppendToAuditLog(AuditLogList, NHibernateSessionUtility.Instance.MACAddress);
            //}
        }

        // Invoked on Updating an Entity
        //public override bool OnFlushDirty(object entity, object id, object[] currentState, object[] previousState, string[] propertyNames, IType[] types)
        //{
        //    //IList<AuditLog> AuditLogList = new List<AuditLog>();

        //    if (NHibernateSessionUtility.Instance.AuditTrailTableList == null)
        //    {
        //        return true;
        //    }
        //    if (NHibernateSessionUtility.Instance.AuditTrailTableList.Contains(entity.ToString()) == true)
        //    //if (NHibernateSessionUtility.Instance.bAuditTrailOn == true)
        //    {
        //        AuditLog audit = new AuditLog();
        //        audit.Entity_Name = entity.ToString();
        //        audit.Entity_Id = Convert.ToInt32(id);
        //        try
        //        {
        //            int iIndexName = Array.IndexOf(propertyNames, "Modified_By");
        //            audit.Transaction_By = currentState[iIndexName].ToString();
        //        }
        //        catch
        //        {
        //            //throw new Exception("Cannot identify Modified_By for Audit Trail");
        //        }
        //        audit.Transaction_Date_And_Time = System.TimeZoneInfo.ConvertTimeToUtc(DateTime.Now);
        //        audit.Transaction_Type = tranType_Update;
        //        audit.MAC_Address = NHibernateSessionUtility.Instance.MACAddress;

        //        try
        //        {
        //            int iIndexID = Array.IndexOf(propertyNames, "Human_ID");
        //            audit.Human_ID = Convert.ToInt32(currentState[iIndexID]);
        //        }
        //        catch
        //        {
        //            //throw new Exception("Cannot identify Human_ID for Audit Trail");
        //        }
        //        NHibernateSessionUtility.Instance.MyAuditLogList.Add(audit);
        //        //AuditLogList.Add(audit);


        //        //auditLogManager.AppendToAuditLog(AuditLogList, NHibernateSessionUtility.Instance.MACAddress);
        //        return true;
        //    }
        //    else
        //    {
        //        return false;
        //    }
        //}

        // Invoked on Inserting an Entity
        //public override bool OnSave(object entity, object id, object[] state, string[] propertyNames, IType[] types)
        //{
        //    //IList<AuditLog> AuditLogList = new List<AuditLog>();

        //    if (NHibernateSessionUtility.Instance.AuditTrailTableList == null)
        //    {
        //        return true;
        //    }

        //    if (NHibernateSessionUtility.Instance.AuditTrailTableList.Contains(entity.ToString()) == true)
        //    //if (NHibernateSessionUtility.Instance.bAuditTrailOn == true)
        //    {

        //        AuditLog audit = new AuditLog();
        //        audit.Entity_Name = entity.ToString();
        //        audit.Entity_Id = Convert.ToInt32(id);
        //        try
        //        {
        //            int iIndexName = Array.IndexOf(propertyNames, "Created_By");
        //            audit.Transaction_By = state[iIndexName].ToString();
        //        }
        //        catch
        //        {
        //            //throw new Exception("Cannot identify Created_By for Audit Trail");
        //        }
        //        audit.Transaction_Date_And_Time = System.TimeZoneInfo.ConvertTimeToUtc(DateTime.Now);
        //        try
        //        {
        //            int iIndexID = Array.IndexOf(propertyNames, "Human_ID");
        //            audit.Human_ID = Convert.ToInt32(state[iIndexID]);
        //        }
        //        catch
        //        {
        //            //throw new Exception("Cannot identify Human_ID for Audit Trail");
        //        }

        //        audit.Transaction_Type = tranType_Insert;
        //        audit.MAC_Address = NHibernateSessionUtility.Instance.MACAddress;

        //        NHibernateSessionUtility.Instance.MyAuditLogList.Add(audit);
        //        //AuditLogList.Add(audit);


        //        //auditLogManager.AppendToAuditLog(AuditLogList, NHibernateSessionUtility.Instance.MACAddress);

        //        return true;
        //    }
        //    else
        //    {
        //        return false;
        //    }
        //}

        public virtual void PostFlush(System.Collections.ICollection c)
        {
            int i = 0;
        }
    }
}

#region OldCode
//using System;
//using System.Collections;
//using System.Linq;
//using System.Text;
//using NHibernate;
//using NHibernate.Type;
//using Acurus.Capella.Core;
//using Acurus.Capella.Core.DomainObjects;
//using Acurus.Capella.DataAccess.ManagerObjects;
//using System.Collections.Generic;

////Added by Selvaraman - for AuditTrail
//namespace Acurus.Capella.DataAccess
//{
//    public partial class AuditInterceptor : EmptyInterceptor
//    {
//        private string tranType_Insert = "INSERT";
//        private string tranType_Update = "UPDATE";
//        private string tranType_Delete = "DELETE";

//        AuditLogManager auditLogManager = new AuditLogManager();

//        // Invoked on Deleting an Entity
//        public override void OnDelete(object entity, object id, object[] state, string[] propertyNames, IType[] types)
//        {
//            IList<AuditLog> AuditLogList = new List<AuditLog>();

//            if (NHibernateSessionUtility.Instance.AuditTrailTableList == null)
//            {
//                return;
//            }

//            if (NHibernateSessionUtility.Instance.AuditTrailTableList.Contains(entity.ToString()) == true)
//            //if (NHibernateSessionUtility.Instance.bAuditTrailOn == true)
//            {
//                if (propertyNames.Length > 0)
//                {
//                    for (int i = 0; i < propertyNames.Length; i++)
//                    {
//                        AuditLog audit = new AuditLog();
//                        audit.Entity_Name = entity.ToString();
//                        audit.Entity_Attribute = propertyNames[i];
//                        audit.Entity_Id = Convert.ToInt32(id);
//                        try
//                        {
//                            int iIndexName = Array.IndexOf(propertyNames, "Modified_By");
//                            audit.Transaction_By = state[iIndexName].ToString();
//                        }
//                        catch
//                        {
//                            throw new Exception("Cannot identify Modified_By for Audit Trail");
//                        }
//                        audit.Transaction_Date_And_Time = System.TimeZoneInfo.ConvertTimeToUtc(DateTime.Now);
//                        audit.Transaction_Type = tranType_Delete;
//                        if (state[i] != null)
//                        {
//                            audit.Old_Value = state[i].ToString();
//                        }
//                        else
//                        {
//                            audit.Old_Value = "";
//                        }
//                        audit.New_Value = string.Empty;
//                        audit.MAC_Address = NHibernateSessionUtility.Instance.MACAddress;

//                        try
//                        {
//                            int iIndexID = Array.IndexOf(propertyNames, "Human_ID");
//                            audit.Human_ID = Convert.ToInt32(state[iIndexID]);
//                        }
//                        catch
//                        {
//                            //throw new Exception("Cannot identify Human_ID for Audit Trail");
//                        }

//                        AuditLogList.Add(audit);
//                    }
//                    auditLogManager.AppendToAuditLog(AuditLogList, NHibernateSessionUtility.Instance.MACAddress);
//                }
//            }
//        }

//        // Invoked on Updating an Entity
//        public override bool OnFlushDirty(object entity, object id, object[] currentState, object[] previousState, string[] propertyNames, IType[] types)
//        {
//            if (NHibernateSessionUtility.Instance.AuditTrailTableList == null)
//            {
//                return true;
//            }

//            IList<AuditLog> AuditLogList = new List<AuditLog>();

//            if (NHibernateSessionUtility.Instance.AuditTrailTableList.Contains(entity.ToString()) == true)
//            //if (NHibernateSessionUtility.Instance.bAuditTrailOn == true)
//            {
//                if (propertyNames.Length > 0)
//                {
//                    for (int i = 0; i < propertyNames.Length; i++)
//                    {
//                        AuditLog audit = new AuditLog();
//                        audit.Entity_Name = entity.ToString();
//                        audit.Entity_Attribute = propertyNames[i];
//                        audit.Entity_Id = Convert.ToInt32(id);
//                        try
//                        {
//                            int iIndexName = Array.IndexOf(propertyNames, "Modified_By");
//                            audit.Transaction_By = currentState[iIndexName].ToString();
//                        }
//                        catch
//                        {
//                            throw new Exception("Cannot identify Modified_By for Audit Trail");
//                        }
//                        audit.Transaction_Date_And_Time = System.TimeZoneInfo.ConvertTimeToUtc(DateTime.Now);
//                        audit.Transaction_Type = tranType_Update;
//                        if (currentState != null && currentState[i] != null)
//                        {
//                            audit.New_Value = currentState[i].ToString();
//                        }
//                        else
//                        {
//                            audit.New_Value = "";
//                        }
//                        if (previousState != null && previousState[i] != null)
//                        {
//                            audit.Old_Value = previousState[i].ToString();
//                        }
//                        else
//                        {
//                            audit.Old_Value = "";
//                        }
//                        audit.MAC_Address = NHibernateSessionUtility.Instance.MACAddress;

//                        try
//                        {
//                            int iIndexID = Array.IndexOf(propertyNames, "Human_ID");
//                            audit.Human_ID = Convert.ToInt32(currentState[iIndexID]);
//                        }
//                        catch
//                        {
//                            //throw new Exception("Cannot identify Human_ID for Audit Trail");
//                        }
//                        AuditLogList.Add(audit);
//                    }
//                    auditLogManager.AppendToAuditLog(AuditLogList, NHibernateSessionUtility.Instance.MACAddress);
//                }
//                else
//                {
//                    return false;
//                }
//                return true;
//            }
//            else
//            {
//                return false;
//            }
//        }

//        // Invoked on Inserting an Entity
//        public override bool OnSave(object entity, object id, object[] state, string[] propertyNames, IType[] types)
//        {
//            if (NHibernateSessionUtility.Instance.AuditTrailTableList == null)
//            {
//                return true;
//            }

//            IList<AuditLog> AuditLogList = new List<AuditLog>();

//            if (NHibernateSessionUtility.Instance.AuditTrailTableList.Contains(entity.ToString()) == true)
//            //if (NHibernateSessionUtility.Instance.bAuditTrailOn == true)
//            {
//                if (propertyNames.Length > 0)
//                {
//                    for (int i = 0; i < propertyNames.Length; i++)
//                    {
//                        AuditLog audit = new AuditLog();
//                        audit.Entity_Name = entity.ToString();
//                        audit.Entity_Attribute = propertyNames[i];
//                        audit.Entity_Id = Convert.ToInt32(id);
//                        try
//                        {
//                            int iIndexName = Array.IndexOf(propertyNames, "Created_By");
//                            audit.Transaction_By = state[iIndexName].ToString();
//                        }
//                        catch
//                        {
//                            throw new Exception("Cannot identify Created_By for Audit Trail");
//                        }
//                        audit.Transaction_Date_And_Time = System.TimeZoneInfo.ConvertTimeToUtc(DateTime.Now);
//                        if (state[i] != null)
//                        {
//                            audit.New_Value = state[i].ToString();
//                        }
//                        else
//                        {
//                            audit.New_Value = "";
//                        }
//                        try
//                        {
//                            int iIndexID = Array.IndexOf(propertyNames, "Human_ID");
//                            audit.Human_ID = Convert.ToInt32(state[iIndexID]);
//                        }
//                        catch
//                        {
//                            //throw new Exception("Cannot identify Human_ID for Audit Trail");
//                        }

//                        audit.Transaction_Type = tranType_Insert;
//                        audit.MAC_Address = NHibernateSessionUtility.Instance.MACAddress;

//                        AuditLogList.Add(audit);
//                    }
//                    auditLogManager.AppendToAuditLog(AuditLogList, NHibernateSessionUtility.Instance.MACAddress);
//                }
//                else
//                {
//                    return false;
//                }

//                return true;
//            }
//            else
//            {
//                return false;
//            }
//        }
//    }
//}
#endregion
