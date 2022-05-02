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
    public interface ILabManager : IManagerBase<Lab, ulong>
    {

        IList<Lab> GetLabList(string slabtype, string sApplication);
    }

    public partial class LabManager : ManagerBase<Lab, ulong>, ILabManager
    {
        #region Constructors

        public LabManager()
            : base()
        {

        }
        public LabManager
            (INHibernateSession session)
            : base(session)
        {

        }

        public IList<Lab> GetLabList(string slabtype, string sApplication)
        {
            IList<Lab> LabList = new List<Lab>();
            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "SELECT Lab_ID, Lab_Name, Lab_Type, Created_By, Created_Date_And_Time, Modified_By, Modified_Date_And_Time, Sort_Order, Category FROM `lab` where lab_type ='" + slabtype + "' order by Sort_Order ";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                Lab La = new Lab();
                                La.Id = Convert.ToString(objReader["Lab_ID"]);
                                La.Lab_Name = Convert.ToString(objReader["Lab_Name"]);
                                La.Lab_Type = Convert.ToString(objReader["Lab_Type"]);
                                La.Created_By = Convert.ToString(objReader["Created_By"]);
                                La.Created_Date_And_Time = Convert.ToDateTime(objReader["Created_Date_And_Time"]);
                                La.Modified_By = Convert.ToString(objReader["Modified_By"]);
                                La.Modified_Date_And_Time = Convert.ToDateTime(objReader["Modified_Date_And_Time"]);
                                La.Sort_Order = Convert.ToInt32(objReader["Sort_Order"]);
                                La.Category = Convert.ToString(objReader["Category"]);

                                LabList.Add(La);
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
            return LabList;
        }
        #endregion



    }
}
