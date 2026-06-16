using Microsoft.AspNetCore.Mvc;
using POS.WebApi.API.Models;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.API.Controllers;

[ApiController]
[Route("api/branchinventorysettings")]
public class BranchInventorySettingsController : ControllerBase
{
    private const int LoggedInUserId = 1;

    private readonly IBranchInventorySettingsService _branchInventorySettingsService;
    private readonly IUserService _userService;

    public BranchInventorySettingsController(
        IBranchInventorySettingsService branchInventorySettingsService,
        IUserService userService)
    {
        _branchInventorySettingsService = branchInventorySettingsService;
        _userService = userService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<BranchInventorySettingsDto>>> Get(
        CancellationToken cancellationToken)
    {
        var user = await _userService.GetByIdAsync(LoggedInUserId, cancellationToken);

        if (user is null)
        {
            return NotFound();
        }

        var records = await _branchInventorySettingsService.GetByUserBranchAsync(
            LoggedInUserId,
            cancellationToken);

        var result = records
            .Select(record => new BranchInventorySettingsDto
            {
                InventoryItemId = record.InventoryItemId,
                ItemName = record.ItemName,
                CriticalQty = record.CriticalQty,
                UnitCost = record.UnitCost,
            })
            .ToList();

        return Ok(result);
    }
}
