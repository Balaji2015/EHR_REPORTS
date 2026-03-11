using System;
using System.Collections.Generic;
using System.Text;
using NHibernate;
using NHibernate.Criterion;
using System.Collections;

namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public interface IManagerBase<T, TKey> : IDisposable
    {
        // Get Methods
        T GetById(TKey Id);
        IList<T> GetAll();
        //IList<T> GetAll(int maxResults);
        IList<T> GetByCriteria(params ICriterion[] criterionList);
        //IList<T> GetByCriteria(int maxResults, params ICriterion[] criterionList);
        T GetUniqueByCriteria(params ICriterion[] criterionList);
        IList<T> GetByExample(T exampleObject, params string[] excludePropertyList);
        IList<T> GetByQuery(string query);
        //IList<T> GetByQuery(string query);
        T GetUniqueByQuery(string query);

        // Misc Methods
        void SetFetchMode(string associationPath, FetchMode mode);
        ICriteria CreateCriteria();

        // CRUD Methods
        //object Save(T entity);
        //void SaveOrUpdate(T entity);
        //void Delete(T entity);
        //void Update(T entity);

        //IList<T> Save(IList<T> entity);
        //void SaveOrUpdate(IList<T> entity);
        //void Delete(IList<T> entity);
        //void Update(IList<T> entity);

        //        void Refresh(T entity);
        //        void Evict(T entity);
        //        IList<object> Save(IList<T> entity);
        //        void SaveOrUpdate(IList<T> entity);
        //        void Delete(IList<T> entity);
        //        void Update(IList<T> entity);

        //        void Delete(IList<T> entityList, ISession session);
        //void Update(IList<T> entityList, ISession session);
        //IList<object> Save(IList<T> entityList, ISession session);

        //void SaveUpdateDelete(IList<T> saveList, IList<T> updateList, IList<T> deleteList);
        void SaveUpdateDeleteWithTransaction(ref IList<T> saveList, IList<T> updateList, IList<T> deleteList, string MACAddress);
        int SaveUpdateDeleteWithoutTransaction(ref IList<T> saveList, IList<T> updateList, IList<T> deleteList, ISession MySession, string MACAddress);
        //void SaveUpdateDelete(T saveObj, T updateObj, T delObj);

        // Properties
        System.Type Type { get; }
        INHibernateSession Session { get; }
    }

    public abstract partial class ManagerBase<T, TKey> : IManagerBase<T, TKey>
    {
        #region Declarations

        //private static readonly ILog logger = LogManager.GetLogger(typeof(ManagerBase<T, TKey>));

        protected INHibernateSession session;
        //protected int defaultMaxResults = 25;// Convert.ToInt32(System.Configuration.ConfigurationManager.AppSettings["NHibernate_defaultMaxResults"].ToString());

        private bool _disposed = false;
        private Dictionary<string, FetchMode> _fetchModeMap = new Dictionary<string, FetchMode>();

        #endregion

        #region Constructors

        public ManagerBase()
            : this(NHibernateSessionManager.Instance.Session) { }
        public ManagerBase(INHibernateSession session)
        {
            this.session = session;
            this.session.IncrementRefCount();
        }

        ~ManagerBase()
        {
            Dispose(true);
        }

        #endregion

        #region Get Methods

        public virtual T GetById(TKey id)
        {
            return (T)Session.GetISession().Get(typeof(T), id);
        }

        public IList<T> GetAll()
        {
            return GetByCriteria();
        }
        //public IList<T> GetAll(int maxResults)
        //{
        //    return GetByCriteria(maxResults);
        //}

        public int GetCount(string entityName)
        {
            int rowCount = 0;
            ICriteria criteria = Session.GetISession().CreateCriteria(entityName);
            criteria.SetProjection(Projections.RowCount());
            IList result = criteria.List();
            if (result.Count > 0)
                rowCount = (int)result[0];
            return rowCount;
        }

        public IList<T> GetLimit(int startIndex, int maxSize, string entityName)
        {
            ICriteria criteria = Session.GetISession().CreateCriteria(entityName);
            criteria.SetFirstResult(startIndex).SetMaxResults(maxSize);
            return criteria.List<T>();
        }

        //public IList<T> GetByCriteria(params ICriterion[] criterionList)
        //{
        //    return GetByCriteria( criterionList);
        //}
        public IList<T> GetByCriteria(params ICriterion[] criterionList)
        {

            ICriteria criteria = CreateCriteria();  //.SetMaxResults(maxResults);

            foreach (ICriterion criterion in criterionList)
                criteria.Add(criterion);

            IList<T> list = criteria.List<T>();


            return list;
        }
        public IList<T> GetByCriteria(int maxResults, int pageNumber, ICriteria criteria)
        {
            if (criteria.List<T>().Count >= maxResults)
            {
                criteria.SetMaxResults(maxResults);
                criteria.SetFirstResult((pageNumber - 1) * maxResults);
            }

            IList<T> list = criteria.List<T>();

            return list;
        }

        public T GetUniqueByCriteria(params ICriterion[] criterionList)
        {
            ICriteria criteria = CreateCriteria();

            foreach (ICriterion criterion in criterionList)
                criteria.Add(criterion);

            return criteria.UniqueResult<T>();
        }

        public IList<T> GetByExample(T exampleObject, params string[] excludePropertyList)
        {
            ICriteria criteria = CreateCriteria();
            Example example = Example.Create(exampleObject);

            foreach (string excludeProperty in excludePropertyList)
                example.ExcludeProperty(excludeProperty);

            criteria.Add(example);

            return criteria.List<T>();
        }

        //public IList<T> GetByQuery(string query)
        //{
        //    return GetByQuery( query);
        //}
        public IList<T> GetByQuery(string query)
        {
            IQuery iQuery = Session.GetISession().CreateQuery(query); // .SetMaxResults(maxResults);
            return iQuery.List<T>();
        }

        public IList<T> GetByQuery(int maxResults, int pageNumber, string query)
        {
            IQuery iQuery = Session.GetISession().CreateQuery(query).SetMaxResults(maxResults);
            iQuery.SetFirstResult(maxResults * pageNumber);
            return iQuery.List<T>();
        }

        public T GetUniqueByQuery(string query)
        {
            IQuery iQuery = Session.GetISession().CreateQuery(query);
            return iQuery.UniqueResult<T>();

        }

        #endregion

        #region Misc Methods

        public void SetFetchMode(string associationPath, FetchMode mode)
        {
            if (!_fetchModeMap.ContainsKey(associationPath))
                _fetchModeMap.Add(associationPath, mode);
        }

        public ICriteria CreateCriteria()
        {
            ICriteria criteria = Session.GetISession().CreateCriteria(typeof(T));

            foreach (var pair in _fetchModeMap)
                criteria = criteria.SetFetchMode(pair.Key, pair.Value);

            return criteria;
        }

        #endregion

        #region CRUD Methods

        private object Save(T entity)
        {
            return Session.GetISession().Save(entity);
        }
        private void SaveOrUpdate(T entity)
        {
            Session.GetISession().SaveOrUpdate(entity);
        }
        private IList<object> Save(IList<T> entityList)
        {
            IList<object> savedObjects = new List<object>();
            ISession session = Session.GetISession();
            ITransaction trans = null;
            try
            {
                trans = session.BeginTransaction();
                foreach (T entity in entityList)
                {
                    object obj = session.Save(entity);
                    savedObjects.Add(obj);
                }
                session.Flush();
                trans.Commit();
            }
            catch (NHibernate.Exceptions.GenericADOException ex)
            {
                trans.Rollback();
                // MySession.Close();
                throw new Exception(ex.Message);
            }
            catch (Exception e)
            {
                trans.Rollback();
                //MySession.Close();
                throw new Exception(e.Message);
            }
            finally
            {
                session.Close();
            }
            return savedObjects;
        }

        private void SaveOrUpdate(IList<T> entityList)
        {
            ISession session = Session.GetISession();
            ITransaction trans = null;
            try
            {
                trans = session.BeginTransaction();
                foreach (T entity in entityList)
                {
                    session.SaveOrUpdate(entity);
                }
                session.Flush();
                trans.Commit();
            }
            catch (NHibernate.Exceptions.GenericADOException ex)
            {
                trans.Rollback();
                // MySession.Close();
                throw new Exception(ex.Message);
            }
            catch (Exception e)
            {
                trans.Rollback();
                //MySession.Close();
                throw new Exception(e.Message);
            }
            finally
            {
                session.Close();
            }
        }

        private void Delete(IList<T> entityList)
        {
            ISession session = Session.GetISession();
            ITransaction trans = null;
            try
            {
                trans = session.BeginTransaction();
                foreach (T entity in entityList)
                {
                    session.Delete(entity);
                }
                session.Flush();
                trans.Commit();
            }
            catch (NHibernate.Exceptions.GenericADOException ex)
            {
                trans.Rollback();
                // MySession.Close();
                throw new Exception(ex.Message);
            }
            catch (Exception e)
            {
                trans.Rollback();
                //MySession.Close();
                throw new Exception(e.Message);
            }
            finally
            {
                session.Close();
            }
        }

        private void Update(IList<T> entityList)
        {
            ISession session = Session.GetISession();
            ITransaction trans = null;
            try
            {
                trans = session.BeginTransaction();
                foreach (T entity in entityList)
                {
                    session.Update(entity);
                }
                session.Flush();
                trans.Commit();
            }
            catch (NHibernate.Exceptions.GenericADOException ex)
            {
                trans.Rollback();
                // MySession.Close();
                throw new Exception(ex.Message);
            }
            catch (Exception e)
            {
                trans.Rollback();
                //MySession.Close();
                throw new Exception(e.Message);
            }
            finally
            {
                session.Close();
            }
        }

        private void Delete(T entity)
        {
            Session.GetISession().Delete(entity);
        }
        private void Update(T entity)
        {
            Session.GetISession().Update(entity);
        }

        private void Refresh(T entity)
        {
            Session.GetISession().Refresh(entity);
        }
        private void Evict(T entity)
        {
            Session.GetISession().Evict(entity);
        }

        private void Delete(IList<T> entityList, ISession session)
        {
            foreach (T entity in entityList)
            {
                session.Delete(entity);
            }
        }
        private void Update(IList<T> entityList, ISession session)
        {
            foreach (T entity in entityList)
            {
                session.Merge(entity);
            }
        }

        private IList<object> Save(IList<T> entityList, ISession session)
        {
            IList<object> savedObjects = new List<object>();
            foreach (T entity in entityList)
            {
                object obj = session.Save(entity);
                savedObjects.Add(obj);
            }
            return savedObjects;
        }

        int iTryCount = 0;

        public void SaveUpdateDeleteWithTransaction(ref IList<T> saveList, IList<T> updateList, IList<T> deleteList, string MACAddress)
        {
            iTryCount = 0;

        TryAgain:
            ISession session = Session.GetISession();

            NHibernateSessionUtility.Instance.MySession = session;
            NHibernateSessionUtility.Instance.MACAddress = MACAddress;
            ITransaction trans = null;

            try
            {
                trans = session.BeginTransaction();

                if (deleteList != null)
                {
                    Delete(deleteList, session);
                }

                if (saveList != null)
                {
                    Save(saveList, session);
                }

                if (updateList != null)
                {
                    Update(updateList, session);
                }

                session.Flush();
                //Added by Jisha for Delete AuditLog 
                if (deleteList != null)
                {


                }

                trans.Commit();
            }
            catch (NHibernate.Exceptions.GenericADOException ex)
            {
                if (ex.InnerException.Source.ToString().Contains("MySQL") == true)
                {
                    MySql.Data.MySqlClient.MySqlException excep = (MySql.Data.MySqlClient.MySqlException)ex.InnerException;

                    //Deadlock Error
                    if (excep.Number == 1213 && iTryCount < 5)
                    {
                        iTryCount++;
                        goto TryAgain;
                    }
                    else
                    {
                        trans.Rollback();
                        //session.Close();
                        throw new Exception(ex.Message);
                    }
                }

                else
                {
                    //if (ex.InnerException.Source.ToString().Contains("MySql.Data"))
                    //{
                    //    MySql.Data.MySqlClient.MySqlException excep = (MySql.Data.MySqlClient.MySqlException)ex.InnerException;
                    //    if (excep.Number == 1451)
                    //    {
                    //        trans.Rollback();
                    //        throw new Exception("Referrential Intergrity Exception Occured");
                    //    }
                    //}
                    trans.Rollback();
                    //session.Close();
                    throw new Exception(ex.Message);
                }
            }
            catch (Exception e)
            {
                trans.Rollback();
                //MySession.Close();
                throw new Exception(e.Message);
            }
            finally
            {
                session.Close();
            }
        }

        public int SaveUpdateDeleteWithoutTransaction(ref IList<T> saveList, IList<T> updateList, IList<T> deleteList, ISession MySession, string MACAddress)
        {
            int iResult = -1;

            ISession session = Session.GetISession();
            NHibernateSessionUtility.Instance.MySession = MySession;
            NHibernateSessionUtility.Instance.MACAddress = MACAddress;
            ITransaction trans = null;
            try
            {

                if (deleteList != null)
                {
                    Delete(deleteList, MySession);
                }

                if (saveList != null)
                {
                    Save(saveList, MySession);
                }

                if (updateList != null)
                {
                    Update(updateList, MySession);
                }

                iResult = 0;

                //Added by Jisha for Delete AuditLog 
                if (deleteList != null)
                {

                    //if (NHibernateSessionUtility.Instance.MyAuditLogList.Count > 0)
                    //{
                    //    if (typeof(T).AssemblyQualifiedName.ToString().Contains("Acurus.Capella.Core.DomainObjects.AuditLog") == false)
                    //    {
                    //        AuditLogManager auditLogManager = new AuditLogManager();

                    //        // auditLogManager.AppendToAuditLog(NHibernateSessionUtility.Instance.MyAuditLogList, session, NHibernateSessionUtility.Instance.MACAddress);

                    //        IDbCommand command = session.Connection.CreateCommand();
                    //        command.Connection = session.Connection;

                    //        //trans.Enlist(command);
                    //        AuditLog AuditLogRecord ;//= NHibernateSessionUtility.Instance.MyAuditLogList[k];
                    //        for (int k = 0; k < NHibernateSessionUtility.Instance.MyAuditLogList.Count; k++)
                    //        {
                    //            AuditLogRecord =  NHibernateSessionUtility.Instance.MyAuditLogList[k];
                    //            command.CommandText = "insert into audit_log values (0,'" + AuditLogRecord.Human_ID.ToString() + "','" + AuditLogRecord.Entity_Name + "','" +
                    //                AuditLogRecord.Transaction_Type + "','" + AuditLogRecord.Transaction_By + "','" +
                    //                AuditLogRecord.Transaction_Date_And_Time.ToString("yyyy-MM-dd hh:mm:ss") + "','" + AuditLogRecord.Entity_Id.ToString() + "','" +
                    //               AuditLogRecord.MAC_Address + "','" + AuditLogRecord.Old_Value + "','" + AuditLogRecord.New_Value + "','" + AuditLogRecord.Attribute + "')";
                    //            command.ExecuteNonQuery();
                    //        }

                    //        NHibernateSessionUtility.Instance.MyAuditLogList.Clear();                          
                    //    }
                    //}
                }



            }



            catch (NHibernate.Exceptions.GenericADOException ex)
            {


                if (ex.InnerException.Source.ToString().Contains("MySQL") == true)
                {
                    MySql.Data.MySqlClient.MySqlException excep = (MySql.Data.MySqlClient.MySqlException)ex.InnerException;

                    //Deadlock Error
                    if (excep.Number == 1213)
                    {
                        iResult = 2;
                        throw new Exception(ex.Message);
                    }
                    else
                    {
                        iResult = 1;
                        throw new Exception(ex.Message);
                    }
                }
                else
                {
                    ////if (ex.InnerException.Source.ToString().Contains("MySql.Data"))
                    ////{
                    ////    MySql.Data.MySqlClient.MySqlException excep = (MySql.Data.MySqlClient.MySqlException)ex.InnerException;
                    ////    if (excep.Number == 1451)
                    ////    {
                    ////        trans.Rollback();
                    ////        throw new Exception("Referrential Intergrity Exception Occured");
                    ////    }
                    ////}
                    //trans.Rollback();
                    //session.Close();
                    //throw;
                    iResult = 1;
                    trans.Rollback();
                    throw new Exception(ex.Message);
                }
            }
            catch (Exception ep)
            {
                iResult = 1;
                trans.Rollback();
                throw new Exception(ep.Message);
            }
            finally
            {

            }
            return iResult;
        }


        public void SaveDeleteForBuckets(IList<T> saveList, string tableName)
        {
            iTryCount = 0;

        TryAgain:
            ISession session = Session.GetISession();

            NHibernateSessionUtility.Instance.MySession = session;
            ITransaction trans = null;

            try
            {
                trans = session.BeginTransaction();
                //ICriteria crt = session.CreateCriteria(typeof(T));
                //IList<T> deleteList = crt.List<T>();
                //if (deleteList != null)
                {
                    //Delete(deleteList, session);
                    ISQLQuery sql = session.CreateSQLQuery("Delete from " + tableName);
                    sql.ExecuteUpdate();
                }

                if (saveList != null)
                {
                    session.Clear();
                    Save(saveList, session);
                }

                session.Flush();
                trans.Commit();
            }
            catch (NHibernate.Exceptions.GenericADOException ex)
            {
                if (ex.InnerException.Source.ToString().Contains("MySQL") == true)
                {
                    MySql.Data.MySqlClient.MySqlException excep = (MySql.Data.MySqlClient.MySqlException)ex.InnerException;

                    //Deadlock Error
                    if (excep.Number == 1213 && iTryCount < 5)
                    {
                        iTryCount++;
                        goto TryAgain;
                    }
                    else
                    {
                        trans.Rollback();
                        //session.Close();
                        throw new Exception(ex.Message);
                    }
                }
                else
                {
                    trans.Rollback();
                    //session.Close();
                    throw new Exception(ex.Message);
                }
            }
            catch (Exception e)
            {
                trans.Rollback();
                //MySession.Close();
                throw new Exception(e.Message);
            }
            finally
            {
                session.Close();
            }
        }

        #endregion


        #region Properties

        /// <summary>
        /// The NHibernate Session object is exposed only to the Manager class.
        /// It is recommended that you...
        /// ...use the the NHibernateSession methods to control Transactions (unless you specifically want nested transactions).
        /// ...do not directly expose the Flush method (to prevent open transactions from locking your DB).
        /// </summary>
        public System.Type Type
        {
            get { return typeof(T); }
        }
        public INHibernateSession Session
        {
            get { return session; }
        }

        #endregion

        #region IDisposable Members

        public void Dispose()
        {
            Dispose(false);
        }
        private void Dispose(bool finalizing)
        {
            if (!_disposed)
            {
                if (session != null)
                    session.DecrementRefCount();

                if (!finalizing)
                    GC.SuppressFinalize(this);

                _disposed = true;
            }
        }

        #endregion

    }
}
