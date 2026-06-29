namespace POS.WebApi.Services.Dtos;

public class SalesReportMasterListDto
{
    public int ReportId { get; set; }

    public DateOnly ReportDate { get; set; }

    public required string SubmittedBy { get; set; }
}
