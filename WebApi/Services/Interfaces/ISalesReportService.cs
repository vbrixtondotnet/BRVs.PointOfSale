using POS.WebApi.Services.Dtos;

namespace POS.WebApi.Services.Interfaces;

public interface ISalesReportService
{
    Task<SubmitSalesReportResultDto?> SubmitAsync(
        int userId,
        SubmitSalesReportDto report,
        CancellationToken cancellationToken = default);

    Task<IReadOnlyList<SalesReportMasterListDto>> GetMastersByUserBranchAsync(
        int userId,
        CancellationToken cancellationToken = default);

    Task<SalesReportDetailDto?> GetDetailAsync(
        int reportId,
        int userId,
        CancellationToken cancellationToken = default);
}
