namespace POS.WebApi.Data.Entities;

public class InventoryItem
{
    public int Id { get; set; }

    public required string Name { get; set; }

    public required string Unit { get; set; }

    public decimal UnitCost { get; set; }

    public DateTime DateCreated { get; set; }

    public DateTime DateModified { get; set; }

    public ICollection<InventoryList> InventoryLists { get; set; } = [];

    public ICollection<BranchInventorySettings> BranchInventorySettings { get; set; } = [];

    public ICollection<InventoryStart> InventoryStarts { get; set; } = [];

    public ICollection<InventoryReport> InventoryReports { get; set; } = [];

    public ICollection<Replenishment> Replenishments { get; set; } = [];
}
