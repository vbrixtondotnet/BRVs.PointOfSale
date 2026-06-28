namespace POS.WebApi.Data.Entities;

public class InventoryReportItemsNeeded
{
    public int Id { get; set; }

    public int ReportId { get; set; }

    public required string Description { get; set; }

    public DateTime DateCreated { get; set; }

    public InventoryReportMaster Report { get; set; } = null!;
}
