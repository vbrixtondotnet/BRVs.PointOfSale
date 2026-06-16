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

        await _dbContext.InventoryReportMasters.AddAsync(master, cancellationToken);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return new SubmitInventoryReportResultDto
        {
            InventoryReportCount = master.InventoryReports.Count,
            ReplenishmentCount = master.Replenishments.Count,
            ReportDate = reportDate,
        };
    }
}
