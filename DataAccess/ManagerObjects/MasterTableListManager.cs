using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Text;
using Acurus.Capella.Core.DomainObjects;
using NHibernate;
using NHibernate.Criterion;
using Acurus.Capella.Core.DTO;
using System.Collections;


namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public partial interface IMasterTableListManager : IManagerBase<MasterTableList, ulong>
    {
        IList<MasterTableList> GetAuditTrailTableListByTableNames(string[] table_names);
        
    }
    public partial class MasterTableListManager : ManagerBase<MasterTableList,ulong>,IMasterTableListManager
    {
        #region Constructors

        public MasterTableListManager()
            : base()
        {

        }
        public MasterTableListManager(INHibernateSession session)
            : base(session)
        {

        }
        #endregion

        # region userDefinedMethods

       
       
        public IList<MasterTableList> GetAuditTrailTableListByTableNames(string[] table_names)
        {
            IList<MasterTableList> masterList = new List<MasterTableList>();
            using (ISession iMySession = NHibernateSessionManager.Instance.CreateISession())
            {
                ICriteria crt = iMySession.CreateCriteria(typeof(MasterTableList)).Add(Expression.Eq("Is_Audit_Trail", "Y")).Add(Expression.In("Table_Name", table_names));
                masterList = crt.List<MasterTableList>();
                iMySession.Close();
            }
            return masterList;
        }

       


        #endregion
    }
}
