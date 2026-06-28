using POS.WebApi.Services.Dtos;

namespace POS.WebApi.Services.Interfaces;

public interface IInventoryReportService
{
    Task<SubmitInventoryReportResultDto?> SubmitAsync(
        int userId,
        IReadOnlyList<SubmitInventoryReportItemDto> items,
        IReadOnlyList<SubmitInventoryReportItemsNeededDto> itemsNeeded,
        CancellationToken cancellationToken = default);

    Task<IReadOnlyList<InventoryReportMasterListDto>> GetMastersByUserBranchAsync(
        int userId,
        CancellationToken cancellationToken = default);

    Task<InventoryReportDetailDto?> GetDetailAsync(
        int reportId,
        int userId,
        CancellationToken cancellationToken = default);
}
