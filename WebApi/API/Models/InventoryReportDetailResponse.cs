namespace POS.WebApi.API.Models;

public class InventoryReportDetailResponse
{
    public int ReportId { get; set; }

    public DateOnly ReportDate { get; set; }

    public int BranchId { get; set; }

    public int UserId { get; set; }

    public IReadOnlyList<InventoryReportDetailItemResponse> Items { get; set; } = [];

    public IReadOnlyList<InventoryReportDetailReplenishmentResponse> Replenishments { get; set; } = [];

    public IReadOnlyList<InventoryReportDetailItemsNeededResponse> ItemsNeeded { get; set; } = [];
}
