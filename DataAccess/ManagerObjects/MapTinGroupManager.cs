using Acurus.Capella.Core.DomainObjects;
using MySql.Data.MySqlClient;
using NHibernate;
using NHibernate.Criterion;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Acurus.Capella.DataAccess.ManagerObjects
{   
    public interface IMapTinGroupManager : IManagerBase<Map_Tin_Group, ulong>
    {

        IList<Map_Tin_Group> getMapTinGroupLookupByFieldName(string sApplication, string Physician_ID);
    }
    public partial class MapTinGroupManager : ManagerBase<Map_Tin_Group, ulong>, IMapTinGroupManager
    {
        public MapTinGroupManager()
            : base()
        {

        }
        public MapTinGroupManager(INHibernateSession session)
            : base(session)
        {

        }
        //public IList<Map_Tin_Group> getMapTinGroupLookupByFieldName(string Physician_ID)
        //{

        //    IList<Map_Tin_Group> MapTinGrouplist = new List<Map_Tin_Group>();
        //    using (ISession iMySession = NHibernateSessionManager.Instance.CreateISession())
        //    {
        //        ICriteria criteria = iMySession.CreateCriteria(typeof(Map_Tin_Group)).Add(Expression.Eq("Physician_ID", Physician_ID));
        //        MapTinGrouplist = criteria.List<Map_Tin_Group>();
        //        iMySession.Close();
        //    }
        //    return MapTinGrouplist;
        //}

        public IList<Map_Tin_Group> getMapTinGroupLookupByFieldName(string sApplication, string Physician_ID)
        {
            IList<Map_Tin_Group> MapTinGrouplist = new List<Map_Tin_Group>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    //string query = "select Static_Lookup_Id, Field_Name, Value, Description, Sort_Order, Default_Value, Doc_Type, Doc_Sub_Type from Static_Lookup where field_name in ('EHR REPORTS','APPOINTMENTSREPORT','YEAR','AGE','GENDER','INSURANCES','REPORT CLASIFICATION') order by Sort_Order ";
                    string query = "SELECT  Physician_ID, Tin_ID, Group_ID FROM `map_tin_group` where Physician_ID = " + Physician_ID + " ;";
                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                Map_Tin_Group st = new Map_Tin_Group();
                                st.Physician_ID = Convert.ToString(objReader["Physician_ID"]);
                                st.Tin_ID = Convert.ToString(objReader["Tin_ID"]);
                                st.Group_ID = Convert.ToString(objReader["Group_ID"]);
                                                               
                                MapTinGrouplist.Add(st);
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
            return MapTinGrouplist;
        }

        public IList<Map_Tin_Group> getMapTinGroupLookupByTinName(string sApplication, string Tin)
        {
            IList<Map_Tin_Group> MapTinGrouplist = new List<Map_Tin_Group>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    //string query = "select Static_Lookup_Id, Field_Name, Value, Description, Sort_Order, Default_Value, Doc_Type, Doc_Sub_Type from Static_Lookup where field_name in ('EHR REPORTS','APPOINTMENTSREPORT','YEAR','AGE','GENDER','INSURANCES','REPORT CLASIFICATION') order by Sort_Order ";
                    string query = "SELECT  Physician_ID, Tin_ID, Group_ID FROM `map_tin_group` where Tin_ID = '" + Tin + "' ;";
                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                Map_Tin_Group st = new Map_Tin_Group();
                                st.Physician_ID = Convert.ToString(objReader["Physician_ID"]);
                                st.Tin_ID = Convert.ToString(objReader["Tin_ID"]);
                                st.Group_ID = Convert.ToString(objReader["Group_ID"]);

                                MapTinGrouplist.Add(st);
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
            return MapTinGrouplist;
        }

        public IList<Map_Tin_Group> getMapTinGroupLookupByFacilityName(string sApplication, string facility,string phyid)
        {
            IList<Map_Tin_Group> MapTinGrouplist = new List<Map_Tin_Group>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    //string query = "select Static_Lookup_Id, Field_Name, Value, Description, Sort_Order, Default_Value, Doc_Type, Doc_Sub_Type from Static_Lookup where field_name in ('EHR REPORTS','APPOINTMENTSREPORT','YEAR','AGE','GENDER','INSURANCES','REPORT CLASIFICATION') order by Sort_Order ";
                    string query = "SELECT  Physician_ID, Tin_ID, Group_ID FROM `map_tin_group` where Physician_ID = '" + phyid + "' and Facility_Name='" + facility + "';";
                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                Map_Tin_Group st = new Map_Tin_Group();
                                st.Physician_ID = Convert.ToString(objReader["Physician_ID"]);
                                st.Tin_ID = Convert.ToString(objReader["Tin_ID"]);
                                st.Group_ID = Convert.ToString(objReader["Group_ID"]);

                                MapTinGrouplist.Add(st);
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
            return MapTinGrouplist;
        }
    }
}
