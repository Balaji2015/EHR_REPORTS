using System.Collections.Generic;
using Acurus.Capella.Core.DomainObjects;
using NHibernate;
using NHibernate.Criterion;
using System.Collections;

using System.Threading;

using System.Web;
using System.IO;
using MySql.Data.MySqlClient;
using System;

namespace Acurus.Capella.DataAccess.ManagerObjects
{

    public partial interface IFacilityManager : IManagerBase<FacilityLibrary, ulong>
    {
        IList<FacilityLibrary> GetFacilityList();
        IList<FacilityLibrary> GetBatchID(string sApplication,string FDate,string TDate);
        IList<FacilityLibrary> GetFacilityNameByFacilityType();
        IList<FacilityLibrary> GetFacilityList(string sApplication);
    }

    public partial class FacilityManager : ManagerBase<FacilityLibrary, ulong>, IFacilityManager
    {

       // log4net.ILog logger = log4net.LogManager.GetLogger(typeof(FacilityManager));



        #region Constructors

        public FacilityManager()
            : base()
        {

        }
        public FacilityManager(INHibernateSession session)
            : base(session)
        {

        }
        #endregion

        #region Get Methods



        public IList<FacilityLibrary> GetFacilityList()
        {
            IList<FacilityLibrary> FacList;



            FacList = GetAll();

            return FacList;
        }
        public IList<FacilityLibrary> GetFacilityList(string sApplication)
        {
            IList<FacilityLibrary> FacilityList = new List<FacilityLibrary>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "select Facility_Name, Facility_Primary_Code_Type, Facility_Primary_ID_Code, Facility_Address1, Facility_Address2, Facility_City, Facility_State, Facility_Zip, Facility_Specality_Code, Facility_Telephone, Facility_Fax, Facility_Email, Facility_Type, Facility_Notes, Facility_NPI, Facility_Qual, Facility_Other_ID, Slot_Length, Start_Time, End_Time, Time_Zone, Is_Room_In_Needed, POS, POS_Description, Created_By, Created_Date_And_Time, Modified_By, Modified_Date_And_Time, Version, LabCorp_Account_Number, Quest_Account_Number, HosporClinic, County, Sort_Order, Short_Name, Fac_Type_Abbr from Facility_Library where Legal_Org ='" + sApplication + "'";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                FacilityLibrary ft = new FacilityLibrary();
                                ft.Fac_Primary_Code_Type = Convert.ToString(objReader["Facility_Primary_Code_Type"]);
                                ft.Fac_Name =Convert.ToString(objReader["Facility_Name"]);
                                ft.Fac_Primary_ID_Code = Convert.ToString(objReader["Facility_Primary_ID_Code"]);
                                ft.Fac_Address1 = Convert.ToString(objReader["Facility_Address1"]);
                                ft.Fac_Address2 = Convert.ToString(objReader["Facility_Address2"]);
                                ft.Fac_City = Convert.ToString(objReader["Facility_City"]);
                                ft.Fac_State = Convert.ToString(objReader["Facility_State"]);
                                ft.Fac_Zip = Convert.ToString(objReader["Facility_Zip"]);
                                ft.Fac_Specality_Code = Convert.ToString(objReader["Facility_Specality_Code"]);
                                ft.Fac_Telephone = Convert.ToString(objReader["Facility_Telephone"]);
                                ft.Fac_Fax = Convert.ToString(objReader["Facility_Fax"]);
                                ft.Fac_Email = Convert.ToString(objReader["Facility_Email"]);
                                ft.Fac_Type = Convert.ToString(objReader["Facility_Type"]);
                                ft.Fac_Notes = Convert.ToString(objReader["Facility_Notes"]);
                                ft.Fac_NPI = Convert.ToString(objReader["Facility_NPI"]);
                                ft.Fac_Qual = Convert.ToString(objReader["Facility_Qual"]);
                                ft.Fac_Other_ID = Convert.ToString(objReader["Facility_Other_ID"]);
                                ft.Slot_Length = Convert.ToInt32(objReader["Slot_Length"]);
                                ft.Start_Time = Convert.ToString(objReader["Start_Time"]);
                                ft.End_Time = Convert.ToString(objReader["End_Time"]);
                                ft.Time_Zone = Convert.ToString(objReader["Time_Zone"]);
                                ft.Is_Room_In_Needed = Convert.ToString(objReader["Is_Room_In_Needed"]);
                                ft.POS = Convert.ToString(objReader["POS"]);
                                ft.POS_Description = Convert.ToString(objReader["POS_Description"]);
                                ft.Created_By = Convert.ToString(objReader["Created_By"]);
                                ft.Created_Date_And_Time = Convert.ToDateTime(objReader["Created_Date_And_Time"]);
                                ft.Modified_By = Convert.ToString(objReader["Modified_By"]);                                
                                ft.Version = Convert.ToInt32(objReader["Version"]);
                                ft.LabCorp_Account_Number = Convert.ToString(objReader["LabCorp_Account_Number"]);
                                ft.Quest_Account_Number = Convert.ToString(objReader["Quest_Account_Number"]);                               
                                ft.County = Convert.ToString(objReader["County"]);
                                ft.Sort_Order = Convert.ToInt32(objReader["Sort_Order"]);
                                ft.Short_Name = Convert.ToString(objReader["Short_Name"]);                               
                                ft.Fac_Type_Abbr = Convert.ToString(objReader["Fac_Type_Abbr"]);
                                FacilityList.Add(ft);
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
            return FacilityList;
        }
        public IList<FacilityLibrary> GetBatchID(string sApplication,string Fdate,string Tdate)
        {
            IList<FacilityLibrary> FacilityList = new List<FacilityLibrary>();

            string connectionString = string.Empty;
             connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "select distinct Batch_ID from eligibility_verification where date(created_date_and_time) between '" + Fdate + "' and '" +Tdate + "'";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                FacilityLibrary ft = new FacilityLibrary();
                                ft.Batch_ID = Convert.ToString(objReader["Batch_ID"]);
                                FacilityList.Add(ft);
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
            return FacilityList;
        }
        public IList<FacilityLibrary> GetFacilityNameByFacilityType()
        {
            IList<FacilityLibrary> list = new List<FacilityLibrary>();
            using (ISession mySession = NHibernateSessionManager.Instance.CreateISession())
            {
                ICriteria criteria = mySession.CreateCriteria(typeof(FacilityLibrary)).Add(Expression.Eq("Fac_Type", "HOME_VISIT"));
                list = criteria.List<FacilityLibrary>();
                mySession.Close();
            }
            return list;
        }
        #endregion
    }
}
