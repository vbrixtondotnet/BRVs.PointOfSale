namespace POS.WebApi.API.Models;

public class SalesReportMasterListResponse
{
    public int ReportId { get; set; }

    public DateOnly ReportDate { get; set; }

    public required string SubmittedBy { get; set; }
}
