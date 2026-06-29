namespace POS.WebApi.Services.Dtos;

public class SalesReportDetailDto
{
    public int ReportId { get; set; }

    public DateOnly ReportDate { get; set; }

    public decimal CashStartAmount { get; set; }

    public decimal GcashTotalAmount { get; set; }

    public decimal CashEndTotal { get; set; }

    public decimal CashBalance { get; set; }

    public decimal NetSales { get; set; }

    public decimal CashOut { get; set; }

    public int TotalBowlsSold { get; set; }

    public int Deno5 { get; set; }

    public int Deno10 { get; set; }

    public int Deno20 { get; set; }

    public int Deno50 { get; set; }

    public int Deno100 { get; set; }

    public int Deno500 { get; set; }

    public int Deno1000 { get; set; }

    public IReadOnlyList<SalesReportDetailExpenseDto> Expenses { get; set; } = [];
}
