using Microsoft.EntityFrameworkCore;
using POS.WebApi.Data;
using POS.WebApi.Data.Entities;
using POS.WebApi.Services.Dtos;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.Services.Implementations;

public class InventoryStartService : IInventoryStartService
{
    private readonly POSDbContext _dbContext;

    public InventoryStartService(POSDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<LatestInventoryDto>> GetYesterdayByUserBranchAsync(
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

        var yesterday = DateOnly.FromDateTime(DateTime.Today.AddDays(-1));

        return await _dbContext.InventoryStarts
            .AsNoTracking()
            .Where(start => start.BranchId == branchId && start.Date == yesterday)
            .OrderBy(start => start.InventoryId)
            .Select(start => new LatestInventoryDto
            {
                ItemId = start.InventoryId,
                ItemName = start.InventoryItem.Name,
                QtyStart = start.QtyStart,
                QtyEnd = 0,
                Unit = start.InventoryItem.Unit,
                UnitCost = start.InventoryItem.UnitCost,
            })
            .ToListAsync(cancellationToken);
    }

    public async Task<SubmitInventoryStartResultDto?> SubmitAsync(
        int userId,
        IReadOnlyList<SubmitInventoryStartItemDto> items,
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

        var today = DateOnly.FromDateTime(DateTime.Today);
        var now = DateTime.Now;

        var existingStarts = await _dbContext.InventoryStarts
            .Where(start => start.BranchId == branchId && start.Date == today)
            .ToListAsync(cancellationToken);
        _dbContext.InventoryStarts.RemoveRange(existingStarts);

        foreach (var item in items)
        {
            await _dbContext.InventoryStarts.AddAsync(new InventoryStart
            {
                InventoryId = item.ItemId,
                BranchId = branchId,
                QtyStart = item.QtyEnd,
                Date = today,
                DateCreated = now,
                DateModified = now,
            }, cancellationToken);
        }

        await _dbContext.SaveChangesAsync(cancellationToken);

        return new SubmitInventoryStartResultDto
        {
            RecordCount = items.Count,
            StartDate = today,
        };
    }
}
