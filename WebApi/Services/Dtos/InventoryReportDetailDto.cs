namespace POS.WebApi.Services.Dtos;

public class InventoryReportDetailDto
{
    public int ReportId { get; set; }

    public DateOnly ReportDate { get; set; }

    public int BranchId { get; set; }

    public int UserId { get; set; }

    public IReadOnlyList<InventoryReportDetailItemDto> Items { get; set; } = [];

    public IReadOnlyList<InventoryReportDetailReplenishmentDto> Replenishments { get; set; } = [];

    public IReadOnlyList<InventoryReportDetailItemsNeededDto> ItemsNeeded { get; set; } = [];
}
