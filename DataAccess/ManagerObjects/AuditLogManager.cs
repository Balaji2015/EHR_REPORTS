using System;
using System.Collections;
using System.Collections.Generic;
using Acurus.Capella.Core.DomainObjects;
using Acurus.Capella.Core.DTO;
using NHibernate;
using NHibernate.Criterion;
using System.Data;
using System.Data.Linq;
using Acurus.Capella.Core;



namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public partial interface IAuditLogManager : IManagerBase<AuditLog, long>
    {
        //void AppendSelectEntryToAuditLog(IList<AuditLog> AuditLogList, string MACAddress);
    }

    public partial class AuditLogManager : ManagerBase<AuditLog, long>, IAuditLogManager
    {
        #region Constructors

        public AuditLogManager()
            : base()
        {
        }
        public AuditLogManager(INHibernateSession session)
            : base(session)
        {
        }

        //public void AppendSelectEntryToAuditLog(IList<AuditLog> AuditLogList, string MACAddress)
        //{
        //    string[] table_names = AuditLogList.Select(item => item.Entity_Name.Split('.').Last()).ToArray<string>();
        //    if (table_names != null && table_names.Count() > 0)
        //    {
        //        MasterTableListManager mastertablemanager = new MasterTableListManager();
        //        IList<MasterTableList> masterlist = mastertablemanager.GetAuditTrailTableListByTableNames(table_names);
        //        IList<AuditLog> updateList = null;
        //        IList<AuditLog> deleteList = null;
        //        if (masterlist.Count > 0)
        //        {
        //            for (int i = 0; i < masterlist.Count; i++)
        //            {
        //                //  SaveUpdateDeleteWithTransaction(ref AuditLogList, null, null, MACAddress);
        //                SaveUpdateDelete_DBAndXML_WithTransaction(ref AuditLogList, ref updateList, deleteList, MACAddress, false, false, Convert.ToUInt32(AuditLogList[0].Human_ID), string.Empty);
        //                return;
        //            }
        //        }
        //    }
        //}
        #endregion


    }
}
