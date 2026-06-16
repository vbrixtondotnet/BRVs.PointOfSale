namespace POS.WebApi.Data.Entities;

public class InventoryStart
{
    public int Id { get; set; }

    public int InventoryId { get; set; }

    public int BranchId { get; set; }

    public int QtyStart { get; set; }

    public DateOnly Date { get; set; }

    public DateTime DateCreated { get; set; }

    public DateTime DateModified { get; set; }

    public InventoryItem InventoryItem { get; set; } = null!;

    public Branch Branch { get; set; } = null!;
}
