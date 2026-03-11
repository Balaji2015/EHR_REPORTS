
using System.Runtime.Serialization;
using System;

namespace Acurus.Capella.Core.DomainObjects
{
    [Serializable]
    public partial class Lab : BusinessBase<string>
    {

        #region Declarations

        private string _Lab_Name = string.Empty;
        private string _Lab_Type = string.Empty;
        private string _Created_By = string.Empty;       
        private DateTime _Created_Date_And_Time = DateTime.MinValue;
        private string _Modified_By = string.Empty;
        private DateTime _Modified_Date_And_Time = DateTime.MinValue;
        private int _Sort_Order = 0;
        private string _Category = string.Empty;     
        #endregion

        #region constuctors

        public Lab() { }

        #endregion

        #region Methods

        public override int GetHashCode()
        {
            System.Text.StringBuilder sb = new System.Text.StringBuilder();
            sb.Append(this.GetType().FullName);
            sb.Append(_Lab_Name);
            sb.Append(_Lab_Type);
            sb.Append(_Created_By);
            sb.Append(_Created_Date_And_Time);
            sb.Append(_Modified_By);
            sb.Append(_Modified_Date_And_Time);
            sb.Append(_Sort_Order);
            sb.Append(_Category);          
            return sb.ToString().GetHashCode();
        }

        #endregion

        #region properties
        [DataMember]
        public virtual string Lab_Name
        {
            get { return _Lab_Name; }
            set
            {
                _Lab_Name = value;
            }
        }
        [DataMember]
        public virtual string Lab_Type
        {
            get { return _Lab_Type; }
            set
            {
                _Lab_Type = value;
            }
        }
        [DataMember]
        public virtual string Created_By
        {
            get { return _Created_By; }
            set
            {
                _Created_By = value;
            }
        }
        [DataMember]
        public virtual DateTime Created_Date_And_Time
        {
            get { return _Created_Date_And_Time; }
            set
            {
                _Created_Date_And_Time = value;
            }
        }
        [DataMember]
        public virtual string Modified_By
        {
            get { return _Modified_By; }
            set
            {
                _Modified_By = value;
            }
        }
        [DataMember]
        public virtual DateTime Modified_Date_And_Time
        {
            get { return _Modified_Date_And_Time; }
            set
            {
                _Modified_Date_And_Time = value;
            }
        }
        [DataMember]
        public virtual int Sort_Order
        {
            get { return _Sort_Order; }
            set
            {
                _Sort_Order = value;
            }
        }
        [DataMember]
        public virtual string Category
        {
            get { return _Category; }
            set
            {
                _Category = value;
            }
        }

       
        #endregion
    }
}
