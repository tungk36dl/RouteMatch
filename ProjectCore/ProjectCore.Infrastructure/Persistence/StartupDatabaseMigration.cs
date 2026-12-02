using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using ProjectCore.Domain.Enums;

namespace ProjectCore.Infrastructure.Persistence;

public sealed class StartupDatabaseMigration(
    ApplicationDbContext master,
    IConfiguration configuration,
    ILogger<StartupDatabaseMigration> logger)
{
    public async Task ApplyAsync(CancellationToken cancellationToken = default)
    {
        logger.LogInformation("Applying Master DB migrations");
        await master.Database.MigrateAsync(cancellationToken);

        var migratedTenantConnections = new HashSet<string>(StringComparer.Ordinal);
        var shared = configuration.GetConnectionString("SharedTenantConnection");
        if (!string.IsNullOrWhiteSpace(shared))
        {
            logger.LogInformation("Applying Shared Tenant DB migrations");
            await using var database = TenantDatabaseRouter.CreateContext(shared, Guid.NewGuid());
            await database.Database.MigrateAsync(cancellationToken);
            migratedTenantConnections.Add(shared);
        }

        var isolatedTenants = await master.Tenants.AsNoTracking()
            .Where(tenant => tenant.Status == EntityStatus.Active && tenant.ConnectionString != null)
            .Select(tenant => new { tenant.Id, tenant.ConnectionString })
            .ToListAsync(cancellationToken);

        foreach (var tenant in isolatedTenants)
        {
            if (string.IsNullOrWhiteSpace(tenant.ConnectionString) ||
                !migratedTenantConnections.Add(tenant.ConnectionString))
                continue;

            logger.LogInformation("Applying Isolated Tenant DB migrations for tenant {TenantId}", tenant.Id);
            await using var database = TenantDatabaseRouter.CreateContext(tenant.ConnectionString, tenant.Id);
            await database.Database.MigrateAsync(cancellationToken);
        }

        logger.LogInformation("Startup database migrations completed");
    }
}
