namespace POS.WebApi.Services.Dtos;

public class SubmitSalesReportExpenseDto
{
    public required string Description { get; set; }

    public decimal Amount { get; set; }
}
