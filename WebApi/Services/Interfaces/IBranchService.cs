using POS.WebApi.Data.Entities;

namespace POS.WebApi.Services.Interfaces;

public interface IBranchService
{
    Task<IReadOnlyList<Branch>> GetAllAsync(CancellationToken cancellationToken = default);

    Task<Branch?> GetByIdAsync(int id, CancellationToken cancellationToken = default);

    Task<Branch> CreateAsync(Branch branch, CancellationToken cancellationToken = default);

    Task<Branch?> UpdateAsync(int id, Branch branch, CancellationToken cancellationToken = default);

    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
