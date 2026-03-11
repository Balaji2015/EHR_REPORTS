using Acurus.Capella.Core.DomainObjects;
using MySql.Data.MySqlClient;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public partial interface IMachineTechnicianLibraryManager : IManagerBase<MachineTechnicianLibrary, ulong>
    {
        IList<MachineTechnicianLibrary> getMachineTechnicianLibrary(string sApplication);
    }
    public partial class MachineTechnicianLibraryManager : ManagerBase<MachineTechnicianLibrary, ulong>,IMachineTechnicianLibraryManager
    {
         #region Constructors

        public MachineTechnicianLibraryManager()
            : base()
        {

        }
        public MachineTechnicianLibraryManager
            (INHibernateSession session)
            : base(session)
        {

        }
        #endregion

        #region Get Methods
        public IList<MachineTechnicianLibrary> getMachineTechnicianLibrary(string sApplication)
        {
            IList<MachineTechnicianLibrary> MachineTechnicianList = new List<MachineTechnicianLibrary>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "Select Machine_Name, Machine_Technician_Library_ID , Physician_Library_ID, Status from machine_technician_library group by machine_name";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                MachineTechnicianLibrary mt = new MachineTechnicianLibrary();
                                mt.Id = Convert.ToUInt32(objReader["Machine_Technician_Library_ID"]);
                                mt.Machine_Name = Convert.ToString(objReader["Machine_Name"]);
                                mt.Physician_Library_ID = Convert.ToInt32(objReader["Physician_Library_ID"]);
                                mt.Status = Convert.ToString(objReader["Status"]);
                                MachineTechnicianList.Add(mt);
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
            return MachineTechnicianList;
        }
        #endregion
    }
    //class MachineTechnicianLibraryManager
    //{

    //}
   
}
