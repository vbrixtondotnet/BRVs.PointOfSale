namespace POS.WebApi.Data.Entities;

public class BranchInventorySettings
{
    public int Id { get; set; }

    public int InventoryItemId { get; set; }

    public int BranchId { get; set; }

    public int BeginningQty { get; set; }

    public int CriticalQty { get; set; }

    public int CurrentQty { get; set; }

    public int TotalQty { get; set; }

    public int TotalUsed { get; set; }

    public DateTime DateCreated { get; set; }

    public DateTime DateModified { get; set; }

    public InventoryItem InventoryItem { get; set; } = null!;

    public Branch Branch { get; set; } = null!;
}
