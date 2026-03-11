using System;
using System.Collections.Generic;
using System.Collections;
using System.Data.Linq;
using System.Text;
using Acurus.Capella.Core.DomainObjects;
using NHibernate;
using Acurus.Capella.Core;
using NHibernate.Criterion;
using MySql.Data.MySqlClient;

namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public partial interface IActivityLogManager : IManagerBase<ActivityLog, ulong>
    {
        IList<ActivityLog> getActivityLog( string sApplication);
    }
    public partial class ActivityLogManager : ManagerBase<ActivityLog, ulong>, IActivityLogManager
    {
        #region Constructors

        public ActivityLogManager()
            : base()
        {

        }
        public ActivityLogManager
            (INHibernateSession session)
            : base(session)
        {

        }
        #endregion

        #region Get Methods


        public IList<ActivityLog> getActivityLog( string sApplication)
        {
            IList<ActivityLog> ActivityLogList = new List<ActivityLog>(); ;
            string connectionString = string.Empty;
            string query = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    query = "select * from activity_log where Fax_Status <>'' group by Fax_Status";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                ActivityLog st = new ActivityLog();
                                st.Fax_Status = Convert.ToString(objReader["Fax_Status"]);

                                ActivityLogList.Add(st);
                            }
                        }
                        catch (Exception e)
                        {
                            throw;
                        }
                    }

                }
            }
            catch (Exception e)
            {
                throw;
            }
            return ActivityLogList;

        }
        #endregion
    }
}
