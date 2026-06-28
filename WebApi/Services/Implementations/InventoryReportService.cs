using Microsoft.EntityFrameworkCore;
using POS.WebApi.Data;
using POS.WebApi.Data.Entities;
using POS.WebApi.Services.Dtos;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.Services.Implementations;

public class InventoryReportService : IInventoryReportService
{
    private readonly POSDbContext _dbContext;

    public InventoryReportService(POSDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<SubmitInventoryReportResultDto?> SubmitAsync(
        int userId,
        IReadOnlyList<SubmitInventoryReportItemDto> items,
        IReadOnlyList<SubmitInventoryReportItemsNeededDto> itemsNeeded,
        CancellationToken cancellationToken = default)
    {
        var branchId = await _dbContext.Users
            .AsNoTracking()
            .Where(user => user.Id == userId)
            .Select(user => user.BranchId)
            .FirstOrDefaultAsync(cancellationToken);

        if (branchId == 0 || items.Count == 0)
        {
            return null;
        }

        var reportDate = DateOnly.FromDateTime(DateTime.Today);

        var existingMasters = await _dbContext.InventoryReportMasters
            .Where(master => master.BranchId == branchId && master.ReportDate == reportDate)
            .ToListAsync(cancellationToken);
        _dbContext.InventoryReportMasters.RemoveRange(existingMasters);

        var criticalQtyByItemId = await _dbContext.BranchInventorySettings
            .AsNoTracking()
            .Where(settings => settings.BranchId == branchId)
            .ToDictionaryAsync(
                settings => settings.InventoryItemId,
                settings => settings.CriticalQty,
                cancellationToken);

        var master = new InventoryReportMaster
        {
            UserId = userId,
            BranchId = branchId,
            ReportDate = reportDate,
        };

        foreach (var item in items)
        {
            master.InventoryReports.Add(new InventoryReport
            {
                ItemId = item.ItemId,
                ItemName = item.ItemName,
                QtyStart = item.QtyStart,
                QtyEnd = item.QtyEnd,
                Unit = item.Unit,
                UnitCost = item.UnitCost,
            });

            if (criticalQtyByItemId.TryGetValue(item.ItemId, out var criticalQty)
                && item.QtyEnd <= criticalQty)
            {
                master.Replenishments.Add(new Replenishment
                {
                    ItemId = item.ItemId,
                    ItemName = item.ItemName,
                    QtyEnd = item.QtyEnd,
                    CriticalQty = criticalQty,
                    UnitCost = item.UnitCost,
                });
            }
        }

        var tomorrow = DateOnly.FromDateTime(DateTime.Today.AddDays(1));
        var now = DateTime.Now;

        foreach (var item in itemsNeeded)
        {
            if (string.IsNullOrWhiteSpace(item.Description))
            {
                continue;
            }

            master.ItemsNeeded.Add(new InventoryReportItemsNeeded
            {
                Description = item.Description.Trim(),
                DateCreated = now,
            });
        }

        await _dbContext.InventoryReportMasters.AddAsync(master, cancellationToken);

        var existingStarts = await _dbContext.InventoryStarts
            .Where(start => start.BranchId == branchId && start.Date == tomorrow)
            .ToListAsync(cancellationToken);
        _dbContext.InventoryStarts.RemoveRange(existingStarts);

        foreach (var report in master.InventoryReports)
        {
            await _dbContext.InventoryStarts.AddAsync(new InventoryStart
            {
                InventoryId = report.ItemId,
                BranchId = branchId,
                QtyStart = report.QtyEnd,
                Date = tomorrow,
                DateCreated = now,
                DateModified = now,
            }, cancellationToken);
        }

        await _dbContext.SaveChangesAsync(cancellationToken);

        return new SubmitInventoryReportResultDto
        {
            InventoryReportCount = master.InventoryReports.Count,
            ReplenishmentCount = master.Replenishments.Count,
            ReportDate = reportDate,
        };
    }

    public async Task<IReadOnlyList<InventoryReportMasterListDto>> GetMastersByUserBranchAsync(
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

        return await _dbContext.InventoryReportMasters
            .AsNoTracking()
            .Where(master => master.BranchId == branchId)
            .OrderByDescending(master => master.ReportDate)
            .ThenByDescending(master => master.ReportId)
            .Select(master => new InventoryReportMasterListDto
            {
                ReportId = master.ReportId,
                ReportDate = master.ReportDate,
                SubmittedBy = master.User.FirstName + " " + master.User.LastName,
            })
            .ToListAsync(cancellationToken);
    }

    public async Task<InventoryReportDetailDto?> GetDetailAsync(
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

        var master = await _dbContext.InventoryReportMasters
            .AsNoTracking()
            .Include(m => m.InventoryReports)
            .Include(m => m.Replenishments)
            .Include(m => m.ItemsNeeded)
            .FirstOrDefaultAsync(
                m => m.ReportId == reportId && m.BranchId == branchId,
                cancellationToken);

        if (master is null)
        {
            return null;
        }

        return new InventoryReportDetailDto
        {
            ReportId = master.ReportId,
            ReportDate = master.ReportDate,
            BranchId = master.BranchId,
            UserId = master.UserId,
            Items = master.InventoryReports
                .OrderBy(report => report.ItemName)
                .Select(report => new InventoryReportDetailItemDto
                {
                    ItemId = report.ItemId,
                    ItemName = report.ItemName,
                    QtyStart = report.QtyStart,
                    QtyEnd = report.QtyEnd,
                    Unit = report.Unit,
                    UnitCost = report.UnitCost,
                })
                .ToList(),
            Replenishments = master.Replenishments
                .OrderBy(replenishment => replenishment.ItemName)
                .Select(replenishment => new InventoryReportDetailReplenishmentDto
                {
                    ItemId = replenishment.ItemId,
                    ItemName = replenishment.ItemName,
                    QtyEnd = replenishment.QtyEnd,
                    CriticalQty = replenishment.CriticalQty,
                    UnitCost = replenishment.UnitCost,
                })
                .ToList(),
            ItemsNeeded = master.ItemsNeeded
                .OrderBy(item => item.DateCreated)
                .Select(item => new InventoryReportDetailItemsNeededDto
                {
                    Description = item.Description,
                })
                .ToList(),
        };
    }
}
