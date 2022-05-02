using System;
using System.Collections;
using System.Collections.Generic;
using System.Data;
using System.Data.Linq;
using Acurus.Capella.Core.DomainObjects;
using Acurus.Capella.Core.DTO;
using NHibernate;
using NHibernate.Criterion;
using Acurus.Capella.Core;
using System.IO;
using System.Runtime.Serialization;
using System.Xml;
using System.Web;
using System.Diagnostics;
using MySql.Data.MySqlClient;


namespace Acurus.Capella.DataAccess.ManagerObjects
{

    public partial interface IEncounterManager : IManagerBase<Encounter, ulong>
    {
         IList<WorkFlow> GetWorkFlowMapListForReports();
         IList<WorkFlow> GetWorkFlowMapListForReports(string sApplication);
         DataTable Getpresupperbill(string sApplication, string FromDate, string ToDate, string FacilityName, string PatientID, string PhysicianID, string future);
    }
    public partial class EncounterManager : ManagerBase<Encounter, ulong>, IEncounterManager
    {


        #region Constructors

        public EncounterManager()
            : base()
        {

        }
        public EncounterManager(INHibernateSession session)
            : base(session)
        {

        }
        #endregion
        string strLineitem;
        Hashtable result = new Hashtable();
        #region Get Methods



        
        public IList<WorkFlow> GetWorkFlowMapListForReports()
        {

            IList<WorkFlow> WFMapList = new List<WorkFlow>();
            WorkFlow objwfobject;
            using (ISession iMySession = NHibernateSessionManager.Instance.CreateISession())
            {
                IQuery query = iMySession.GetNamedQuery("GetWorflowProcessForReports");
                ArrayList aryWFList = new ArrayList(query.List());


                if (aryWFList != null)
                {
                    for (int i = 0; i < aryWFList.Count; i++)
                    {
                        objwfobject = new WorkFlow();
                        object oj = (object)aryWFList[i];
                        objwfobject.To_Process = oj.ToString();
                        WFMapList.Add(objwfobject);
                    }
                }
                iMySession.Close();
            }
            return WFMapList;
        }
        public DataTable Getpresupperbill(string sApplication, string FromDate, string ToDate, string FacilityName, string PatientID, string PhysicianID, string future)
        {
            DataTable rdt = new DataTable();
            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    using (MySqlCommand cmd = new MySqlCommand("PRE_SUPERBILL_REPORT", con))
                    {
                        cmd.CommandType = CommandType.StoredProcedure;
                        //cmd.Parameters.AddWithValue("FromDate", FromDate);
                        //cmd.Parameters.AddWithValue("ToDate", ToDate);
                        //cmd.Parameters.AddWithValue("FacilityName", FacilityName);
                        //cmd.Parameters.AddWithValue("PatientID", PatientID);
                        //cmd.Parameters.AddWithValue("PhysicianID", PhysicianID);
                        //cmd.Parameters.AddWithValue("future", future);
                        cmd.Parameters.Clear();
                        cmd.Parameters.AddWithValue("FromDate", FromDate);
                        cmd.Parameters.AddWithValue("ToDate", ToDate);
                        cmd.Parameters.AddWithValue("FacilityName", FacilityName);
                        cmd.Parameters.AddWithValue("PatientID", PatientID);
                        cmd.Parameters.AddWithValue("PhysicianID", PhysicianID);
                        cmd.Parameters.AddWithValue("future", future);                       
                        using (MySqlDataAdapter sda = new MySqlDataAdapter(cmd))
                        {
                            sda.Fill(rdt);
                        }
                    }
                    con.Close();
                }
            }
            catch (Exception e)
            {
                throw;
            }
            return rdt;
        }

        public IList<WorkFlow> GetWorkFlowMapListForReports(string sApplication)
        {
            IList<WorkFlow> WFMapList = new List<WorkFlow>();
            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    string query = "select distinct to_process from workflow where Obj_Type in ('encounter','documentation','document review') order by to_process";

                    using (MySqlCommand cmd = new MySqlCommand(query, con))
                    {
                        cmd.CommandText = query;
                        cmd.CommandType = System.Data.CommandType.Text;
                        try
                        {
                            MySqlDataReader objReader = cmd.ExecuteReader();
                            while (objReader.Read())
                            {
                                WorkFlow wf = new WorkFlow();
                                wf.To_Process = Convert.ToString(objReader["to_process"]);

                                WFMapList.Add(wf);
                            }
                        }
                        catch (Exception e)
                        {
                            throw;
                        }
                    }
                    con.Close();
                }
            }
            catch (Exception e)
            {
                throw;
            } 
            return WFMapList;
        }
        // //select distinct to_process from workflow where Obj_Type in ('encounter','documentation','document review') order by to_process
        #endregion

       
    }
}
