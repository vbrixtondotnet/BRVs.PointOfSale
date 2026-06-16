namespace POS.WebApi.Data.Entities;

public class InventoryList
{
    public int Id { get; set; }

    public int InventoryItemId { get; set; }

    public int BranchId { get; set; }

    public int QtyStart { get; set; }

    public int QtyEnd { get; set; }

    public DateOnly Date { get; set; }

    public DateTime DateCreated { get; set; }

    public DateTime DateModified { get; set; }

    public InventoryItem InventoryItem { get; set; } = null!;

    public Branch Branch { get; set; } = null!;
}
