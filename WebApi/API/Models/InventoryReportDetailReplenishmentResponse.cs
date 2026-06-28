namespace POS.WebApi.API.Models;

public class InventoryReportDetailReplenishmentResponse
{
    public int ItemId { get; set; }

    public required string ItemName { get; set; }

    public int QtyEnd { get; set; }

    public int CriticalQty { get; set; }

    public decimal UnitCost { get; set; }
}
