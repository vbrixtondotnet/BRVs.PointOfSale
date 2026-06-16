namespace POS.WebApi.API.Models;

public class SubmitInventoryReportRequest
{
    public required IReadOnlyList<SubmitInventoryReportItemRequest> Items { get; set; }
}
