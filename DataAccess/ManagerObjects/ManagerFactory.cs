namespace Acurus.Capella.DataAccess.ManagerObjects
{
    public interface IManagerFactory
    {
        // Get Methods
        //IFieldLookupManager GetFieldLookupManager();
        //IFieldLookupManager GetFieldLookupManager(INHibernateSession session);

    }

    public class ManagerFactory : IManagerFactory
    {
        #region Constructors

        public ManagerFactory()
        {
        }

        #endregion


        #region Get Methods
        //public IUserLookupManager GetUserookupManager()
        //{
        //    return new UserLookupManager();
        //}
        //public IUserLookupManager GetUserookupManager(INHibernateSession session)
        //{
        //    return new UserLookupManager(session);
        //}
        #endregion
    }
}
