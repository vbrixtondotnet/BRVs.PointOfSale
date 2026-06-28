namespace POS.WebApi.Data.Entities;

public class Branch
{
    public int Id { get; set; }

    public required string BranchCode { get; set; }

    public required string Name { get; set; }

    public required string Location { get; set; }

    public DateTime DateCreated { get; set; }

    public DateTime DateModified { get; set; }

    public ICollection<User> Users { get; set; } = [];

    public ICollection<InventoryList> InventoryLists { get; set; } = [];

    public ICollection<BranchInventorySettings> BranchInventorySettings { get; set; } = [];

    public ICollection<InventoryStart> InventoryStarts { get; set; } = [];

    public ICollection<InventoryReportMaster> InventoryReportMasters { get; set; } = [];

    public ICollection<SalesReport> SalesReports { get; set; } = [];
}
