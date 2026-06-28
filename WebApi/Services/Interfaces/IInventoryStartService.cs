using POS.WebApi.Services.Dtos;

namespace POS.WebApi.Services.Interfaces;

public interface IInventoryStartService
{
    Task<IReadOnlyList<LatestInventoryDto>> GetYesterdayByUserBranchAsync(
        int userId,
        CancellationToken cancellationToken = default);

    Task<SubmitInventoryStartResultDto?> SubmitAsync(
        int userId,
        IReadOnlyList<SubmitInventoryStartItemDto> items,
        CancellationToken cancellationToken = default);
}
