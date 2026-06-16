using Microsoft.AspNetCore.Mvc;
using POS.WebApi.Data.Entities;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BranchesController : ControllerBase
{
    private readonly IBranchService _branchService;

    public BranchesController(IBranchService branchService)
    {
        _branchService = branchService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<Branch>>> GetAll(
        CancellationToken cancellationToken)
    {
        return Ok(await _branchService.GetAllAsync(cancellationToken));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Branch>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        var branch = await _branchService.GetByIdAsync(id, cancellationToken);
        return branch is null ? NotFound() : Ok(branch);
    }

    [HttpPost]
    public async Task<ActionResult<Branch>> Create(
        [FromBody] Branch branch,
        CancellationToken cancellationToken)
    {
        var created = await _branchService.CreateAsync(branch, cancellationToken);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<Branch>> Update(
        int id,
        [FromBody] Branch branch,
        CancellationToken cancellationToken)
    {
        var updated = await _branchService.UpdateAsync(id, branch, cancellationToken);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(
        int id,
        CancellationToken cancellationToken)
    {
        var deleted = await _branchService.DeleteAsync(id, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }
}
