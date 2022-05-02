using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Runtime.Serialization;

namespace Acurus.Capella.Core.DomainObjects
{
    public partial class ClinicalDecisionSupport:BusinessBase<ulong>
    {
         #region Declarations

        private string _Source_Attributes = string.Empty;
        private string _Developer = string.Empty;
        private string _Funding_Source = string.Empty;
        private string _Message = string.Empty;
        private string _Where_Criteria = string.Empty;
        private string _Clinincal_Decision_Name = string.Empty;
        private string _Rules = string.Empty;
        private string  _Link = string.Empty;
        private string _Release_Date = string.Empty;
        private string _Entity_Name = string.Empty;
        private string _SCN_Name = string.Empty;
        


        #endregion

        #region Constructors

        public ClinicalDecisionSupport() { }

        #endregion

        #region Methods

        public override int GetHashCode()
        {
            System.Text.StringBuilder sb = new System.Text.StringBuilder();
            sb.Append(this.GetType().FullName);
            sb.Append(_Source_Attributes);
            sb.Append(_Developer);
            sb.Append(_Funding_Source);
            sb.Append(_Message);
            sb.Append(_Where_Criteria);
            sb.Append(_Clinincal_Decision_Name);
            sb.Append(_Rules);
            sb.Append(_Link);
            sb.Append(_Release_Date);
            sb.Append(_Entity_Name);
            sb.Append(_SCN_Name);
            return sb.ToString().GetHashCode();
        }

        #endregion

        #region Properties

       
        [DataMember]
        public virtual string Source_Attributes
        {
            get { return _Source_Attributes; }
            set { _Source_Attributes = value; }
        }

        [DataMember]
        public virtual string Developer
        {
            get { return _Developer; }
            set { _Developer = value; }
        }

        [DataMember]
        public virtual string Funding_Source
        {
            get { return _Funding_Source; }
            set { _Funding_Source = value; }
        }

        [DataMember]
        public virtual string Message
        {
            get { return _Message; }
            set { _Message = value; }
        }

        [DataMember]
        public virtual string Where_Criteria
        {
            get { return _Where_Criteria; }
            set { _Where_Criteria = value; }
        }

        [DataMember]
        public virtual string Clinincal_Decision_Name
        {
            get { return _Clinincal_Decision_Name; }
            set { _Clinincal_Decision_Name = value; }
        }

        [DataMember]
        public virtual string Rules
        {
            get { return _Rules; }
            set { _Rules = value; }
        }

        [DataMember]
        public virtual string Link
        {
            get { return _Link; }
            set { _Link = value; }
        }
        [DataMember]
        public virtual string Release_Date
        {

            get { return _Release_Date; }
            set { _Release_Date = value; }
        
        }
        [DataMember]
        public virtual string Entity_Name
        {

            get { return _Entity_Name; }
            set { _Entity_Name = value; }

        }
        [DataMember]
        public virtual string SCN_Name
        {

            get { return _SCN_Name; }
            set { _SCN_Name = value; }

        }       
        #endregion
    }
}
