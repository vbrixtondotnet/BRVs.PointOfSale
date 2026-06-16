namespace POS.WebApi.Data.Entities;

public class InventoryReport
{
    public int Id { get; set; }

    public int ReportId { get; set; }

    public int ItemId { get; set; }

    public required string ItemName { get; set; }

    public int QtyStart { get; set; }

    public int QtyEnd { get; set; }

    public required string Unit { get; set; }

    public decimal UnitCost { get; set; }

    public InventoryReportMaster Report { get; set; } = null!;

    public InventoryItem InventoryItem { get; set; } = null!;
}
