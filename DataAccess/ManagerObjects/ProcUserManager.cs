using System;
using System.Collections.Generic;
using System.Collections;
using System.Data.Linq;
using System.Text;
using Acurus.Capella.Core.DomainObjects;
using NHibernate;
using Acurus.Capella.Core;
using Acurus.Capella.Core.DTO;
using NHibernate.Criterion;
using MySql.Data.MySqlClient;

namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public interface IProcUserManager : IManagerBase<ProcUser, ulong>
    {
      
        IList<ProcUser> GetProcUserList(string sProcessName);
        IList<ProcUser> GetProcUserList(string sProcessName, string sApplication);
    }

    public partial class ProcUserManager : ManagerBase<ProcUser, ulong>, IProcUserManager
    {
        #region Constructors

        public ProcUserManager()
            : base()
        {

        }
        public ProcUserManager
            (INHibernateSession session)
            : base(session)
        {

        }

      
      
        public IList<ProcUser> GetProcUserList(string sProcessName)
        {
            //ISession iMySession = NHibernateSessionManager.Instance.CreateISession();
            IList<ProcUser> UserList = new List<ProcUser>();
            using (ISession iMySession = NHibernateSessionManager.Instance.CreateISession())
            {
                ICriteria crit = iMySession.CreateCriteria(typeof(ProcUser)).Add(Expression.Eq("Process_Name", sProcessName)).AddOrder(Order.Asc("User_Name"));
                UserList = crit.List<ProcUser>();
                iMySession.Close();
            }
            return UserList;
        }
        public IList<ProcUser> GetProcUserList(string sProcessName, string sApplication)
        {
            IList<ProcUser> UserList = new List<ProcUser>();
            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "SELECT Process_User_ID, Process_Name, User_Name, Status, Created_By, Created_Date_And_Time, Modified_By, Modified_Date_And_Time, Version FROM `process_user` where Process_Name ='" + sProcessName + "'  ";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                ProcUser pu = new ProcUser();
                                pu.Process_Name = Convert.ToString(objReader["Process_Name"]);
                                pu.User_Name = Convert.ToString(objReader["User_Name"]);
                                pu.Status = Convert.ToString(objReader["Status"]);
                                pu.Created_By = Convert.ToString(objReader["Created_By"]);
                                pu.Created_Date_And_Time = Convert.ToDateTime(objReader["Created_Date_And_Time"]);
                                pu.Modified_By = Convert.ToString(objReader["Modified_By"]);
                                pu.Modified_Date_And_Time = Convert.ToDateTime(objReader["Modified_Date_And_Time"]);
                                pu.Version = Convert.ToInt32(objReader["Version"]);                              

                                UserList.Add(pu);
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
            return UserList;
        }
        #endregion



    }
}
