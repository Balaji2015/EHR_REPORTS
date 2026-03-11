using System;
using System.Collections;
using System.Collections.Generic;
using Acurus.Capella.Core.DomainObjects;
using Acurus.Capella.Core.DTO;
using NHibernate;
using NHibernate.Criterion;
using System.IO;
using System.Runtime.Serialization;
//using System.Web.Mail;
using System.Data;
using System.Data.Linq;
using System.Net.Mail;
using System.Diagnostics;
using System.Web;
using System.Xml;
using MySql.Data.MySqlClient;

namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public partial interface IHumanMananger : IManagerBase<Human, ulong>
    {
        

        #region Interface Members
        Human GetHumanFromHumanID(ulong HumanID, string sApplication);
        Human GetHumanFromHumanID(ulong HumanID);
        IList<Human_Token> GetHumanFromTokens(string _Token, string account_status, string patient_status, string patient_type, out double DBTime);
        IList<Human_Token> GetHumanFromTokens(string _Token, string account_status, string patient_status, string patient_type, out double DBTime, string sApplication, string UserCarrier);
        #endregion
    }
    public partial class HumanManager : ManagerBase<Human, ulong>, IHumanMananger
    {
        #region Constructors

        public HumanManager()
            : base()
        {

        }
        public HumanManager
            (INHibernateSession session)
            : base(session)
        {

        }
        #endregion

        #region Get Method
        public Human GetHumanFromHumanID(ulong HumanID)
        {
            ISession iMySession = NHibernateSessionManager.Instance.CreateISession();
            Human MatchingHuman = new Human();

            ICriteria crit = iMySession.CreateCriteria(typeof(Human)).Add(Expression.Eq("Id", HumanID));
            MatchingHuman = crit.List<Human>()[0];
            iMySession.Close();

            return MatchingHuman;
        }
        public IList<Human_Token> GetHumanFromTokens(string _Token, string account_status, string patient_status, string patient_type, out double DBTime)
        {
            ISession iMySession = NHibernateSessionManager.Instance.CreateISession();
            IList<Human_Token> lstMatchingHuman = new List<Human_Token>();
            Stopwatch watch = new Stopwatch();
            watch.Start();

            string sQuery = "select human_id,result,Patient_Status,account_status from human_token where ";
            if (patient_type != "REGULAR")
            {
                if (patient_type != "ALL")
                {
                    sQuery += "human_type ='" + patient_type + "' ";
                    sQuery += "and token like'%" + _Token + "%' ";
                }
                else
                    sQuery += " token like'%" + _Token + "%' ";

                if (account_status == "ACTIVE")
                    sQuery += "and account_status ='ACTIVE' ";

                if (patient_status == "ALIVE")
                    sQuery += "and patient_status ='ALIVE' ";
            }
            else if (patient_status != "ALIVE")
            {
                sQuery += " token like'%" + _Token + "%' ";
                if (account_status == "ACTIVE")
                    sQuery += "and account_status ='ACTIVE' ";

                sQuery += "and human_type ='REGULAR' ";
            }
            else if (account_status != "ACTIVE")
            {
                sQuery += " token like'%" + _Token + "%' ";
                if (patient_status == "ALIVE")
                    sQuery += "and patient_status ='ALIVE' ";

                sQuery += "and human_type ='REGULAR' ";
            }
            else
                sQuery += "token like '%" + _Token + "%' and account_status='active' and patient_status = 'alive' and human_type ='REGULAR' ";

            ISQLQuery query = iMySession.CreateSQLQuery(sQuery);
            ArrayList arrPatients = new ArrayList(query.List());
            iMySession.Close();
            for (int iCount = 0; iCount < arrPatients.Count; iCount++)
            {
                Human_Token tempHuman = new Human_Token();
                object[] objHuman = (object[])arrPatients[iCount];
                tempHuman.Human_ID = Convert.ToUInt32(objHuman[0].ToString());
                tempHuman.Result = objHuman[1].ToString();
                tempHuman.Patient_Status = objHuman[2].ToString();
                tempHuman.Account_Status = objHuman[3].ToString();

                lstMatchingHuman.Add(tempHuman);
            }

            watch.Stop();
            DBTime = watch.Elapsed.TotalSeconds;
            return lstMatchingHuman;
        }
        public Human GetHumanFromHumanID(ulong HumanID, string sApplication)
        {
            string sQuery = "select Human_ID, Medical_Record_Number, Prefix, Last_Name, First_Name, MI, Suffix, Birth_Date, Sex, Marital_Status, Employment_Status, Employer_Name, SSN, Street_Address1, Street_Address2, City, State, ZipCode, Home_Phone_No, Work_Phone_No, Work_Phone_Ext, Cell_Phone_Number, EMail, Driver_License_Num, Driver_State, Race_No, Race, Ethnicity_No, Ethnicity, Preferred_Language, Guarantor_Is_Patient, Guarantor_Last_Name, Guarantor_First_Name, Guarantor_MI, Guarantor_Birth_Date, Guarantor_Sex, Guarantor_Street_Address1, Guarantor_Street_Address2, Guarantor_City, Guarantor_State, Guarantor_Zip_Code, Guarantor_Home_Phone_Number, Guarantor_CellPhone_Number, Guarantor_Relationship, Guarantor_Relationship_No, Emergency_Cnt_Last_Name, Emergency_Cnt_First_Name, Emergency_Cnt_MI, Emergency_Cnt_Sex, Emergency_BirthDate, Emergency_Cnt_StreetAddr1, Emergency_Cnt_StreetAddr2, Emergency_Cnt_City, Emergency_Cnt_State, Emergency_Cnt_ZipCode, Emergency_Cnt_Home_Phone_Number, Emergency_Cnt_CellPhone_Number, Emergency_Relation, Encounter_Provider_ID, Facility_Name, Batch_ID, Patient_Notes, Patient_Statement_Format, Patient_Date_Last_Billed, Patient_UnApplied_Payments, Past_Due, Photo_Path, Is_Sent_To_Rcopia, People_In_Collection, SigOn_File, Pharmacy_Location_ID, Pharmacy_ID, Account_Status, ACO_Is_Eligible_Patient, ACO_Patient_Discussed, ACO_Patient_Discussed_By, ACO_Patient_Accepted, Demo_Status, Demo_Update_Time_Stamp, Patient_Account_External, Created_By, Created_Date_And_Time, Modified_By, Modified_Date_And_Time, Version, Is_Mail_Sent, Mail_Sent_Date, Preferred_Confidential_Correspodence_Mode, Password, Fax_Number, Reminder_Date, Race_Alias, Patient_Status, Date_Of_Death, Reason_For_Death, Human_Type, Declared_Bankruptcy, PCP_Name, PCP_NPI, Security_Question1, Answer1, Security_Question2, Answer2, Mothers_Maiden_Name, Immunization_Registry_Status, Publicity_Code, Representative_Email, Representative_Password, Representative_Security_Question1, Representative_Answer1, Representative_Security_Question2, Representative_Answer2, Guarantor_Email from human  where Legal_Org='"+ sApplication + "' and human_id ='" + HumanID + "'";           
            string connectionString = string.Empty;
            Human MatchingHuman = new Human();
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
                                MatchingHuman.Id = Convert.ToUInt32(objReader["Human_ID"]);
                                MatchingHuman.Medical_Record_Number = Convert.ToString(objReader["Medical_Record_Number"]);
                                MatchingHuman.Prefix = Convert.ToString(objReader["Prefix"]);
                                MatchingHuman.Last_Name = Convert.ToString(objReader["Last_Name"]);
                                MatchingHuman.First_Name = Convert.ToString(objReader["First_Name"]);
                                MatchingHuman.MI = Convert.ToString(objReader["MI"]);
                                MatchingHuman.Suffix = Convert.ToString(objReader["Suffix"]);
                                MatchingHuman.Birth_Date = Convert.ToDateTime(objReader["Birth_Date"]);
                                MatchingHuman.Sex = Convert.ToString(objReader["Sex"]);
                                MatchingHuman.Marital_Status = Convert.ToString(objReader["Marital_Status"]);
                                MatchingHuman.Employment_Status = Convert.ToString(objReader["Employment_Status"]);
                                MatchingHuman.Employer_Name = Convert.ToString(objReader["Employer_Name"]);
                                MatchingHuman.SSN = Convert.ToString(objReader["SSN"]);
                                MatchingHuman.Street_Address1 = Convert.ToString(objReader["Street_Address1"]);
                                MatchingHuman.Street_Address2 = Convert.ToString(objReader["Street_Address2"]);
                                MatchingHuman.City = Convert.ToString(objReader["City"]);
                                MatchingHuman.State = Convert.ToString(objReader["State"]);
                                MatchingHuman.ZipCode = Convert.ToString(objReader["ZipCode"]);
                                MatchingHuman.Home_Phone_No = Convert.ToString(objReader["Home_Phone_No"]);
                                MatchingHuman.Work_Phone_No = Convert.ToString(objReader["Work_Phone_No"]);
                                MatchingHuman.Work_Phone_Ext = Convert.ToString(objReader["Work_Phone_Ext"]);
                                MatchingHuman.Cell_Phone_Number = Convert.ToString(objReader["Cell_Phone_Number"]);
                                MatchingHuman.EMail = Convert.ToString(objReader["EMail"]);
                                MatchingHuman.Driver_License_Num = Convert.ToString(objReader["Driver_License_Num"]);
                                MatchingHuman.Driver_State = Convert.ToString(objReader["Driver_State"]);
                                MatchingHuman.Race_No = Convert.ToString(objReader["Race_No"]);
                                MatchingHuman.Race = Convert.ToString(objReader["Race"]);
                                MatchingHuman.Ethnicity_No = Convert.ToInt32(objReader["Ethnicity_No"]);
                                MatchingHuman.Ethnicity = Convert.ToString(objReader["Ethnicity"]);
                                MatchingHuman.Preferred_Language = Convert.ToString(objReader["Preferred_Language"]);
                                MatchingHuman.Guarantor_Is_Patient = Convert.ToString(objReader["Guarantor_Is_Patient"]);
                                MatchingHuman.Guarantor_Last_Name = Convert.ToString(objReader["Guarantor_Last_Name"]);
                                MatchingHuman.Guarantor_First_Name = Convert.ToString(objReader["Guarantor_First_Name"]);
                                MatchingHuman.Guarantor_MI = Convert.ToString(objReader["Guarantor_MI"]);
                                MatchingHuman.Guarantor_Birth_Date = Convert.ToDateTime(objReader["Guarantor_Birth_Date"]);
                                MatchingHuman.Guarantor_Sex = Convert.ToString(objReader["Guarantor_Sex"]);
                                MatchingHuman.Guarantor_Street_Address1 = Convert.ToString(objReader["Guarantor_Street_Address1"]);
                                MatchingHuman.Guarantor_Street_Address2 = Convert.ToString(objReader["Guarantor_Street_Address2"]);
                                MatchingHuman.Guarantor_City = Convert.ToString(objReader["Guarantor_City"]);
                                MatchingHuman.Guarantor_State = Convert.ToString(objReader["Guarantor_State"]);
                                MatchingHuman.Guarantor_Zip_Code = Convert.ToString(objReader["Guarantor_Zip_Code"]);
                                MatchingHuman.Guarantor_Home_Phone_Number = Convert.ToString(objReader["Guarantor_Home_Phone_Number"]);
                                MatchingHuman.Guarantor_CellPhone_Number = Convert.ToString(objReader["Guarantor_CellPhone_Number"]);
                                MatchingHuman.Guarantor_Relationship = Convert.ToString(objReader["Guarantor_Relationship"]);
                                MatchingHuman.Guarantor_Relationship_No = Convert.ToInt32(objReader["Guarantor_Relationship_No"]);
                                MatchingHuman.Emergency_Cnt_Last_Name = Convert.ToString(objReader["Emergency_Cnt_Last_Name"]);
                                MatchingHuman.Emergency_Cnt_First_Name = Convert.ToString(objReader["Emergency_Cnt_First_Name"]);
                                MatchingHuman.Emergency_Cnt_MI = Convert.ToString(objReader["Emergency_Cnt_MI"]);
                                MatchingHuman.Emergency_Cnt_Sex = Convert.ToString(objReader["Emergency_Cnt_Sex"]);
                                MatchingHuman.Emergency_BirthDate = Convert.ToDateTime(objReader["Emergency_BirthDate"]);
                                MatchingHuman.Emergency_Cnt_StreetAddr1 = Convert.ToString(objReader["Emergency_Cnt_StreetAddr1"]);
                                MatchingHuman.Emergency_Cnt_StreetAddr2 = Convert.ToString(objReader["Emergency_Cnt_StreetAddr2"]);
                                MatchingHuman.Emergency_Cnt_City = Convert.ToString(objReader["Emergency_Cnt_City"]);
                                MatchingHuman.Emergency_Cnt_State = Convert.ToString(objReader["Emergency_Cnt_State"]);
                                MatchingHuman.Emergency_Cnt_ZipCode = Convert.ToString(objReader["Emergency_Cnt_ZipCode"]);
                                MatchingHuman.Emergency_Cnt_Home_Phone_Number = Convert.ToString(objReader["Emergency_Cnt_Home_Phone_Number"]);
                                MatchingHuman.Emergency_Cnt_CellPhone_Number = Convert.ToString(objReader["Emergency_Cnt_CellPhone_Number"]);
                                MatchingHuman.Emer_Relation = Convert.ToString(objReader["Emergency_Relation"]);
                                MatchingHuman.Encounter_Provider_ID = Convert.ToInt32(objReader["Encounter_Provider_ID"]);
                                MatchingHuman.Facility_Name = Convert.ToString(objReader["Facility_Name"]);
                                MatchingHuman.Batch_ID = Convert.ToInt32(objReader["Batch_ID"]);
                                MatchingHuman.Patient_Notes = Convert.ToString(objReader["Patient_Notes"]);
                                MatchingHuman.Patient_Statement_Format = Convert.ToString(objReader["Patient_Statement_Format"]);
                                MatchingHuman.Patient_Date_Last_Billed = Convert.ToDateTime(objReader["Patient_Date_Last_Billed"]);
                                MatchingHuman.Patient_UnApplied_Payments = Convert.ToDouble(objReader["Patient_UnApplied_Payments"]);
                                MatchingHuman.Past_Due = Convert.ToDouble(objReader["Past_Due"]);
                                MatchingHuman.Photo_Path = Convert.ToString(objReader["Photo_Path"]);
                                MatchingHuman.Is_Sent_To_Rcopia = Convert.ToString(objReader["Is_Sent_To_Rcopia"]);
                                MatchingHuman.People_In_Collection = Convert.ToString(objReader["People_In_Collection"]);
                                MatchingHuman.SigOn_File = Convert.ToString(objReader["SigOn_File"]);
                                MatchingHuman.Pharmacy_Location_ID = Convert.ToUInt16(objReader["Pharmacy_Location_ID"]);
                                MatchingHuman.Pharmacy_ID = Convert.ToUInt16(objReader["Pharmacy_ID"]);
                                MatchingHuman.Account_Status = Convert.ToString(objReader["Account_Status"]);
                                MatchingHuman.ACO_Is_Eligible_Patient = Convert.ToString(objReader["ACO_Is_Eligible_Patient"]);
                                MatchingHuman.Demo_Status = Convert.ToString(objReader["Demo_Status"]);
                                MatchingHuman.Demo_Update_Time_Stamp = Convert.ToDateTime(objReader["Demo_Update_Time_Stamp"]);
                                MatchingHuman.Patient_Account_External = Convert.ToString(objReader["Patient_Account_External"]);
                                MatchingHuman.Created_By = Convert.ToString(objReader["Created_By"]);
                                MatchingHuman.Created_Date_And_Time = Convert.ToDateTime(objReader["Created_Date_And_Time"]);
                                MatchingHuman.Modified_By = Convert.ToString(objReader["Modified_By"]);
                                MatchingHuman.Modified_Date_And_Time = Convert.ToDateTime(objReader["Modified_Date_And_Time"]);
                                MatchingHuman.Version = Convert.ToInt32(objReader["Version"]);
                                MatchingHuman.Is_Mail_Sent = Convert.ToString(objReader["Is_Mail_Sent"]);
                                MatchingHuman.Mail_Sent_Date = Convert.ToDateTime(objReader["Mail_Sent_Date"]);
                                MatchingHuman.Preferred_Confidential_Correspodence_Mode = Convert.ToString(objReader["Preferred_Confidential_Correspodence_Mode"]);
                                MatchingHuman.Password = Convert.ToString(objReader["Password"]);
                                MatchingHuman.Fax_Number = Convert.ToString(objReader["Fax_Number"]);
                                MatchingHuman.Reminder_Date = Convert.ToDateTime(objReader["Reminder_Date"]);
                                MatchingHuman.Race_Alias = Convert.ToString(objReader["Race_Alias"]);
                                MatchingHuman.Patient_Status = Convert.ToString(objReader["Patient_Status"]);
                                MatchingHuman.Date_Of_Death = Convert.ToDateTime(objReader["Date_Of_Death"]);
                                MatchingHuman.Reason_For_Death = Convert.ToString(objReader["Reason_For_Death"]);
                                MatchingHuman.Human_Type = Convert.ToString(objReader["Human_Type"]);
                                MatchingHuman.Declared_Bankruptcy = Convert.ToString(objReader["Declared_Bankruptcy"]);
                                MatchingHuman.PCP_Name = Convert.ToString(objReader["PCP_Name"]);
                                MatchingHuman.PCP_NPI = Convert.ToString(objReader["PCP_NPI"]);
                                MatchingHuman.Security_Question1 = Convert.ToString(objReader["Security_Question1"]);
                                MatchingHuman.Security_Question2 = Convert.ToString(objReader["Security_Question2"]);
                                MatchingHuman.Answer1 = Convert.ToString(objReader["Answer1"]);
                                MatchingHuman.Answer2 = Convert.ToString(objReader["Answer2"]);
                                MatchingHuman.Mothers_Maiden_Name = Convert.ToString(objReader["Mothers_Maiden_Name"]);
                                MatchingHuman.Immunization_Registry_Status = Convert.ToString(objReader["Immunization_Registry_Status"]);
                                MatchingHuman.Publicity_Code = Convert.ToString(objReader["Publicity_Code"]);
                                MatchingHuman.Representative_Email = Convert.ToString(objReader["Representative_Email"]);
                                MatchingHuman.Representative_Password = Convert.ToString(objReader["Representative_Password"]);
                                MatchingHuman.Representative_Security_Question1 = Convert.ToString(objReader["Representative_Security_Question1"]);
                                MatchingHuman.Representative_Security_Question2 = Convert.ToString(objReader["Representative_Security_Question2"]);
                                MatchingHuman.Representative_Answer1 = Convert.ToString(objReader["Representative_Answer1"]);
                                MatchingHuman.Representative_Answer2 = Convert.ToString(objReader["Representative_Answer2"]);                               
                                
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


            return MatchingHuman;
        }
        public IList<Human_Token> GetHumanFromTokens(string _Token, string account_status, string patient_status, string patient_type, out double DBTime, string sApplication, string UserCarrier)
        {
            IList<Human_Token> lstMatchingHuman = new List<Human_Token>();
            Stopwatch watch = new Stopwatch();
            watch.Start();
            string sQuery = string.Empty;
            //CAP-950
            if (UserCarrier == "0")
            {
                //sQuery = "select human_id,result,Patient_Status,account_status from human_token where Legal_Org ='"+ sApplication + "' and  ";
                sQuery = "select human_id,result,Patient_Status,account_status from human_token where   ";
            }
            else
            {
                //sQuery = "select human_id,result,Patient_Status,account_status from human_token where Legal_Org ='" + sApplication + "' and Primary_Carrier_ID in (" + UserCarrier + ") and  ";
                sQuery = "select human_id,result,Patient_Status,account_status from human_token where Primary_Carrier_ID in (" + UserCarrier + ") and  ";
            }            
            

            if (patient_type != "REGULAR")
            {
                if (patient_type != "ALL")
                {
                    sQuery += "human_type ='" + patient_type + "' ";
                    sQuery += "and token like'%" + _Token + "%' ";
                }
                else
                    sQuery += " token like'%" + _Token + "%' ";

                if (account_status == "ACTIVE")
                    sQuery += "and account_status ='ACTIVE' ";

                if (patient_status == "ALIVE")
                    sQuery += "and patient_status ='ALIVE' ";
            }
            else if (patient_status != "ALIVE")
            {
                sQuery += " token like'%" + _Token + "%' ";
                if (account_status == "ACTIVE")
                    sQuery += "and account_status ='ACTIVE' ";

                sQuery += "and human_type ='REGULAR' ";
            }
            else if (account_status != "ACTIVE")
            {
                sQuery += " token like'%" + _Token + "%' ";
                if (patient_status == "ALIVE")
                    sQuery += "and patient_status ='ALIVE' ";

                sQuery += "and human_type ='REGULAR' ";
            }
            else
                sQuery += "token like '%" + _Token + "%' and account_status='active' and patient_status = 'alive' and human_type ='REGULAR' ";

            //if (user_carrier != "0")
            //{
            //    sQuery += " and legal_org ='" + legal_org + "' and Primary_Carrier_ID in (" + user_carrier + ")  order by result";
            //}
            //else
            //{
            //    sQuery += " and legal_org ='" + legal_org + "'  order by result";
            //}

            sQuery += " and Legal_Org ='" + sApplication + "' group by human_id";
            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                   
                    using (MySqlCommand cmd = new MySqlCommand(sQuery, con))
                    {
                        cmd.CommandTimeout = 60;
                        cmd.CommandText = sQuery;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                Human_Token tempHuman = new Human_Token();
                                tempHuman.Human_ID = Convert.ToUInt32(objReader["human_id"]);
                                tempHuman.Result = Convert.ToString(objReader["result"]);
                                tempHuman.Patient_Status = Convert.ToString(objReader["Patient_Status"]);
                                tempHuman.Account_Status = Convert.ToString(objReader["account_status"]);
                                lstMatchingHuman.Add(tempHuman);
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
            watch.Stop();
            DBTime = watch.Elapsed.TotalSeconds;
            return lstMatchingHuman;
        }       
        #endregion       
    }
}

