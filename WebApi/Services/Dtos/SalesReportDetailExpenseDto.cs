namespace POS.WebApi.Services.Dtos;

public class SalesReportDetailExpenseDto
{
    public required string Description { get; set; }

    public decimal Amount { get; set; }
}
