using System.Collections.Generic;
using Acurus.Capella.Core.DomainObjects;
using NHibernate;
using NHibernate.Criterion;
using System.Collections;
using System;
using MySql.Data.MySqlClient;

namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public interface IStaticLookupManager : IManagerBase<StaticLookup, ulong>
    {
        IList<StaticLookup> getStaticLookupByFieldName(string Field_Name, string sOrder);
        //IList<StaticLookup> getStaticLookupByFieldName(string Field_Name);
        IList<StaticLookup> getStaticLookupByFieldName(string sApplication);
        IList<StaticLookup> getUserLookupByFieldName(string sApplication, string Username);
        IList<StaticLookup> GetlistStaticLookupByFieldName(string sApplication, string FieldName);
        void InsertReportLog(string Application, string ReportName, string Username);
    }
    public partial class StaticLookupManager : ManagerBase<StaticLookup, ulong>, IStaticLookupManager
    {
        public StaticLookupManager()
            : base()
        {

        }
        public StaticLookupManager(INHibernateSession session)
            : base(session)
        {

        }

        public IList<StaticLookup> getStaticLookupByFieldName(string Field_Name, string sOrder)
        {
            
            IList<StaticLookup> staticList = new List<StaticLookup>();
            using (ISession iMySession = NHibernateSessionManager.Instance.CreateISession())
            {
                ICriteria criteria = iMySession.CreateCriteria(typeof(StaticLookup)).Add(Expression.Eq("Field_Name", Field_Name.ToUpper())).AddOrder(Order.Asc(sOrder));

                staticList = criteria.List<StaticLookup>();
                iMySession.Close();
            }
            return staticList;
        }

        //public IList<StaticLookup> getStaticLookupByFieldName(string Field_Name)
        //{
        //    //ISession iMySession = NHibernateSessionManager.Instance.CreateISession();
        //    IList<StaticLookup> staticList = new List<StaticLookup>();
        //    using (ISession iMySession = NHibernateSessionManager.Instance.CreateISession())
        //    {
        //        ICriteria criteria = iMySession.CreateCriteria(typeof(StaticLookup)).Add(Expression.Eq("Field_Name", Field_Name.ToUpper()));

        //        staticList = criteria.List<StaticLookup>();
        //        iMySession.Close();
        //    }
        //    return staticList;
        //}
        public IList<StaticLookup> GetlistStaticLookupByFieldName(string sApplication,string FieldName)
        {
            IList<StaticLookup> staticList = new List<StaticLookup>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();                   
                    string query = "select Static_Lookup_Id, Field_Name, Value, Description, Sort_Order, Default_Value, Doc_Type, Doc_Sub_Type from Static_Lookup where field_name = '" + FieldName + "' order by Sort_Order ";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                StaticLookup st = new StaticLookup();
                                st.Field_Name = Convert.ToString(objReader["Field_Name"]);
                                st.Value = Convert.ToString(objReader["Value"]);
                                st.Description = Convert.ToString(objReader["Description"]);
                                staticList.Add(st);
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
            return staticList;
        }
        public IList<StaticLookup> getStaticLookupByFieldName(string sApplication)
        {
            IList<StaticLookup> staticList = new List<StaticLookup>();
                
            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string proj = "EHR REPORTS-" + sApplication;
                    string RWT = "USER-ACCESS-" + sApplication;
                    string query = "select Static_Lookup_Id, Field_Name, Value, Description, Sort_Order, Default_Value, Doc_Type, Doc_Sub_Type from Static_Lookup where field_name in ('"+ proj + "','APPOINTMENTSREPORT','YEAR','AGE','GENDER','INSURANCES','REPORT CLASIFICATION','TIN','OFFICE MANGER SUMMARY REPORT','ICD DIFFERENCE','MACRA_MEASURES','ELIGIBILITY_VERIFICATION_PAYER','" + RWT + "','ENCOUNTERCURRENTPROCESS') order by Sort_Order ";
                   
                        using (MySqlCommand cmd = new MySqlCommand(query, con))
                        {
                            cmd.CommandText = query;
                            cmd.CommandType = System.Data.CommandType.Text;
                            try
                            {
                                MySqlDataReader objReader = cmd.ExecuteReader();
                                while (objReader.Read())
                                {
                                    StaticLookup st = new StaticLookup();
                                    st.Field_Name = Convert.ToString(objReader["Field_Name"]);
                                    st.Value = Convert.ToString(objReader["Value"]);
                                    st.Description = Convert.ToString(objReader["Description"]);
                                    staticList.Add(st);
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
            return staticList;
        }
        public IList<StaticLookup> getUserLookupByFieldName(string sApplication,string Username)
        {
            IList<StaticLookup> staticList = new List<StaticLookup>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "select Field_Name, Value, Description,User_name from user_lookup where User_name='"+ Username + "' and field_name = 'EHR REPORTS' order by Sort_Order ";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                StaticLookup st = new StaticLookup();
                                st.Field_Name = Convert.ToString(objReader["Field_Name"]);
                                st.Value = Convert.ToString(objReader["Value"]);
                                st.Description = Convert.ToString(objReader["Description"]);
                                staticList.Add(st);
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
            return staticList;
        }
        public void InsertReportLog(string Application, string ReportName, string Username)
        {
            string sConnectionString = string.Empty;
            sConnectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_DOM_" + Application.ToUpper()].ConnectionString;
            var builder = new MySqlConnectionStringBuilder(sConnectionString);

            try
            {
                using (MySqlConnection DBConnection = new MySqlConnection(builder.ConnectionString))
                {
                    DBConnection.Open();
                    using (MySqlTransaction DBTransaction = DBConnection.BeginTransaction())
                    {
                        string sQuery = "insert into report_log (Report_Name,Legal_Org,Created_By,Created_Date_and_Time,Version) values('" + ReportName.ToString() + "','" + Application + "','" + Username + "','" + DateTime.Now.ToString("yyyy-MM-dd hh:mm:ss") + "','1');";
                        using (MySqlCommand cmdInsert = new MySqlCommand(sQuery, DBConnection, DBTransaction))
                        {
                            cmdInsert.CommandText = sQuery;
                            cmdInsert.CommandType = System.Data.CommandType.Text;
                            try
                            {
                                cmdInsert.ExecuteNonQuery();
                                DBTransaction.Commit();

                            }
                            catch (Exception e)
                            {
                                DBTransaction.Rollback();
                                throw;
                            }
                            finally { }
                        }
                    }
                }
            }
            catch (Exception e) { throw; }

        }
    }
}
