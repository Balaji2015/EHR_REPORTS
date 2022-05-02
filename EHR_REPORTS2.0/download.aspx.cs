using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using iTextSharp.text;
using iTextSharp.text.pdf;
using System.Configuration;
using Acurus.Capella.DataAccess.ManagerObjects;
using System.Data;
using MySql.Data.MySqlClient; 

namespace Acurus.Capella.UI
{
    public partial class download : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            string sProjectType = Request["ProjectType"].ToString();
            string sFromDate = Request["FromDate"].ToString();
            string sToDate = Request["ToDate"].ToString();
            string sFacilityName = Request["FacilityName"].ToString();
            string sPatientID = Request["PatientID"].ToString();
            string sPhysicianID = Request["PhysicianID"].ToString();
            string sfuture = Request["future"].ToString();
            GenertePDF(sProjectType, sFromDate, sToDate, sFacilityName, sPatientID, sPhysicianID, sfuture);
            //ScriptManager.RegisterStartupScript(this, this.Page.GetType(), "", "StopLoadingImage();", true);
           
        }
        public void GenertePDF(string sApplication, string FromDate, string ToDate, string FacilityName, string PatientID, string PhysicianID, string future)
        {
            future = "Y";
            EncounterManager emg = new EncounterManager();
            DataTable dt = new DataTable();
            //dt = emg.Getpresupperbill(sApplication, FromDate, ToDate, FacilityName, PatientID, PhysicianID, future);
            DataTable rdt = new DataTable();
            string connectionString = string.Empty;
            connectionString = System.Configuration.ConfigurationManager.ConnectionStrings["connectEHR_" + sApplication.ToUpper()].ToString();
            try
            {
                using (MySqlConnection con = new MySqlConnection(connectionString))
                {
                    con.Open();
                    using (MySqlCommand cmd = new MySqlCommand("PRE_SUPERBILL_DOWNLOAD", con))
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
                        cmd.CommandTimeout = 600;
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

            if (rdt.Rows.Count > 0)
            {
                try
                {
                    using (System.IO.MemoryStream memoryStream = new System.IO.MemoryStream())
                    {
                        //Document pdfDoc = new Document(PageSize.A4, 25, 10, 25, 10);
                        Document pdfDoc = new Document(PageSize.A4, 0, 0, 5, 5);
                        //Document pdfDoc = new Document(new Rectangle(600, 800), 0, 0, 0, 0);
                        //PdfWriter pdfWriter = PdfWriter.GetInstance(pdfDoc, Response.OutputStream);
                        PdfWriter pdfWriter = PdfWriter.GetInstance(pdfDoc, memoryStream);
                        pdfDoc.Open();

                        for (int i = 0; i < rdt.Rows.Count; i++)
                        {

                            pdfDoc.NewPage();
                            PdfPTable pdfTable = new PdfPTable(new float[] { 10, 10, 10, 10, 10 });
                            //pdfTable.TotalWidth = 700f;
                            iTextSharp.text.Image jpg = iTextSharp.text.Image.GetInstance(ConfigurationManager.AppSettings["AcurusLogoPath"] + "\\Superbill.png");

                            BaseFont bfTimes = BaseFont.CreateFont(BaseFont.TIMES_BOLD, BaseFont.CP1252, false);
                            Font onlyHeaderBoldFont = new Font(bfTimes, 11);

                            pdfTable = new PdfPTable(new float[] { 10, 10, 10, 10, 10 });
                            //pdfTable.TotalWidth = 700f;
                            pdfTable.DefaultCell.Border = 0;
                            PdfPCell pdfCell = CreateCell("Date Elig Checked:", "SubHeader");
                            pdfCell.Border = 0;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("------/------/------", "Text");
                            pdfCell.Border = 0;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("Provider Name", "SubHeader");
                           
                            pdfCell.Border = 0;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("Rep Initials:", "SubHeader");
                            pdfCell.Border = 0;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("----------------", "Text");
                            pdfCell.Border = 0;
                            pdfTable.AddCell(pdfCell);

                            pdfCell = CreateCell("Reference #", "SubHeader");
                            pdfCell.Border = 0;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("-------------------", "Text");
                            pdfCell.Border = 0;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("--------------------------------------------", "Text");
                            pdfCell.Colspan = 3;
                            pdfCell.Border = 0;
                            pdfTable.AddCell(pdfCell);
                            pdfTable.SpacingAfter = 10;
                            pdfDoc.Add(pdfTable);


                            //pdfDoc.Add(new Paragraph("     "));                  
                            pdfTable = new PdfPTable(new float[] { 10, 10, 10, 10 });
                            //pdfTable.TotalWidth = 700f;
                            pdfCell = CreateCell("Patient Name", "SubHeader");
                            pdfCell.HorizontalAlignment = iTextSharp.text.Element.ALIGN_CENTER;
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("DOB", "SubHeader");
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.HorizontalAlignment = iTextSharp.text.Element.ALIGN_CENTER;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("Patient Account#", "SubHeader");
                            pdfCell.HorizontalAlignment = iTextSharp.text.Element.ALIGN_CENTER;
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("Appointment Date/Time /Reason", "SubHeader");
                            pdfCell.HorizontalAlignment = iTextSharp.text.Element.ALIGN_CENTER;
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);

                            pdfCell = CreateCell(rdt.Rows[i].Field<string>("Patient_Name"), "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell(DateTime.Parse(rdt.Rows[i].ItemArray[3].ToString()).ToString("dd-MMM-yyyy"), "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell(rdt.Rows[0].Field<uint>("Patient_AC").ToString(), "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            //pdfCell = CreateCell(rdt.Rows[0].Field<string>("Appointment_Date") + "/" + rdt.Rows[0].Field<string>("Appointment_Time"), "Text");
                            pdfCell = CreateCell(DateTime.Parse(rdt.Rows[i].ItemArray[7].ToString()).ToString("dd-MMM-yyyy") + "/" + rdt.Rows[i].ItemArray[8].ToString(), "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);


                            pdfCell = CreateCell("Insurance (Primary)", "SubHeader");
                            pdfCell.HorizontalAlignment = iTextSharp.text.Element.ALIGN_CENTER;
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("Member ID (Primary)", "SubHeader");
                            pdfCell.HorizontalAlignment = iTextSharp.text.Element.ALIGN_CENTER;
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.Colspan = 2;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("HMO/PPO/OTHER (Medicare/Medical,etc.)", "SubHeader");
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);

                            pdfCell = CreateCell(rdt.Rows[i].Field<string>("Insurance_Plan_Name"), "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("", "Text");
                            pdfCell.Colspan = 2;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("", "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);


                            pdfCell = CreateCell("IPA(Primary)", "SubHeader");
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("Copay", "SubHeader");
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("Auth Needed", "SubHeader");
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("Insurance (Secoundry) YES NO", "SubHeader");
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);

                            pdfCell = CreateCell("Test", "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("", "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("", "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("", "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);

                            pdfCell = CreateCell("Insurance (Secoundry)", "SubHeader");
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("Member ID (Secoundry)", "SubHeader");
                            pdfCell.HorizontalAlignment = iTextSharp.text.Element.ALIGN_CENTER;
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.Colspan = 2;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("HMO/PPO/OTHER (Medicare/Medical,etc.)", "SubHeader");
                            pdfCell.BackgroundColor = BaseColor.LIGHT_GRAY;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);

                            pdfCell = CreateCell("Test", "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("", "Text");
                            pdfCell.Colspan = 2;
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfCell = CreateCell("", "Text");
                            pdfCell.PaddingBottom = 2f;
                            pdfTable.AddCell(pdfCell);
                            pdfTable.SpacingAfter = 10;
                            pdfDoc.Add(pdfTable);


                            //pdfDoc.Add(new Paragraph("     "));
                            pdfTable = new PdfPTable(new float[] { 10, 10, 10, 10 });
                            //pdfTable.TotalWidth = 700f;
                            PdfPCell imageCell = new PdfPCell(jpg, true);
                            imageCell.Colspan = 4; // either 1 if you need to insert one cell
                            imageCell.Border = 0;
                            imageCell.BorderColorTop = BaseColor.BLACK;
                            imageCell.BorderWidthTop = .5f;
                            imageCell.BorderColorLeft = BaseColor.BLACK;
                            imageCell.BorderWidthLeft = .5f;
                            imageCell.BorderColorRight = BaseColor.BLACK;
                            imageCell.BorderWidthRight = .5f;
                            imageCell.BorderColorBottom = BaseColor.BLACK;
                            imageCell.BorderWidthBottom = .5f;
                            pdfTable.AddCell(imageCell);
                            pdfDoc.Add(pdfTable);

                        }



                        pdfWriter.CloseStream = false;
                        pdfDoc.Close();

                        byte[] bytes = memoryStream.ToArray();
                        memoryStream.Close();
                        Response.Clear();

                        Response.Buffer = true;
                        Response.ContentType = "application/pdf";
                        Response.AddHeader("content-disposition", "attachment;filename=PRE_SUPERBILL.pdf");
                        Response.Cache.SetCacheability(HttpCacheability.NoCache);
                        //Response.Write(pdfDoc);
                        Response.BinaryWrite(bytes);
                        Response.End();
                        Response.Close();
                    }
                  
                }
                catch (Exception ex)
                { Response.Write(ex.Message); }
            }
            else
            {
                ScriptManager.RegisterStartupScript(this, this.Page.GetType(), string.Empty, "down();", true);
                return;
            }
        }
        public static PdfPCell CreateCell(string sText, string sType)
        {           
            BaseFont bfTimes = BaseFont.CreateFont(BaseFont.TIMES_BOLD, BaseFont.CP1252, false);
            Font gridheaderFont = new Font(bfTimes, 10);


            bfTimes = BaseFont.CreateFont(BaseFont.TIMES_ROMAN, BaseFont.CP1252, false);
            Font normalFont = new Font(bfTimes, 10);


            bfTimes = BaseFont.CreateFont(BaseFont.TIMES_BOLD, BaseFont.CP1252, false);
            Font reducedFont = new Font(bfTimes, 9);


            bfTimes = BaseFont.CreateFont(BaseFont.TIMES_BOLD, BaseFont.CP1252, false);
            Font FontHeader = new Font(bfTimes, 10);

            bfTimes = BaseFont.CreateFont(BaseFont.TIMES_BOLD, BaseFont.CP1252, false);
            Font PatientNameText = new Font(bfTimes, 10);


            PdfPCell cell = new PdfPCell();
            if (sType == "Header")
            {
                Paragraph par = new Paragraph(sText, reducedFont);
                cell.HorizontalAlignment = PdfPCell.ALIGN_CENTER;
                cell.VerticalAlignment = PdfPCell.ALIGN_MIDDLE;
                cell.AddElement(par);
            }
            else if (sType == "SubHeader")
            {
                Paragraph par = new Paragraph(sText, gridheaderFont);
                cell.HorizontalAlignment = PdfPCell.ALIGN_CENTER;
                cell.VerticalAlignment = PdfPCell.ALIGN_MIDDLE;
                cell.AddElement(par);
            }
            else if (sType == "Text")
            {
                Paragraph par = new Paragraph(sText, normalFont);
                cell.AddElement(par);
            }
            else if (sType == "FontHeader")
            {
                Paragraph par = new Paragraph(sText, FontHeader);
                cell.AddElement(par);
            }
            else if (sType == "PatientNameText")
            {
                Paragraph par = new Paragraph(sText, PatientNameText);
                cell.AddElement(par);
            }

            return cell;
        }
    }
}