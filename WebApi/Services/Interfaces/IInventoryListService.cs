using POS.WebApi.Services.Dtos;

namespace POS.WebApi.Services.Interfaces;

public interface IInventoryListService
{
    Task<IReadOnlyList<InventoryListDto>> GetInventoryListByBranch(
        int branchId,
        DateTime date,
        CancellationToken cancellationToken = default);

    Task<IReadOnlyList<LatestInventoryDto>> GetLatestInventoryList(
        int userId,
        CancellationToken cancellationToken = default);
}
