using POS.WebApi.Services.Dtos;

namespace POS.WebApi.Services.Interfaces;

public interface IInventoryReportService
{
    Task<SubmitInventoryReportResultDto?> SubmitAsync(
        int userId,
        IReadOnlyList<SubmitInventoryReportItemDto> items,
        CancellationToken cancellationToken = default);
}
