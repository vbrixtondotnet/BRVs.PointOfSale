using Microsoft.EntityFrameworkCore;
using POS.WebApi.Data;
using POS.WebApi.Services.Dtos;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.Services.Implementations;

public class InventoryListService : IInventoryListService
{
    private const int LoggedInUserId = 1;

    private readonly POSDbContext _dbContext;

    public InventoryListService(POSDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<InventoryListDto>> GetInventoryListByBranch(
        int branchId,
        DateTime date,
        CancellationToken cancellationToken = default)
    {
        var resolvedBranchId = await _dbContext.Users
            .AsNoTracking()
            .Where(user => user.Id == LoggedInUserId)
            .Select(user => user.BranchId)
            .FirstOrDefaultAsync(cancellationToken);

        if (resolvedBranchId == 0)
        {
            return [];
        }

        var listDate = DateOnly.FromDateTime(date.Date);

        return await _dbContext.InventoryLists
            .AsNoTracking()
            .Where(list => list.BranchId == resolvedBranchId && list.Date == listDate)
            .OrderBy(list => list.InventoryItemId)
            .Select(list => new InventoryListDto
            {
                Id = list.Id,
                InventoryItemId = list.InventoryItemId,
                Name = list.InventoryItem.Name,
                QtyStart = list.QtyStart,
                QtyEnd = list.QtyEnd,
                Date = list.Date.ToDateTime(TimeOnly.MinValue),
                DateCreated = list.DateCreated,
                DateModified = list.DateModified,
            })
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<LatestInventoryDto>> GetLatestInventoryList(
        int userId,
        CancellationToken cancellationToken = default)
    {
        var userBranchId = await _dbContext.Users
            .AsNoTracking()
            .Where(user => user.Id == LoggedInUserId)
            .Select(user => user.BranchId)
            .FirstOrDefaultAsync(cancellationToken);

        if (userBranchId == 0)
        {
            return [];
        }

        var today = DateOnly.FromDateTime(DateTime.Today);

        return await _dbContext.InventoryStarts
            .AsNoTracking()
            .Where(start => start.BranchId == userBranchId && start.Date == today)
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
}
