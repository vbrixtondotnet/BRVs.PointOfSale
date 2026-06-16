namespace POS.WebApi.API.Models;

public class SubmitInventoryReportItemRequest
{
    public int ItemId { get; set; }

    public required string ItemName { get; set; }

    public int QtyStart { get; set; }

    public int QtyEnd { get; set; }

    public required string Unit { get; set; }

    public decimal UnitCost { get; set; }
}
