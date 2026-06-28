namespace POS.WebApi.Data.Entities;

public class InventoryReportMaster
{
    public int ReportId { get; set; }

    public int UserId { get; set; }

    public int BranchId { get; set; }

    public DateOnly ReportDate { get; set; }

    public User User { get; set; } = null!;

    public Branch Branch { get; set; } = null!;

    public ICollection<InventoryReport> InventoryReports { get; set; } = [];

    public ICollection<Replenishment> Replenishments { get; set; } = [];

    public ICollection<InventoryReportItemsNeeded> ItemsNeeded { get; set; } = [];
}
