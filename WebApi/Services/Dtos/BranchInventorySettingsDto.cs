namespace POS.WebApi.Services.Dtos;

public class BranchInventorySettingsDto
{
    public int InventoryItemId { get; set; }

    public required string ItemName { get; set; }

    public int CriticalQty { get; set; }

    public decimal UnitCost { get; set; }
}
