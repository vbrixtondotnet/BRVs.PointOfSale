namespace POS.WebApi.Services.Dtos;

public class SubmitInventoryReportResultDto
{
    public int InventoryReportCount { get; set; }

    public int ReplenishmentCount { get; set; }

    public DateOnly ReportDate { get; set; }
}
