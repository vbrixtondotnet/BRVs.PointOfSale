using Microsoft.EntityFrameworkCore;
using POS.WebApi.Data;
using POS.WebApi.Data.Entities;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.Services.Implementations;

public class UserService : IUserService
{
    private readonly POSDbContext _dbContext;

    public UserService(POSDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<User>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        return await _dbContext.Users
            .AsNoTracking()
            .Include(user => user.Branch)
            .OrderBy(user => user.LastName)
            .ThenBy(user => user.FirstName)
            .ToListAsync(cancellationToken);
    }

    public async Task<User?> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        return await _dbContext.Users
            .AsNoTracking()
            .Include(user => user.Branch)
            .FirstOrDefaultAsync(user => user.Id == id, cancellationToken);
    }

    public async Task<User> CreateAsync(
        User user,
        CancellationToken cancellationToken = default)
    {
        user.Id = 0;
        _dbContext.Users.Add(user);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return user;
    }

    public async Task<User?> UpdateAsync(
        int id,
        User user,
        CancellationToken cancellationToken = default)
    {
        var existing = await _dbContext.Users
            .FirstOrDefaultAsync(entity => entity.Id == id, cancellationToken);

        if (existing is null)
        {
            return null;
        }

        existing.FirstName = user.FirstName;
        existing.LastName = user.LastName;
        existing.BranchId = user.BranchId;
        existing.UserName = user.UserName;
        existing.PinCode = user.PinCode;

        await _dbContext.SaveChangesAsync(cancellationToken);

        return existing;
    }

    public async Task<bool> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var existing = await _dbContext.Users
            .FirstOrDefaultAsync(user => user.Id == id, cancellationToken);

        if (existing is null)
        {
            return false;
        }

        _dbContext.Users.Remove(existing);
        await _dbContext.SaveChangesAsync(cancellationToken);

        return true;
    }
}
