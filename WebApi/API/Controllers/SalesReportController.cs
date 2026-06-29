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

    [HttpGet("masters")]
    public async Task<ActionResult<IReadOnlyList<SalesReportMasterListResponse>>> GetMasters(
        CancellationToken cancellationToken)
    {
        var user = await _userService.GetByIdAsync(LoggedInUserId, cancellationToken);

        if (user is null)
        {
            return NotFound();
        }

        var masters = await _salesReportService.GetMastersByUserBranchAsync(
            LoggedInUserId,
            cancellationToken);

        return Ok(masters.Select(master => new SalesReportMasterListResponse
        {
            ReportId = master.ReportId,
            ReportDate = master.ReportDate,
            SubmittedBy = master.SubmittedBy,
        }).ToList());
    }

    [HttpGet("{reportId:int}")]
    public async Task<ActionResult<SalesReportDetailResponse>> GetDetail(
        int reportId,
        CancellationToken cancellationToken)
    {
        var user = await _userService.GetByIdAsync(LoggedInUserId, cancellationToken);

        if (user is null)
        {
            return NotFound();
        }

        var detail = await _salesReportService.GetDetailAsync(
            reportId,
            LoggedInUserId,
            cancellationToken);

        if (detail is null)
        {
            return NotFound();
        }

        return Ok(new SalesReportDetailResponse
        {
            ReportId = detail.ReportId,
            ReportDate = detail.ReportDate,
            CashStartAmount = detail.CashStartAmount,
            GcashTotalAmount = detail.GcashTotalAmount,
            CashEndTotal = detail.CashEndTotal,
            CashBalance = detail.CashBalance,
            NetSales = detail.NetSales,
            CashOut = detail.CashOut,
            TotalBowlsSold = detail.TotalBowlsSold,
            Deno5 = detail.Deno5,
            Deno10 = detail.Deno10,
            Deno20 = detail.Deno20,
            Deno50 = detail.Deno50,
            Deno100 = detail.Deno100,
            Deno500 = detail.Deno500,
            Deno1000 = detail.Deno1000,
            Expenses = detail.Expenses
                .Select(expense => new SalesReportDetailExpenseResponse
                {
                    Description = expense.Description,
                    Amount = expense.Amount,
                })
                .ToList(),
        });
    }
}
