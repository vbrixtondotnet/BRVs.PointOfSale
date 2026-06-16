using Microsoft.EntityFrameworkCore;
using POS.WebApi.Data;
using POS.WebApi.Data.Entities;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.Services.Implementations;

public class BranchService : IBranchService
{
    private readonly POSDbContext _dbContext;

    public BranchService(POSDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<Branch>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        return await _dbContext.Branches
            .AsNoTracking()
            .OrderBy(branch => branch.Name)
            .ToListAsync(cancellationToken);
    }

    public async Task<Branch?> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        return await _dbContext.Branches
            .AsNoTracking()
            .FirstOrDefaultAsync(branch => branch.Id == id, cancellationToken);
    }

    public async Task<Branch> CreateAsync(
        Branch branch,
        CancellationToken cancellationToken = default)
    {
        var now = DateTime.UtcNow;
        branch.Id = 0;
        branch.DateCreated = now;
        branch.DateModified = now;

        _dbContext.Branches.Add(branch);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return branch;
    }

    public async Task<Branch?> UpdateAsync(
        int id,
        Branch branch,
        CancellationToken cancellationToken = default)
    {
        var existing = await _dbContext.Branches
            .FirstOrDefaultAsync(entity => entity.Id == id, cancellationToken);

        if (existing is null)
        {
            return null;
        }

        existing.BranchCode = branch.BranchCode;
        existing.Name = branch.Name;
        existing.Location = branch.Location;
        existing.DateModified = DateTime.UtcNow;

        await _dbContext.SaveChangesAsync(cancellationToken);

        return existing;
    }

    public async Task<bool> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var existing = await _dbContext.Branches
            .FirstOrDefaultAsync(branch => branch.Id == id, cancellationToken);

        if (existing is null)
        {
            return false;
        }

        _dbContext.Branches.Remove(existing);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return true;
    }
}
