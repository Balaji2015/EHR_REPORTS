using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Serialization;
using System.Text;

namespace Acurus.Capella.Core.DomainObjects
{
    [Serializable]
    [DataContract] 
    public partial class MachineTechnicianLibrary : BusinessBase<ulong>
    {
          #region Declarations
        private ulong _Id=0;
        private string _Machine_Name = string.Empty;
        private int _Physician_Library_ID = 0;
        private string _Status=string.Empty;
      
       
        #endregion

        #region Constructors

        public MachineTechnicianLibrary() { }

        #endregion

        #region Methods
        public override int GetHashCode()
        {
            System.Text.StringBuilder sb = new System.Text.StringBuilder();
            sb.Append(this.GetType().FullName);
            sb.Append(_Id);
            sb.Append(_Machine_Name);
            sb.Append(_Physician_Library_ID);
            sb.Append(_Status);
           
            return sb.ToString().GetHashCode();
        }

        #endregion

        #region properties

        
        [DataMember]
        public virtual string Machine_Name
        {
            get { return _Machine_Name; }
            set { _Machine_Name = value; }
        }
        [DataMember]
        public virtual int Physician_Library_ID
        {
            get { return _Physician_Library_ID; }
            set { _Physician_Library_ID = value; }
        }
        [DataMember]
        public virtual string Status
        {
            get { return _Status; }
            set { _Status = value; }
        }
        
        #endregion
    }
}
