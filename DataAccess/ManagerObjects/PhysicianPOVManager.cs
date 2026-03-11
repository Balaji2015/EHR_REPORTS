using Acurus.Capella.Core.DomainObjects;
using MySql.Data.MySqlClient;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Acurus.Capella.DataAccess.ManagerObjects
{

    public partial interface IPhysicianPOVManager : IManagerBase<PhysicianPOV, ulong>
    {
        IList<PhysicianPOV> GetPhysicianPOV(string sApplication);
        IList<PhysicianPOV> GetCarriername(string sApplication);
        IList<PhysicianPOV> GetInsurancePlan(string sApplication);

    }

    public partial class PhysicianPOVManager : ManagerBase<PhysicianPOV, ulong>, IPhysicianPOVManager
    {
        #region Constructors

        public PhysicianPOVManager()
            : base()
        {

        }
        public PhysicianPOVManager(INHibernateSession session)
            : base(session)
        {

        }
        #endregion

        #region Get Methods

        public IList<PhysicianPOV> GetPhysicianPOV(string sApplication)
        {

            IList<PhysicianPOV> listPhysicianPOV = new List<PhysicianPOV>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "select Purpose_of_Visit from physician_pov p where p.Legal_Org='"+ sApplication + "'  group by p.purpose_of_visit order by p.purpose_of_visit";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                PhysicianPOV pv = new PhysicianPOV();
                                pv.Purpose_of_Visit = Convert.ToString(objReader["Purpose_of_Visit"]);
                                listPhysicianPOV.Add(pv);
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
            return listPhysicianPOV;
            //IList<PhysicianPOV> listPhysicianPOV = new List<PhysicianPOV>();
            //using (ISession iMySession = NHibernateSessionManager.Instance.CreateISession())
            //{
            //    ISQLQuery sql = iMySession.CreateSQLQuery("select * from physician_pov p  group by p.purpose_of_visit order by p.purpose_of_visit").AddEntity("p", typeof(PhysicianPOV));
            //    listPhysicianPOV = sql.List<PhysicianPOV>();
            //    iMySession.Close();
            //}
            //return listPhysicianPOV;
        }

        public IList<PhysicianPOV> GetCarriername(string sApplication)
        {

            IList<PhysicianPOV> listCarriername = new List<PhysicianPOV>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "select distinct(Carrier_name) as Carrier_name from Carrier order by Carrier_name";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                PhysicianPOV pv = new PhysicianPOV();
                                pv.Carrier_name = Convert.ToString(objReader["Carrier_name"]);
                                listCarriername.Add(pv);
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
            return listCarriername;            
        }

        public IList<PhysicianPOV> GetInsurancePlan(string sApplication)
        {

            IList<PhysicianPOV> listInsurancePlan = new List<PhysicianPOV>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "select distinct(Insurance_plan_name) as Insurance_plan_name from Insurance_Plan order by Insurance_plan_name";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                PhysicianPOV pv = new PhysicianPOV();
                                pv.Insurance_plan_name = Convert.ToString(objReader["Insurance_plan_name"]);
                                listInsurancePlan.Add(pv);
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
            return listInsurancePlan;
        }
        #endregion
    }
}
