using System;
using System.Collections;
using System.Collections.Generic;
using Acurus.Capella.Core.DomainObjects;
using Acurus.Capella.Core.DTO;
using NHibernate;
using NHibernate.Criterion;
using System.IO;
using System.Runtime.Serialization;
using System.Data.Linq;
using MySql.Data.MySqlClient;


namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public partial interface IPhysicianManager : IManagerBase<PhysicianLibrary, ulong>
    {


        FillPhysicianUser GetPhysicianandUser(Boolean bFacilityBasis, string sFacName, string sApplication, string ReportType);
        IList<PhysicianLibrary> GetPhysicianList(string sApplication);
        IList<PhysicianLibrary> GetPhysicianpanpList(string sApplication);
        FillPhysicianUser GetInActivePhysicianandUser(Boolean bFacilityBasis, string sFacName, string sApplication, string ReportType);


    }

    public partial class PhysicianManager : ManagerBase<PhysicianLibrary, ulong>, IPhysicianManager
    {
        #region Constructors

        public PhysicianManager()
            : base()
        {

        }
        public PhysicianManager(INHibernateSession session)
            : base(session)
        {

        }
        #endregion

        #region Get Methods

        public FillPhysicianUser GetPhysicianandUser(Boolean bFacilityBasis, string sFacName, string sApplication, string ReportType)
        {        
            FillPhysicianUser PhyUserList = new FillPhysicianUser();

            IList<PhysicianLibrary> PhyList = new List<PhysicianLibrary>();
            IList<User> UserList = new List<User>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                     string query =string.Empty;
                     if (bFacilityBasis == false)
                        //query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix  FROM physician_library p,user u where p.Physician_Library_ID=u.Physician_Library_ID and u.status = 'A' and u.Legal_Org='" + sApplication + "'  order by p.Physician_Last_Name asc";
                        //CAP-3534
                        //query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix  FROM physician_library p,user u where p.Physician_Library_ID=u.Physician_Library_ID and u.status = 'A' and u.Legal_Org='" + sApplication + "' and u.Role not in ('Technician','Machine')  order by p.Physician_Last_Name asc";
                        query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix   FROM physician_library p inner join user u on (p.Physician_Library_ID=u.Physician_Library_ID ) left join map_facility_physician m on (m.Physician_ID=p.Physician_Library_ID  ) where (u.status = 'A' || m.status ='Y') and u.Legal_Org='" + sApplication + "' and u.Role not in ('Technician','Machine') group by p.Physician_Library_ID order by p.Physician_Last_Name asc ;";
                    else
                     {
                         if (ReportType == "outstanding_orders_report")
                         {
                             query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix  FROM physician_library p,user u,map_facility_physician m where u.role <>'Technician' and p.Physician_Library_ID=u.Physician_Library_ID and m.Physician_ID=p.Physician_Library_ID  and u.status = 'A' and m.Facility_Name = '" + sFacName + "' and u.Legal_Org='" + sApplication + "' and m.Legal_Org='" + sApplication + "'  order by p.Physician_Last_Name asc";
                         }
                         else
                         {
                            //CAP-3534
                             query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix  FROM physician_library p,user u,map_facility_physician m where  p.Physician_Library_ID=u.Physician_Library_ID and m.Physician_ID=p.Physician_Library_ID and (u.status = 'A' || m.status ='Y') and m.Facility_Name = '" + sFacName + "' and u.Legal_Org='" + sApplication + "'  and m.Legal_Org='" + sApplication + "'   order by p.Physician_Last_Name asc";
                         }
                     }
                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                PhysicianLibrary pl = new PhysicianLibrary();
                                pl.Id = Convert.ToUInt32(objReader["Physician_Library_ID"]);
                                pl.PhyPrefix = Convert.ToString(objReader["Physician_Prefix"]);
                                pl.PhyFirstName = Convert.ToString(objReader["Physician_First_Name"]);
                                pl.PhyMiddleName = Convert.ToString(objReader["Physician_Middle_Name"]);
                                pl.PhyLastName = Convert.ToString(objReader["Physician_Last_Name"]);
                                pl.PhySuffix = Convert.ToString(objReader["Physician_Suffix"]);
                                PhyList.Add(pl);                               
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
           
            PhyUserList.PhyList = PhyList;
            return PhyUserList;
        }
        public FillPhysicianUser GetInActivePhysicianandUser(Boolean bFacilityBasis, string sFacName, string sApplication, string ReportType)
        {
            FillPhysicianUser PhyUserList = new FillPhysicianUser();

            IList<PhysicianLibrary> PhyList = new List<PhysicianLibrary>();
            IList<User> UserList = new List<User>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = string.Empty;
                    if (bFacilityBasis == false)
                        query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix  FROM physician_library p,user u where p.Physician_Library_ID=u.Physician_Library_ID and u.status = 'D' and u.Legal_Org='" + sApplication + "' and u.Role not in ('Technician','Machine') order by p.Physician_Last_Name asc";
                    //query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix  FROM physician_library p,user u where p.Physician_Library_ID=u.Physician_Library_ID and u.status = 'D' and u.Legal_Org='" + sApplication + "' order by p.Physician_Last_Name asc";
                    else
                    {
                        if (ReportType == "outstanding_orders_report")
                        {
                            query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix  FROM physician_library p,user u  where u.role <>'Technician' and p.Physician_Library_ID=u.Physician_Library_ID  and u.status = 'D' and Default_Facility = '" + sFacName + "' and u.Legal_Org='" + sApplication + "'  order by p.Physician_Last_Name asc";
                            //query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix  FROM physician_library p,user u,map_facility_physician m where u.role <>'Technician' and p.Physician_Library_ID=u.Physician_Library_ID and m.Physician_ID=p.Physician_Library_ID  and u.status = 'D' and m.Facility_Name = '" + sFacName + "' and u.Legal_Org='" + sApplication + "' and m.Legal_Org='" + sApplication + "'  order by p.Physician_Last_Name asc";
                        }
                        else
                        {
                            query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix  FROM physician_library p,user u where  p.Physician_Library_ID=u.Physician_Library_ID and u.status = 'D' and Default_Facility = '" + sFacName + "' and u.Legal_Org='" + sApplication + "'   order by p.Physician_Last_Name asc";
                            //query = "SELECT p.Physician_Library_ID as Physician_Library_ID,p.Physician_Prefix as Physician_Prefix,p.Physician_First_Name as Physician_First_Name,p.Physician_Middle_Name as Physician_Middle_Name,p.Physician_Last_Name as Physician_Last_Name,p.Physician_Suffix as Physician_Suffix  FROM physician_library p,user u,map_facility_physician m where  p.Physician_Library_ID=u.Physician_Library_ID and m.Physician_ID=p.Physician_Library_ID and u.status = 'D' and m.Facility_Name = '" + sFacName + "' and u.Legal_Org='" + sApplication + "'  and m.Legal_Org='" + sApplication + "'   order by p.Physician_Last_Name asc";
                        }
                    }
                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                PhysicianLibrary pl = new PhysicianLibrary();
                                pl.Id = Convert.ToUInt32(objReader["Physician_Library_ID"]);
                                pl.PhyPrefix = Convert.ToString(objReader["Physician_Prefix"]);
                                pl.PhyFirstName = Convert.ToString(objReader["Physician_First_Name"]);
                                pl.PhyMiddleName = Convert.ToString(objReader["Physician_Middle_Name"]);
                                pl.PhyLastName = Convert.ToString(objReader["Physician_Last_Name"]);
                                pl.PhySuffix = Convert.ToString(objReader["Physician_Suffix"]);
                                PhyList.Add(pl);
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

            PhyUserList.PhyList = PhyList;
            return PhyUserList;
        }
        public IList<PhysicianLibrary> GetPhysicianpanpList(string sApplication)
        {
            IList<PhysicianLibrary> PhysicianList = new List<PhysicianLibrary>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "select p.Physician_Library_ID as Physician_Library_ID, Physician_Prefix, Physician_First_Name, Physician_Middle_Name, Physician_Last_Name, Physician_Suffix, Physician_Primary_Code_Type, Physician_Primary_ID_Code, Physician_Address1, Physician_Address2, Physician_City, Physician_State, Physician_Zip, Physician_Telephone, Physician_Fax, Physician_EMail, Physician_Type, Physician_Notes, Physician_NPI, Physician_Qual, Physician_Other_ID, Physician_Color, Physician_Template, State_License_Number, Group_TaxID_Number, Medicare_Provider_Number_or_CCN_Number, Medical_Provider_Number, Medical_Submitter_Number, Physician_SSN_Number, Physician_Number1, Physician_Number2, Physician_Number3, Physician_Number4, Created_Date_And_Time, Modified_Date_And_Time, Version, Sort_Order, Category, Encounter_Mode, Is_Active, Physician_Password, Taxonomy_Code, Taxonomy_Description, Physician_EMail_Password, Physician_EMail_Port, Physician_Other_EMail_Username, Physician_Other_EMail_Password, Physician_Other_EMail_Port, Company, Created_By, Modified_By from user u inner join physician_library p on (u.Physician_Library_ID =p.Physician_Library_ID) where u.role ='physician Assistant'  and u.status = 'A' and Legal_Org='" + sApplication + "';";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                PhysicianLibrary py = new PhysicianLibrary();
                                py.Id = Convert.ToUInt32(objReader["Physician_Library_ID"]);
                                py.PhyPrefix = Convert.ToString(objReader["Physician_Prefix"]);
                                py.PhyFirstName = Convert.ToString(objReader["Physician_First_Name"]);
                                py.PhyMiddleName = Convert.ToString(objReader["Physician_Middle_Name"]);
                                py.PhyLastName = Convert.ToString(objReader["Physician_Last_Name"]);
                                py.PhySuffix = Convert.ToString(objReader["Physician_Suffix"]);
                                py.PhyPrimaryCodeType = Convert.ToString(objReader["Physician_Primary_Code_Type"]);
                                py.PhyPrimaryIDCode = Convert.ToString(objReader["Physician_Primary_ID_Code"]);
                                py.PhyAddress1 = Convert.ToString(objReader["Physician_Address1"]);
                                py.PhyAddress2 = Convert.ToString(objReader["Physician_Address2"]);
                                py.PhyCity = Convert.ToString(objReader["Physician_City"]);
                                py.PhyState = Convert.ToString(objReader["Physician_State"]);
                                py.PhyZip = Convert.ToString(objReader["Physician_Zip"]);
                                py.PhyTelephone = Convert.ToString(objReader["Physician_Telephone"]);
                                py.PhyFax = Convert.ToString(objReader["Physician_Fax"]);
                                py.PhyEMail = Convert.ToString(objReader["Physician_EMail"]);
                                py.PhyType = Convert.ToString(objReader["Physician_Type"]);
                                py.PhyNotes = Convert.ToString(objReader["Physician_Notes"]);
                                py.PhyNPI = Convert.ToString(objReader["Physician_NPI"]);
                                py.PhyQual = Convert.ToString(objReader["Physician_Qual"]);
                                py.PhyOtherID = Convert.ToString(objReader["Physician_Other_ID"]);
                                py.PhyColor = Convert.ToString(objReader["Physician_Color"]);
                                py.PhyTemplate = Convert.ToString(objReader["Physician_Template"]);                               
                                PhysicianList.Add(py);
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
            return PhysicianList;

        }
        public IList<PhysicianLibrary> GetPhysicianList(string sApplication)
        {
            IList<PhysicianLibrary> PhysicianList = new List<PhysicianLibrary>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "select Physician_Library_ID, Physician_Prefix, Physician_First_Name, Physician_Middle_Name, Physician_Last_Name, Physician_Suffix, Physician_Primary_Code_Type, Physician_Primary_ID_Code, Physician_Address1, Physician_Address2, Physician_City, Physician_State, Physician_Zip, Physician_Telephone, Physician_Fax, Physician_EMail, Physician_Type, Physician_Notes, Physician_NPI, Physician_Qual, Physician_Other_ID, Physician_Color, Physician_Template, State_License_Number, Group_TaxID_Number, Medicare_Provider_Number_or_CCN_Number, Medical_Provider_Number, Medical_Submitter_Number, Physician_SSN_Number, Physician_Number1, Physician_Number2, Physician_Number3, Physician_Number4, Created_Date_And_Time, Modified_Date_And_Time, Version, Sort_Order, Category, Encounter_Mode, Is_Active, Physician_Password, Taxonomy_Code, Taxonomy_Description, Physician_EMail_Password, Physician_EMail_Port, Physician_Other_EMail_Username, Physician_Other_EMail_Password, Physician_Other_EMail_Port from Physician_Library where category='TECHNICIAN'";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                PhysicianLibrary py = new PhysicianLibrary();
                                py.Id =Convert.ToUInt32(objReader["Physician_Library_ID"]);
                                py.PhyPrefix = Convert.ToString(objReader["Physician_Prefix"]);
                                py.PhyFirstName = Convert.ToString(objReader["Physician_First_Name"]);
                                py.PhyMiddleName = Convert.ToString(objReader["Physician_Middle_Name"]);
                                py.PhyLastName = Convert.ToString(objReader["Physician_Last_Name"]);
                                py.PhySuffix = Convert.ToString(objReader["Physician_Suffix"]);
                                py.PhyPrimaryCodeType = Convert.ToString(objReader["Physician_Primary_Code_Type"]);
                                py.PhyPrimaryIDCode = Convert.ToString(objReader["Physician_Primary_ID_Code"]);
                                py.PhyAddress1 = Convert.ToString(objReader["Physician_Address1"]);
                                py.PhyAddress2 = Convert.ToString(objReader["Physician_Address2"]);
                                py.PhyCity = Convert.ToString(objReader["Physician_City"]);
                                py.PhyState = Convert.ToString(objReader["Physician_State"]);
                                py.PhyZip = Convert.ToString(objReader["Physician_Zip"]);
                                py.PhyTelephone = Convert.ToString(objReader["Physician_Telephone"]);
                                py.PhyFax = Convert.ToString(objReader["Physician_Fax"]);
                                py.PhyEMail = Convert.ToString(objReader["Physician_EMail"]);
                                py.PhyType = Convert.ToString(objReader["Physician_Type"]);
                                py.PhyNotes = Convert.ToString(objReader["Physician_Notes"]);
                                py.PhyNPI = Convert.ToString(objReader["Physician_NPI"]);
                                py.PhyQual = Convert.ToString(objReader["Physician_Qual"]);
                                py.PhyOtherID = Convert.ToString(objReader["Physician_Other_ID"]);
                                py.PhyColor = Convert.ToString(objReader["Physician_Color"]);
                                py.PhyTemplate = Convert.ToString(objReader["Physician_Template"]);
                                //py.physta = Convert.ToString(objReader["State_License_Number"]);
                                //py.phyt = Convert.ToString(objReader["Group_TaxID_Number"]);
                                //py.Phy = Convert.ToString(objReader["Medicare_Provider_Number_or_CCN_Number"]);
                                //py.Phy = Convert.ToString(objReader["Medical_Provider_Number"]);
                                //py.Phy = Convert.ToInt32(objReader["Medical_Submitter_Number"]);
                                //py.Phy = Convert.ToString(objReader["Physician_SSN_Number"]);
                                //py.Phy = Convert.ToString(objReader["Physician_Number1"]);
                                //py.Phy = Convert.ToString(objReader["Physician_Number2"]);
                                //py.Phy = Convert.ToString(objReader["Physician_Number3"]);
                                //py.Phy = Convert.ToString(objReader["Physician_Number4"]);
                                //py.Phy = Convert.ToString(objReader["Created_Date_And_Time"]);
                                //py.Phy = Convert.ToString(objReader["Modified_Date_And_Time"]);
                                //py.Phy = Convert.ToString(objReader["Version"]);
                                //py.Phy = Convert.ToString(objReader["Sort_Order"]);
                                //py.Phy = Convert.ToString(objReader["Category"]);
                                //py.Phy = Convert.ToInt32(objReader["Encounter_Mode"]);
                                //py.Phy = Convert.ToString(objReader["Is_Active"]);
                                //py.Phy = Convert.ToString(objReader["Physician_Password"]);
                                //py.Phy = Convert.ToString(objReader["Physician_EMail_Port"]);
                                //py.Phy = Convert.ToString(objReader["Physician_Other_EMail_Username"]);
                                //py.Phy = Convert.ToString(objReader["Physician_Other_EMail_Password"]);
                                //py.phyoth = Convert.ToInt32(objReader["Physician_Other_EMail_Port"]);
                                PhysicianList.Add(py);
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
            return PhysicianList;
        }
        #endregion
    }
}

