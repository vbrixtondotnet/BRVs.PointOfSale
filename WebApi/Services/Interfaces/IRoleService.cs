using POS.WebApi.Data.Entities;

namespace POS.WebApi.Services.Interfaces;

public interface IRoleService
{
    Task<IReadOnlyList<Role>> GetAllAsync(CancellationToken cancellationToken = default);

    Task<Role?> GetByIdAsync(int id, CancellationToken cancellationToken = default);

    Task<Role> CreateAsync(Role role, CancellationToken cancellationToken = default);

    Task<Role?> UpdateAsync(int id, Role role, CancellationToken cancellationToken = default);

    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
