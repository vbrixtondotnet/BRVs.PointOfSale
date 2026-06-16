namespace POS.WebApi.API.Models;

public class SubmitInventoryReportResponse
{
    public int InventoryReportCount { get; set; }

    public int ReplenishmentCount { get; set; }

    public DateOnly ReportDate { get; set; }
}
