using System.Collections.Generic;
using Acurus.Capella.Core.DomainObjects;
using NHibernate;
using NHibernate.Criterion;
using System;
using System.Security.Cryptography;
using System.Text;
using Acurus.Capella.Core.DTO;
using System.Collections;
using System.Web;
using System.IO;
using MySql.Data.MySqlClient;

namespace Acurus.Capella.DataAccess.ManagerObjects
{


    public partial interface ILoginManager : IManagerBase<User, uint>
    {
        IList<User> getCurrentProcessList(string sApplication);
        IList<User> MapPhysicianUserListForFacility(string sFacilityName, string sApplication);
        IList<User> EfaxUser(string sDefaultFacility, string sApplication);
        IList<User> getCurrentProcessList(string sApplication, string sfacility);
    }
    public partial class UserManager : ManagerBase<User, uint>, ILoginManager
    {
        #region Constructors

        public UserManager()
            : base()
        {

        }
        public UserManager
            (INHibernateSession session)
            : base(session)
        {

        }
        #endregion

        #region Get Methods


        public IList<User> getCurrentProcessList(string sApplication)
        {
            IList<User> UserList = new List<User>();

            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();

                    string query = "select User_Name from user where Status ='A' and  Legal_Org ='" + sApplication + "'";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                User st = new User();
                                st.user_name = Convert.ToString(objReader["User_Name"]);

                                UserList.Add(st);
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

        public IList<User> MapPhysicianUserListForFacility(string sFacilityName, string sApplication)
        {
            IList<User> UserList = new List<User>(); ;
            string connectionString = string.Empty;
            string query = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();

                    if (sFacilityName == "SHOW ALL")
                        //query = "select  concat(us.user_name ,'|',us.person_name) UserName from user where Status ='A'";
                        query = "select  us.user_name as UserName,us.person_name as person_name  from user us where Status ='A' and Legal_Org ='"+ sApplication + "'";
                    else
                        query = "select  us.user_name as UserName,us.person_name as person_name from Map_facility_user f inner join map_facility_physician p on (f.facility_Name=p.facility_Name) inner join user us on (if(us.Physician_library_Id=0,us.user_Name=f.User_name,us.Physician_library_Id=p.Physician_Id)) where p.Legal_Org ='"+ sApplication + "' and us.Legal_Org ='" + sApplication + "' and f.facility_Name='" + sFacilityName + "' group by UserName";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                User st = new User();
                                st.user_name = Convert.ToString(objReader["UserName"]);
                                st.person_name = Convert.ToString(objReader["person_name"]);

                                UserList.Add(st);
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
        public IList<User> EfaxUser(string sDefaultFacility, string sApplication)
        {
            IList<User> UserList = new List<User>(); ;
            string connectionString = string.Empty;
            string query = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    if (sDefaultFacility !="0")
                    query = "select User_Name, Person_Name from user where Legal_Org ='"+ sApplication + "' and Default_Facility = '" + sDefaultFacility + "' and status='A'";
                    else
                        query = "select User_Name, Person_Name from user where  status='A' and Legal_Org ='" + sApplication + "'";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                User st = new User();
                                st.user_name = Convert.ToString(objReader["User_Name"]);
                                st.person_name = Convert.ToString(objReader["person_name"]);

                                UserList.Add(st);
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


        public IList<User> getCurrentProcessList(string sApplication,string sfacility )
        {
            IList<User> UserList = new List<User>();
            string query = string.Empty;
            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();

                    //string query = "select User_Name from user where Status ='A' and  Default_Facility ='" + sfacility + "' ";
                    if (sfacility == "SHOW ALL")
                        query = "select us.user_name as User_Name,us.person_name as person_name  from user us where us.Status ='A' and us.Legal_Org='" + sApplication+"'";
                    else
                        query = "select user_name as User_Name,facility_name from map_facility_user where user_name in (select user_name from user where Legal_Org='" + sApplication + "' and status='A' and facility_name='" + sfacility + "') union select u.user_name as User_Name,m.facility_name from map_facility_physician m left join user u on m.physician_id=u.physician_library_id and u.status='A' where m.Legal_Org='" + sApplication + "' and u.Legal_Org='" + sApplication + "'  and m.facility_name='" + sfacility + "' and user_name !='' group by user_name ORDER BY user_name";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                User st = new User();
                                st.user_name = Convert.ToString(objReader["User_Name"]);

                                UserList.Add(st);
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
