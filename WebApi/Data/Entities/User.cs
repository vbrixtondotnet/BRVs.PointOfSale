namespace POS.WebApi.Data.Entities;

public class User
{
    public int Id { get; set; }

    public required string FirstName { get; set; }

    public required string LastName { get; set; }

    public int BranchId { get; set; }

    public required string UserName { get; set; }

    public required string PinCode { get; set; }

    public Branch? Branch { get; set; }

    public ICollection<InventoryReportMaster> InventoryReportMasters { get; set; } = [];

    public ICollection<SalesReport> SalesReports { get; set; } = [];
}
