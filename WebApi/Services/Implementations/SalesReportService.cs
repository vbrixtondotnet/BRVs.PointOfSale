using Microsoft.EntityFrameworkCore;
using POS.WebApi.Data;
using POS.WebApi.Data.Entities;
using POS.WebApi.Services.Dtos;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.Services.Implementations;

public class SalesReportService : ISalesReportService
{
    private readonly POSDbContext _dbContext;

    public SalesReportService(POSDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<SubmitSalesReportResultDto?> SubmitAsync(
        int userId,
        SubmitSalesReportDto report,
        CancellationToken cancellationToken = default)
    {
        var branchId = await _dbContext.Users
            .AsNoTracking()
            .Where(user => user.Id == userId)
            .Select(user => user.BranchId)
            .FirstOrDefaultAsync(cancellationToken);

        if (branchId == 0)
        {
            return null;
        }

        var reportDate = DateOnly.FromDateTime(DateTime.Today);

        var existingReports = await _dbContext.SalesReports
            .Where(salesReport =>
                salesReport.BranchId == branchId && salesReport.ReportDate == reportDate)
            .ToListAsync(cancellationToken);
        _dbContext.SalesReports.RemoveRange(existingReports);

        var salesReport = new SalesReport
        {
            UserId = userId,
            BranchId = branchId,
            ReportDate = reportDate,
            CashStartAmount = report.CashStartAmount,
            GcashTotalAmount = report.GcashTotalAmount,
            CashEndTotal = report.CashEndTotal,
            CashBalance = report.CashBalance,
            NetSales = report.NetSales,
            CashOut = report.CashOut,
            TotalBowlsSold = report.TotalBowlsSold,
            Deno5 = report.Deno5,
            Deno10 = report.Deno10,
            Deno20 = report.Deno20,
            Deno50 = report.Deno50,
            Deno100 = report.Deno100,
            Deno500 = report.Deno500,
            Deno1000 = report.Deno1000,
        };

        foreach (var expense in report.Expenses)
        {
            if (string.IsNullOrWhiteSpace(expense.Description) && expense.Amount == 0)
            {
                continue;
            }

            salesReport.Expenses.Add(new SalesReportsExpense
            {
                Description = expense.Description.Trim(),
                Amount = expense.Amount,
            });
        }

        await _dbContext.SalesReports.AddAsync(salesReport, cancellationToken);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return new SubmitSalesReportResultDto
        {
            ReportId = salesReport.Id,
            ReportDate = reportDate,
        };
    }

    public async Task<IReadOnlyList<SalesReportMasterListDto>> GetMastersByUserBranchAsync(
        int userId,
        CancellationToken cancellationToken = default)
    {
        var branchId = await _dbContext.Users
            .AsNoTracking()
            .Where(user => user.Id == userId)
            .Select(user => user.BranchId)
            .FirstOrDefaultAsync(cancellationToken);

        if (branchId == 0)
        {
            return [];
        }

        return await _dbContext.SalesReports
            .AsNoTracking()
            .Where(report => report.BranchId == branchId)
            .OrderByDescending(report => report.ReportDate)
            .ThenByDescending(report => report.Id)
            .Select(report => new SalesReportMasterListDto
            {
                ReportId = report.Id,
                ReportDate = report.ReportDate,
                SubmittedBy = report.User.FirstName + " " + report.User.LastName,
            })
            .ToListAsync(cancellationToken);
    }

    public async Task<SalesReportDetailDto?> GetDetailAsync(
        int reportId,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var branchId = await _dbContext.Users
            .AsNoTracking()
            .Where(user => user.Id == userId)
            .Select(user => user.BranchId)
            .FirstOrDefaultAsync(cancellationToken);

        if (branchId == 0)
        {
            return null;
        }

        var report = await _dbContext.SalesReports
            .AsNoTracking()
            .Include(r => r.Expenses)
            .FirstOrDefaultAsync(
                r => r.Id == reportId && r.BranchId == branchId,
                cancellationToken);

        if (report is null)
        {
            return null;
        }

        return new SalesReportDetailDto
        {
            ReportId = report.Id,
            ReportDate = report.ReportDate,
            CashStartAmount = report.CashStartAmount,
            GcashTotalAmount = report.GcashTotalAmount,
            CashEndTotal = report.CashEndTotal,
            CashBalance = report.CashBalance,
            NetSales = report.NetSales,
            CashOut = report.CashOut,
            TotalBowlsSold = report.TotalBowlsSold,
            Deno5 = report.Deno5,
            Deno10 = report.Deno10,
            Deno20 = report.Deno20,
            Deno50 = report.Deno50,
            Deno100 = report.Deno100,
            Deno500 = report.Deno500,
            Deno1000 = report.Deno1000,
            Expenses = report.Expenses
                .OrderBy(expense => expense.Description)
                .Select(expense => new SalesReportDetailExpenseDto
                {
                    Description = expense.Description,
                    Amount = expense.Amount,
                })
                .ToList(),
        };
    }
}
