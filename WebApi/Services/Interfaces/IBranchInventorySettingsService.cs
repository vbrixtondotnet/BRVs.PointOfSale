using POS.WebApi.Services.Dtos;

namespace POS.WebApi.Services.Interfaces;

public interface IBranchInventorySettingsService
{
    Task<IReadOnlyList<BranchInventorySettingsDto>> GetByUserBranchAsync(
        int userId,
        CancellationToken cancellationToken = default);
}
