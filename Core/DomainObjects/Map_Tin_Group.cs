using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Serialization;
using System.Text;

namespace Acurus.Capella.Core.DomainObjects
{
    [Serializable]
    public partial class Map_Tin_Group : BusinessBase<string>
    {
        #region Declarations

        private string _Physician_ID = string.Empty;
        private string _Tin_ID = string.Empty;
        private string _Group_ID = string.Empty;
        private string _Facility_Name = string.Empty;
        #endregion

        #region constuctors

        public Map_Tin_Group() { }

        #endregion

        #region Methods

        public override int GetHashCode()
        {
            System.Text.StringBuilder sb = new System.Text.StringBuilder();
            sb.Append(this.GetType().FullName);
            sb.Append(_Physician_ID);
            sb.Append(_Tin_ID);
            sb.Append(_Group_ID);
            sb.Append(_Facility_Name);

            return sb.ToString().GetHashCode();
        }

        #endregion

        #region properties
        [DataMember]
        public virtual string Physician_ID
        {
            get { return _Physician_ID; }
            set
            {
                _Physician_ID = value;
            }
        }

        [DataMember]
        public virtual string Tin_ID
        {
            get { return _Tin_ID; }
            set
            {
                _Tin_ID = value;
            }
        }

        [DataMember]
        public virtual string Group_ID
        {
            get { return _Group_ID; }
            set
            {
                _Group_ID = value;
            }
        }
        [DataMember]
        public virtual string Facility_Name
        {
            get { return _Facility_Name; }
            set
            {
                _Facility_Name = value;
            }
        }
        #endregion

    }
}
