using Microsoft.EntityFrameworkCore;
using POS.WebApi.Data;
using POS.WebApi.Services.Dtos;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.Services.Implementations;

public class BranchInventorySettingsService : IBranchInventorySettingsService
{
    private readonly POSDbContext _dbContext;

    public BranchInventorySettingsService(POSDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<BranchInventorySettingsDto>> GetByUserBranchAsync(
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

        return await _dbContext.BranchInventorySettings
            .AsNoTracking()
            .Where(settings => settings.BranchId == branchId)
            .OrderBy(settings => settings.InventoryItemId)
            .Select(settings => new BranchInventorySettingsDto
            {
                InventoryItemId = settings.InventoryItemId,
                ItemName = settings.InventoryItem.Name,
                CriticalQty = settings.CriticalQty,
                UnitCost = settings.InventoryItem.UnitCost,
            })
            .ToListAsync(cancellationToken);
    }
}
