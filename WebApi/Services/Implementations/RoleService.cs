using Microsoft.EntityFrameworkCore;
using POS.WebApi.Data;
using POS.WebApi.Data.Entities;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.Services.Implementations;

public class RoleService : IRoleService
{
    private readonly POSDbContext _dbContext;

    public RoleService(POSDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<Role>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        return await _dbContext.Roles
            .AsNoTracking()
            .OrderBy(role => role.Name)
            .ToListAsync(cancellationToken);
    }

    public async Task<Role?> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        return await _dbContext.Roles
            .AsNoTracking()
            .FirstOrDefaultAsync(role => role.Id == id, cancellationToken);
    }

    public async Task<Role> CreateAsync(
        Role role,
        CancellationToken cancellationToken = default)
    {
        role.Id = 0;
        _dbContext.Roles.Add(role);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return role;
    }

    public async Task<Role?> UpdateAsync(
        int id,
        Role role,
        CancellationToken cancellationToken = default)
    {
        var existing = await _dbContext.Roles
            .FirstOrDefaultAsync(entity => entity.Id == id, cancellationToken);

        if (existing is null)
        {
            return null;
        }

        existing.Name = role.Name;
        await _dbContext.SaveChangesAsync(cancellationToken);

        return existing;
    }

    public async Task<bool> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var existing = await _dbContext.Roles
            .FirstOrDefaultAsync(role => role.Id == id, cancellationToken);

        if (existing is null)
        {
            return false;
        }

        _dbContext.Roles.Remove(existing);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return true;
    }
}
