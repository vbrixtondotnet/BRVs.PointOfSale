namespace POS.WebApi.Data.Entities;

public class SalesReportsExpense
{
    public int Id { get; set; }

    public int ReportId { get; set; }

    public required string Description { get; set; }

    public decimal Amount { get; set; }

    public SalesReport Report { get; set; } = null!;
}
