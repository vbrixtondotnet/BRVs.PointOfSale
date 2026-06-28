namespace POS.WebApi.API.Models;

public class SubmitSalesReportExpenseRequest
{
    public required string Description { get; set; }

    public decimal Amount { get; set; }
}
