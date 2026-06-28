using Microsoft.AspNetCore.Mvc;
using POS.WebApi.API.Models;
using POS.WebApi.Services.Dtos;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.API.Controllers;

[ApiController]
[Route("api/salesreport")]
public class SalesReportController : ControllerBase
{
    private const int LoggedInUserId = 1;

    private readonly ISalesReportService _salesReportService;
    private readonly IUserService _userService;

    public SalesReportController(
        ISalesReportService salesReportService,
        IUserService userService)
    {
        _salesReportService = salesReportService;
        _userService = userService;
    }

    [HttpPost("submit")]
    public async Task<ActionResult<SubmitSalesReportResponse>> Submit(
        [FromBody] SubmitSalesReportRequest request,
        CancellationToken cancellationToken)
    {
        var user = await _userService.GetByIdAsync(LoggedInUserId, cancellationToken);

        if (user is null)
        {
            return NotFound();
        }

        var result = await _salesReportService.SubmitAsync(
            LoggedInUserId,
            new SubmitSalesReportDto
            {
                CashStartAmount = request.CashStartAmount,
                GcashTotalAmount = request.GcashTotalAmount,
                CashEndTotal = request.CashEndTotal,
                CashBalance = request.CashBalance,
                NetSales = request.NetSales,
                CashOut = request.CashOut,
                TotalBowlsSold = request.TotalBowlsSold,
                Deno5 = request.Deno5,
                Deno10 = request.Deno10,
                Deno20 = request.Deno20,
                Deno50 = request.Deno50,
                Deno100 = request.Deno100,
                Deno500 = request.Deno500,
                Deno1000 = request.Deno1000,
                Expenses = request.Expenses?
                    .Select(expense => new SubmitSalesReportExpenseDto
                    {
                        Description = expense.Description,
                        Amount = expense.Amount,
                    })
                    .ToList() ?? [],
            },
            cancellationToken);

        if (result is null)
        {
            return BadRequest("Unable to submit sales report.");
        }

        return Ok(new SubmitSalesReportResponse
        {
            ReportId = result.ReportId,
            ReportDate = result.ReportDate,
        });
    }
}
