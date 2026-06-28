using POS.WebApi.Services.Dtos;

namespace POS.WebApi.Services.Interfaces;

public interface ISalesReportService
{
    Task<SubmitSalesReportResultDto?> SubmitAsync(
        int userId,
        SubmitSalesReportDto report,
        CancellationToken cancellationToken = default);
}
