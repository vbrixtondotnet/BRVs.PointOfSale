using Microsoft.Extensions.DependencyInjection;
using POS.WebApi.Services.Implementations;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.Services;

public static class DependencyInjection
{
    public static IServiceCollection AddServicesLayer(this IServiceCollection services)
    {
        services.AddScoped<IBranchService, BranchService>();
        services.AddScoped<IRoleService, RoleService>();
        services.AddScoped<IUserService, UserService>();
        services.AddScoped<IInventoryListService, InventoryListService>();
        services.AddScoped<IBranchInventorySettingsService, BranchInventorySettingsService>();
        services.AddScoped<IInventoryReportService, InventoryReportService>();
        services.AddScoped<ISalesReportService, SalesReportService>();
        services.AddScoped<IInventoryStartService, InventoryStartService>();

        return services;
    }
}
