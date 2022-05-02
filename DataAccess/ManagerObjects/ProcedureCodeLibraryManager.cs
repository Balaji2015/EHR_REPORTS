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
using MySql.Data.MySqlClient;



namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public partial interface IProcedureCodeLibraryManager : IManagerBase<ProcedureCodeLibrary, long>
    {
        IList<string> GetProcedureCode(string sCPT, string sApplication);
    }

    public partial class ProcedureCodeLibraryManager : ManagerBase<ProcedureCodeLibrary, long>, IProcedureCodeLibraryManager
    {
        #region Constructors

        public ProcedureCodeLibraryManager()
            : base()
        {
        }
        public ProcedureCodeLibraryManager(INHibernateSession session)
            : base(session)
        {
        }

        public IList<string> GetProcedureCode(string sCPT, string sApplication)
        {
            string scpts = sCPT + "%";
            string sQuery = "SELECT Procedure_Code FROM `procedure_code_library` where Procedure_Code like '" + scpts + "' and Is_Active='Y'  ";
            string connectionString = string.Empty;
            IList<string> lstcpt = new List<string>();          
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();

                    using (MySqlCommand cmd = new MySqlCommand(sQuery, con))
                    {
                        cmd.CommandText = sQuery;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                lstcpt.Add(objReader["Procedure_Code"].ToString());                               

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


            return lstcpt;
        }
        #endregion


    }
}
