using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using POS.WebApi.Data;
using POS.WebApi.Services;

namespace POS.WebApi.API;

public static class Startup
{
    public static void ConfigureServices(
        IServiceCollection services,
        IConfiguration configuration)
    {
        services.AddControllers()
            .AddJsonOptions(options =>
            {
                options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
            });
        services.AddEndpointsApiExplorer();
        services.AddSwaggerGen();
        services.AddDataLayer(configuration);
        services.AddServicesLayer();
    }

    public static void Configure(WebApplication app)
    {
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI(c =>
            {
                c.SwaggerEndpoint("/swagger/v1/swagger.json", "POS Web API v1");
                c.RoutePrefix = "swagger";
            });
        }
        else
        {
            app.UseHttpsRedirection();
        }

        app.UseAuthorization();
        app.MapControllers();

        using var scope = app.Services.CreateScope();
        var dbContext = scope.ServiceProvider.GetRequiredService<POSDbContext>();
        dbContext.Database.Migrate();
    }
}
